import React, { Children } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App'; 
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Component/Home';
import About from './Component/About';
import Contactus from './Component/Contactus';
// import Reg from './Component/Reg';
import Login from './Component/Login';
import Nav from './Component/Nav';
import Productd from './Component/Productd';
import Error from './Component/Error';
import About2 from './Component/About2';
import Form from './Form';
import { ThemeContext } from './Context/ThemeContext';
import ThemeProvider from './Context/ThemeContext';
// import App1 from './App1';

const Reg=React.lazy(()=>import('./Component/Reg'));

const router =createBrowserRouter([
    {
        index:'/',
        element:<Nav />,
        children:
        [
            {index:true,element:<Home />},
            {path:'/home',element:<Home />},
            {path:'/about',element:<About/>},
            {path:'/contactus',element:<Contactus />},
            {path:'/Reg',element:
                <React.Suspense>
                    <Reg />
                </React.Suspense>
            },
            {path:'/Login',element:<Login />},
            {path:'/product/:pid',element:<Productd />},
            {path:'*',element:<Home />},
            {path:'/About2',element:<About2 />},
            {path:'/form',element:<Form />}
        ],
        errorElement : <Error />
    },
    
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    
   
   <ThemeProvider>
     <RouterProvider router= {router}/>
   </ThemeProvider>

    


);

reportWebVitals();
