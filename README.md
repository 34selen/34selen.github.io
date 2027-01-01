# se1en 블로그

## 글 쓰기

```bash
nvm use                           # Node 24
npm run new "글 제목" post-name   # src/content/posts/post-name.md 가 생깁니다
npm run dev                       # http://localhost:4321 에서 미리보기
```

글을 다 쓰면 파일 위쪽의 `draft: true` 줄을 지우고 올립니다.

```bash
git add . && git commit -m "새 글" && git push
```

push하면 GitHub Actions가 빌드해서 배포합니다.

- 주소는 파일 이름을 따릅니다. `post-name.md` → `/blog/post-name/`
- 이미지는 `src/assets/posts/post-name/`에 넣고 `![설명](../../assets/posts/post-name/1.png)`로 씁니다.
- 글 맨 위 무늬는 파일 이름으로 만들어집니다. 그림을 쓰려면 `image: ../../assets/posts/post-name/cover.png`를 적습니다.
- 글은 영어가 기본입니다. 한국어판은 `npm run new "글 제목" post-name-ko`로 만듭니다. 영어 글에도 `translation: post-name-ko`를 적으면 서로 연결됩니다. 글 목록에서는 `English / 한국어` 버튼으로 나눠 봅니다.

## 고칠 곳

| 바꿀 것                               | 파일                                               |
| ------------------------------------- | -------------------------------------------------- |
| About Me, 0-day 목록                  | `src/data/profile.ts`                              |
| 블로그 이름, 주소, GitHub 링크, 댓글 | `src/config.ts`                                    |
| 색                                    | `src/styles/global.css` (댓글은 `public/giscus.css`) |
| 프로필 그림                           | `src/assets/avatar.png`, `public/favicon.png` (탭) |

테마는 Louis Escher의 [Spectre](https://github.com/louisescher/spectre)(MIT)를 고쳐 만들었습니다.
