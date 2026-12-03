import { useLayoutEffect, useRef } from "react";
import {
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import Dashboard from "./admin/pages/Dashboard";
import Homepage from "./storefront/pages/Homepage";
import JewelryPage from "./storefront/pages/JewelryPage";
import ShoesPage from "./storefront/pages/ShoesPage";
import ApparelPage from "./storefront/pages/ApparelPage";
import CollectionPage from "./storefront/pages/CollectionPage";
import AccountPage from "./storefront/pages/AccountPage";
import NotFoundPage from "./storefront/pages/NotFoundPage";
import StorefrontLayout from "./storefront/components/StorefrontLayout";

function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const savedPosition = positions.current.get(location.key);
    window.scrollTo(
      0,
      navigationType === "POP" ? savedPosition ?? 0 : 0,
    );
  }, [location.key, navigationType]);

  useLayoutEffect(() => {
    const saveScrollPosition = () => {
      positions.current.set(location.key, window.scrollY);
    };

    window.addEventListener("scroll", saveScrollPosition, { passive: true });
    return () => {
      saveScrollPosition();
      window.removeEventListener("scroll", saveScrollPosition);
    };
  }, [location.key]);

  return null;
}

function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<StorefrontLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/jewelry" element={<JewelryPage />} />
          <Route path="/shoes" element={<ShoesPage />} />
          <Route path="/apparel" element={<ApparelPage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/admin" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;
