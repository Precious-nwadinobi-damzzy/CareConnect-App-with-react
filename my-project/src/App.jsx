import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Layout from "../components/layout";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import LearnMore from "@/components/layout/LearnMore";
import Products from "./pages/Products";


function App() {
  const navList = [
    {
      path: "/about",
      element: <About />,
    },
    {
      path: "/",
      element: <Home />,
    },

    {
      path: "/contact",
      element: <Contact />,
    },

    {
      path: "/products",
      element: <Products/>
    },
  ];

  const authRoutes = [
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "*", element: <NotFound /> },
  ];

  const button = {
    path: "/learnmore",
    element: <LearnMore />,
  };
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {navList.map((r, idx) => (
          <Route key={idx} path={r.path} element={r.element} />
        ))}
      </Route>
      {authRoutes.map((r, idx) => (
        <Route key={idx} path={r.path} element={r.element} />
      ))}
    </Routes>
  );
}

export default App;
