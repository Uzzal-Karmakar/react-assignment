import { createBrowserRouter } from "react-router";

import About from "../About";
import App from "../../App";

import Completed from "./Completed";
import Tasks from "../Tasks";
import Mainlayout from "../layout/Mainlayout";
//  

export const routes =createBrowserRouter([
    {
        path:"/",
         element:<Mainlayout />,
        children:[
            {
        index:true,
        element:<App />
    },
    {
        path:"/tasks",
        element:<Tasks />
    },
    {
        path:"/completed",
        element:<Completed />
    },
    {
        path:"/about",
        element:<About />
    }
   
        ]
    }
])