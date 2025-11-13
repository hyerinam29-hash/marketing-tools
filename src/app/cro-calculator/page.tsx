"use client";

import { useState, useEffect } from "react";

interface CalculationResult {
  currentConversions: number;
  improvedConversions: number;
  additionalConversions: number;
  monthlyRevenueIncrease: number;
  yearlyRevenueIncrease: number;
  conversionRateImprovement: number;
}

export default function CROCalculator() {
  const [monthlyVisitors, setMonthlyVisitors] = useState<number>(0);
  const [currentConversionRate, setCurrentConversionRate] = useState<number>(0);
  const [improvedConversionRate, setImprovedConversionRate] = useState<number>(0);
  const [averageOrderValue, setAverageOrderValue] = useState<number>(0);
  const [results, setResults] = useState<CalculationResult | null>(null);

  // 실시간 계산
  useEffect(() => {
    if (
      monthlyVisitors > 0 &&
      currentConversionRate >= 0 &&
      improvedConversionRate >= 0 &&
      averageOrderValue >= 0 &&
      improvedConversionRate >= currentConversionRate
    ) {
      console.log("CRO 계산 시작 - 입력값:", {
        monthlyVisitors,
        currentConversionRate,
        improvedConversionRate,
        averageOrderValue,
      });

      const currentConversions = (monthlyVisitors * currentConversionRate) / 100;
      const improvedConversions = (monthlyVisitors * improvedConversionRate) / 100;
      const additionalConversions = improvedConversions - currentConversions;
      const monthlyRevenueIncrease = additionalConversions * averageOrderValue;
      const yearlyRevenueIncrease = monthlyRevenueIncrease * 12;
      const conversionRateImprovement = improvedConversionRate - currentConversionRate;

      const calculated: CalculationResult = {
        currentConversions: Math.round(currentConversions * 100) / 100,
        improvedConversions: Math.round(improvedConversions * 100) / 100,
        additionalConversions: Math.round(additionalConversions * 100) / 100,
        monthlyRevenueIncrease: Math.round(monthlyRevenueIncrease),
        yearlyRevenueIncrease: Math.round(yearlyRevenueIncrease),
        conversionRateImprovement: Math.round(conversionRateImprovement * 100) / 100,
      };

      console.log("CRO 계산 결과:", calculated);
      setResults(calculated);
    } else {
      setResults(null);
    }
  }, [monthlyVisitors, currentConversionRate, improvedConversionRate, averageOrderValue]);

  const getInterpretation = () => {
    if (!results) return null;

    const improvementPercentage =
      currentConversionRate > 0
        ? ((results.conversionRateImprovement / currentConversionRate) * 100).toFixed(1)
        : "0";

    return {
      improvementPercentage,
      impact: results.monthlyRevenueIncrease > 1000000 ? "높음" : results.monthlyRevenueIncrease > 500000 ? "중간" : "낮음",
      recommendation: results.monthlyRevenueIncrease > 0
        ? "전환율 최적화를 통해 상당한 매출 증가를 기대할 수 있습니다. A/B 테스트를 통해 최적의 전환율을 찾아보세요."
        : "전환율 개선이 필요합니다.",
    };
  };

  const interpretation = getInterpretation();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">CRO 계산기 (전환율 최적화)</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        전환율 개선으로 인한 매출 증가액과 추가 전환수를 실시간으로 계산하세요.
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">입력 정보</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              월간 방문자 수
            </label>
            <input
              type="number"
              value={monthlyVisitors || ""}
              onChange={(e) => setMonthlyVisitors(Number(e.target.value) || 0)}
              placeholder="예: 10000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              한 달 동안 웹사이트를 방문한 총 방문자 수
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              현재 전환율 (%)
            </label>
            <input
              type="number"
              value={currentConversionRate || ""}
              onChange={(e) => setCurrentConversionRate(Number(e.target.value) || 0)}
              placeholder="예: 2.5"
              min="0"
              max="100"
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              현재 방문자 중 전환(구매, 가입 등)을 완료한 비율
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              개선된 전환율 (%)
            </label>
            <input
              type="number"
              value={improvedConversionRate || ""}
              onChange={(e) => setImprovedConversionRate(Number(e.target.value) || 0)}
              placeholder="예: 3.5"
              min="0"
              max="100"
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              최적화 후 예상되는 전환율 (현재 전환율보다 높아야 함)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              평균 주문 금액 (원)
            </label>
            <input
              type="number"
              value={averageOrderValue || ""}
              onChange={(e) => setAverageOrderValue(Number(e.target.value) || 0)}
              placeholder="예: 50000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              한 번의 전환(구매)당 평균 매출액
            </p>
          </div>
        </div>

        {improvedConversionRate < currentConversionRate && (
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              ⚠️ 개선된 전환율은 현재 전환율보다 높아야 합니다.
            </p>
          </div>
        )}
      </div>

      {results && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">계산 결과</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">현재 전환수</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {results.currentConversions.toLocaleString()}건
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">개선된 전환수</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {results.improvedConversions.toLocaleString()}건
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">추가 확보 전환수</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  +{results.additionalConversions.toLocaleString()}건
                </p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">월간 매출 증가액</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  +{results.monthlyRevenueIncrease.toLocaleString()}원
                </p>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">연간 매출 증가액</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  +{results.yearlyRevenueIncrease.toLocaleString()}원
                </p>
              </div>
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">전환율 개선폭</p>
                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  +{results.conversionRateImprovement.toFixed(2)}%p
                </p>
              </div>
            </div>
          </div>

          {interpretation && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">결과 해석</h2>
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    📊 전환율 개선 효과
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    전환율이 <span className="font-bold text-blue-600 dark:text-blue-400">
                      {currentConversionRate}%
                    </span>에서{" "}
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {improvedConversionRate}%
                    </span>
                    로 개선되면,{" "}
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {interpretation.improvementPercentage}%
                    </span>
                    의 성장을 의미합니다.
                  </p>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    💰 매출 증가 예상
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    월간 <span className="font-bold text-green-600 dark:text-green-400">
                      {results.monthlyRevenueIncrease.toLocaleString()}원
                    </span>
                    , 연간{" "}
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {results.yearlyRevenueIncrease.toLocaleString()}원
                    </span>
                    의 추가 매출을 기대할 수 있습니다. 이는{" "}
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {results.additionalConversions.toLocaleString()}건
                    </span>
                    의 추가 전환으로부터 발생합니다.
                  </p>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    🎯 비즈니스 임팩트
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    예상 매출 증가 규모: <span className="font-bold text-purple-600 dark:text-purple-400">
                      {interpretation.impact}
                    </span>
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {interpretation.recommendation}
                  </p>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    💡 다음 단계 제안
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      A/B 테스트를 통해 랜딩 페이지, CTA 버튼, 폼 디자인 등을 최적화하세요
                    </li>
                    <li>
                      사용자 행동 분석 도구를 활용해 전환 장벽을 파악하세요
                    </li>
                    <li>
                      페이지 로딩 속도 개선, 모바일 최적화 등 기술적 개선을 고려하세요
                    </li>
                    <li>
                      고객 피드백을 수집하고 개선점을 반영하세요
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {!results && monthlyVisitors > 0 && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow p-6">
          <p className="text-gray-600 dark:text-gray-400 text-center">
            모든 값을 입력하면 실시간으로 계산 결과가 표시됩니다.
          </p>
        </div>
      )}
    </div>
  );
}

