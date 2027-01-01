// 사용법: npm run new "글 제목" [주소에-쓸-이름]
import { writeFileSync, existsSync } from "node:fs";

const [title, name] = process.argv.slice(2);
if (!title) {
  console.error('사용법: npm run new "글 제목" [주소에-쓸-이름]');
  process.exit(1);
}
const slug = (name ?? title)
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, "-")
  .replace(/^-|-$/g, "");
const file = `src/content/posts/${slug}.md`;
if (!slug) {
  console.error("주소에 쓸 이름을 영문으로 적어주세요.");
  process.exit(1);
}
if (existsSync(file)) {
  console.error(`이미 있는 글입니다: ${file}`);
  process.exit(1);
}
// 이름이 -ko로 끝나면 한국어판으로 만듭니다.
const original = slug.replace(/-ko$/, "");
const korean = slug.endsWith("-ko")
  ? `lang: ko\n${existsSync(`src/content/posts/${original}.md`) ? `translation: ${original}\n` : ""}`
  : "";
writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: ""
createdAt: ${new Date().toISOString()}
tags: ["AI for Security"]
${korean}draft: true
---

`
);
console.log(`${file} 를 만들었습니다. 다 쓰면 draft: true 줄을 지우세요.`);
