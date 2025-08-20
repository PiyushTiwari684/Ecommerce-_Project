import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { AxiosInstance } from '../routes/axiosinstance';


export const AllProductsContext = createContext();

const ProductContext = (props) => {

    const [allProducts,setAllProducts] = useState("");

    async function getAllProducts(){
       let res = await AxiosInstance.get("/shop/product/get")
    //    console.log(res);
       setAllProducts(res.data.data);
    }

    useEffect(()=>{
        getAllProducts();
    },[]);
  return (
    <AllProductsContext.Provider value={{allProducts}}>
       {props.children}
    </AllProductsContext.Provider>
  )
}

export default ProductContext