import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Smooth from "./components/Smooth";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Quality from "./pages/Quality";
import GlobalTrade from "./pages/GlobalTrade";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Torch from "./components/Torch";
export default function App() {
  return (<Layout><Smooth /> <Torch /> <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:slug" element={<ProductDetail />} />
    <Route path="/quality-sourcing" element={<Quality />} />
    <Route path="/global-trade" element={<GlobalTrade />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Layout>);
}
