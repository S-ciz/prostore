import { Handbag } from "lucide-react";
import { Link } from "react-router";
const Auth = () => {
    return (  <main className="h-screen flex flex-col justify-center items-center">
        <div className="shadow w-[400px] rounded py-3">
         
  <section className="bg-yellow-400 py-1 px-2 rounded  w-max flex m-auto"> <Handbag size={40} color="white"/> </section>
  <h1 className="text-center text-xl font-bold py-1">Sign in</h1>
  <p className="py-1 text-gray-400 text-center">Sign in to your account</p>

  <form className="px-5">
  
  <label className=" pb-2 block font-semibold">Email</label>
  <input className="border border-gray-200 rounded px-3 py-2 outline-0 w-full" type="email" name="" id="" />
  <label className=" pb-2 block font-semibold">Password</label>
  <input className="border border-gray-200 rounded px-3 py-2 outline-0 w-full" type="password" name="" id="" />
  <button className="bg-gray-900 text-center py-2 w-full rounded text-white mt-2 cursor-pointer">Sign In</button>

  <p className="py-3 text-center text-gray-400">Don't have an account? <span className="font-bold"> Sign up </span> </p>



  </form>
 
    </div>
    </main>
    );
}
 
export default Auth;