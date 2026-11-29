# mrbonk97.github.io

Next.js로 작성한 포트폴리오입니다. GitHub Pages에서 서버 없이 제공할 수 있도록 정적 HTML, CSS, JavaScript를 빌드합니다.

## 개발 환경

Node.js 24와 `package.json`에 지정한 pnpm 11.20.0을 사용합니다. Node.js 버전은 `.node-version`에서도 확인할 수 있습니다.

```sh
npm install -g pnpm@11.20.0
pnpm install --frozen-lockfile
pnpm dev
```

개발 서버는 `http://localhost:3000`에서 실행됩니다.

## 빌드와 로컬 확인

```sh
pnpm lint
pnpm build
pnpm start
```

`pnpm build`가 생성하는 `out/` 폴더가 배포 결과물입니다. `pnpm start`는 이 폴더를 정적 서버로 제공합니다. 개발 서버와 함께 실행할 때는 `pnpm start --listen 3001`로 포트를 지정할 수 있습니다.

- 각 페이지는 `out/projects/oss/index.html`과 같은 디렉터리 구조로 생성됩니다. 상세 페이지에 직접 접속하거나 새로고침할 수 있습니다.
- 이미지는 정적 파일로 제공하며 Next.js 이미지 최적화 서버를 사용하지 않습니다.
- `out/404.html`은 존재하지 않는 경로에 표시할 페이지입니다.
- `public/.nojekyll`도 출력에 포함되어 브랜치에서 직접 배포할 때 `_next/` 파일이 제외되지 않도록 합니다.
- 이 저장소는 `mrbonk97.github.io` 사용자 사이트이므로 별도의 `basePath`를 설정하지 않습니다.

`pnpm build`에는 Windows에서 발생하는 Next.js 16.4.6의 [정적 내보내기 경로 오류](https://github.com/vercel/next.js/issues/85374)를 보정하는 단계가 포함됩니다. 중첩 폴더로 생성된 페이지 이동용 데이터 파일을 브라우저가 요청하는 파일명으로도 복사합니다. Linux 빌드에서는 이미 올바른 파일명으로 생성되므로 추가 작업이 발생하지 않습니다.

## GitHub Pages 배포

저장소의 **Settings > Pages > Build and deployment > Source**를 **GitHub Actions**로 설정합니다.

[배포 workflow](.github/workflows/nextjs.yml)는 다음과 같이 실행됩니다.

1. `main`으로 보내는 Pull Request에서 의존성 설치, ESLint 검사, 정적 빌드를 검증합니다.
2. `main`에 push하면 같은 검증 후 `out/`을 GitHub Pages에 배포합니다.
3. Actions에서 `Deploy Next.js site to Pages`를 선택하고 `main` 브랜치로 수동 실행할 수도 있습니다. 다른 브랜치의 수동 실행은 빌드 검증만 수행합니다.

로컬에서 직접 빌드해 별도 배포할 때도 `out/`의 내용을 사용합니다. 기본 제공 workflow는 로컬 결과물을 업로드하는 대신 커밋된 소스를 CI에서 다시 빌드합니다.

## GitHub 잔디 데이터

소개 페이지의 GitHub 기여 내역은 빌드 시 API에서 조회해 HTML에 포함합니다. API가 브라우저의 교차 출처 요청을 허용하지 않으므로 방문자의 브라우저에서 직접 요청하지 않습니다.

데이터를 갱신하려면 다시 빌드하고 배포해야 합니다. 소스 변경 없이 갱신하려면 `main` 브랜치에서 배포 workflow를 수동 실행합니다. API가 10초 안에 응답하지 않거나 요청이 실패하면 조회 실패 안내를 포함한 페이지를 생성하며, 다른 페이지의 빌드는 계속 진행합니다.

## 참고

- [Next.js 정적 내보내기](https://nextjs.org/docs/app/guides/static-exports)
- [GitHub Pages 배포 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
