import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import AuthLayouts from "./Layouts/AuthLayouts";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

import MainLayouts from "./Layouts/MainLayouts";
import Feed from "./Pages/Feed";
import Profile from "./Pages/Profile";
import Notification from "./Pages/Notification";
import NotFound from "./Pages/NotFound";
import GustProtectedRoute from "./Components/GuestProtectedRoute";
import AuthProtectedRoute from "./Components/AuthProtectedRoute";
import PostDetails from "./Components/PostDatails";

const x = createBrowserRouter([
  {
    path: "/",
    children: [
      // Authentication Layout
      {
        element: (
          <AuthProtectedRoute>
            <AuthLayouts />
          </AuthProtectedRoute>
        ),
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
        ],
      },

      // Main Layout
      {
        element: (
          <GustProtectedRoute>
            <MainLayouts />
          </GustProtectedRoute>
        ),
        children: [
          { index: true, element: <Feed /> },
          { path: "feed", element: <Feed /> },
          { path: "profile", element: <Profile /> },
          { path: "notification", element: <Notification /> },
          { path: "postdetails/:id", element: <PostDetails /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={x} />;
}

export default App;
