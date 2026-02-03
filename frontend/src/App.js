
import './App.css';
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Cart from './pages/Cart.jsx';
import Login from './pages/loginsign';
import Footer from './components/Footer/Footer';
import Jacket_banner from './components/Assets/mens_jackets_banner.png';
import Hoody_banner from './components/Assets/mens_tshirts_banner.png';
import Tshirt_banner from './components/Assets/banner_mens.png';
import ShopContextProvider from './Context/ShopContext';



function App() {
  return (
    <ShopContextProvider>
      <div >
        <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='Jacket' element={<ShopCategory banner={Jacket_banner} category = 'Jacket'/>}/>
          <Route path='Tshirt' element={<ShopCategory banner={Hoody_banner} category = 'Tshirt'/>}/>
          <Route path='Hoody' element={<ShopCategory banner={Tshirt_banner} category = 'Hoody'/>}/>
          <Route path="Product/:ProductId" element={<Product />} />
          <Route path='Cart' element={<Cart/>}/>
          <Route path='Login' element={<Login/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
        
      </div>
    </ShopContextProvider>
  );
}

export default App;
