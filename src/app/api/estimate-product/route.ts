import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    console.log("AI 상품 정보 추정 요청 시작");
    
    const { productName } = await request.json();

    if (!productName || productName.trim() === "") {
      return NextResponse.json(
        { error: "상품명이 필요합니다." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY가 환경변수에 설정되지 않았습니다.");
      return NextResponse.json(
        { error: "API 키가 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    console.log("Gemini API 호출 시작 - 상품명:", productName);

    // Gemini API 호출
    const prompt = `다음 상품에 대한 마케팅 캠페인 정보를 추정해주세요. 
상품명: ${productName}

다음 형식의 JSON만 응답해주세요 (설명 없이 JSON만):
{
  "name": "상품명",
  "revenue": 숫자(매출액, 원 단위),
  "cost": 숫자(마케팅 비용, 원 단위)
}

상품의 특성, 시장 규모, 일반적인 마케팅 비용 대비 매출 비율을 고려하여 현실적인 수치를 추정해주세요.
매출과 비용은 한국 원화(KRW) 단위로 제공해주세요.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Gemini API 오류:", errorData);
      return NextResponse.json(
        { error: "AI 서비스 오류가 발생했습니다." },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log("Gemini API 응답 받음");

    // Gemini 응답에서 텍스트 추출
    const responseText =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (!responseText) {
      console.error("Gemini API 응답에 텍스트가 없습니다:", data);
      return NextResponse.json(
        { error: "AI 응답을 처리할 수 없습니다." },
        { status: 500 }
      );
    }

    // JSON 추출 (마크다운 코드 블록 제거)
    let jsonText = responseText.trim();
    if (jsonText.includes("```json")) {
      jsonText = jsonText.split("```json")[1].split("```")[0].trim();
    } else if (jsonText.includes("```")) {
      jsonText = jsonText.split("```")[1].split("```")[0].trim();
    }

    // JSON 파싱
    let productData;
    try {
      productData = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("JSON 파싱 오류:", parseError, "원본 텍스트:", jsonText);
      // JSON 파싱 실패 시 정규식으로 추출 시도
      const nameMatch = jsonText.match(/"name"\s*:\s*"([^"]+)"/);
      const revenueMatch = jsonText.match(/"revenue"\s*:\s*(\d+)/);
      const costMatch = jsonText.match(/"cost"\s*:\s*(\d+)/);

      if (nameMatch && revenueMatch && costMatch) {
        productData = {
          name: nameMatch[1],
          revenue: parseInt(revenueMatch[1]),
          cost: parseInt(costMatch[1]),
        };
      } else {
        throw new Error("JSON 파싱 실패");
      }
    }

    // 데이터 검증
    if (
      !productData.name ||
      typeof productData.revenue !== "number" ||
      typeof productData.cost !== "number"
    ) {
      console.error("유효하지 않은 데이터:", productData);
      return NextResponse.json(
        { error: "AI 응답 형식이 올바르지 않습니다." },
        { status: 500 }
      );
    }

    console.log("AI 상품 정보 추정 완료:", productData);

    return NextResponse.json(productData);
  } catch (error) {
    console.error("API 오류:", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

