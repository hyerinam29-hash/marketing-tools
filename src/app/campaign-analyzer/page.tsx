"use client";

import { useState } from "react";

interface CampaignData {
  name: string;
  revenue: number;
  cost: number;
}

export default function CampaignAnalyzer() {
  const [campaigns, setCampaigns] = useState<CampaignData[]>([
    { name: "", revenue: 0, cost: 0 },
  ]);
  const [results, setResults] = useState<{
    campaigns: Array<CampaignData & { profit: number; roi: number }>;
    bestCampaign: CampaignData & { profit: number; roi: number } | null;
  } | null>(null);
  const [loadingAI, setLoadingAI] = useState<number | null>(null);

  const addCampaign = () => {
    setCampaigns([...campaigns, { name: "", revenue: 0, cost: 0 }]);
  };

  const updateCampaign = (index: number, field: keyof CampaignData, value: string | number) => {
    const updated = [...campaigns];
    updated[index] = {
      ...updated[index],
      [field]: field === "name" ? value : Number(value),
    };
    setCampaigns(updated);
  };

  const removeCampaign = (index: number) => {
    if (campaigns.length > 1) {
      setCampaigns(campaigns.filter((_, i) => i !== index));
    }
  };

  const estimateWithAI = async (index: number) => {
    const campaign = campaigns[index];
    if (!campaign.name || campaign.name.trim() === "") {
      alert("상품명을 먼저 입력해주세요.");
      return;
    }

    console.log("AI 상품 정보 추정 시작 - 상품명:", campaign.name);
    setLoadingAI(index);

    try {
      const response = await fetch("/api/estimate-product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productName: campaign.name }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "AI 추정 실패");
      }

      const data = await response.json();
      console.log("AI 추정 결과:", data);

      // 추정된 데이터로 업데이트
      const updated = [...campaigns];
      updated[index] = {
        name: data.name || campaign.name,
        revenue: data.revenue || 0,
        cost: data.cost || 0,
      };
      setCampaigns(updated);
    } catch (error) {
      console.error("AI 추정 오류:", error);
      alert(error instanceof Error ? error.message : "AI 추정 중 오류가 발생했습니다.");
    } finally {
      setLoadingAI(null);
    }
  };

  const calculate = () => {
    console.log("계산하기 버튼 클릭 - 캠페인 데이터:", campaigns);
    
    const calculated = campaigns
      .filter((c) => c.name.trim() !== "")
      .map((campaign) => {
        const profit = campaign.revenue - campaign.cost;
        const roi = campaign.cost > 0 ? (profit / campaign.cost) * 100 : 0;
        return {
          ...campaign,
          profit,
          roi,
        };
      });

    if (calculated.length === 0) {
      alert("최소 하나의 상품명을 입력해주세요.");
      return;
    }

    const bestCampaign = calculated.reduce((best, current) =>
      current.profit > best.profit ? current : best
    );

    console.log("계산 결과 - 최고 성과 캠페인:", bestCampaign);

    setResults({
      campaigns: calculated,
      bestCampaign,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">캠페인 성과 분석기</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        여러 마케팅 캠페인의 순이익과 ROI를 계산하고 최적의 성과를 파악하세요.
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">캠페인 정보 입력</h2>
        
        <div className="space-y-4">
          {campaigns.map((campaign, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    상품/캠페인명
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={campaign.name}
                      onChange={(e) => updateCampaign(index, "name", e.target.value)}
                      placeholder="예: A상품"
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                    <button
                      onClick={() => estimateWithAI(index)}
                      disabled={loadingAI === index || !campaign.name.trim()}
                      className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed whitespace-nowrap text-sm"
                      title="AI로 매출과 비용을 자동 추정합니다"
                    >
                      {loadingAI === index ? "AI 분석 중..." : "🤖 AI 추정"}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    매출 (원)
                  </label>
                  <input
                    type="number"
                    value={campaign.revenue || ""}
                    onChange={(e) => updateCampaign(index, "revenue", e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    비용 (원)
                  </label>
                  <input
                    type="number"
                    value={campaign.cost || ""}
                    onChange={(e) => updateCampaign(index, "cost", e.target.value)}
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="flex gap-2">
                  {campaigns.length > 1 && (
                    <button
                      onClick={() => removeCampaign(index)}
                      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors w-full"
                    >
                      삭제
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={addCampaign}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            + 캠페인 추가
          </button>
        </div>

        <button
          onClick={calculate}
          className="mt-6 w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold text-lg"
        >
          계산하기
        </button>
      </div>

      {results && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">결과 해석</h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {results.bestCampaign?.name}
                </span>
                이(가){" "}
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {results.bestCampaign?.profit.toLocaleString()}원
                </span>
                의 순이익(ROI:{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {results.bestCampaign?.roi.toFixed(2)}%
                </span>
                )으로 가장 성과가 좋습니다.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">상세 결과</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-700">
                    <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-left">
                      상품/캠페인명
                    </th>
                    <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                      매출
                    </th>
                    <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                      비용
                    </th>
                    <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                      순이익
                    </th>
                    <th className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                      ROI
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.campaigns.map((campaign, index) => {
                    const isBest = results.bestCampaign?.name === campaign.name;
                    return (
                      <tr
                        key={index}
                        className={`${
                          isBest
                            ? "bg-yellow-100 dark:bg-yellow-900/30 font-semibold"
                            : "bg-white dark:bg-gray-800"
                        } transition-colors`}
                      >
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2">
                          {campaign.name}
                          {isBest && (
                            <span className="ml-2 text-yellow-600 dark:text-yellow-400">
                              ⭐ 최고 성과
                            </span>
                          )}
                        </td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                          {campaign.revenue.toLocaleString()}원
                        </td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                          {campaign.cost.toLocaleString()}원
                        </td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                          {campaign.profit.toLocaleString()}원
                        </td>
                        <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-right">
                          {campaign.roi.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

