import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Home } from "./pages/Home";
import { EditAvatar } from "./pages/EditAvatar";
import { ReactMemo } from "./pages/ReactMemo";
import { UseRef } from "./pages/UseRef";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/edit-avatar",
    element: <EditAvatar />,
  },
  {
    path: "/use-ref",
    element: <UseRef />,
  },
  {
    path: "/react-memo",
    element: <ReactMemo />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
