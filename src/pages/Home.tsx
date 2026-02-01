import { useQuery } from "@tanstack/react-query";
import type {PostInterface} from "../utlis/PostInterface.ts";
import {Link} from "react-router";

const Home = () => {
  const fetchPostList = async () => {
    const data = await fetch("/posts.json");
    return await data.json();
  }

  const query = useQuery({ queryKey: ["postList"], queryFn: fetchPostList });

  return (
    <div>
      <ul className={"flex flex-col gap-3"}>
        {query.data?.map((post: PostInterface) =>
          <li className={"text-2xl border-b-2 border-dashed inline"} key={post.id}>
            <Link to={`/posts/${post.slug}`}>
              {post.id}. {post.title} - <i>{post.desc}</i>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Home;