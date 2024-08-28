import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
  Route,
} from "react-router-dom";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { 
  NestedFolder, 
  BtnShrink , 
  BasicCaptcha, 
  LinkPreviewer, 
  Operation,
  NestedFolderAdvance,
  Timer
} from './components';

import Parent from './components/useEffecttesting';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },{
    path: "/nested-folder",
    element: <NestedFolder />,
  },{
    path: "/button-shrink",
    element: <BtnShrink />
  },{
    path: "/basic-captcha",
    element: <BasicCaptcha />
  },{
    path: "/link-preview",
    element: <LinkPreviewer />
  },{
    path: "/operations",
    element: <Operation />
  },{
    path: "/nested-folder-adv",
    element: <NestedFolderAdvance />,
  },{
    path: "/parent",
    element: <Parent />,
  },
  {
    path: "/timer",
    element: <Timer />,
  },
  
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
