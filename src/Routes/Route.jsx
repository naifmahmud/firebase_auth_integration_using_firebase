import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Aboutus from "../Pages/Aboutus";
import Blogs from "../Pages/Blogs";
import PrivateRoutes from "./PrivateRoutes";
import Dashboard from "../Pages/Dashboard";

const router= createBrowserRouter([
    {path:'/',
    Component:Root,
    children:[
        {index:true, Component:Home},
        {path:'login',Component:Login},
        {path:'register',Component:Register},
        {path:'aboutUs',
            element: 
            <PrivateRoutes>
                <Aboutus></Aboutus>
            </PrivateRoutes>
        },
        {path:'blogs',
           element: <PrivateRoutes>
            <Blogs></Blogs>
            </PrivateRoutes>
        },
        {
            path:'dashboard',
            element:
            <PrivateRoutes>
                <Dashboard></Dashboard>
            </PrivateRoutes>
        }
    ]
}
])
export default router;