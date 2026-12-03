import { ChevronLeftCircle, ChevronRightCircle } from "lucide-react";

import { useState, useEffect } from "react";

const Courasel = () => {


    const [idx, setIdx] = useState(0);
    const images = [ "/img/img1.png", "/img/img2.png", "/img/img3.png"]

 
    function toggle(type) 
    { 

        switch(type)
        {
            case "right": {

                if(idx < images.length - 1) 
                {
                    setIdx(idx+1)
                }else 
                {
                    setIdx(0)
                }

                break;
            }

            case "left": {
                if(idx > 0) 
                {
                    setIdx(idx-1)
                }else{
                    setIdx(images.length - 1)
                }
                break;
            }
        }

    }

   

       

    
    return ( <div className="flex gap-2 items-center px-5 mt-10">
    
    <button onClick={()=> toggle("left")} className="cursor-pointer"> <ChevronLeftCircle/> </button>
      
      <div style={{backgroundImage: `url("${images[idx]}" )` }} className="bg-cover transition-all bg-center  bg-no-repeat bg-gray-100 h-70 w-full">


      </div>

    <button onClick={()=> toggle("right")} className="cursor-pointer"> <ChevronRightCircle/> </button>

    </div> );
}
 
export default Courasel;