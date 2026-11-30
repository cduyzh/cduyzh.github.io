#!/usr/bin/env python3
r"""离线合成星铁项目封面；只排版中文与本地素材，不请求网络或生图接口。

依赖 Pillow。输入目录需含 hsr-archive-base.png、hsr-trend-base.png、
hsr-action-lab-base.png；怪物目录需含 Monster_<编号>.webp。

示例：
    python3 scripts/artwork/compose_hsr_covers.py \
        --input-dir /tmp/hsr-cover-bases \
        --game-assets ../HSR-花火红A拉条计算/public/game-assets \
        --reference-dir /tmp/hsr-monster-references \
        --output-dir /tmp/hsr-composed-covers

输出为三张 1280×800 的 *-project.webp，quality=84、method=6。
不从底图推导任何血量、成绩、成本或模拟数值。
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
import tempfile

from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageOps


WIDTH = 1280
HEIGHT = 800
SCALE = 2
RIGHT_X = 640
RIGHT_EDGE = 1216
SAFE_BOTTOM = 736
DEFAULT_FONT = Path("/System/Library/Fonts/STHeiti Medium.ttc")
CHARACTER_IDS = ("1306", "1015", "1508", "1309", "1310", "1401")
MONSTERS = (
    ("1005010", "可可利亚"),
    ("2024010", "丰饶玄鹿"),
    ("8015020", "幻胧"),
    ("3025010", "神主日"),
)
MODES = ("混沌回忆", "虚构叙事", "末日幻影", "异相仲裁")
WHITE = (244, 247, 253, 255)
MUTED = (177, 191, 214, 255)
PANEL = (6, 15, 31, 226)


@dataclass(frozen=True)
class Cover:
    slug: str
    eyebrow: str
    title: str
    benefit: tuple[str, str]
    features: tuple[str, str, str]
    accent: tuple[int, int, int]
    secondary: tuple[int, int, int]


COVERS = (
    Cover(
        slug="hsr-archive",
        eyebrow="终局通关记录",
        title="星铁竞速档案",
        benefit=("查配队，找低金", "看真实通关录像"),
        features=("角色与光锥筛选", "队伍成本比较", "通关成绩与实战录像"),
        accent=(235, 199, 126),
        secondary=(247, 224, 179),
    ),
    Cover(
        slug="hsr-trend",
        eyebrow="终局强敌数据",
        title="星铁血量趋势",
        benefit=("对比历期血量", "看清涨幅与波次"),
        features=("历期总血量", "环比涨幅", "节点与波次构成"),
        accent=(108, 231, 216),
        secondary=(242, 186, 108),
    ),
    Cover(
        slug="hsr-action-lab",
        eyebrow="队伍配速研究",
        title="星铁行动实验室",
        benefit=("算配速，排出手", "推演能量与战技点"),
        features=("速度与行动值", "拉条与出手顺序", "能量与战技点循环"),
        accent=(255, 133, 144),
        secondary=(141, 238, 214),
    ),
)


def scaled(value: float) -> int:
    return round(value * SCALE)


def alpha(color: tuple[int, int, int], opacity: int) -> tuple[int, int, int, int]:
    return (*color, opacity)


@lru_cache(maxsize=32)
def load_rgba(path: Path) -> Image.Image:
    """关闭源文件后再返回像素，重复头像只解码一次。"""
    with Image.open(path) as image:
        return ImageOps.exif_transpose(image).convert("RGBA")


def darken_for_copy(image: Image.Image) -> Image.Image:
    """只为中文与底部示意提供对比，保留左上群像的颜色与细节。"""
    overlay = Image.new("RGBA", image.size)
    draw = ImageDraw.Draw(overlay)
    for x in range(480, WIDTH):
        progress = min(1.0, max(0.0, (x - 480) / 250))
        opacity = round(210 * progress)
        draw.rectangle(
            (scaled(x), 0, scaled(x + 1), scaled(HEIGHT)),
            fill=(3, 10, 24, opacity),
        )
    image = Image.alpha_composite(image, overlay)

    overlay = Image.new("RGBA", image.size)
    draw = ImageDraw.Draw(overlay)
    for y in range(510, HEIGHT):
        progress = min(1.0, max(0.0, (y - 510) / 210))
        draw.rectangle(
            (0, scaled(y), scaled(WIDTH), scaled(y + 1)),
            fill=(3, 10, 23, round(178 * progress)),
        )
    return Image.alpha_composite(image, overlay)


class Canvas:
    def __init__(self, base: Path, font: Path):
        image = ImageOps.fit(
            load_rgba(base),
            (scaled(WIDTH), scaled(HEIGHT)),
            method=Image.Resampling.LANCZOS,
            centering=(0.5, 0.5),
        )
        # 在 RGB 上用 RGBA 绘图，半透明线与面会正确混合而非覆盖 alpha。
        self.image = darken_for_copy(image).convert("RGB")
        self.draw = ImageDraw.Draw(self.image, "RGBA")
        self.font_path = font
        self.fonts: dict[int, ImageFont.FreeTypeFont] = {}

    def font(self, size: int) -> ImageFont.FreeTypeFont:
        if size not in self.fonts:
            self.fonts[size] = ImageFont.truetype(str(self.font_path), scaled(size))
        return self.fonts[size]

    def text(
        self,
        position: tuple[float, float],
        text: str,
        size: int,
        fill: tuple[int, ...] = WHITE,
        max_width: float | None = None,
        anchor: str = "lt",
        shadow: bool = False,
    ) -> None:
        font = self.font(size)
        if max_width is not None:
            # 固定文案超出约定宽度时显式失败，不静默压小主要中文层级。
            measured = self.draw.textbbox((0, 0), text, font=font, anchor=anchor)
            if measured[2] - measured[0] > scaled(max_width):
                raise ValueError(f"文案超出排版宽度：{text}（字号 {size}）")
        point = tuple(scaled(value) for value in position)
        if shadow:
            self.draw.text(
                (point[0], point[1] + scaled(2)),
                text,
                font=font,
                fill=(0, 0, 0, 140),
                anchor=anchor,
                stroke_width=scaled(0.5),
                stroke_fill=(0, 0, 0, 100),
            )
        self.draw.text(point, text, font=font, fill=fill, anchor=anchor)

    def rounded_rect(
        self,
        box: tuple[float, float, float, float],
        radius: float,
        fill: tuple[int, ...] | None,
        outline: tuple[int, ...] | None = None,
        width: float = 1,
    ) -> None:
        self.draw.rounded_rectangle(
            tuple(scaled(value) for value in box),
            radius=scaled(radius),
            fill=fill,
            outline=outline,
            width=max(1, scaled(width)),
        )

    def line(
        self,
        points: list[tuple[float, float]],
        fill: tuple[int, ...],
        width: float = 1,
    ) -> None:
        self.draw.line(
            [(scaled(x), scaled(y)) for x, y in points],
            fill=fill,
            width=max(1, scaled(width)),
            joint="curve",
        )

    def circle(
        self,
        center: tuple[float, float],
        radius: float,
        fill: tuple[int, ...] | None,
        outline: tuple[int, ...] | None = None,
        width: float = 1,
    ) -> None:
        x, y = center
        self.draw.ellipse(
            tuple(scaled(v) for v in (x - radius, y - radius, x + radius, y + radius)),
            fill=fill,
            outline=outline,
            width=max(1, scaled(width)),
        )

    def polygon(self, points: list[tuple[float, float]], fill: tuple[int, ...]) -> None:
        self.draw.polygon([(scaled(x), scaled(y)) for x, y in points], fill=fill)

    def portrait(
        self,
        path: Path,
        center: tuple[float, float],
        size: int,
        border: tuple[int, ...],
        circular: bool = False,
    ) -> None:
        """使用给定真实素材，不重新生成头像或让透明头像超出边界。"""
        x, y = center
        left, top = scaled(x - size / 2), scaled(y - size / 2)
        edge = scaled(size)
        source = ImageOps.contain(
            load_rgba(path), (edge - scaled(4), edge - scaled(4)), Image.Resampling.LANCZOS
        )
        stamp = Image.new("RGBA", (edge, edge), (0, 0, 0, 0))
        stamp.alpha_composite(source, ((edge - source.width) // 2, (edge - source.height) // 2))
        mask = Image.new("L", (edge, edge))
        mask_draw = ImageDraw.Draw(mask)
        if circular:
            mask_draw.ellipse((0, 0, edge - 1, edge - 1), fill=255)
            self.circle(center, size / 2, (20, 31, 49, 255))
        else:
            mask_draw.rounded_rectangle((0, 0, edge - 1, edge - 1), radius=scaled(12), fill=255)
            self.rounded_rect(
                (x - size / 2, y - size / 2, x + size / 2, y + size / 2),
                12,
                (20, 31, 49, 255),
            )
        self.image.paste(stamp, (left, top), ImageChops.multiply(stamp.getchannel("A"), mask))
        if circular:
            self.circle(center, size / 2, None, border, 1.5)
        else:
            self.rounded_rect(
                (x - size / 2, y - size / 2, x + size / 2, y + size / 2),
                12,
                None,
                border,
                1.5,
            )

    def save(self, destination: Path) -> None:
        image = self.image.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
        with tempfile.NamedTemporaryFile(
            prefix=f".{destination.stem}-", suffix=".webp", dir=destination.parent, delete=False
        ) as handle:
            temporary = Path(handle.name)
        try:
            image.save(temporary, "WEBP", quality=84, method=6)
            temporary.replace(destination)
        finally:
            temporary.unlink(missing_ok=True)


def draw_copy(canvas: Canvas, cover: Cover) -> None:
    width = RIGHT_EDGE - RIGHT_X
    canvas.line([(RIGHT_X, 61), (RIGHT_X + 28, 61)], alpha(cover.accent, 255), 3)
    canvas.text((RIGHT_X + 42, 50), cover.eyebrow, 26, alpha(cover.accent, 255), width - 42)
    canvas.text((RIGHT_X, 99), cover.title, 72, WHITE, width, shadow=True)
    for index, line in enumerate(cover.benefit):
        canvas.text((RIGHT_X, 211 + index * 58), line, 44, WHITE, width, shadow=True)

    for index, feature in enumerate(cover.features):
        top = 356 + index * 66
        canvas.rounded_rect(
            (RIGHT_X, top, RIGHT_EDGE, top + 58),
            12,
            alpha(cover.accent, 14),
            alpha(cover.accent, 68),
        )
        canvas.line([(RIGHT_X + 18, top + 19), (RIGHT_X + 18, top + 39)], alpha(cover.accent, 255), 3)
        canvas.text((RIGHT_X + 34, top + 10), feature, 38, WHITE, width - 48)


def draw_archive(canvas: Canvas, cover: Cover, characters: dict[str, Path]) -> None:
    canvas.rounded_rect((48, 568, 616, SAFE_BOTTOM), 18, PANEL, alpha(cover.accent, 85))
    canvas.circle((80, 592), 8, None, alpha(cover.accent, 255), 2)
    canvas.line([(86, 598), (93, 605)], alpha(cover.accent, 255), 2)
    canvas.text((106, 578), "角色检索", 28, alpha(cover.accent, 255))
    for index, character_id in enumerate(CHARACTER_IDS):
        canvas.portrait(characters[character_id], (98 + index * 93, 658), 72, alpha(cover.accent, 150))
    canvas.text((68, 705), "按角色、命座与光锥筛选", 22, MUTED)
    canvas.circle((580, 591), 12, None, alpha(cover.accent, 160))
    canvas.polygon([(577, 584), (577, 598), (587, 591)], alpha(cover.accent, 255))

    canvas.text((RIGHT_X, 578), "四种终局模式", 28, alpha(cover.accent, 255))
    # 右下两列大标签：保持 620–736 安全区，缩略后仍能读清模式名称。
    for index, mode in enumerate(MODES):
        column = index % 2
        row = index // 2
        x = RIGHT_X + column * 288
        top = 620 + row * 58
        canvas.rounded_rect((x, top, x + 272, top + 48), 12, alpha(cover.accent, 17), alpha(cover.accent, 90))
        canvas.text((x + 136, top + 5), mode, 36, WHITE, 248, anchor="mt")


def draw_trend(canvas: Canvas, cover: Cover, monsters: dict[str, Path]) -> None:
    canvas.rounded_rect((48, 568, 616, SAFE_BOTTOM), 18, PANEL, alpha(cover.accent, 85))
    canvas.text((68, 578), "强敌资料", 28, alpha(cover.accent, 255))
    for index, (monster_id, name) in enumerate(MONSTERS):
        center = 122 + index * 140
        canvas.portrait(monsters[monster_id], (center, 654), 76, alpha(cover.accent, 150))
        canvas.text((center, 701), name, 25, WHITE, 128, anchor="mt")

    canvas.rounded_rect((RIGHT_X, 568, RIGHT_EDGE, SAFE_BOTTOM), 18, PANEL, alpha(cover.accent, 85))
    canvas.text((RIGHT_X + 22, 580), "曲线为功能示意", 26, MUTED)
    for y in (630, 668, 706):
        canvas.line([(RIGHT_X + 24, y), (RIGHT_EDGE - 24, y)], (134, 159, 190, 36))
    canvas.line([(RIGHT_X + 24, 620), (RIGHT_X + 24, 718), (RIGHT_EDGE - 24, 718)], (134, 159, 190, 100))
    series = (
        ([(670, 703), (780, 687), (892, 665), (1030, 646), (1180, 623)], cover.accent),
        ([(670, 710), (780, 699), (892, 691), (1030, 677), (1180, 658)], cover.secondary),
    )
    for points, color in series:
        canvas.line(points, alpha(color, 30), 9)
        canvas.line(points, alpha(color, 255), 2.5)
        for point in points:
            canvas.circle(point, 3, alpha(color, 255))


def draw_action(
    canvas: Canvas,
    cover: Cover,
    characters: dict[str, Path],
    monsters: dict[str, Path],
) -> None:
    canvas.rounded_rect((48, 568, 616, SAFE_BOTTOM), 18, PANEL, alpha(cover.secondary, 85))
    canvas.text((68, 578), "行动排轴", 24, alpha(cover.secondary, 255))
    canvas.text((294, 578), "行动提前", 24, alpha(cover.accent, 255))
    positions = (211, 306, 401, 496)
    track_names = ("花火", "红A", "远坂凛", "知更鸟")
    for index, character_id in enumerate(CHARACTER_IDS[:4]):
        y = 620 + index * 32
        canvas.text((76, y - 11), track_names[index], 22, WHITE, 76)
        canvas.line([(150, y), (530, y)], alpha(cover.secondary, 115), 1.5)
        canvas.polygon([(530, y), (522, y - 4), (522, y + 4)], alpha(cover.secondary, 180))
        canvas.portrait(characters[character_id], (positions[index], y), 36, alpha(cover.secondary, 230), circular=True)
    # 行动提前示意位于红A的第二轨道，避免误读成花火自身的轨道变化。
    canvas.circle((430, 652), 14, (13, 28, 45, 100), alpha(cover.accent, 80))
    canvas.line([(414, 646), (242, 646)], alpha(cover.accent, 240), 2.5)
    canvas.polygon([(235, 646), (247, 640), (247, 652)], alpha(cover.accent, 255))
    canvas.portrait(monsters["2024010"], (575, 650), 54, alpha(cover.accent, 180), circular=True)
    canvas.text((575, 689), "敌方", 22, MUTED, 68, anchor="mt")

    canvas.rounded_rect((RIGHT_X, 568, RIGHT_EDGE, SAFE_BOTTOM), 18, PANEL, alpha(cover.secondary, 85))
    canvas.text((RIGHT_X + 22, 586), "战技点", 30, WHITE)
    for index in range(5):
        x, y = 858 + index * 58, 605
        canvas.polygon([(x, y - 10), (x + 10, y), (x, y + 10), (x - 10, y)], alpha(cover.secondary, 230))
    canvas.text((RIGHT_X + 22, 637), "能量", 30, WHITE)
    canvas.rounded_rect((846, 647, 1188, 662), 7, (58, 76, 97, 210))
    canvas.rounded_rect((846, 647, 1076, 662), 7, alpha(cover.secondary, 225))
    canvas.text((RIGHT_X + 22, 696), "按规则假设推演", 26, MUTED)


def monster_path(directory: Path, monster_id: str) -> Path:
    expected = {f"monster_{monster_id}.webp", f"{monster_id}.webp"}
    matches = sorted(path for path in directory.rglob("*") if path.is_file() and path.name.lower() in expected)
    if not matches:
        raise FileNotFoundError(f"缺少怪物参考素材：{directory}/Monster_{monster_id}.webp")
    if len(matches) > 1:
        raise ValueError(f"怪物素材编号 {monster_id} 存在多个文件，请保留一个：{matches}")
    return matches[0]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--input-dir", type=Path, required=True, help="三张无字底图所在目录")
    parser.add_argument("--game-assets", type=Path, required=True, help="真实游戏素材根目录，含 icon/character")
    parser.add_argument("--reference-dir", type=Path, required=True, help="已下载 Monster_<编号>.webp 所在目录")
    parser.add_argument("--output-dir", type=Path, required=True, help="仅在此目录输出合成 WebP")
    parser.add_argument("--font", type=Path, default=DEFAULT_FONT, help="中文字体文件，可覆盖系统默认字体")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    bases = {cover.slug: args.input_dir / f"{cover.slug}-base.png" for cover in COVERS}
    characters = {key: args.game_assets / "icon" / "character" / f"{key}.png" for key in CHARACTER_IDS}
    required = [args.font, *bases.values(), *characters.values()]
    missing = [str(path) for path in required if not path.is_file()]
    if missing:
        raise FileNotFoundError("缺少必要文件：\n" + "\n".join(missing))
    if not args.reference_dir.is_dir():
        raise NotADirectoryError(f"怪物参考目录不存在：{args.reference_dir}")
    monsters = {key: monster_path(args.reference_dir, key) for key, _ in MONSTERS}

    # 所有输入和字体预检通过后才开始写输出，避免素材缺失造成半套文件。
    ImageFont.truetype(str(args.font), scaled(72))
    for path in (*bases.values(), *characters.values(), *monsters.values()):
        with Image.open(path) as image:
            image.verify()
    canvases: list[tuple[Cover, Canvas]] = []
    for cover in COVERS:
        canvas = Canvas(bases[cover.slug], args.font)
        draw_copy(canvas, cover)
        if cover.slug == "hsr-archive":
            draw_archive(canvas, cover, characters)
        elif cover.slug == "hsr-trend":
            draw_trend(canvas, cover, monsters)
        else:
            draw_action(canvas, cover, characters, monsters)
        canvases.append((cover, canvas))

    args.output_dir.mkdir(parents=True, exist_ok=True)
    for cover, canvas in canvases:
        destination = args.output_dir / f"{cover.slug}-project.webp"
        canvas.save(destination)
        print(f"已输出：{destination}（{WIDTH}×{HEIGHT}，{destination.stat().st_size:,} 字节）")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError) as error:
        raise SystemExit(f"合成失败：{error}") from error
