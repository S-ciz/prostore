import Header from "../components/Header";
import Courasel from "../components/Courasel";
import Container from "../components/Container";
import Collection from "../components/Collection";
import { Routes, Route } from "react-router";

//pages
import NotFound from "./NotFound";
import Product from "./Product";
import Cart from "./Cart";
import Auth from "./Auth";

const Home = () => {
  return (
    <>
      <Header />

      <Routes>
        {/* home page */}
        <Route
          path="/"
          element={
            <Container>
              <Courasel />
              <Collection />
            </Container>
          }
        />

        {/* cart page */}
        <Route path="/cart" element={<Cart/>}/>

        {/* Auth page */}
        <Route path="/auth" element={<Auth/>} />

        {/* product page */}
        <Route path="/product/:id" element={<Product />} />

        {/* not found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default Home;
