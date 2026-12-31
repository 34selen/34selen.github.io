import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori from "satori";
import sharp from "sharp";

// 한글이 깨지지 않도록 Pretendard를 직접 읽어 씁니다.
const require = createRequire(import.meta.url);
const font = (weight: string) =>
	readFile(
		require.resolve(`pretendard/dist/web/static/woff/Pretendard-${weight}.woff`)
	);

const box = (style: object, children: unknown) => ({
	key: null,
	type: "div",
	props: { style: { display: "flex", ...style }, children },
});

/** 링크를 공유할 때 보이는 1200x630 이미지를 만듭니다. */
export async function renderOgImage(title: string, footer: string) {
	const [regular, bold] = await Promise.all([font("Regular"), font("Bold")]);
	const svg = await satori(
		box(
			{
				width: "100%",
				height: "100%",
				boxSizing: "border-box",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: 72,
				background: "#0b0b0b",
				color: "#ededed",
				fontFamily: "Pretendard",
			},
			[
				box(
					{
						fontSize: 64,
						fontWeight: 700,
						lineHeight: 1.25,
						wordBreak: "keep-all",
					},
					title
				),
				box({ alignItems: "center", fontSize: 32 }, [
					box(
						{ width: 28, height: 28, marginRight: 18, background: "#34d17a" },
						""
					),
					footer,
				]),
			]
		),
		{
			width: 1200,
			height: 630,
			embedFont: true,
			fonts: [
				{ name: "Pretendard", data: regular, weight: 400, style: "normal" },
				{ name: "Pretendard", data: bold, weight: 700, style: "normal" },
			],
		}
	);
	const png = await sharp(Buffer.from(svg)).png().toBuffer();
	return new Response(new Uint8Array(png), {
		headers: { "Content-Type": "image/png" },
	});
}
