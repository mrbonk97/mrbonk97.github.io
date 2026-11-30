import type { Metadata } from "next";
import { ArticleFlow } from "@/components/article/article-flow";
import { ArticleSection } from "@/components/article/article-section";
import { CodeBlock } from "@/components/article/code-block";
import { Code } from "@/components/code";
import { BLOG_POSTS } from "@/constants/blog";
import Image from "next/image";

const post = BLOG_POSTS.find((post) => post.id === "husky-team-workflow")!;

export const metadata: Metadata = {
  title: post.title,
};

export default function HuskyTeamWorkflow() {
  return (
    <main className="p-4 lg:p-8 pt-20 lg:pt-24 mx-auto max-w-3xl">
      <Image
        src={post.banner}
        alt=""
        height={1080}
        width={1080}
        loading="eager"
        fetchPriority="high"
        className="aspect-video object-cover rounded"
      />
      <header className="mt-8">
        <h1 className="text-4xl font-semibold">{post.title}</h1>
      </header>

      <ArticleSection title="Husky란?">
        <p>
          Husky는 Git Hook을 설정하고 관리하는 도구입니다. 커밋 메시지를
          검사하는 commitlint를 연결해, 커밋할 때 팀에서 정한 Git 컨벤션을
          따르도록 설정했습니다.
        </p>
      </ArticleSection>

      <ArticleSection title="Git 컨벤션을 강제한 이유">
        <p>
          커밋 메시지 규칙을 정해 두어도 작성할 때마다 직접 지키도록 맡겨 두면
          형식이 달라질 수 있습니다. 규칙을 문서로 안내하는 데서 끝내지 않고,
          커밋 단계에서 반드시 검사하도록 했습니다.
        </p>
        <p className="mt-4">
          Husky가 <Code>commit-msg</Code> 훅을 실행하면 commitlint가 메시지
          형식을 검사합니다. 규칙에 맞지 않으면 커밋을 중단하고, 메시지를 수정한
          뒤 다시 커밋하도록 구성했습니다.
        </p>
        <ArticleFlow
          title="커밋 메시지 컨벤션 검사 흐름"
          steps={[
            "git commit 실행",
            "Husky의 commit-msg 훅 실행",
            "commitlint로 커밋 메시지 규칙 검사",
            "규칙을 지키면 커밋 완료, 위반하면 커밋 중단",
          ]}
        />
      </ArticleSection>

      <ArticleSection title="설정 방법">
        <dl className="space-y-12">
          <div>
            <dt className="font-semibold">1. 패키지 설치와 초기화</dt>
            <dd className="mt-2">
              <p>
                Git Hook을 관리할 Husky와 커밋 메시지 형식을 검사할
                <Code>commitlint</Code>를 설치합니다.
              </p>
              <CodeBlock
                language="bash"
                code={`pnpm add -D husky \\
  @commitlint/cli \\
  @commitlint/config-conventional

pnpm exec husky init`}
              />
              <p className="mt-4">
                초기화하면 <Code>.husky/pre-commit</Code> 파일이 생성되고,
                <Code>package.json</Code>에 <Code>prepare</Code> 스크립트가
                추가됩니다. 초기화로 생성된 pre-commit 파일은 삭제하고, 커밋
                메시지를 검사할 commit-msg 훅만 구성합니다.
              </p>
              <CodeBlock
                filename="package.json"
                language="json"
                code={`{
  "scripts": {
    "prepare": "husky"
  }
}`}
              />
            </dd>
          </div>

          <div>
            <dt className="font-semibold">2. 커밋 메시지 규칙 설정</dt>
            <dd className="mt-2">
              <p>
                Conventional Commits 형식을 기준으로 변경 유형과 내용을
                기록하도록 했습니다. feat, fix, docs처럼 변경 유형을 앞에 쓰고,
                필요한 경우 auth처럼 변경 범위를 괄호 안에 표시합니다.
              </p>
              <CodeBlock
                language="text"
                code={`feat: 로그인 기능 추가
fix(auth): 토큰 갱신 오류 수정
docs: 설치 방법 추가`}
              />
              <p className="mt-4">
                프로젝트 루트에 설정 파일을 만들고 Conventional Commits 규칙을
                적용합니다.
              </p>
              <CodeBlock
                filename="commitlint.config.mjs"
                language="javascript"
                code={`export default {
  extends: ["@commitlint/config-conventional"],
};`}
              />
            </dd>
          </div>

          <div>
            <dt className="font-semibold">3. commit-msg 훅 연결</dt>
            <dd className="mt-2">
              <p>
                <Code>.husky/commit-msg</Code> 파일을 만들고, Git이 전달하는
                메시지 파일을 commitlint로 검사하도록 설정합니다.
              </p>
              <CodeBlock
                filename=".husky/commit-msg"
                language="bash"
                code={'pnpm exec commitlint --edit "$1"'}
              />
              <p className="mt-4">
                규칙을 따르지 않는 메시지는 커밋 단계에서 차단됩니다.
              </p>
              <CodeBlock
                language="bash"
                code={`# 실패
git commit -m "로그인 기능 추가"

# 성공
git commit -m "feat: 로그인 기능 추가"`}
              />
            </dd>
          </div>
        </dl>
      </ArticleSection>

      <ArticleSection title="설정 후 사용">
        <p>
          평소처럼 변경 파일을 스테이징하고 커밋하면 메시지 검사가 실행됩니다.
          규칙을 위반한 경우 메시지를 수정해야 커밋을 완료할 수 있습니다.
        </p>
        <CodeBlock
          language="bash"
          code={`git add .
git commit -m "feat: 회원가입 기능 추가"`}
        />
      </ArticleSection>

      <ArticleSection title="적용 결과">
        <p>
          팀에서 정한 커밋 메시지 컨벤션을 로컬 커밋 단계의 통과 조건으로
          만들었습니다. 형식을 지키지 않은 메시지는 커밋이 중단되므로, 변경
          유형과 설명을 정해진 규칙에 맞춰 작성하도록 했습니다.
        </p>
      </ArticleSection>
    </main>
  );
}
