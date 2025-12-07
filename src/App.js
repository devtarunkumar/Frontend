import './App.css';
import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './Component/Navbar/Navbar';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import { Footer } from './Component/Footer/Footer';
import Payment from './Pages/Payment/Payment.js';
import LatestCollections from './Pages/LatestCollections.js';
import OffersPage from './Component/Offerpage/Offerpage.js';
function AppContent() {
  const location = useLocation();

  // jin pages pr footer hide krna hai
  const noFooterPages = ["/cart", "/login", "/payment", "/offers-page"];

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Shop />} />

        <Route
          path="/men"
          element={
            <ShopCategory
              banner="https://www.shutterstock.com/image-photo/fashion-shot-man-beige-shirt-260nw-2443171013.jpg"
              category="men"
            />
          }
        />
        <Route
          path="/women"
          element={
            <ShopCategory
              banner="https://t4.ftcdn.net/jpg/03/67/56/73/360_F_367567354_JnT96QOWu8rugfLdYaESxWkqaIOUja8t.jpg"
              category="women"
            />
          }
        />
        <Route
          path="/kids"
          element={
            <ShopCategory
              banner="https://static.vecteezy.com/system/resources/thumbnails/028/714/340/small/fashion-week-kid-model-isolated-on-pastel-background-with-a-place-for-text-photo.jpg"
              category="kids"
            />
          }
        />
        <Route path="/product/:category/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/latest" element={<LatestCollections />} />
        <Route path="/offers-page" element={<OffersPage />} />
      </Routes>

      {/* Footer yahan conditional rakha */}
      {!noFooterPages.includes(location.pathname) && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
