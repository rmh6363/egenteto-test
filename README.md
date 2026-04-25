This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

로컬 **루트 폴더명**은 `egenteto-test`이며, `package.json`의 `name`(`egenteto-test`)과 맞춰 두었습니다. (이전에 `mbti`로 쓰던 경우 Cursor에서 이 폴더를 다시 열면 됩니다.)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

1. GitHub 등에 저장소를 푸시한 뒤 [Vercel](https://vercel.com/new)에서 해당 저장소를 Import합니다.
2. 프로젝트 **Environment Variables**에 `.env.example`을 참고해 값을 넣습니다.
   - `NEXT_PUBLIC_SITE_URL`: 배포된 사이트 URL (예: `https://your-app.vercel.app`)
   - `NEXT_PUBLIC_ADSENSE_CLIENT`, `NEXT_PUBLIC_ADSENSE_SLOT_INLINE`: AdSense 사용 시에만 설정합니다. 없으면 광고 UI는 렌더되지 않습니다.
3. 배포가 끝나면 `https://<도메인>/ads.txt`가 공개되는지 확인하고, AdSense 대시보드 안내에 맞게 [`public/ads.txt`](public/ads.txt) 내용을 채웁니다.
4. 사이트를 AdSense에 등록하고 소유권 검증·콘텐츠 정책을 진행합니다.

로컬 실행은 `npm run dev` 후 [http://localhost:3000](http://localhost:3000) 입니다.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
