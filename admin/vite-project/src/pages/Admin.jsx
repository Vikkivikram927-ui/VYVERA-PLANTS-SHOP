import { useState } from "react"
import AddtocartPage from "../component/addproduct/Addtocart"
import ListProduct from "../component/Listproduct/ListProduct"
import SideBar from "../component/sidebar/sidebar"
import Login from "../component/login/Login"
import { Route, Routes, Navigate } from "react-router-dom"
import "./Admin.css"

function Admin() {
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"))

    if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />

    return (
        <div className="admin">
            <SideBar />
            <Routes>
                <Route path="/" element={<Navigate to="/productlist" replace />} />
                <Route path="/addproduct" element={<AddtocartPage />} />
                <Route path="/productlist" element={<ListProduct />} />
            </Routes>
        </div>
    )
}

export default Admin