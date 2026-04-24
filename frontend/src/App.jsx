import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "sonner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LeadFormDialog from "@/components/LeadFormDialog";
import { SiteProvider } from "@/context/SiteContext";
import Home from "@/pages/Home";
import Process from "@/pages/Process";
import Problems from "@/pages/Problems";
import Solutions from "@/pages/Solutions";
import Portfolio from "@/pages/Portfolio";
import About from "@/pages/About";
import Patents from "@/pages/Patents";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <SiteProvider>
          <ScrollToTop />
          <Nav />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/process" element={<Process />} />
              <Route path="/problems" element={<Problems />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/about" element={<About />} />
              <Route path="/patents" element={<Patents />} />
            </Routes>
          </main>
          <Footer />
          <LeadFormDialog />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#2C2621",
                color: "#F7F5F0",
                border: "1px solid #4A423B",
                borderRadius: 0,
                fontFamily: "Switzer, sans-serif",
                fontSize: "13px",
              },
            }}
          />
        </SiteProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
