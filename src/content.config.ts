import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 글 하나 = src/content/posts 의 md 파일 하나. 필수 항목이 빠지면 빌드 실패
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    date: z.coerce.date(),
    sub: z.array(z.string()),
    cover: z.string(),
    coverAlt: z.string(),
    og: z.string(),
  }),
});

export const collections = { posts };
