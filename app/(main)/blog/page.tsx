import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogHeader from "@/components/blog/blog-header";
import { BLOG_POSTS } from "@/constants/blog";

export const metadata: Metadata = {
  title: "블로그",
};

export default function Blog() {
  return (
    <main className="min-h-svh p-4 lg:p-8 pt-20 lg:pt-24 mx-auto max-w-7xl">
      <BlogHeader />
      <section className="mt-16">
        <h2 className="pb-4 text-2xl font-semibold border-b">작성한 글</h2>
        <ul className="mt-8 grid lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`} className="group block">
                <Image
                  src={post.banner}
                  alt={post.bannerAlt}
                  loading="eager"
                  className="h-auto w-full rounded"
                />
                <h3 className="mt-4 text-2xl font-semibold group-hover:underline">
                  {post.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
