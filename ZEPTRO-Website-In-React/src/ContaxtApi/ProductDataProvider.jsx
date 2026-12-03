import { createContext } from "react"
import useFetch from "../CustomHooks/useFatchData";
export const ProductContext = createContext();

export function ProductProvider({ children }) {

    const [data] = useFetch("https://dummyjson.com/products")


    return (
        <>
            <ProductContext.Provider value={data}>
                {children}
            </ProductContext.Provider>
        </>
    )
}