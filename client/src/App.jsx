import Main from "./layout/Main";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import React from "react";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import EditPage from "./pages/EditPage";
import CreatePage from "./pages/CreatePage";
import { UserProvider } from "./context/UserContext";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Main />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "auth",
          element: <AuthPage />,
        },
        {
          path: "posts/:postId",
          element: <DetailPage />,
        },
        {
          path: "post-edit/:postId",
          element: <EditPage />,
        },
        {
          path: "post-create",
          element: <CreatePage />,
        },
      ],
    },
  ]);
  return (
    <>
      <UserProvider>
        <RouterProvider router={router} />
      </UserProvider>
    </>
  );
}

export default App;
