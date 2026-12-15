import { Link } from "react-router";
import { Menu, Handbag, Search, ShoppingCart, User } from "lucide-react";

import { useCart } from "../context/cart";

const Header = () => {
  const categories = [
    "All",
    "Furniture",
    "Appliances",
    "phone",
    "stationary",
    "men clothes",
    "women clothes",
    "deodorants",
  ];

  const { cart } = useCart();

  return (
    <nav className="fixed top-0 w-full  bg-gray-200">
      <header className="mx-auto max-w-5xl py-3  flex justify-between  items-center">
        <section className="flex gap-1 items-center">
          <button className="py-1 px-2 rounded-sm cursor-pointer bg-gray-50 ">
            {" "}
            <Menu />
          </button>
          <Link
            to={"/"}
            className="py-1 px-2 bg-yellow-300 rounded-sm text-2xl"
          >
            {" "}
            <Handbag color="white" size={30} />
          </Link>
          <Link to="/" className="text-lg font-bold text-slate-900">
            Prostore
          </Link>
        </section>

        <section className="flex gap-1 items-center">
          <select className=" p-1 border bg-gray-100 border-gray-300 rounded-sm outline-0 cursor-pointer">
            {categories.map((cat) => (
              <option className="capitalize" value={cat} key={cat}>
                {" "}
                {cat}{" "}
              </option>
            ))}
          </select>

          <input
            className="border bg-gray-100 py-1 px-2 border-gray-300 rounded outline-0 "
            placeholder="Search"
          />
          <button className="cursor-pointer text-white bg-gray-900 p-1 rounded-sm">
            <Search />{" "}
          </button>
        </section>

        <section className="flex gap-5">
          
          <button  className="relative">
            <Link to={"/cart"}>
            <span>
              <ShoppingCart />
            </span>
            <span className="absolute bg-red-600  m-auto rounded-full w-6 h-6 text-sm object-cover -top-1 -right-3  ">
              {" "}
              <small className=" text-gray-50 object-cover">
                {cart.length}
              </small>{" "}
            </span>
            </Link>
          </button>
          
          <Link
            to={"/auth"}
            className="bg-gray-900 rounded  py-2 px-3 cursor-pointer flex justify-center gap-2 text-white"
          >
            {" "}
            <User /> Sign In{" "}
          </Link>
        </section>
      </header>
    </nav>
  );
};

export default Header;
