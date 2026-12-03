import { Menu, Handbag, Search, ShoppingCart } from "lucide-react";

const Header = () => {

    const categories = ["All", "Furniture", "Appliances", "phone", "stationary", "men clothes", "women clothes", "deodorants"]


  return (
    <nav className="w-full bg-gray-200">
      <header className="mx-auto max-w-5xl py-3  flex justify-between  items-center">
     
     <section className="flex gap-1 items-center">
        <button className="py-1 px-2 rounded-sm cursor-pointer bg-gray-50 "> <Menu/></button>
        <button className="py-1 px-2 bg-yellow-300 rounded-sm text-2xl"> <Handbag color="white" size={30}/></button>
        <h1 className="text-lg font-bold text-slate-900">Prostore</h1>
        </section>

     <section className="flex gap-1 items-center">

        <select className=" p-1 border bg-gray-100 border-gray-300 rounded-sm outline-0 cursor-pointer">

           {categories.map((cat)=> <option className="capitalize"  value={cat} key={cat}> {cat}  </option>)}
        </select>

        <input className="border bg-gray-100 py-1 px-2 border-gray-300 rounded outline-0 " placeholder="Search"/>
        <button className="cursor-pointer text-white bg-gray-900 p-1 rounded-sm"><Search/> </button>


     </section>

     <section className="flex gap-5">
   <button className="relative">
    <span><ShoppingCart/></span>
    <span className="absolute bg-red-600  m-auto rounded-full w-6 h-6 text-sm object-cover -top-3 -right-4  "> <small className=" text-gray-50 object-cover">50</small> </span>
     </button>
   <button className="bg-gray-100 rounded-full  py-1 px-3"> J </button>

     </section>

      </header>
    </nav>
  )
}

export default Header