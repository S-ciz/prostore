import Container from "../components/Container";

import { useParams } from "react-router";
import { useProduct } from "../context/products";
import { useCart } from "../context/cart";
import { useEffect, useState } from "react";


const Product = () => {
  const { getById } = useProduct();

  const { id } = useParams();

  const [product, setProduct] = useState(getById(id));



  const [addToCartBtn, setAddToCartBtn] = useState(true)

  const [currImg, setCurrImg] = useState(0);


  const [count, setCount] = useState(1)
  const {cart, addToCart, removeFromCart, clearCart, } = useCart()

    useEffect(() => {
    setProduct(getById(id));

  

  }, []);

  
  function increment()
  { 
    if(count < product.stock) 
    {
       setCount((prev)=> prev + 1)
    }
      
  }
  function decrement()
  {
     if( count > 1) 
     {
      setCount((prev)=> prev - 1)
     }
  }

 

  return (
    <Container>
      <div className="flex justify-between gap-3 mt-20">
        {/* Image and subimages section */}
        <section className="w-70">
          <main>
            {" "}
            <img
              className="rounded min-w-70 max-w-full h-90 object-cover"
              src={product.images[currImg]}
            />{" "}
          </main>

          <aside className="flex gap-1 mt-1">
            {product.images.map((img, idx) => (
              <img
                onClick={() => setCurrImg(idx)}
                key={idx}
                className={
                  parseInt(idx) == parseInt(currImg)
                    ? "border-3 border-orange-600 w-32 h-33 object-cover"
                    : " w-35 h-33 object-cover cursor-pointer"
                }
                src={img}
              />
            ))}
          </aside>
        </section>


 {/* Product infor section */}
        <section>
          <h1 className="text-xl py-1">{product.category}</h1>
          <h1 className="text-3xl font-bold py-5">{product.name}</h1>
          <h1 className="bg-green-300 text w-max  py-1 rounded-xl px-3 text-2xl text-green-700 flex">
            <small className="text-sm">R</small>
            <span>{product.price.toString().split(".")[0]}</span>
            <small className="text-sm">
              {product.price.toString().split(".")[1]}{" "}
            </small>
          </h1>

          <h1 className="py-3 text-2xl">Description</h1>
          <p className="max-w-120">{product.description}</p>
        </section>
       

       {/* Add to cart section */}
        <section className="rounded w-65 px-4 py-2 border border-gray-300 shadow h-max flex flex-col gap-2">
         
          <div className="flex justify-between">
            <span className="text-xl"> Price </span>
            <span className="flex ">
              {" "}
              <small className="text-sm">R</small>
              <span className="text-lg font-bold">
                {product.price.toString().split(".")[0]}
              </span>
              <small className="text-sm">
                .{product.price.toString().split(".")[1]}{" "}
              </small>
            </span>
          </div>
          <div className="flex justify-between gap-5">
            <span className="text-xl">Status</span>
            <button
              className={product.inStock ? "text-gray-900 " : "text-red-500"}
            >
              {product.inStock ? "In Stock: " + product.stock : "Out of Stock"}
            </button>
          </div>
   

        {product.inStock && <hr className="border border-1 border-gray-200"/>}
          

         {product.inStock && addToCartBtn &&( <div className="flex gap-2 items-center justify-center">
            <button onClick={decrement} className="bg-white border border-gray-200 rounded px-3 cursor-pointer"> - </button>
            <span >{count}</span>
           <button onClick={increment} className="bg-white border border-gray-200 rounded px-3 cursor-pointer"> + </button>
          </div>)}

          {  addToCartBtn && product.inStock &&  (
            <button onClick={(e)=> {setAddToCartBtn(false); addToCart(product, count)} } className="bg-gray-900 text-white grid cursor-pointer px-3 py-2 rounded max-w-full">
              Add to Cart
            </button>
          )}


        </section>
      </div>
    </Container>
  );
};

export default Product;
