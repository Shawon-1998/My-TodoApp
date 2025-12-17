import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App.jsx'
import './index.css'
import RootLayout from './RootLayout.jsx';
import { store } from './Store/store.js';
import { Provider } from 'react-redux'
import firebaseConfig from './firebaseConfig.js';



const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      // { index: true, Component: App },
      // { path: "about", Component: About },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <RouterProvider router={router} />,
      <App />
    </Provider>,
  
)
