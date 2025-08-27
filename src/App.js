import {Route, Router, Routes} from "react-router-dom";
import ListProduct from "./ListProduct";
import ProductDetailPage from "./ProductDetailPage";
import AddProductPage from "./AddProductPage";
import EditProductPage from "./EditProductPage";


function App() {
  return (
  <>
      <Routes>
          <Route path="/" element={<ListProduct />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/edit-product/:id" element={<EditProductPage />} />
      </Routes>


  </>
  );
}

export default App;
