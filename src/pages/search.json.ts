import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('posts', ({ data }) => data.published);
  return Response.json(Object.fromEntries(posts.map(post => [
    post.slug, post.body.toLowerCase(),
  ])));
}
