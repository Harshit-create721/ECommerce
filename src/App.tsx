import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CategoryGrid from "./components/CategoryGrid";
import SignatureCollection from "./components/SignatureCollection";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import InstagramFeed from "./components/InstagramFeed";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import CartPage from "./pages/CartPage";
import JewelryPage from "./pages/JewelryPage";
import EthnicWearPage from "./pages/EthnicWearPage";
import AccessoriesPage from "./pages/AccessoriesPage";
import NewInPage from "./pages/NewInPage";

function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/login" || location.pathname === "/signup";
  return (
    <>
      {!hideLayout && <Header />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FEFBF6]">
        <LayoutWrapper>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <CategoryGrid />
                  <SignatureCollection />
                  <Testimonials />
                  <Newsletter />
                  <InstagramFeed />
                </>
              }
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/jewelry" element={<JewelryPage />} />
            <Route path="/ethnic-wear" element={<EthnicWearPage />} />
            <Route path="/accessories" element={<AccessoriesPage />} />
            <Route path="/new-in" element={<NewInPage />} />
          </Routes>
        </LayoutWrapper>
      </div>
    </Router>
  );
}

export default App;
