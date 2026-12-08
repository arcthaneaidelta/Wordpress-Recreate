import React from "react";
import Link from "next/link";
import type { BlogPost } from "@/data/site-content";

export function BlogPostCard({ post }: { post: BlogPost }) {
  const href = `/${post.slug}`;

  return (
    <article className="flex flex-col">
      <Link
        href={href}
        className="block w-full aspect-[3/2] rounded-[14px] overflow-hidden bg-[#F7F7F7] mb-4"
      >
        <img
          src={post.featuredImage}
          alt={post.featuredAlt || post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03] block"
        />
      </Link>

      <div className="mb-2">
        <Link
          href="/category/bangkok"
          className="inline-block px-3 py-1 rounded-full bg-[#E6F7F4] text-[#01AA90] text-[13px] font-semibold leading-none hover:bg-[#01AA90] hover:text-white transition-colors"
        >
          {post.category}
        </Link>
      </div>

      <h3 className="text-[20px] font-bold leading-[1.35] text-[#121212] m-0 mb-2">
        <Link href={href} className="text-[#121212] hover:text-[#F5A31E] transition-colors">
          {post.title}
        </Link>
      </h3>

      <div className="text-[13px] font-medium text-[#AAAFB6] mb-2">{post.dateShort}</div>

      <p className="text-[15px] font-medium leading-[1.5] text-[#4F5E71] m-0">
        {post.excerpt}
      </p>
    </article>
  );
}
