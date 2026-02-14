import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
  Route,
} from "react-router-dom";
import './index.css';
import reportWebVitals from './reportWebVitals';
import { 
  NestedFolder, 
  BtnShrink , 
  BasicCaptcha, 
  LinkPreviewer, 
  Operation,
  NestedFolderAdvance,
  Timer,
  Stepper,
  AnalogClock,
  DataTable,
  HungerBox,
  DiceRoller,
  NestedCheckboxes,
  ProgressBar
} from './components';


import Parent from './components/useEffecttesting';
import RouteLauncher from './RouteLauncher';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RouteLauncher />
  },
  {
    path: "/analog",
    element: <AnalogClock />,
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
  {
    path: "/stepper",
    element: <Stepper />,
  },
  {
    path: "/clock",
    element: <AnalogClock />,
  },
  {
    path: "/datatable",
    element: <DataTable />,
  },
  {
    path: "/hungerbox",
    element: <HungerBox />,
  },
  {
    path: "/dice-roller",
    element: <DiceRoller />,
  },
  {
    path: "/nested-checkboxes",
    element: <NestedCheckboxes />,
  },
  {
    path: "/progress-bar",
    element: <ProgressBar />,
  },
  
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
      <RouterProvider router={router} />
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
