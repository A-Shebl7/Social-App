import { createHashRouter, RouterProvider } from "react-router-dom";
import Home from "./features/Home/Home";
import Layout from "./features/components/layout/Layout";
import Profile from "./features/Profile/Profile";
import { ToastContainer } from "react-toastify";
import Feed from "./features/Feed/Feed";
import Notification from "./Notification/Notification";
import ProtectedRoute from "./features/components/ul/ProtectedRoute";
import MainRouting from "./features/components/ul/MainRouting";
import PostDetails from "./features/postDetails/PostDetails";
import Settings from "./Settings/Settings";

export default function App() {
  const routes = createHashRouter([
    { path: `/`, element: <MainRouting><Home></Home></MainRouting> },
    {
      path: `/`,
      element: <Layout></Layout>,
      children: [
        {
          path: `profile/:id`,
          element: (
            <ProtectedRoute>
              <Profile></Profile>
            </ProtectedRoute>
          ),
        },
        {
          path: `feed`,
          element: (
            <ProtectedRoute>
              <Feed></Feed>
            </ProtectedRoute>
          ),
        },
        {
          path: `notifications`,
          element: (
            <ProtectedRoute>
              <Notification></Notification>
            </ProtectedRoute>
          ),
        },
        {
          path: `settings`,
          element: (
            <ProtectedRoute>
              <Settings></Settings>
            </ProtectedRoute>
          ),
        },
        {
          path: `postDetails/:id`,
          element: (
            <ProtectedRoute>
              <PostDetails></PostDetails>
            </ProtectedRoute>
          ),
        },

      ],
    },
    { path: `*`, element: <h2>not found</h2> },
  ]);

  return (
    <>
      <ToastContainer></ToastContainer>
      <RouterProvider router={routes}></RouterProvider>
    </>
  );
}