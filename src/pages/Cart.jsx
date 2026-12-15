import Container from "../components/Container";
import { ArrowRight } from "lucide-react";
const Cart = () => {
  return (
    <section className="mt-20">
      <Container className="flex gap-3">
        <div className="rounded shadow px-3 py-2 w-max mb-3">
          <h1 className="text-center text-lg mb-1">
            Subtotal(2): <span className="font-bold">R399.34</span>
          </h1>
          <button className="bg-gray-900 text-white text-center flex gap-1 items-center py-2 px-2 rounded cursor-pointer">
            {" "}
            <ArrowRight /> <span>Proceed to Checkout</span>
          </button>
        </div>
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="w-full table-auto border-collapse text-left text-sm text-gray-700">
            <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Item
                </th>
                <th scope="col" className="px-4 py-3">
                  Quantity
                </th>
                <th scope="col" className="px-4 py-3">
                  Price
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr className="hover:bg-gray-50 even:bg-gray-50/50">
                <td className="px-4 py-3 font-medium text-gray-900">
                  Jordan Blake
                </td>
                <td className="px-4 py-3">Product Designer</td>
                <td className="px-4 py-3">Active</td>
              </tr>
              <tr className="hover:bg-gray-50 even:bg-gray-50/50">
                <td className="px-4 py-3 font-medium text-gray-900">
                  Samira Patel
                </td>
                <td className="px-4 py-3">Frontend Engineer</td>
                <td className="px-4 py-3">Active</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
};

export default Cart;
