"use client";

import { useState, useEffect } from "react";

interface Step1Result {
  targetCPA: number;
  profitMargin: number;
  profitMarginPercent: number;
}

interface Step2Result {
  ltv: number;
  totalRevenue: number;
}

interface Step3Result {
  ratio: number;
  status: "건강함" | "주의" | "위험";
  statusColor: string;
  recommendation: string;
}

export default function ProfitabilityAnalyzer() {
  // 1단계: 목표 CPA 계산기
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [costPrice, setCostPrice] = useState<number>(0);
  const [step1Result, setStep1Result] = useState<Step1Result | null>(null);

  // 2단계: LTV 계산기
  const [orderAmount, setOrderAmount] = useState<number>(0);
  const [purchaseFrequency, setPurchaseFrequency] = useState<number>(0);
  const [step2Result, setStep2Result] = useState<Step2Result | null>(null);

  // 3단계: LTV:CAC 비율 계산기
  const [ltv, setLtv] = useState<number>(0);
  const [cac, setCac] = useState<number>(0);
  const [step3Result, setStep3Result] = useState<Step3Result | null>(null);

  // 1단계 계산: 목표 CPA
  useEffect(() => {
    if (sellingPrice > 0 && costPrice >= 0 && sellingPrice >= costPrice) {
      console.log("1단계 계산 시작 - 판매가:", sellingPrice, "원가:", costPrice);

      const profitMargin = sellingPrice - costPrice;
      const profitMarginPercent = (profitMargin / sellingPrice) * 100;
      const targetCPA = profitMargin; // 목표 CPA는 순이익과 동일 (또는 목표 마진율 적용 가능)

      setStep1Result({
        targetCPA: Math.round(targetCPA),
        profitMargin: Math.round(profitMargin),
        profitMarginPercent: Math.round(profitMarginPercent * 100) / 100,
      });
    } else {
      setStep1Result(null);
    }
  }, [sellingPrice, costPrice]);

  // 2단계 계산: LTV
  useEffect(() => {
    if (orderAmount > 0 && purchaseFrequency > 0) {
      console.log("2단계 계산 시작 - 주문액:", orderAmount, "구매 빈도:", purchaseFrequency);

      const ltv = orderAmount * purchaseFrequency;

      setStep2Result({
        ltv: Math.round(ltv),
        totalRevenue: Math.round(ltv),
      });
    } else {
      setStep2Result(null);
    }
  }, [orderAmount, purchaseFrequency]);

  // 3단계 계산: LTV:CAC 비율
  useEffect(() => {
    if (ltv > 0 && cac > 0) {
      console.log("3단계 계산 시작 - LTV:", ltv, "CAC:", cac);

      const ratio = ltv / cac;
      let status: "건강함" | "주의" | "위험";
      let statusColor: string;
      let recommendation: string;

      if (ratio >= 3) {
        status = "건강함";
        statusColor = "green";
        recommendation =
          "매우 건강한 비율입니다. 마케팅 예산을 확대하여 더 많은 고객을 획득할 수 있습니다.";
      } else if (ratio >= 1.5) {
        status = "주의";
        statusColor = "yellow";
        recommendation =
          "주의가 필요한 수준입니다. CAC를 낮추거나 LTV를 높이는 전략을 고려해보세요.";
      } else {
        status = "위험";
        statusColor = "red";
        recommendation =
          "위험한 수준입니다. 즉시 마케팅 전략을 재검토하고 CAC를 줄이거나 LTV를 높이는 조치가 필요합니다.";
      }

      setStep3Result({
        ratio: Math.round(ratio * 100) / 100,
        status,
        statusColor,
        recommendation,
      });
    } else {
      setStep3Result(null);
    }
  }, [ltv, cac]);

  // 2단계 결과가 있으면 자동으로 3단계 LTV에 반영
  useEffect(() => {
    if (step2Result && step2Result.ltv > 0) {
      setLtv(step2Result.ltv);
    }
  }, [step2Result]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">비즈니스 수익성 진단 도구</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        3단계로 구성된 진단 도구로 비즈니스 수익성을 체계적으로 분석하세요.
      </p>

      {/* 1단계: 목표 CPA 계산기 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex items-center mb-4">
          <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
            1
          </div>
          <h2 className="text-xl font-semibold">목표 CPA 계산기</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
          판매가와 원가를 기반으로 1회 전환당 최대 광고비를 계산합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              판매가 (원)
            </label>
            <input
              type="number"
              value={sellingPrice || ""}
              onChange={(e) => setSellingPrice(Number(e.target.value) || 0)}
              placeholder="예: 50000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              상품 또는 서비스의 판매 가격
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              원가 (원)
            </label>
            <input
              type="number"
              value={costPrice || ""}
              onChange={(e) => setCostPrice(Number(e.target.value) || 0)}
              placeholder="예: 30000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              상품 또는 서비스의 원가 (제조비용, 인건비 등)
            </p>
          </div>
        </div>

        {sellingPrice < costPrice && (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded">
            <p className="text-sm text-red-800 dark:text-red-200">
              ⚠️ 판매가는 원가보다 높아야 합니다.
            </p>
          </div>
        )}

        {step1Result && (
          <div className="mt-6 space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">계산 결과</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">목표 CPA</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {step1Result.targetCPA.toLocaleString()}원
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    1회 전환당 최대 광고비
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">순이익</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {step1Result.profitMargin.toLocaleString()}원
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    판매가 - 원가
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">이익률</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {step1Result.profitMarginPercent.toFixed(2)}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    순이익 / 판매가 × 100
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">💡 해석</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                고객 1명을 획득하는 데 드는 광고비가{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {step1Result.targetCPA.toLocaleString()}원
                </span>
                이하로 유지해야 수익성이 보장됩니다. 이 금액을 초과하면 손실이 발생합니다.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2단계: LTV 계산기 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex items-center mb-4">
          <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
            2
          </div>
          <h2 className="text-xl font-semibold">LTV 계산기 (고객 생애 가치)</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
          주문액과 구매 빈도를 기반으로 고객 생애 가치를 계산합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              평균 주문액 (원)
            </label>
            <input
              type="number"
              value={orderAmount || ""}
              onChange={(e) => setOrderAmount(Number(e.target.value) || 0)}
              placeholder="예: 50000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              고객이 한 번 주문할 때 평균적으로 지출하는 금액
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              평균 구매 빈도 (회)
            </label>
            <input
              type="number"
              value={purchaseFrequency || ""}
              onChange={(e) => setPurchaseFrequency(Number(e.target.value) || 0)}
              placeholder="예: 5"
              min="0"
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              고객이 평균적으로 몇 번 구매하는지 (예: 5회)
            </p>
          </div>
        </div>

        {step2Result && (
          <div className="mt-6 space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">계산 결과</h3>
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">고객 생애 가치 (LTV)</p>
                <p className="text-4xl font-bold text-green-600 dark:text-green-400">
                  {step2Result.ltv.toLocaleString()}원
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  평균 주문액 × 평균 구매 빈도
                </p>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">💡 해석</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                한 명의 고객이 평생 동안 기업에 가져다주는 총 매출액은{" "}
                <span className="font-bold text-green-600 dark:text-green-400">
                  {step2Result.ltv.toLocaleString()}원
                </span>
                입니다. 이 값이 높을수록 고객의 가치가 높습니다.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3단계: LTV:CAC 비율 계산기 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex items-center mb-4">
          <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
            3
          </div>
          <h2 className="text-xl font-semibold">LTV:CAC 비율 계산기</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
          LTV와 CAC를 입력받아 마케팅 건전성을 최종 판정합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              LTV (고객 생애 가치) (원)
            </label>
            <input
              type="number"
              value={ltv || ""}
              onChange={(e) => setLtv(Number(e.target.value) || 0)}
              placeholder="2단계 결과가 자동 입력됩니다"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              고객 생애 가치 (2단계에서 자동 입력되거나 수동 입력 가능)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              CAC (고객 획득 비용) (원)
            </label>
            <input
              type="number"
              value={cac || ""}
              onChange={(e) => setCac(Number(e.target.value) || 0)}
              placeholder="예: 10000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              고객 1명을 획득하는 데 드는 총 마케팅 비용
            </p>
          </div>
        </div>

        {step3Result && (
          <div className="mt-6 space-y-4">
            <div
              className={`p-4 rounded-lg border ${
                step3Result.statusColor === "green"
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                  : step3Result.statusColor === "yellow"
                  ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
                  : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
              }`}
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">최종 판정</h3>
              <div className="text-center mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">LTV:CAC 비율</p>
                <p
                  className={`text-4xl font-bold ${
                    step3Result.statusColor === "green"
                      ? "text-green-600 dark:text-green-400"
                      : step3Result.statusColor === "yellow"
                      ? "text-yellow-600 dark:text-yellow-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {step3Result.ratio.toFixed(2)}:1
                </p>
                <p
                  className={`mt-2 text-lg font-semibold ${
                    step3Result.statusColor === "green"
                      ? "text-green-600 dark:text-green-400"
                      : step3Result.statusColor === "yellow"
                      ? "text-yellow-600 dark:text-yellow-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  상태: {step3Result.status}
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {step3Result.recommendation}
                </p>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">📊 비율 해석 가이드</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-semibold text-green-600 dark:text-green-400">3:1 이상</span>
                  : 매우 건강함 - 마케팅 예산 확대 권장
                </li>
                <li>
                  <span className="font-semibold text-yellow-600 dark:text-yellow-400">1.5:1 ~ 3:1</span>
                  : 주의 필요 - CAC 절감 또는 LTV 향상 전략 필요
                </li>
                <li>
                  <span className="font-semibold text-red-600 dark:text-red-400">1.5:1 미만</span>
                  : 위험 - 즉시 마케팅 전략 재검토 필요
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* 전체 요약 */}
      {step1Result && step2Result && step3Result && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg shadow p-6 border border-blue-200 dark:border-blue-800">
          <h2 className="text-xl font-semibold mb-4">📋 전체 진단 요약</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">목표 CPA</p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {step1Result.targetCPA.toLocaleString()}원
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">고객 생애 가치 (LTV)</p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400">
                {step2Result.ltv.toLocaleString()}원
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">마케팅 건전성</p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                {step3Result.ratio.toFixed(2)}:1 ({step3Result.status})
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

