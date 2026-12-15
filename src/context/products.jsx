import { useState, createContext, useContext } from "react";


const ProductContext = createContext();



const ProductProvider = ({children})=>{

    const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg"
    ],
    price: 899.99,
    inStock: true,
    stock: 300,
    rating: 4.7,
    description: "Premium wireless headphones with noise cancellation, deep bass, comfortable ear cushions and long battery life."
  },
  {
    id: 2,
    name: "Classic Running Sneakers",
    category: "Fashion",
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
      "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg"
    ],
    price: 1299.99,
    inStock: true,
    stock: 5,
    rating: 4.5,
    description: "Lightweight and stylish running sneakers designed for everyday comfort, exercise and casual wear."
  },
  {
    id: 3,
    name: "Modern Smart Watch",
    category: "Electronics",
    images: [
      "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
      "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg"
    ],
    price: 1599.99,
    inStock: true,
    stock: 3,
    rating: 4.8,
    description: "A modern smartwatch featuring fitness tracking, notifications, heart rate monitoring and a stylish digital display."
  },
  {
    id: 4,
    name: "Leather Travel Backpack",
    category: "Accessories",
    images: [
      "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg",
      "https://images.pexels.com/photos/1546003/pexels-photo-1546003.jpeg"
    ],
    price: 749.99,
    inStock: false,
    stock: 0,
    rating: 4.3,
    description: "A spacious and durable backpack with multiple compartments, suitable for travelling, school and everyday use."
  },
  {
    id: 5,
    name: "Professional Digital Camera",
    category: "Electronics",
    images: [
      "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg",
      "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg"
    ],
    price: 8499.99,
    inStock: true,
    stock: 2,
    rating: 4.9,
    description: "A high-quality digital camera designed for professional photography, featuring excellent image quality and versatile shooting capabilities."
  },
  {
    id: 6,
    name: "Minimalist Ceramic Coffee Mug",
    category: "Home & Kitchen",
    images: [
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
      "https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg"
    ],
    price: 149.99,
    inStock: true,
    stock: 4,
    rating: 2.5,
    description: "A beautifully designed ceramic coffee mug perfect for enjoying your favourite coffee, tea or hot chocolate."
  },
  {
    id: 7,
    name: "Premium Skincare Set",
    category: "Beauty",
    images: [
      "https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg",
      "https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg"
    ],
    price: 599.99,
    inStock: true,
    stock: 4,
    rating: 4.6,
    description: "A complete skincare collection designed to cleanse, hydrate and nourish your skin for a refreshed appearance."
  },
  {
    id: 8,
    name: "Modern Office Chair",
    category: "Furniture",
    images: [
      "https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg",
      "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg"
    ],
    price: 2499.99,
    inStock: false,
    stock: 0,
    rating: 1.5,
    description: "An ergonomic office chair with comfortable cushioning, adjustable height and a contemporary design for productive workspaces."
  },
  {
    id: 9,
    name: "Classic Leather Wristwatch",
    category: "Accessories",
    images: [
      "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
      "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg"
    ],
    price: 1199.99,
    inStock: false,
    stock:0,
    rating: 2.5,
    description: "An elegant wristwatch featuring a classic leather strap, refined dial and timeless design suitable for formal and casual occasions."
  },
  {
    id: 10,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    images: [
      "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg",
      "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg"
    ],
    price: 699.99,
    inStock: true,
    stock :5,
    rating: 4.0,
    description: "A compact portable Bluetooth speaker delivering clear sound, powerful bass and wireless connectivity for music on the go."
  }
];

function getById(id) {

    return products.find(item=> item.id == id)
}


    return <ProductContext.Provider value={{products, getById }}>
        {children}
    </ProductContext.Provider>
}

export function useProduct(){

    return useContext(ProductContext)
}

export default ProductProvider;