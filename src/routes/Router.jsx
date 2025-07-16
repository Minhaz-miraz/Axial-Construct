import {createBrowserRouter} from "react-router";
import Home from "../Pages/Home/Home";
import RootLayout from "../RootLayout/RootLayout";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import DashboardLayout from "../Pages/Dashboard/DashboardLayout/DashboardLayout";
import WorkSheet from "../Pages/Dashboard/WorkSheet/WorkSheet";
import PaymentHistory from "../Pages/Dashboard/PaymentHistory/PaymentHistory";
import EmployeeList from "../Pages/Dashboard/DashboardLayout/EmployeeList/EmployeeList";
import Progress from "../Pages/Dashboard/DashboardLayout/Progress/Progress";
import AllEmployee from "../Pages/Dashboard/AdminPages/AllEmployee/AllEmployee";
import Payroll from "../Pages/Dashboard/AdminPages/Payroll/Payroll";
import EmployeeDetails from "../Pages/Dashboard/HRPages/EmployeeList/EmployeeDetails/EmployeeDetails";
import ContactUs from "../Pages/ContactUs/ContactUs";
import PublicMessage from "../Pages/Dashboard/AdminPages/PublicMessage/PublicMessage";
import PrivateRoute from "../route/Privateroute";
import Worksheet from "../Pages/Dashboard/WorkSheet/WorkSheet";
import Forbidden from "../Pages/forbidden/Forbidden";
import HRRoute from "../route/HRRoute";
import AdminRoute from "../route/AdminRoute";
import EmployeeRoute from "../route/EmployeeRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {index:true,
          Component: Home
        },
        {
          path:'/login',
          Component:Login
        },
        {
          path:'/register',
          Component:Register
        },
        
        {
          path:'/ContactUs',
          Component:ContactUs
        },
        {
          path:'/forbidden',
          Component:Forbidden,
        }
    ]
  },
  {
    path:"/dashBoard",
   element:<PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children:[
      {
        path:'worksheet',
        element:<EmployeeRoute><Worksheet></Worksheet></EmployeeRoute>
      },
      {
        path:'publicMessage',
        element:<AdminRoute><PublicMessage></PublicMessage></AdminRoute>
      },
      {
        path:'payment-history',
        element:<EmployeeRoute><PaymentHistory></PaymentHistory></EmployeeRoute>
      },
      {
        path:'employee-list',
        element:<HRRoute><EmployeeList></EmployeeList></HRRoute>
      },
      {
        path:'employee-list/employee-details/:id',
        element:<HRRoute><EmployeeDetails></EmployeeDetails></HRRoute>
      },
      
      {
        path:'progress',
        element:<HRRoute><Progress></Progress></HRRoute>
      },
      {
        path:'all-employee',
         element:<AdminRoute><AllEmployee></AllEmployee></AdminRoute>
      },
      {
        path:'payroll',
        element:<AdminRoute><Payroll></Payroll></AdminRoute>
      },
      
     
    ]
  }
]);