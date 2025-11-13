import Link from "next/link";

const tools = [
  {
    name: "캠페인 분석기",
    path: "/campaign-analyzer",
    description: "여러 마케팅 캠페인의 순이익과 ROI를 계산하고 최적의 성과를 파악합니다",
  },
  {
    name: "CRO 계산기",
    path: "/cro-calculator",
    description: "전환율 개선으로 인한 매출 증가액과 추가 전환수를 실시간으로 계산합니다",
  },
  {
    name: "수익성 진단 도구",
    path: "/profitability-analyzer",
    description: "목표 CPA, LTV, LTV:CAC 비율을 3단계로 계산하여 비즈니스 수익성을 진단합니다",
  },
  {
    name: "SEO 분석기",
    path: "/seo-analyzer",
    description: "웹사이트의 SEO 상태를 분석하고 개선 사항을 제안합니다",
  },
  {
    name: "키워드 생성기",
    path: "/keyword-generator",
    description: "콘텐츠에 사용할 키워드를 생성하고 분석합니다",
  },
  {
    name: "소셜 미디어 스케줄러",
    path: "/social-scheduler",
    description: "소셜 미디어 게시물을 예약하고 관리합니다",
  },
  {
    name: "콘텐츠 아이디어",
    path: "/content-ideas",
    description: "새로운 콘텐츠 아이디어를 생성하고 브레인스토밍합니다",
  },
  {
    name: "링크 단축기",
    path: "/link-shortener",
    description: "긴 URL을 짧은 링크로 변환하고 추적합니다",
  },
  {
    name: "메타 태그 생성기",
    path: "/meta-tag-generator",
    description: "SEO를 위한 메타 태그를 생성합니다",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            마케팅 도구 모음
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            다양한 마케팅 도구를 한 곳에서 사용하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.path}
              href={tool.path}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {tool.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
