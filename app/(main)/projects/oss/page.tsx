import { Code } from "@/components/code";
import { ProjectHeader } from "@/components/projects/project-header";
import { ArticleSection } from "@/components/article/article-section";
import { TechStack } from "@/components/projects/tech-stack";
import { DEV_PROJECTS } from "@/constants/dev-project";
import architecture from "@/public/projects/oss/oss-아키텍처.png";
import diagnosisFlow from "@/public/projects/oss/취약점진단flow.png";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "오픈소스 취약점 관리 서비스",
};

export default function Page() {
  const project = DEV_PROJECTS.find((item) => item.id === "oss");
  if (!project) notFound();

  return (
    <main className="p-4 lg:p-4 pt-20 lg:pt-20 mx-auto max-w-3xl">
      <ProjectHeader project={project} />

      <article>
        <ArticleSection title="기술스택">
          <TechStack items={project.stack} />
        </ArticleSection>

        <ArticleSection title="프로젝트 배경">
          <p>
            새로운 취약점이 공개될 때마다 금융 서비스 담당 팀에 오픈소스 사용
            현황과 패치 여부를 요청하고, 회신을 수작업으로 취합해야 했습니다.
            서비스별 의존성과 버전 정보가 흩어져 있어 취약점의 영향 범위를
            파악하는 데 시간이 걸렸습니다.
          </p>
          <p className="mt-4">
            이를 해결하기 위해 SBOM(소프트웨어 구성요소 목록)을 기반으로
            오픈소스 패키지와 버전을 관리하고, 취약점 진단 결과와 패치 현황을
            한곳에서 확인하는 서비스를 개발했습니다. OSV에서 수집한 취약점
            정보가 바뀌면 관련 프로젝트를 재진단하고, 챗봇으로 취약점 정보를
            검색할 수 있도록 구성했습니다.
          </p>
          <p className="mt-4">
            기존 오픈소스 관리 솔루션을 자체 서비스로 대체할 수 있는지 검토한
            사내 CoP 프로젝트로, 취약점 데이터 수집과 SBOM 기반 매칭, 서버 API
            개발을 담당했습니다.
          </p>
        </ArticleSection>

        <ArticleSection title="담당 역할">
          <dl className="space-y-12">
            <div>
              <dt className="font-semibold">OSV 취약점 데이터 수집</dt>
              <dd className="mt-2">
                <p>
                  Node.js에서 OSV API를 주기적으로 호출하고, 패키지와 생태계,
                  영향 버전 정보를 매칭에 사용할 수 있도록 정규화해 PostgreSQL에
                  저장했습니다.
                </p>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">SBOM 업로드와 구성요소 관리</dt>
              <dd className="mt-2">
                <p>
                  CycloneDX와 SPDX 형식의 SBOM 업로드를 지원하고, 파일에 포함된
                  패키지와 버전 정보를 추출해 취약점 진단으로 연결했습니다.
                </p>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">비동기 진단과 공통 매칭 로직</dt>
              <dd className="mt-2">
                <p>
                  DB 작업 큐를 조회하는 Spring Boot 워커를 구현했습니다. 신규
                  SBOM 진단과 취약점 변경에 따른 재진단에서 공통 매칭 로직을
                  사용해 패키지별 취약 여부를 판정하도록 구성했습니다.
                </p>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">서버 REST API 개발</dt>
              <dd className="mt-2">
                <p>
                  SBOM 등록과 관리, 취약점 진단 결과 조회에 필요한 REST API를
                  개발했습니다.
                </p>
              </dd>
            </div>
          </dl>
        </ArticleSection>

        <ArticleSection title="시스템 아키텍처">
          <p>
            서비스는 AWS EC2에서 Docker Compose로 실행하며, NGINX가 사용자
            요청을 Next.js 화면과 Spring Boot API로 전달합니다. PostgreSQL은
            업무와 취약점 데이터를 저장하고, Python 기반 AI 서비스는 Bedrock과
            연동해 취약점 정보 수집과 요약, 챗봇 검색을 지원합니다.
          </p>
          <p className="mt-4">
            이 가운데 담당한 백엔드는 OSV 데이터 수집부터 SBOM 진단까지의 처리
            흐름입니다. Node.js가 취약점 정보를 정규화해 저장하고 재진단 작업을
            등록하면, Spring Boot 워커가 DB 작업 큐에서 작업을 가져와 실제 취약
            여부를 판정합니다.
          </p>

          <figure className="mt-8">
            <div className="p-4 overflow-hidden rounded border">
              <a
                href={architecture.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-custom-200"
              >
                <Image
                  src={architecture}
                  alt="AWS EC2의 NGINX, Next.js, Spring Boot, Python AI 서비스와 PostgreSQL, 외부 Bedrock 및 취약점 정보 서비스, 배포와 모니터링 시스템의 연결 구조"
                  className="h-auto w-full"
                />
                <span className="sr-only">
                  아키텍처 원본 이미지 보기 (새 탭)
                </span>
              </a>
            </div>
            <figcaption className="mt-2 text-center font-medium text-muted-foreground">
              [오픈소스 취약점 관리 서비스 아키텍처]
            </figcaption>
          </figure>
        </ArticleSection>

        <ArticleSection title="문제 해결">
          <section>
            <h3 className="text-2xl font-bold">
              변경된 취약점과 관련된 SBOM만 재진단
            </h3>
            <p className="mt-4">
              초기에는 취약점이 등록될 때마다 전체 SBOM을 재진단했습니다. SBOM이
              늘어나면서 변경과 무관한 프로젝트까지 반복해서 검사하는 작업이
              병목이 됐습니다. 변경된 취약점과 관련된 패키지를 먼저 찾고, 해당
              패키지를 사용하는 프로젝트의 최신 SBOM만 재진단하도록 범위를
              줄였습니다.
            </p>

            <dl className="mt-8 space-y-12">
              <div>
                <dt className="font-semibold">
                  변경된 취약점의 영향 패키지 선별
                </dt>
                <dd className="mt-2">
                  <p>
                    DB에 저장한 마지막 동기화 시간을 기준으로 신규 등록되거나
                    수정된 취약점을 조회하고, 해당 취약점의 영향 패키지를
                    선별했습니다. 이 단계에서는 실제 취약 여부를 판정하지 않고
                    재진단이 필요한 후보를 찾습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  최신 SBOM 조회와 작업 등록을 단일 SQL로 처리
                </dt>
                <dd className="mt-2">
                  <p>
                    Window Function으로 프로젝트별 최신 SBOM을 추출하고, 영향
                    패키지를 포함하는 SBOM을 재진단 대상으로 선택했습니다. 대상
                    조회부터 DB 작업 큐 등록까지 단일 SQL로 처리해
                    애플리케이션과 DB 사이의 왕복 호출을 줄였습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  대상 선별과 취약 여부 판정 분리
                </dt>
                <dd className="mt-2">
                  <p>
                    Spring Boot 워커는 5초마다 DB 작업 큐를 확인하고, 대기 중인
                    작업이 있으면 해당 SBOM을 진단합니다. SQL은 재진단 대상을
                    고르고, 워커는 공통 매칭 로직으로 설치 버전과 취약 범위를
                    비교하도록 책임을 나눴습니다.
                  </p>
                </dd>
              </div>
            </dl>

            <figure className="mt-8">
              <div className="p-4 overflow-hidden rounded border">
                <a
                  href={diagnosisFlow.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto block max-w-lg rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-custom-200"
                >
                  <Image
                    src={diagnosisFlow}
                    alt="Node.js가 15분마다 최대 1,000건의 OSV 데이터를 수집하고 정규화와 DB 저장, 관련 최신 SBOM 선별, 작업 큐 등록을 거치면 Spring Boot 워커가 5초마다 작업을 확인해 해당 프로젝트를 재진단하는 흐름"
                    className="h-auto w-full"
                  />
                  <span className="sr-only">
                    진단 흐름 원본 이미지 보기 (새 탭)
                  </span>
                </a>
              </div>
              <figcaption className="mt-2 text-center font-medium text-muted-foreground">
                [취약점 데이터 수집부터 프로젝트 재진단까지]
              </figcaption>
            </figure>
          </section>

          <section className="mt-16">
            <h3 className="text-2xl font-bold">
              대량 변경에도 이어서 처리할 수 있는 취약점 수집
            </h3>
            <p className="mt-4">
              처음에는 1시간마다 변경된 취약점을 모두 수집해 DB에
              Upsert했습니다. 업데이트가 몰리면 주어진 시간 안에 처리를 끝내지
              못해 작업이 중단됐습니다. 동시 요청을 5개로 늘렸지만, 11월 5일
              하루에 1,503,182건이 집중된 상황에서는 병렬 처리만으로 해결하기
              어려웠습니다.
            </p>

            <dl className="mt-8 space-y-12">
              <div>
                <dt className="font-semibold">
                  15분마다 최대 1,000건으로 분할
                </dt>
                <dd className="mt-2">
                  <p>
                    수집 주기를 1시간에서 15분으로 줄이고, 회차당 처리량을 최대
                    1,000건으로 제한했습니다. 유입량에 따라 한 번의 작업이 계속
                    길어지는 대신, 남은 데이터를 여러 회차에 나눠 처리하도록
                    바꿨습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  마지막 처리 위치를 저장해 수집 재개
                </dt>
                <dd className="mt-2">
                  <p>
                    마지막 동기화 시간만 사용하던 방식에서{" "}
                    <Code>modified_id</Code>와 수정 시간을 함께 저장하는
                    방식으로 변경했습니다. 다음 회차는 저장된 위치를 기준으로
                    이어서 수집하도록 구현했습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  실제 변경량을 기준으로 수집 규모 결정
                </dt>
                <dd className="mt-2">
                  <p>
                    90일간의 데이터를 분석했을 때, 11월 5일의 대량 변경을 제외한
                    하루 평균은 8,797건이었습니다. 평상시 변경량과 특정 날짜의
                    집중 유입을 구분하고, 일시적인 대량 변경은 처리 위치를
                    유지하며 여러 회차에 걸쳐 수집하도록 설계했습니다.
                  </p>
                </dd>
              </div>
            </dl>

            <figure className="mt-8">
              <div className="p-4 overflow-x-auto rounded border">
                <table className="w-full text-right tabular-nums">
                  <thead className="border-b">
                    <tr>
                      <th
                        scope="col"
                        className="py-4 pr-4 text-left font-medium"
                      >
                        등록 건수
                      </th>
                      <th scope="col" className="py-4 pr-4 font-medium">
                        11월 5일 포함
                      </th>
                      <th scope="col" className="py-4 font-medium">
                        11월 5일 제외
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      ["전체", "2,302,328", "799,146"],
                      ["하루 평균", "25,581", "8,797"],
                      ["하루 최대", "1,503,182", "98,571"],
                    ].map(([label, included, excluded]) => (
                      <tr key={label}>
                        <th
                          scope="row"
                          className="py-4 pr-4 text-left font-medium"
                        >
                          {label}
                        </th>
                        <td className="py-4 pr-4">{included}</td>
                        <td className="py-4">{excluded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-2 text-center font-medium text-muted-foreground">
                [90일간 취약점 데이터 등록량 비교]
              </figcaption>
            </figure>
          </section>

          <section className="mt-16">
            <h3 className="text-2xl font-bold">
              패키지 식별과 생태계별 규칙을 반영한 버전 매칭
            </h3>
            <p className="mt-4">
              실제 패키지 버전에는 사전 릴리스 표기와 배포판의 패키징 정보가
              섞여 있습니다. 예를 들어 nginx의{" "}
              <Code>2:1.26.3-16.el10_3.1.alma.2</Code> 같은 버전은 단순한
              문자열이나 숫자 비교만으로 취약 여부를 판단하기 어렵습니다.
            </p>
            <p className="mt-4">
              수집한 OSV 데이터를 분석해 일반적인 버전 규칙을 따르지 않는
              패키지와 표기 패턴을 선별했습니다. Codex를 활용해 생태계와
              패키지별 버전 규칙을 조사하고, 패키지 식별 정보와 비교 규칙을 함께
              매칭 로직에 반영했습니다.
            </p>

            <dl className="mt-8 space-y-12">
              <div>
                <dt className="font-semibold">
                  취약 버전 목록과 정확히 일치하는지 확인
                </dt>
                <dd className="mt-2">
                  <p>
                    생태계와 패키지가 일치하고 SBOM의 설치 버전이 취약 버전
                    목록에 명시되어 있으면, 추가적인 버전 순서 비교 없이
                    취약으로 판정했습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  기본 버전으로 순서가 정해지는 경우 비교
                </dt>
                <dd className="mt-2">
                  <p>
                    <Code>2.2.1-next.rc-1 &lt; 2.2.2</Code>처럼 기본 버전만으로
                    취약 범위 경계와의 순서가 정해지면, 사전 릴리스 식별자의
                    세부 규칙을 해석하지 않고 범위 조건을 평가했습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  생태계와 패키지별 비교 규칙 적용
                </dt>
                <dd className="mt-2">
                  <p>
                    기본 버전만으로 순서를 결정할 수 없으면, 해당 생태계와
                    패키지의 사전 릴리스 및 버전 비교 규칙을 적용해 취약 범위에
                    포함되는지 판정했습니다.
                  </p>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">
                  근거가 부족한 버전은 판단 불가로 분류
                </dt>
                <dd className="mt-2">
                  <p>
                    확보한 비교 규칙으로도 취약 여부를 결정할 수 없으면 별도의
                    판단 불가 상태로 처리했습니다. 비교에 실패한 버전을 정상으로
                    간주하지 않고, 담당자가 직접 확인할 수 있도록 했습니다.
                  </p>
                </dd>
              </div>
            </dl>
          </section>
        </ArticleSection>

        <ArticleSection title="회고">
          <p>
            실제 운영 도입으로 이어지지는 않았지만, 취약점 데이터 수집부터 SBOM
            진단과 결과 조회까지 연결되는 백엔드를 구현했습니다. 전체 데이터를
            반복 처리하던 방식을 관련 프로젝트의 최신 SBOM 중심으로 바꾸고, DB
            작업 큐를 이용해 대상 선별과 실제 진단을 분리했습니다.
          </p>
          <p className="mt-4">
            수집은 한 번에 얼마나 많이 처리하는지뿐 아니라 중단된 위치에서
            이어갈 수 있는지가 중요했습니다. 또한 버전 표기를 하나의 규칙으로
            단순화하기보다, 생태계별 차이를 반영하고 판정할 수 없는 경우를
            명시적으로 구분하는 기준을 세웠습니다.
          </p>
        </ArticleSection>
      </article>
      <Link
        href="/projects"
        className="mt-16 inline-block text-muted-foreground underline-offset-4 hover:underline"
      >
        프로젝트 목록
      </Link>
    </main>
  );
}
