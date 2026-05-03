// import { createBrowserRouter } from "react-router";
// import Layout from "../Layout/Layout";
// import Home from "../Pages/Home";
// import Login from "../Pages/Login";
// import Aboutus from "../Pages/Aboutus";
// import Register from "../Pages/Register";
// import ErrorPage from "../Pages/ErrorPage";
// import Profile from "../Pages/Profile";
// import MyItems from "../Pages/MyItems";
// import AddItem from "../Pages/AddItem";
// import AllItems from "../Pages/AllItems";
// // import LostItems from "../Pages/LostItems";
// import FoundItems from "../Pages/FoundItems ";
// import ItemDetails from "../Pages/ItemDetails";
// import UpdateItem from "../Pages/UpdateItem";
// import PrivateRoute from "./PrivateRoute";
// import MyClaims from "../Pages/MyClaims";
// import ManageClaims from "../Pages/ManageClaims";
// // import FoundItems from "../Pages/FoundItems";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         path: "/",
//         element: <Home />,
//       },
//       {
//         path: "/aboutus",
//         element: <Aboutus />,
//       },
//       {
//         path: "/login",
//         element: <Login />,
//       },
//       {
//         path: "/register",
//         element: <Register />,
//       },

//       {
//         path: "/my-items",
//         element: (
//           <PrivateRoute>
//             <MyItems />
//           </PrivateRoute>
//         ),
//       },
//       {
//         path: "/my-claims",
//         element: (
//           <PrivateRoute>
//             <MyClaims />
//           </PrivateRoute>
//         ),
//       },

//       {
//         path: "/manage-claims",
//         element: (
//           <PrivateRoute>
//             <ManageClaims />
//           </PrivateRoute>
//         ),
//       },

//       {
//         path: "/add-item",
//         element: (
//           <PrivateRoute>
//             <AddItem />
//           </PrivateRoute>
//         ),
//       },
//       {
//         path: "/all-items",
//         element: <AllItems />,
//       },
//       // {
//       //   path: "/lost-items",
//       //   element: <LostItems />,
//       // },
//       {
//         path: "/found-items",
//         element: <FoundItems />,
//       },
//       {
//         path: "/update-item/:id",
//         element: (
//           <PrivateRoute>
//             <UpdateItem />
//           </PrivateRoute>
//         ),
//       },
//       {
//         path: "/items/:id",
//         element: <ItemDetails />,
//       },
//       {
//         path: "*",
//         element: <ErrorPage />,
//       },
//     ],
//   },
// ]);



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
import FoundItems from "../Pages/FoundItems ";
import ItemDetails from "../Pages/ItemDetails";
import UpdateItem from "../Pages/UpdateItem";
import PrivateRoute from "./PrivateRoute";
import MyClaims from "../Pages/MyClaims";
import ManageClaims from "../Pages/ManageClaims";
import Dashboard from "../Pages/Dashboard";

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
        path: "/dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-items",
        element: (
          <PrivateRoute>
            <MyItems />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-claims",
        element: (
          <PrivateRoute>
            <MyClaims />
          </PrivateRoute>
        ),
      },
      {
        path: "/manage-claims",
        element: (
          <PrivateRoute>
            <ManageClaims />
          </PrivateRoute>
        ),
      },
      {
        path: "/add-item",
        element: (
          <PrivateRoute>
            <AddItem />
          </PrivateRoute>
        ),
      },
      {
        path: "/all-items",
        element: <AllItems />,
      },
       {
        path: "/found-items",
         element: <FoundItems />,
     },
      {
        path: "/update-item/:id",
        element: (
          <PrivateRoute>
            <UpdateItem />
          </PrivateRoute>
        ),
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