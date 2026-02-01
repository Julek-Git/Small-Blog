import {createBrowserRouter} from "react-router";
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import postLoader from "./utlis/postLoader.ts";
import Post from "./pages/Post.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {index: true, Component: Home},
      {
        path: "posts/:postSlug",
        loader: postLoader,
        Component: Post
      }
    ]
  },
]);

export default router;