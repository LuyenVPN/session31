import { createBrowserRouter } from "react-router-dom";
import PostList from "../components/PostList";


export const routers = createBrowserRouter([
  {
    path: "/",
    element: <PostList />,
  },
  {
    path: "/list-post",
    element: <PostList />,
  },
]);