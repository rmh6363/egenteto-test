import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "EgenTeto Test 개인정보 및 쿠키 안내",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-md space-y-4 pb-16 text-sm leading-relaxed text-zinc-700">
      <h1 className="text-2xl font-bold text-zinc-900">개인정보처리방침</h1>
      <p className="text-zinc-500">시행일: {new Date().toISOString().slice(0, 10)}</p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-900">1. 총칙</h2>
      <p>
        본 사이트는 재미용 성향 퀴즈를 제공합니다. 서비스 운영을 위해 최소한의 정보를 처리할 수
        있으며, 관련 법령을 준수합니다.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-900">2. 수집하는 정보</h2>
      <p>
        퀴즈 응답과 결과는 기본적으로 이용자 기기 브라우저에서만 처리되며, 별도 회원가입이나
        서버에 성향 결과를 저장하지 않습니다. 다만 호스팅사(Vercel) 및 광고 플랫폼(Google
        AdSense)이 접속 로그·쿠키·기기 정보 등을 자동으로 수집할 수 있습니다.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-900">3. 쿠키 및 광고</h2>
      <p>
        Google AdSense 등 제3자 광고 사업자가 맞춤 광고를 제공하기 위해 쿠키를 사용할 수 있습니다.
        사이트 하단 배너에서 동의 여부를 선택할 수 있으며, 거부 시 맞춤형 광고가 제한될 수
        있습니다. Google 광고 설정은{" "}
        <a
          className="text-violet-700 underline"
          href="https://adssettings.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google 광고 설정
        </a>
        에서 관리할 수 있습니다.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-900">4. 보관 및 파기</h2>
      <p>
        본 퀴즈는 개인을 식별하는 형태로 결과를 서버에 저장하지 않습니다. 쿠키는 브라우저 설정
        또는 배너 선택에 따라 관리됩니다.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-900">5. 문의</h2>
      <p>
        개인정보 관련 문의는 사이트 운영자 이메일(배포 시 기입)로 연락해 주세요. Vercel·Google
        정책은 각 사 정책 페이지를 참고합니다.
      </p>

      <p className="mt-10">
        <Link href="/" className="text-violet-700 underline-offset-2 hover:underline">
          홈으로 돌아가기
        </Link>
      </p>
    </article>
  );
}
