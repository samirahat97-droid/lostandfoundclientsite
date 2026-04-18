import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Aboutus from "../Pages/Aboutus";
import Register from "../Pages/Register";
import ErrorPage from "../Pages/ErrorPage";
import Profile from "../Pages/Profile";
import MyItems from "../Pages/MyItems";
import AddItem from "../Pages/AddItem";
import AllItems from "../Pages/LostItems";
import LostItems from "../Pages/LostItems";
import FoundItems from "../Pages/FoundItems ";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        
      },
      {
        path:'/aboutus',
        Component:Aboutus
      },
     
      {
       path:'/login',
       Component: Login
      },
      {
       path:'/register',
       Component: Register
      },
      {
       path:'/profile',
       Component: Profile
      },
      {
       path:'/my-items',
       Component: MyItems 
      },
      {
       path:'/add-item',
       Component: AddItem 
      },
      {
       path:'/all-items',
       Component: AllItems 
      },
      {
       path:'/lost-items',
       Component: LostItems 
      },
      {
       path:'/found-items',
       Component: FoundItems 
      },
      
      
    
      {
        path:'*',
        Component:ErrorPage
      }
    ],
  },
]);
