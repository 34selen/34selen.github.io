// 페이지 이름을 화면 가득 옅게 깔고, 그중 몇 글자를 천천히 켰다 끕니다. (Spectre의 배경)
const WIDTH = 17;
const HEIGHT = 35;
const [base, glow] = document.querySelectorAll<HTMLCanvasElement>(".bg canvas");
const text = `${base.dataset.text}_`;
const rgb = getComputedStyle(document.documentElement).getPropertyValue("--primary-rgb");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

type Letter = { x: number; y: number; start: number; life: number };
let letters: Letter[] = [];
let width = 0;
let height = 0;

function pick(start: number): Letter {
	return {
		x: Math.floor((Math.random() * width) / WIDTH),
		y: Math.floor((Math.random() * height) / HEIGHT),
		start,
		life: 4000 + Math.random() * 8000,
	};
}

function prepare(canvas: HTMLCanvasElement, font: string) {
	const ratio = Math.min(devicePixelRatio, 2);
	canvas.width = width * ratio;
	canvas.height = height * ratio;
	const ctx = canvas.getContext("2d")!;
	ctx.scale(ratio, ratio);
	ctx.font = font;
	ctx.textBaseline = "top";
	return ctx;
}

let ctx: CanvasRenderingContext2D | undefined;

function setup() {
	width = innerWidth;
	height = innerHeight;
	const back = prepare(base, '28px "Geist Mono"');
	back.fillStyle = "rgb(255 255 255 / 0.025)";
	const line = text.repeat(Math.ceil(width / WIDTH / text.length));
	for (let y = 0; y < height; y += HEIGHT) {
		[...line].forEach((c, i) => back.fillText(c, i * WIDTH, y));
	}
	ctx = prepare(glow, 'bold 28px "Geist Mono"');
	ctx.shadowBlur = 16 * Math.min(devicePixelRatio, 2);
	const now = performance.now();
	letters = Array.from({ length: Math.round((height / HEIGHT) * 0.8) }, () => {
		const l = pick(now);
		l.start -= Math.random() * l.life;
		return l;
	});
	draw(now);
}

function draw(now: number) {
	if (!ctx) return;
	ctx.clearRect(0, 0, width, height);
	for (const [i, l] of letters.entries()) {
		const age = (now - l.start) / l.life;
		if (age >= 1) {
			letters[i] = pick(now);
			continue;
		}
		const color = `rgb(${rgb} / ${Math.sin(age * Math.PI).toFixed(3)})`;
		ctx.fillStyle = color;
		ctx.shadowColor = color;
		ctx.fillText(text[l.x % text.length], l.x * WIDTH, l.y * HEIGHT);
	}
}

let last = 0;
function loop(now: number) {
	// 천천히 변하는 그림이라 1초에 30번이면 충분합니다.
	if (now - last > 32) {
		last = now;
		draw(now);
	}
	requestAnimationFrame(loop);
}

document.fonts.load('bold 28px "Geist Mono"').then(() => {
	setup();
	if (!still) requestAnimationFrame(loop);
});
addEventListener("resize", () => {
	// 휴대폰에서 주소창이 접힐 때마다 다시 그리지 않게 합니다.
	if (ctx && (innerWidth !== width || innerHeight - height > 150)) setup();
});
