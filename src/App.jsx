import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import PageNotFound from './Pages/PageNotFound';
import Product from './Pages/Product';
import ProductDetail from './Pages/ProductDetail';
import Help from './Pages/Help';
import ReachOut from './Pages/ReachOut';

const App = () => {
  return (
    <>
     <BrowserRouter>
      <div>
        <Navbar />
      </div>
     <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/" element={<Home />} />
      <Route path="/About" element = {<About/>} />
      <Route path="/Products" element = {<Product/>} />
      <Route path="/product/:id" element ={<ProductDetail/>} />
      <Route path ="/help" element ={<Help />} >
          <Route path ="reach" element ={<ReachOut />} />
      </Route>

      <Route path="*" element={<PageNotFound />} /> 
     </Routes>
     <div>
      <Footer />
     </div>
     </BrowserRouter>
 
    </>
  );
};

export default App;