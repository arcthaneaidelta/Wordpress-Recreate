import React from "react";
import type { BlogPost } from "@/data/site-content";
import { BLOG_POSTS } from "@/data/site-content";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BlogShareWidget } from "@/components/blog/BlogShareWidget";
import { BlogPostCard } from "@/components/blog/BlogPostCard";

export function BlogArticleTemplate({ post }: { post: BlogPost }) {
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <main className="bg-white pb-20">
      {/* Breadcrumb */}
      <section className="pt-[36px] pb-3">
        <div className="site-container max-w-[960px]">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: post.category, href: "/category/bangkok" },
              { label: post.title },
            ]}
          />
        </div>
      </section>

      {/* Post Title + Meta + Share */}
      <section className="pb-6">
        <div className="site-container max-w-[960px]">
          <h1 className="text-[30px] md:text-[40px] font-bold leading-[1.2] text-[#121212] mt-0 mb-5">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E8EDF1]">
            <div className="flex flex-wrap items-center gap-3 text-[14px] font-medium text-[#4F5E71]">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#F2F4F4] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/uploads/2023/10/logo-bangkokbytheriver-1.png"
                    alt={post.author}
                    className="w-6 h-6 object-contain"
                  />
                </span>
                <span className="font-semibold text-[#121212]">{post.author}</span>
              </div>
              <span className="text-[#AAAFB6]">•</span>
              <span>{post.dateFull}</span>
              <span className="text-[#AAAFB6]">•</span>
              <span>{post.readingTime}</span>
            </div>

            <BlogShareWidget slug={post.slug} title={post.title} />
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-8">
        <div className="site-container max-w-[960px]">
          <div className="w-full rounded-[16px] overflow-hidden bg-[#F7F7F7]">
            <img
              src={post.featuredImage}
              alt={post.featuredAlt || post.title}
              className="w-full h-auto object-cover block"
            />
          </div>
        </div>
      </section>

      {/* Full Article Body */}
      <article className="pb-12">
        <div className="site-container max-w-[960px]">
          <div
            className="article-rich-content"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>

      {/* Related Stories */}
      {relatedPosts.length > 0 && (
        <section className="pt-10 border-t border-[#E8EDF1]">
          <div className="site-container max-w-[960px]">
            <h2 className="text-[28px] font-bold leading-[1.3] text-[#121212] mt-0 mb-6">
              Related stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <BlogPostCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
