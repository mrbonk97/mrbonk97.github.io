import Image from "next/image";

const contributions = [
  {
    name: "Fastify-OAuth2",
    logo: "/icons/fastify.svg",
    items: [
      "X 구 Twitter OAuth 2.0 연동 기능 구현",
      "과거 구현 방식으로 작성된 예제 코드 개선",
    ],
  },
  {
    name: "Solidity Website",
    logo: "/icons/solidity.svg",
    items: ["ESLint 정적 분석으로 React 코드의 미사용 import 식별 및 제거"],
  },
];

export function OpenSourceContribution() {
  return (
    <section className="mt-32">
      <h2 className="text-2xl font-semibold">오픈소스 기여</h2>

      <div className="mt-4 space-y-4">
        {contributions.map(({ name, logo, items }) => (
          <article key={name} className="p-4 lg:p-8 rounded bg-secondary">
            <header className="flex items-center gap-4">
              <div className="p-2 h-16 w-16 shrink-0 rounded-xl bg-background">
                <Image
                  src={logo}
                  alt=""
                  width={512}
                  height={512}
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-lg lg:text-4xl font-bold">{name}</h3>
            </header>
            <ol className="mt-8 pt-4 pl-8 space-y-4 border-t list-decimal marker:text-muted-foreground">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
