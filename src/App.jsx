import { createBrowserRouter, RouterProvider, Navigate, Outlet, ScrollRestoration } from 'react-router-dom';
import Home from "./pages/Home/Home";
import Experience from "./pages/Experience/Experience";

// Layout component wraps everything and includes the built-in ScrollRestoration
const RootLayout = () => {
  return (
    <div className="min-h-screen bg-theme-bg font-topper transition-colors duration-300">
      <ScrollRestoration />
      <Outlet /> {/* This is where the specific page components will render */}
    </div>
  );
};

// Modern Data Router setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="/about" replace /> },
      { path: "about", element: <Home /> },
      { path: "experience", element: <Experience /> },
      
      { path: "*", element: <Navigate to="/about" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
