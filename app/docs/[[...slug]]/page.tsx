// File: app/docs/[[...slug]]/page.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\app\docs\[[...slug]]\page.tsx
// MDX page renderer with table of contents
// Powered by skipLogic™ · Edson Technologies

import { source } from "@/lib/source";
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Callout } from "@/components/ui/Callout";
import { StepList, Step } from "@/components/ui/StepList";
import type { Metadata } from "next";

// Custom MDX components available in all docs pages
const mdxComponents = {
  ...defaultMdxComponents,
  Callout,
  StepList,
  Step,
};

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page(props: PageProps) {
  const params = await props.params;
  const page = source.getPage(params.slug);

  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      lastUpdate={page.data.lastModified}
      editOnGithub={{
        owner: "edsontechnologies",
        repo: "loanforge-docs",
        sha: "main",
        path: `content/docs/${page.file.path}`,
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description:
      page.data.description ??
      `${page.data.title} — LoanForge Documentation`,
    openGraph: {
      title: `${page.data.title} — LoanForge Docs`,
      description: page.data.description,
      type: "article",
    },
  };
}
