import type { APIRoute } from "astro";
import { site } from "@/config";
import { renderOgImage } from "@/utils/ogImage";
import { getPosts } from "@/utils/posts";

export async function getStaticPaths() {
	const posts = await getPosts();
	return [
		{ params: { name: "site" }, props: { title: site.description } },
		...posts.map((p) => ({ params: { name: p.id }, props: { title: p.data.title } })),
	];
}

export const GET: APIRoute = ({ props }) => renderOgImage(props.title, site.title);
