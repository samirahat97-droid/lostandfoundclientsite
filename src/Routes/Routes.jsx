import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Aboutus from "../Pages/Aboutus";
import Register from "../Pages/Register";
import ErrorPage from "../Pages/ErrorPage";
import Profile from "../Pages/Profile";
import MyItems from "../Pages/MyItems";
import AddItem from "../Pages/AddItem";
import AllItems from "../Pages/AllItems";
// import LostItems from "../Pages/LostItems";
import FoundItems from "../Pages/FoundItems ";
import ItemDetails from "../Pages/ItemDetails";
// import FoundItems from "../Pages/FoundItems";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/aboutus",
        element: <Aboutus />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/my-items",
        element: <MyItems />,
      },
      {
        path: "/add-item",
        element: <AddItem />,
      },
      {
        path: "/all-items",
        element: <AllItems />,
      },
      // {
      //   path: "/lost-items",
      //   element: <LostItems />,
      // },
      {
        path: "/found-items",
        element: <FoundItems />,
      },
      {
        path: "/items/:id",
        element: <ItemDetails />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);
