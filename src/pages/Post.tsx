import {useLoaderData} from "react-router";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

const Post = () => {
  const data: string = useLoaderData();

  return (
    <div>
      <Markdown
        remarkPlugins={[
          remarkGfm
        ]}
        rehypePlugins={[
          rehypeRaw,
          rehypeHighlight,
        ]}
        components={{
          h1(props) {
            const {node, ...rest} = props;
            return <h1 className={"text-4xl"} {...rest} />;
          },
          h2(props) {
            const {node, ...rest} = props;
            return <h2 className={"text-3xl"} {...rest} />;
          },
          h3(props) {
            const {node, ...rest} = props;
            return <h1 className={"text-xl"} {...rest} />;
          },
        }}
      >{data}</Markdown>
    </div>
  );
};

export default Post;