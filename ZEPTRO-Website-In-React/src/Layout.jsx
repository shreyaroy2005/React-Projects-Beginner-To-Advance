import Header from "./Component/Header"
import {Outlet} from "react-router-dom"
import Footer from "./Component/Footer"

function Layout(){
    return(
        <>
        <Header />
        <Outlet />
        <Footer />
        </>
    )
}
export default Layout