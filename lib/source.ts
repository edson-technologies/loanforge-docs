// File: lib/source.ts
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\lib\source.ts
// Content source loader for Fumadocs
// Powered by skipLogic™ · Edson Technologies

import { docs, meta } from "@/.source";
import { loader } from "fumadocs-core/source";
import { createMDXSource } from "fumadocs-mdx";

export const source = loader({
  baseUrl: "/docs",
  source: createMDXSource(docs, meta),
});
