import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-violet-200/60 bg-white/80 py-6 text-center text-xs text-zinc-600">
      <div className="mx-auto flex max-w-md flex-col gap-2 px-4">
        <p>
          본 서비스는 재미용 성향 퀴즈이며 의학·심리·상담을 대체하지 않습니다.
        </p>
        <nav className="flex justify-center gap-4">
          <Link className="text-violet-700 underline-offset-2 hover:underline" href="/privacy">
            개인정보처리방침
          </Link>
          <Link className="text-violet-700 underline-offset-2 hover:underline" href="/">
            홈
          </Link>
        </nav>
        <p className="text-zinc-400">© {new Date().getFullYear()} EgenTeto Test</p>
      </div>
    </footer>
  );
}
