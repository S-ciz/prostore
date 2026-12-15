import { Handbag } from "lucide-react";
import { Link } from "react-router";
const NotFound = () => {
    return ( <div className="m-auto shadow-lg bg-white rounded py-3 px-6 max-w-max mt-20">

              <section className="bg-yellow-400 py-1 px-2 rounded  w-max flex m-auto"> <Handbag size={40} color="white"/> </section>
              <h1 className="text-gray-900 text-center py-4 text-lg font-bold ">Page Not Found</h1>
              <p className="text-center text-red-500">The page you're looking for does not exist</p>

              <Link className="border flex w-max m-auto mt-4 mb-2 border-gray-300 rounded py-1 px-3" to={"/"}> Go to Home </Link>

    </div> );
}
 
export default NotFound;