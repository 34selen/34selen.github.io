import { type CollectionEntry, getCollection } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** 최신 글부터. draft 글은 npm run dev에서만 보입니다. */
export async function getPosts() {
	const posts = await getCollection(
		"posts",
		(p) => import.meta.env.DEV || !p.data.draft,
	);
	return posts.sort((a, b) => +b.data.createdAt - +a.data.createdAt);
}

/** 메인과 RSS에는 영어 글만 나옵니다. */
export const getEnglishPosts = async () =>
	(await getPosts()).filter((p) => p.data.lang === "en");

export const postUrl = (id: string) => `/blog/${id}/`;

const format = new Intl.DateTimeFormat("en-US", {
	dateStyle: "medium",
	timeZone: "Asia/Seoul",
});
export const day = (d: Date) => format.format(d);

/** 읽는 시간(분). 영어는 1분에 200단어, 한글은 500자로 셉니다. */
export function minutes(body = "") {
	const text = body.replace(/```[\s\S]*?```/g, "");
	const hangul = text.match(/[가-힣]/g)?.length ?? 0;
	const words = text.match(/[A-Za-z][\w'’-]*/g)?.length ?? 0;
	return Math.max(1, Math.round(hangul / 500 + words / 200));
}
