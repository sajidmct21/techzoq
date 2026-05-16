import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductCard from "./components/ProductCard";
import ProductDetails from "./components/ProductDetails";
import Home from "./components/Home";
import UserForm from "./components/UserForm";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productDetails/:id" element={<ProductDetails />} />
          <Route path="/user-form" element={<UserForm />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
