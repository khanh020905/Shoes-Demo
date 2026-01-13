import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [productId, setProductId] = useState(null);

  // Listen for hash changes
  const handleHashChange = () => {
    const hash = window.location.hash.slice(1) || "home";

    // Check if it's a product detail page
    if (hash.startsWith("product/")) {
      const id = hash.split("/")[1];
      setProductId(id);
      setActivePage("product");
    } else {
      setProductId(null);
      setActivePage(hash);
    }
  };

  // Set up hash listener
  useState(() => {
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Initial load
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Handle sidebar clicks
  useState(() => {
    const handleSidebarClick = (e) => {
      const item = e.target.closest(".sidebar-item");
      if (item) {
        const page = item.dataset.page;
        if (page) {
          window.location.hash = page;
        }
      }
    };

    document.addEventListener("click", handleSidebarClick);
    return () => document.removeEventListener("click", handleSidebarClick);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <Home />;
      case "collection":
        return <Collection />;
      case "about":
        return <About />;
      case "contact":
        return <Contact />;
      case "product":
        return <ProductDetail productId={productId} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header activePage={activePage} />
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
