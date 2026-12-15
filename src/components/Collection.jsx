import {Star, StarHalf} from "lucide-react"
import { Link } from "react-router"

import { useProduct } from "../context/products"

function displayStar(rating)
{ 
 
   //first take the whole number
   let rate = rating.toString().split('.')
   let whole = parseInt( rate[0] )
   let remainder = parseInt(rate[1])

   let countList = []

   for(let i = 0; i < whole; i++)
   {
      countList.push(1)

   }

   if( remainder > 0) 
   {
     countList.push(0.5)
   }

    while(countList.length !== 5) 
    {
        countList.push(0)
    }

    return (<div className="flex gap-1 items-center">
          
          { countList.map((item, idx) => <div key={idx}>    
               
               {item== 1  ? <Star size={15} fill="yellow"/> : item == 0 ? <Star size={15}/> : <StarHalf size={15} fill="yellow"/>}
              </div>)}
         </div>)
   
}

function Card({product})
{
    return <Link to={`/product/${product.id}`}>
    
    <div className="rounded-sm  border-gray-100 shadow-2xl bg-white"> 
      
      <section className="w-full object-cover h-60"> 
        <img className="w-full h-full rounded-t-sm"  src={product.images[0]} alt="" />
      </section>

      

      <section className="p-2">

      <small className="border rounded border-gray-300 p-1 px-2">  {product.category} </small>
      <h1 className="text-sm font-bold text-gray-900 py-5"> {product.name}</h1>
   
   <section className="flex justify-between items-center gap-1">
 {displayStar(product.rating)}

 <h1 className={ product.inStock ? "text-gray-900 text-lg" : "text-red-500"}> {product.inStock ? "R" + product.price : "No stock"} </h1>
   </section>
     
       

           

      
      </section>
       
    </div>

     </Link>
}

const Collection = () => {

 const { products} = useProduct();




    return ( <section className="grid grid-cols-4 gap-5 mt-5">
       
       {products.map(item=>  <Card key={item.id} product={item}/>)}

    </section> );
}
 
export default Collection;