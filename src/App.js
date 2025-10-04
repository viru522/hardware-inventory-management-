import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import CreateProduct from './pages/CreateProduct';
import CreateCustomer from './pages/CreateCustomer';
import SingleProduct from './pages/SingleProduct';
import CustomerList from './pages/CustomerList';

function App() {
  return (
   <>
   
   <BrowserRouter>
   
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/updateProduct/:id" element={<CreateProduct/>}/>
    <Route path="/singleProduct/:id" element={<SingleProduct/>}/>
    <Route path="/addProduct" element={<CreateProduct/>}/>
    <Route path="/customer" element={<CreateCustomer/>}/>
    <Route path="/history"  element={<CustomerList/>}/>
   </Routes>
   </BrowserRouter>

   </>
   
  );
}

export default App;
