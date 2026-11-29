import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectScreenshots } from "@/components/projects/project-screenshots";
import { ArticleSection } from "@/components/article/article-section";
import { TechStack } from "@/components/projects/tech-stack";
import { DEV_PROJECTS } from "@/constants/dev-project";
import uploadSequence from "@/public/projects/litedrive/file-upload-sequence.png";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "LiteDrive | mrbonk97",
  description:
    "경량 파일 공유 서비스 LiteDrive의 풀스택 개발 기록. Cloudflare Worker에서 파일 용량을 스트리밍으로 검사해 10MB 초과 시 업로드를 중단하고, 1회성 토큰으로 요청을 인증했습니다.",
};

const screenshots = [
  {
    file: "litedrive_01.png",
    alt: "서비스 소개와 회원가입, 로그인 버튼을 보여주는 LiteDrive 메인 화면",
  },
  {
    file: "litedrive_02.png",
    alt: "폴더 경로와 파일별 작성자, 등록일, 용량, 공유 상태를 보여주는 LiteDrive 파일 목록 화면",
  },
  {
    file: "litedrive_03.png",
    alt: "남은 저장 공간, 파일과 폴더 수, 공유 파일 수와 최근 활동을 보여주는 LiteDrive 대시보드",
  },
  {
    file: "litedrive_04.png",
    alt: "공유 코드에 해당하는 파일 정보와 다운로드 버튼을 보여주는 LiteDrive 다운로드 화면",
  },
];

export default function Page() {
  const project = DEV_PROJECTS.find((item) => item.id === "litedrive");
  if (!project) notFound();

  return (
    <main className="p-4 lg:p-4 pt-20 lg:pt-20 mx-auto max-w-3xl">
      <ProjectHeader
        project={project}
        links={[
          { label: "서비스 보기", href: "https://www.litedrive.app" },
          { label: "GitHub", href: "https://github.com/mrbonk97/litedrive" },
        ]}
      />

      <article>
        <ArticleSection title="스크린샷">
          <ProjectScreenshots
            projectId={project.id}
            screenshots={screenshots}
            width={2560}
            height={1600}
          />
        </ArticleSection>

        <ArticleSection title="기술스택">
          <TechStack items={project.stack} />
        </ArticleSection>

        <ArticleSection title="주요 기능">
          <ul className="pl-4 list-disc space-y-2">
            <li>파일 업로드, 다운로드, 공유</li>
            <li>폴더 조작과 계층 구조 표현</li>
          </ul>
        </ArticleSection>

        <ArticleSection title="문제 해결">
          <h3 className="text-2xl font-bold">
            서버 부하 없이 R2 업로드의 용량 제한 우회 차단
          </h3>
          <p className="mt-4">
            LiteDrive는 서버의 트래픽 비용을 줄이기 위해 클라이언트가 Presigned
            URL로 Cloudflare R2에 파일을 직접 업로드하도록 설계했습니다. 이
            구조에는 보안상 허점이 있었습니다. 서버는 업로드 권한을 발급해도
            실제로 몇 바이트가 전송되는지 확인할 수 없었습니다. 결국 파일당
            10MB라는 제한을 우회할 수 있었고, 대용량 파일이 반복해서 올라오면
            그만큼 저장 비용도 늘어날 수 있었습니다.
          </p>
          <p className="mt-4">
            서버가 파일을 직접 받아 크기를 검사하는 방법도 있었지만, 그러면 모든
            업로드가 서버의 대역폭과 연결을 점유합니다. 업로드가 몰릴 때 파일
            목록 조회나 공유 요청까지 느려질 수 있어, 크기를 검사하는 위치를
            Cloudflare Worker로 옮겼습니다.
          </p>
          <p className="mt-4">
            서버는 공유 키로 일회용 업로드 토큰을 발급하고, Worker는 토큰을
            검증한 뒤 파일을 스트림으로 받아 R2로 전달합니다. 이때 Worker가
            실제로 읽은 바이트를 누적해 10MB를 넘는 순간 전송을 끊습니다. 덕분에
            초과 파일이 저장되기 전에 차단하면서도, 애플리케이션 서버는 파일
            본문을 한 바이트도 중계하지 않습니다.
          </p>

          <figure className="mt-8">
            <div className="p-4 overflow-hidden rounded border">
              <Image
                src={uploadSequence}
                alt="사용자가 앱 서버에서 토큰을 발급받아 파일과 함께 Worker에 전송하면, Worker가 토큰을 검증하고 R2에 스트리밍 저장한 뒤 DB에 결과를 기록하는 흐름"
                sizes="(min-width: 768px) 702px, calc(100vw - 66px)"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2 text-center font-medium text-muted-foreground">
              [파일 업로드 시퀀스]
            </figcaption>
          </figure>
        </ArticleSection>
      </article>

      <Link
        href="/projects"
        className="mt-16 inline-block underline-offset-4 text-muted-foreground hover:underline"
      >
        프로젝트 목록
      </Link>
    </main>
  );
}
