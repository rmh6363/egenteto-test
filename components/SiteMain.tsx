import { SiteFooter } from "./SiteFooter";

export function SiteMain({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-violet-50 via-white to-fuchsia-50/40 text-zinc-900">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pt-6 pb-32">{children}</main>
      <SiteFooter />
    </div>
  );
}
