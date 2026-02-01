import {createBrowserRouter} from "react-router";
import Layout from "./pages/Layout.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />
  },
]);

export default router;