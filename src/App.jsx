import Home from "./pages/Home";
import Footer from "./components/Footer";

import ProductProvider from "./context/products.jsx";
import CartContextProvider from "./context/cart.jsx";
import { BrowserRouter } from "react-router";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <ProductProvider>
          <CartContextProvider>
            <Home />
          </CartContextProvider>
        </ProductProvider>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
