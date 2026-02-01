import type {PostInterface} from "./PostInterface.ts";

const fetchPost = async (path) => {
  const data = await fetch(path);
  return await data.text();
}

const fetchPostList = async () => {
  const data = await fetch("/posts.json");
  return await data.json();
}


const postLoader = async ({ params }): Promise<string> => {
  const postSlug: string = params.postSlug;
  const postList: Array<PostInterface> = await fetchPostList();

  const postPath: string = postList.find((post: PostInterface) => post.slug === postSlug)!.path;

  return await fetchPost(postPath);
};

export default postLoader;