// 읽고 있는 제목을 목차에서 표시합니다.
const toc = document.querySelector<HTMLDetailsElement>(".toc");
if (toc) {
	const links = [...toc.querySelectorAll<HTMLAnchorElement>("a")];
	const headings = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))!);

	const mark = () => {
		let now = headings.findLastIndex((h) => h.getBoundingClientRect().top < 120);
		if (innerHeight + scrollY >= document.body.scrollHeight - 2) now = headings.length - 1;
		links.forEach((a, i) => {
			if (i !== now) return a.removeAttribute("aria-current");
			if (a.hasAttribute("aria-current")) return;
			a.setAttribute("aria-current", "true");
			// 목차가 화면보다 길 때 표시한 줄이 보이게 합니다.
			const list = toc.parentElement!;
			if (list.scrollHeight > list.clientHeight) list.scrollTop = a.offsetTop - list.clientHeight / 2;
		});
	};
	addEventListener("scroll", mark, { passive: true });
	mark();
}
