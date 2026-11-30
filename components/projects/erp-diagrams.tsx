import Image from "next/image";
import surveyPolicyFlowchart from "@/public/projects/erp/survey-policy-flowchart-v2.png";

export function SurveyPolicyDiagram() {
  return (
    <figure className="mt-8">
      <div className="p-4 overflow-hidden rounded border">
        <Image
          src={surveyPolicyFlowchart}
          alt="SQL JOIN으로 30개 입력 조합의 상태를 조회합니다. 비대상 15개는 접근을 차단하고, 대상자 중 제출 완료 5개는 결과 조회만 허용합니다. 나머지는 생성과 예약, 종료에서 각 2개씩 접근을 제한하고, 일시정지 2개는 안내와 답변 보존만 허용합니다. 진행 상태에서는 미응답 1개는 신규 응답, 작성 중 1개는 이어서 작성을 허용합니다. 저장과 제출 요청 시 최신 상태를 재조회해 허용되면 반영하고 아니면 변경을 거부합니다."
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 text-center font-medium text-muted-foreground">
        [30개 조합을 처리하는 전체 권한 판단 흐름]
      </figcaption>
    </figure>
  );
}
