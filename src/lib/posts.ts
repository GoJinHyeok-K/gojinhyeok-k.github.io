import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const BLOG = '실무 경험밖에 없는 개발자의 개인 프로젝트 일지';

// 연재 순서대로 정렬한 전체 글
export const getPosts = async (): Promise<Post[]> =>
  (await getCollection('posts')).sort((a, b) => a.data.order - b.data.order);

// 태그와 스크립트를 뺀 글자 수 기준, 1분에 500자
export const readMinutes = (post: Post): number => {
  const text = (post.body ?? '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, '');
  return Math.max(1, Math.round(text.length / 500));
};
