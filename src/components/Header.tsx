import Link from "next/link";

const marketingTools = [
  { name: "홈", path: "/" },
  { name: "캠페인 분석기", path: "/campaign-analyzer" },
  { name: "CRO 계산기", path: "/cro-calculator" },
  { name: "수익성 진단", path: "/profitability-analyzer" },
  { name: "SEO 분석기", path: "/seo-analyzer" },
  { name: "키워드 생성기", path: "/keyword-generator" },
  { name: "소셜 미디어 스케줄러", path: "/social-scheduler" },
  { name: "콘텐츠 아이디어", path: "/content-ideas" },
  { name: "링크 단축기", path: "/link-shortener" },
  { name: "메타 태그 생성기", path: "/meta-tag-generator" },
];

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
              마케팅 도구
            </Link>
          </div>
          <div className="flex items-center space-x-1 overflow-x-auto">
            {marketingTools.map((tool) => (
              <Link
                key={tool.path}
                href={tool.path}
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors whitespace-nowrap"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

