import rss from "@astrojs/rss";
import { site } from "@/config";
import { getEnglishPosts, postUrl } from "@/utils/posts";

export async function GET() {
	const posts = await getEnglishPosts();
	return rss({
		title: site.title,
		description: site.description,
		site: site.url,
		items: posts.map(({ id, data }) => ({
			title: data.title,
			description: data.description,
			pubDate: data.createdAt,
			link: postUrl(id),
		})),
	});
}
