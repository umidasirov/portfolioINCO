import './App.css';
import { BrowserRouter as Router, Routes, Route, } from "react-router-dom";
import { useEffect, useState } from 'react';
import Nav from './components/nav/nav';
import Home from './components/home/home'
import { MyProvider } from './components/context/context';
import Footer from './components/footer/footer'
import Service from './components/service/service';
import Blog from './components/blog/blog';
import ScrollToTop from './components/scrolltop/scrolltop';
import Portfolio from './components/portfolio/portfolio';

import 'swiper/css';
import { ServiceContact } from './components/serviceContact/serviceContact';
function App() {
  useEffect(() => {
    if (!sessionStorage.getItem("firstLoad")) {
      document.body.classList.add("animate-once");
      sessionStorage.setItem("firstLoad", "true");
    }

    const handleBeforeUnload = () => {
      document.body.classList.remove("animate-once");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <MyProvider>
      <Router>
        <div className="App">
          <Nav />
          <ScrollToTop />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='service' element={<Service />} />
            <Route path='blog' element={<Blog />} />
            <Route path='portfolio' element={<Portfolio />} />
            <Route path='/service/:id' element={<ServiceContact/>}/>
          </Routes>
          {/* <Yandex /> */}
          <Footer />
        </div>
      </Router>
    </MyProvider>
  );
}

export default App;
