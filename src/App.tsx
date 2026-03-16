import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import SignUp from "./pages/Auth/SignUp";
import Login from "./pages/Auth/Login";
import Home from "./pages/Home";

function PublicOnly() {
  const token = sessionStorage.getItem("token");
  return token ? <Navigate to="/home" replace /> : <Outlet />;
}

function RequireAuth() {
  const token = sessionStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/" replace />;
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<PublicOnly />}>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path="/home" element={<Home />} />
      </Route>
    </>,
  ),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
