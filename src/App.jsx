import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Header from "./components/header";
import About from "./components/About";
import Body from "./components/Body";
import Contact from "./components/Contact";
import Error from "./components/Error";

//Traditional way of creating react element without JSX
const heading = React.createElement("div", { id: "title" }, [
  React.createElement("h1", {}, "Hello "),
  React.createElement("h2", {}, "World from React!"), //Nested element
]); //javascript object representation of the UI

//JSX =>React.createElement => Javascript object => HTML(DOM)
const jsxHeading = <h1 className="heading">Hello World from JSX!</h1>;
//JSX code, which is syntactic sugar over React.createElement,
// jsx was not either html or js but a combination of both,
// babel that was present in parcel takes duty of compling jsx to react.createElement

//React component vs React element

//Functional component in React
const TitleComponent = () => {
  return <h1>Hello from title component</h1>;
};

const AppLayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root")); //ReactDOM helps to connect React with DOM
root.render(<RouterProvider router={appRouter} />); //passing the heading object to root to render on the DOM
