// 블로그 이름, 주소, 링크, 댓글 설정입니다.
export const site = {
	/** 블로그 이름. 메뉴 왼쪽, 브라우저 탭, 공유 이미지에 나옵니다. */
	title: "se1en's blog",
	/** 닉네임. 프로필과 배경 글자에 나옵니다. */
	name: "se1en",
	url: "https://34selen.github.io",
	description: "se1en's security blog on finding vulnerabilities with AI",
	github: "https://github.com/34selen",
	x: "https://x.com/se1en3434",
};

type Giscus = {
	repo: string;
	repoId: string;
	category: string;
	categoryId: string;
};

// https://giscus.app 에서 나온 값 네 개를 넣으면 글 아래에 댓글이 생깁니다.
// 예: { repo: "34selen/34selen.github.io", repoId: "R_...", category: "Announcements", categoryId: "DIC_..." }
export const giscus = null as Giscus | null;
