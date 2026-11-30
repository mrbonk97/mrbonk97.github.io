import type { Metadata } from "next";
import Image from "next/image";
import { ArticleFlow } from "@/components/article/article-flow";
import { ArticleSection } from "@/components/article/article-section";
import { CodeBlock } from "@/components/article/code-block";
import { Code } from "@/components/code";
import { BLOG_POSTS } from "@/constants/blog";

const post = BLOG_POSTS.find(
  (post) => post.id === "presigned-url-upload-risk",
)!;

export const metadata: Metadata = {
  title: post.title,
};

const uploadCode = `interface Env {
  R2: R2Bucket;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;

// 인증과 업로드 토큰 선점을 완료한 뒤 호출하는 저장 단계
async function storeUpload(request: Request, env: Env) {
  if (request.method !== "PUT" || !request.body) {
    return new Response("invalid request", { status: 400 });
  }

  const rawLength = request.headers.get("content-length");

  if (rawLength === null) {
    return new Response("content length required", { status: 411 });
  }

  const length = Number(rawLength);
  if (!/^\\d+$/.test(rawLength) ||
      !Number.isSafeInteger(length) || length <= 0) {
    return new Response("invalid content length", { status: 400 });
  }

  if (length > MAX_FILE_SIZE) {
    return new Response("file too large", { status: 413 });
  }

  const key = \`pending/\${crypto.randomUUID()}\`;
  await putFixedLengthBody(env.R2, key, request.body, length);

  return Response.json({ key });
}`;

const streamCode = `async function putFixedLengthBody(
  r2: R2Bucket,
  key: string,
  body: ReadableStream<Uint8Array>,
  length: number,
) {
  const { readable, writable } = new FixedLengthStream(length);
  const controller = new AbortController();
  const writing = body.pipeTo(writable, {
    signal: controller.signal,
  });
  const storing = Promise.resolve().then(() => r2.put(key, readable));

  try {
    await Promise.all([writing, storing]);
  } catch (error) {
    controller.abort(error);
    await Promise.allSettled([writing, storing]);
    await r2.delete(key);
    throw error;
  }
}`;

export default function PresignedUrlUploadRisk() {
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

      <ArticleSection title="R2 직접 업로드의 용량 제한 우회">
        <p>
          Cloudflare R2에 파일을 저장할 때, 애플리케이션 서버의 트래픽을 줄이기
          위해 Presigned PUT URL로 직접 업로드하는 구조를 사용했습니다. 서버는
          업로드 권한을 발급하고, 파일 본문은 클라이언트에서 R2로 전송합니다.
        </p>
        <p className="mt-4">
          이때 문제는{" "}
          <strong>서비스가 정한 파일당 최대 용량을 강제하지 못한다는 점</strong>
          이었습니다. 클라이언트에서 크기를 검사하거나 URL 발급 요청에 담긴
          크기만 확인해도, 실제로 R2에 전송되는 본문까지 검증하는 것은 아닙니다.
          발급받은 URL로 직접 요청하면 화면의 용량 검사를 우회할 수 있었습니다.
        </p>
        <p className="mt-4">
          S3의 POST 정책에는 업로드 크기의 상한과 하한을 지정하는{" "}
          <a
            href="https://docs.aws.amazon.com/AmazonS3/latest/developerguide/sigv4-HTTPPOSTConstructPolicy.html"
            className="text-custom-100 hover:underline"
          >
            content-length-range 조건
          </a>
          이 있습니다. 하지만{" "}
          <a
            href="https://developers.cloudflare.com/r2/api/s3/presigned-urls/#supported-operations"
            className="text-custom-100 hover:underline"
          >
            R2는 이 POST 업로드를 지원하지 않습니다
          </a>
          . 따라서 해당 정책을 그대로 적용할 수 없으며, 사용 중인 Presigned PUT
          방식에는 실제 전송량을 제한할 별도의 검증 경로가 필요했습니다.
        </p>
        <ArticleFlow
          title="기존 R2 직접 업로드에서 빠진 용량 검증"
          steps={[
            "애플리케이션 서버가 Presigned PUT URL 발급",
            "클라이언트가 R2로 파일 직접 전송",
            "서비스의 파일당 최대 용량을 검사하는 단계 없음",
            "제한을 초과한 파일도 R2에 저장 가능",
          ]}
        />
      </ArticleSection>

      <ArticleSection title="보안 관점에서 본 가용성 위험">
        <p>
          용량 제한을 우회한 대용량 파일이 반복해서 올라오면 저장량과 쓰기 요청
          비용이 늘어납니다. 서비스에 할당한 자원과 운영 예산을 소모해 정상적인
          업로드를 계속 제공하기 어려워질 수 있으므로, 가용성 관점의 보안 문제로
          다뤘습니다.
        </p>
        <dl className="mt-8 space-y-12">
          <div>
            <dt className="font-semibold">
              저장 후 삭제로는 자원 소모를 막기 어려움
            </dt>
            <dd className="mt-2">
              <p>
                업로드를 마친 뒤 크기를 확인해 삭제하더라도 R2의 쓰기 작업은
                이미 발생합니다. 같은 요청이 반복되면 검증과 정리 작업도 계속
                늘어나므로, 초과 파일의 저장이 완료되기 전에 전송을 끊어야
                했습니다.
              </p>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">
              앱 서버 중계는 다른 요청에도 영향을 줌
            </dt>
            <dd className="mt-2">
              <p>
                파일을 앱 서버로 받아 검사하면 업로드가 서버의 대역폭과 연결을
                점유합니다. 큰 파일을 보내는 요청이 몰릴 때 목록 조회와 공유
                같은 다른 기능까지 느려질 수 있어, 검증은 Cloudflare Worker에서
                수행하도록 했습니다.
              </p>
            </dd>
          </div>
        </dl>
      </ArticleSection>

      <ArticleSection title="Worker에서 실제 업로드 용량 제한">
        <p>
          업로드 경로를 클라이언트에서 Worker를 거쳐 R2로 이어지도록
          변경했습니다. 앱 서버는 토큰을 발급하고, Worker가 토큰과 본문 길이를
          검증하며 파일을 전달합니다. 앱 서버는 파일 본문을 중계하지 않습니다.
        </p>
        <h3 className="mt-8 text-2xl font-bold">
          선언한 크기로 초과 요청 먼저 차단
        </h3>
        <p className="mt-4">
          <Code>Content-Length</Code>가 최대 용량을 넘으면 413 응답으로
          거절합니다. 길이가 없거나 유효하지 않은 요청도 저장을 시작하지
          않습니다. 아래 예시는 파일당 10MiB를 상한으로 두며, 인증과 업로드 토큰
          선점을 마친 뒤 호출하는 저장 단계입니다.
        </p>
        <CodeBlock code={uploadCode} language="typescript" />

        <h3 className="mt-16 text-2xl font-bold">
          실제 전송된 바이트까지 검증
        </h3>
        <p className="mt-4">
          헤더를 확인한 뒤에는 <Code>FixedLengthStream</Code>으로 실제 본문이
          선언한 길이와 일치하는지 검증합니다. 선언한 길이를 이미 상한 이하로
          제한했으므로, 더 큰 본문을 보내면 스트림이 실패하고 R2 저장도 완료되지
          않습니다. 본문이 선언한 길이보다 짧아도 실패합니다.
        </p>
        <p className="mt-4">
          R2의 <Code>put</Code>은 길이를 알 수 있는 스트림을 요구합니다.
          FixedLengthStream으로 이 조건을 충족하면서 파일 전체를 메모리에 모으지
          않고 전달합니다. 본문 전달과 R2 저장이 모두 끝나야 성공으로 처리하며,
          실패하면 전송을 중단하고 해당 객체를 정리합니다.
        </p>
        <CodeBlock code={streamCode} language="typescript" />
      </ArticleSection>

      <ArticleSection title="반복 업로드와 미완료 객체 관리">
        <p>
          파일당 용량 제한만으로는 작은 파일을 반복해서 보내는 요청까지 막을 수
          없습니다. 사용자별 누적 용량, 요청 횟수와 동시 업로드 수에도 별도
          제한이 필요합니다. 일회용 토큰으로 같은 업로드 권한을 재사용하는
          요청도 제어합니다.
        </p>
        <p className="mt-4">
          파일은 비공개 R2의 pending 경로에 저장하고, 저장과 메타데이터 기록이
          끝나면 DB 상태를 success로 변경합니다. 호출부는 검증 실패나 저장
          오류를 failed로 기록합니다. 오래된 미완료 객체와 즉시 삭제하지 못한
          객체는 정리 작업에서 제거해 불필요한 저장량이 쌓이지 않도록 합니다.
        </p>
        <ArticleFlow
          title="R2 업로드의 용량 제한과 완료 처리"
          steps={[
            "업로드 토큰 발급",
            "Worker에서 소유자와 만료 시간 검증",
            "토큰을 uploading 상태로 선점",
            "용량 상한과 실제 본문 길이를 확인하며 R2에 저장",
            "파일 메타데이터 기록",
            "DB 상태를 success 또는 failed로 변경",
          ]}
        />
      </ArticleSection>

      <ArticleSection title="용량 제한으로 보호한 가용성">
        <p>
          서비스가 정한 용량 상한을 Worker에서 실제 전송량에 적용하도록
          변경했습니다. 초과 파일의 저장을 막고, 앱 서버가 업로드 본문을
          중계하며 대역폭과 연결을 소모하지 않도록 했습니다. 정상적인 업로드와
          다른 서비스 요청을 계속 처리할 수 있도록 자원 소모를 제한한 것이
          핵심입니다.
        </p>
        <figure className="mt-8">
          <div className="p-4 overflow-x-auto rounded border">
            <table className="w-full text-left">
              <thead className="bg-secondary">
                <tr>
                  <th scope="col" className="p-4 border-r border-b">
                    기존 R2 직접 업로드
                  </th>
                  <th scope="col" className="p-4 border-b">
                    Worker 검증 후 R2 업로드
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-r border-b">
                    서비스의 파일당 용량 상한을 강제하지 못함
                  </td>
                  <td className="p-4 border-b">
                    헤더와 실제 전송량을 확인해 초과 파일 차단
                  </td>
                </tr>
                <tr>
                  <td className="p-4 border-r border-b">
                    URL이 유효한 동안 반복 업로드 가능
                  </td>
                  <td className="p-4 border-b">
                    일회용 토큰을 선점해 중복 저장 요청 차단
                  </td>
                </tr>
                <tr>
                  <td className="p-4 border-r">앱 서버의 파일 중계 없음</td>
                  <td className="p-4">앱 서버의 파일 중계 없이 용량 검증</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figcaption className="mt-2 text-center font-medium text-muted-foreground">
            [R2 업로드의 용량 제한 적용 전후]
          </figcaption>
        </figure>
      </ArticleSection>
    </main>
  );
}
