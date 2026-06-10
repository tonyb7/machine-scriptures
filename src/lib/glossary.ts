import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

const replacementRuleSchema = z.object({
  source: z.string().min(1),
  target: z.string().min(1)
});

export const glossaryEntrySchema = z.object({
  term: z.string().min(1),
  aliases: z.array(z.string()).default([]),
  category: z.string().min(1),
  biblicalSense: z.string().min(1),
  primaryAnalogy: z.string().min(1),
  machineTerms: z.array(z.string()).min(1),
  analogies: z.array(
    z.object({
      label: z.string().min(1),
      text: z.string().min(1)
    })
  ).min(1),
  usage: z.string().min(1),
  avoid: z.array(z.string()).default([]),
  replacementRules: z.array(replacementRuleSchema).default([]),
  examples: z.array(z.string()).default([]),
  related: z.array(z.string()).default([])
});

export const glossarySchema = z.object({
  entries: z.array(glossaryEntrySchema).min(1)
});

export type GlossaryEntry = z.infer<typeof glossaryEntrySchema>;
export type Glossary = z.infer<typeof glossarySchema>;

export function getGlossary(): Glossary {
  const filePath = path.join(process.cwd(), "content/glossary.yaml");
  return glossarySchema.parse(parseYaml(fs.readFileSync(filePath, "utf8")));
}

export function getGlossaryReplacementRules(): Array<{ source: string; target: string }> {
  const rulesBySource = new Map<string, { source: string; target: string }>();

  for (const rule of getGlossary().entries.flatMap((entry) => entry.replacementRules)) {
    if (!rulesBySource.has(rule.source)) {
      rulesBySource.set(rule.source, rule);
    }
  }

  return Array.from(rulesBySource.values()).sort((a, b) => b.source.length - a.source.length);
}
