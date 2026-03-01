import { Routes, Route } from "react-router-dom";

/* ================= NAV & MAIN ================= */
import Navbar from "./Components/Navbar/Navbar";
import Bannar from "./Components/Bannar/Bannar";
import Register from "./Components/Register/Register";
import Login from "./Components/Login/Login";
import Cart from "./Components/Cart/Cart";

/* ================= HOME SECTIONS ================= */
import Smartphones from "./Components/Smartphones/Smartphones";
import Mobileaccessories from "./Components/Mobileaccessories/Mobileaccessories";
import Laptops from "./Components/Laptops/Laptops";
import Tablets from "./Components/Tablets/Tablets";
import Sunglasses from "./Components/Sunglasses/Sunglasses";
import Sportsaccessories from "./Components/CategoryPage/Tops/Tops";

/* ================= PAGES ================= */
import About from "./Components/About/About";
import Blog from "./Components/Blog/Blog";
import Contact from "./Components/Contact/Contact";

/* ================= CATEGORY PAGES ================= */
import Automotive from "./Components/CategoryPage/Automotive/Automotive";
import Beauty from "./Components/CategoryPage/Beauty/Beauty";
import Clothing from "./Components/CategoryPage/Clothing/Clothing";
import Electronics from "./Components/CategoryPage/Electronics/Electronics";
import Fragrances from "./Components/CategoryPage/Fragrances/Fragrances";
import Furniture from "./Components/CategoryPage/Furniture/Furniture";
import Groceries from "./Components/CategoryPage/Groceries/Groceries";
import HomeGarden from "./Components/CategoryPage/HomeGarden/HomeGarden";
import HomeDecoration from "./Components/CategoryPage/HomeDecoration/HomeDecoration";
import KitchenAccessories from "./Components/CategoryPage/KitchenAccessories/KitchenAccessories";
import MensShirts from "./Components/CategoryPage/MensShirts/MensShirts";
import MensShoes from "./Components/CategoryPage/MensShoes/MensShoes";
import MensWatches from "./Components/CategoryPage/MensWatches/MensWatches";
import SkinCare from "./Components/CategoryPage/SkinCare/SkinCare";
import Tops from "./Components/CategoryPage/Tops/Tops";
import Toys from "./Components/CategoryPage/Toys/Toys";
import WomensBags from "./Components/CategoryPage/WomensBags/WomensBags";
import WomensDresses from "./Components/CategoryPage/WomensDresses/WomensDresses";
import WomensJewellery from "./Components/CategoryPage/WomensJewellery/WomensJewellery";
import WomensShoes from "./Components/CategoryPage/WomensShoes/WomensShoes";
import WomensWatches from "./Components/CategoryPage/WomensWatches/WomensWatches";

/* ================= FOOTER ================= */
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />


      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        
      </Routes>

      <Routes>
        {/* ================= HOME ================= */}
        <Route
          path="/"
          element={
            <>
              <Bannar />
              <Smartphones />
              <Mobileaccessories />
              <Laptops />
              <Tablets />
              <Sunglasses />
              <Sportsaccessories />
            </>
          }
        />

        {/* ================= MAIN PAGES ================= */}
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        {/* ================= ACCESSORIES PAGE ================= */}
        <Route
          path="/accessories"
          element={
            <>
              <Smartphones />
              <Mobileaccessories />
              <Laptops />
              <Tablets />
              <Sunglasses />
              <Sportsaccessories />
            </>
          }
        />

        {/* ================= CATEGORY ROUTES ================= */}
        <Route path="/category/accessories" element={<Mobileaccessories />} />
        <Route path="/category/automotive" element={<Automotive />} />
        <Route path="/category/beauty" element={<Beauty />} />
        <Route path="/category/clothing" element={<Clothing />} />
        <Route path="/category/electronics" element={<Electronics />} />
        <Route path="/category/fragrances" element={<Fragrances />} />
        <Route path="/category/furniture" element={<Furniture />} />
        <Route path="/category/groceries" element={<Groceries />} />
        <Route path="/category/home-&-garden" element={<HomeGarden />} />
        <Route path="/category/home-decoration" element={<HomeDecoration />} />
        <Route path="/category/kitchen-accessories" element={<KitchenAccessories />} />
        <Route path="/category/laptops" element={<Laptops />} />
        <Route path="/category/mens-shirts" element={<MensShirts />} />
        <Route path="/category/mens-shoes" element={<MensShoes />} />
        <Route path="/category/mens-watches" element={<MensWatches />} />
        <Route path="/category/mobile-accessories" element={<Mobileaccessories />} />
        <Route path="/category/skin-care" element={<SkinCare />} />
        <Route path="/category/smartphones" element={<Smartphones />} />
        <Route path="/category/sports" element={<Sportsaccessories />} />
        <Route path="/category/sunglasses" element={<Sunglasses />} />
        <Route path="/category/tops" element={<Tops />} />
        <Route path="/category/toys" element={<Toys />} />
        <Route path="/category/womens-bags" element={<WomensBags />} />
        <Route path="/category/womens-dresses" element={<WomensDresses />} />
        <Route path="/category/womens-jewellery" element={<WomensJewellery />} />
        <Route path="/category/womens-shoes" element={<WomensShoes />} />
        <Route path="/category/womens-watches" element={<WomensWatches />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;