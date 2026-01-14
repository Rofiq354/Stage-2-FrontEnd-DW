import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import { Button } from "./components/ui/button";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import Products from "./pages/Products";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import { Login } from "./pages/Login";
import PrivateRoute from "./lib/PrivateRoute";
import ThemeToggle from "./components/ThemeToggle";

const Header = () => {
  const { token, logout } = useAuth();
  return (
    <header className="flex gap-3 justify-center mb-4">
      <Button asChild variant="ghost">
        <Link to="/">Home</Link>
      </Button>
      <Button asChild variant="ghost">
        <Link to="/about">About</Link>
      </Button>

      {token && (
        <Button asChild variant="ghost">
          <Link to="/products">Products</Link>
        </Button>
      )}

      {token ? (
        <Button
          onClick={logout}
          variant="destructive"
          className="cursor-pointer"
        >
          Logout
        </Button>
      ) : (
        <Button asChild variant="default">
          <Link to="/login">Login</Link>
        </Button>
      )}
      <ThemeToggle />
    </header>
  );
};

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/products"
              element={
                <PrivateRoute>
                  <Products></Products>
                </PrivateRoute>
              }
            ></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
