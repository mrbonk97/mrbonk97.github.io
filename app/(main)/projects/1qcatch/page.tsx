import { Code } from "@/components/Code";
import { ProjectHeader } from "@/components/projects/project-header";
import { ArticleSection } from "@/components/article/article-section";
import { MailPerformance } from "@/components/projects/mail-performance";
import { TechStack } from "@/components/projects/tech-stack";
import { DEV_PROJECTS } from "@/constants/dev-project";
import { Skull } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "악성메일 모의훈련 솔루션 | mrbonk97",
  description:
    "악성메일 모의훈련 솔루션의 프론트엔드 전담 개발 기록. 15,000명 목록에서 체크박스 INP를 5,464ms에서 176ms로 약 96.8% 단축하고, 브라우저 검색과 텍스트 복사 기능을 유지했습니다.",
};

const measurements = [
  { count: 100, before: 40, memoization: 16, virtualization: 16 },
  { count: 1000, before: 176, memoization: 32, virtualization: 16 },
  { count: 5000, before: 862, memoization: 152, virtualization: 16 },
  { count: 10000, before: 2872, memoization: 160, virtualization: 16 },
  { count: 15000, before: 5464, memoization: 176, virtualization: 16 },
];

export default function Page() {
  const project = DEV_PROJECTS.find((item) => item.id === "1qcatch");
  if (!project) notFound();

  return (
    <main className="p-4 lg:p-4 pt-20 lg:pt-20 mx-auto max-w-3xl">
      <ProjectHeader project={project} />

      <ArticleSection title="기술스택">
        <TechStack items={project.stack} />
      </ArticleSection>

      <ArticleSection title="시스템 아키텍처">
        <div className="p-4 lg:p-8 h-64 flex items-center justify-center flex-col gap-4 bg-secondary text-secondary-foreground rounded">
          <Skull className="stroke-muted-foreground" />
          <p className="font-medium text-muted-foreground">비공개</p>
        </div>
      </ArticleSection>

      <ArticleSection title="문제 해결">
        <section>
          <h3 className="text-2xl font-bold">대규모 리스트의 INP 성능 개선</h3>
          <p className="mt-4">
            관리자는 한 목록에서 수천 명의 훈련 대상자를 확인하고 정보를
            수정해야 했습니다. 그런데 대상자가 많아지니 체크박스를 눌러도 체크
            표시가 한참 뒤에 나타났습니다. Chrome DevTools로 측정해 보니
            대상자가 15,000명일 때 체크박스 반응 시간(INP)은 5,464ms였습니다.
          </p>
          <p className="mt-4">
            원인을 살펴보니 한 명의 체크박스만 클릭해도 목록 전체가 다시
            렌더링되고 있었습니다. 이를 개선하기 위해 두 가지 방법을 각각
            적용하고 반응 시간을 비교했습니다.
          </p>

          <dl className="mt-8 space-y-12">
            <div>
              <dt className="font-semibold">메모이제이션</dt>
              <dd className="mt-2">
                <p>
                  각 행에 <Code>React.memo</Code>를 적용하고 이벤트 핸들러는{" "}
                  <Code>useCallback</Code>으로 함수 참조를 유지했습니다. 선택
                  상태가 바뀌지 않은 행의 리렌더링을 줄이면서 전체 목록의 DOM
                  구조를 유지했습니다. 15,000명 기준 INP는 176ms로 줄었습니다.
                </p>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">가상 스크롤</dt>
              <dd className="mt-2">
                <p>
                  TanStack Virtual을 적용해 전체 목록 대신 화면에 보이는 행을
                  중심으로 렌더링했습니다. 렌더링할 행 수를 줄인 결과, 15,000명
                  기준 INP는 16ms로 줄었습니다.
                </p>
              </dd>
            </div>
          </dl>

          <MailPerformance measurements={measurements} />
        </section>

        <section className="mt-16">
          <h3 className="text-2xl font-bold">
            검색과 복사 작업을 유지하기 위해 메모이제이션 채택
          </h3>
          <p className="mt-4">
            15,000명 기준 가상 스크롤의 INP는 16ms로, 메모이제이션의 176ms보다
            낮았습니다. 그러나 관리자는 브라우저의 <kbd>Ctrl+F</kbd>로 대상자를
            검색하고, 여러 행의 텍스트를 선택해 Excel에 붙여넣는 작업을 하고
            있었습니다.
          </p>
          <p className="mt-4">
            가상 스크롤은 화면 밖의 행을 DOM에서 제외하므로 전체 목록에 대한
            브라우저 검색과 연속적인 텍스트 선택이 제한됩니다. 이 작업 방식을
            유지하기 위해 전체 목록의 DOM을 보존하는 메모이제이션을 최종
            채택했습니다.
          </p>
          <p className="mt-4">
            그 결과 15,000명 기준 체크박스 INP를 5,464ms에서 176ms로, 5,288ms
            줄였습니다. 최적화 전 대비 약 96.8% 단축했으며, 관리자의 기존 검색과
            복사 작업도 유지했습니다.
          </p>
        </section>
      </ArticleSection>
      <Link
        href="/projects"
        className="mt-16 inline-block text-muted-foreground underline-offset-4 hover:underline"
      >
        프로젝트 목록
      </Link>
    </main>
  );
}
