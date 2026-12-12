import React, { useEffect } from 'react';
import './App.css'; // Importa un archivo CSS si lo necesitas
import { Routes, Route, HashRouter } from 'react-router-dom';

import {Home} from "./Routes/Home.jsx"
import Nav from './Routes/Nav.jsx';
import AboutMe from './Routes/AboutMe.jsx';
import NotFound from "./Routes/NotFound.jsx"
import Projects from './Routes/projects.jsx';
import Lastaccessproject from './pages/lastAccessPj.jsx';
import { useLocation } from "react-router-dom";
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};
function App() {

    return (
        <>
            <HashRouter>
                <ScrollToTop />
            <Nav/>
                <Routes>
                    <Route index path='/' element={<Home/>}/>
                    <Route path='/about' element={<AboutMe/>}/>
                    <Route path='/projects' element={<Projects/>}/>
                    <Route path='/lastaccessproject' element={<Lastaccessproject/>}/>
                    <Route path='*' element={<NotFound/>}/>
                </Routes>
            </HashRouter>
        </>
    );
}

export default App;