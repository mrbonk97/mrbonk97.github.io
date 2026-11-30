import "./globals.css";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { pretendard } from "@/lib/fonts";
import { CurtainNavigation } from "@/components/curtain-navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://mrbonk97.github.io"),
  title: {
    default: "mrbonk97",
    template: "%s | mrbonk97",
  },
  description: "보안 취약점 점검과 서비스 개발 경험을 기록한 포트폴리오입니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "mrbonk97",
    url: "./",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "mrbonk97 포트폴리오",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={cn(pretendard.variable, pretendard.className)}>
      <body>
        <CurtainNavigation>{children}</CurtainNavigation>
      </body>
    </html>
  );
}
