import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
	loader: glob({ base: "src/content/posts", pattern: "**/*.md" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			createdAt: z.coerce.date(),
			updatedAt: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			draft: z.boolean().default(false),
			/** 글 맨 위 그림. 없으면 파일 이름으로 만든 글자 무늬가 나옵니다. */
			image: image().optional(),
			lang: z.enum(["ko", "en"]).default("en"),
			/** 다른 언어로 쓴 같은 글의 파일 이름 */
			translation: z.string().optional(),
		}),
});

export const collections = { posts };
