import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/site-content";
import { BlogArticleTemplate } from "@/components/blog/BlogArticleTemplate";

const post = BLOG_POSTS.find((p) => p.slug === "long-tail-boat-tour-bangkok");

export const metadata: Metadata = {
  title: post ? `${post.metaTitle} - Bangkok by the River` : "Blog - Bangkok by the River",
  description: post?.metaDesc,
};

export default function LongTailBoatTourPostPage() {
  if (!post) notFound();
  return <BlogArticleTemplate post={post} />;
}
