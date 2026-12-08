import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Portfolio from "./Components/Portfolio";
import BlogPost from "./Components/BlogPost";
import Posts from "./Components/Posts";
import NavBar from "./Components/NavBar";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Router-free so the build can render it with a StaticRouter (see src/prerender.tsx).
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <NavBar />
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/posts" element={<Posts />} />
      <Route path="/:type/:slug" element={<BlogPost />} />
    </Routes>
  </>
);

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
