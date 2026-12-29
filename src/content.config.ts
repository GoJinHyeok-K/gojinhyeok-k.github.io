import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 글 하나 = src/content/posts 의 md 파일 하나. 필수 항목이 빠지면 빌드 실패
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    // 상단 탭 구분. 수익화는 money, 게임은 game
    series: z.enum(['money', 'game']),
    title: z.string(),
    description: z.string(),
    // 같은 탭 안에서의 순서
    order: z.number(),
    // date 는 올린 날, period 는 글이 다루는 시기
    date: z.coerce.date(),
    period: z.string(),
    tags: z.array(z.string()),
    sub: z.array(z.string()),
    cover: z.string(),
    shot: z.string().optional(),
    coverAlt: z.string(),
    og: z.string(),
  }),
});

export const collections = { posts };
