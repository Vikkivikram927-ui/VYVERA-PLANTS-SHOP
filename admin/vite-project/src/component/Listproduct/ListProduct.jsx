import { useState, useEffect } from "react";
import "./ListProduct.css";
import { AiTwotoneDelete } from "react-icons/ai";
import { API } from "../../config";

function ListProduct() {
    const [allproducts, setAllProducts] = useState([]);

    const fetchInfo = async () => {
        try {
            const res = await fetch(`${API}/allproductsdata`);
            const data = await res.json();
            setAllProducts(Array.isArray(data) ? data : data.products || []);
        } catch (err) {
            console.error("Failed to fetch products:", err);
        }
    };

    useEffect(() => {
        fetchInfo();
    }, []);

    const Remove_Product = async (id) => {
        const token = localStorage.getItem("token");
        if (!token) {
            return alert("Please log in as admin first");
        }

        try {
            const res = await fetch(`${API}/removeproducts`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ id }),
            });

            const data = await res.json();

            if (data.success) {
                await fetchInfo();
            } else {
                alert("Failed to remove product: " + (data.message || "Unauthorized or error"));
            }
        } catch (err) {
            console.error(err);
            alert("Server error while removing product");
        }
    };

    return (
        <>
            <div className="all-products-list">
                <h2>all product list</h2>
                {allproducts.map((product) => (
                    <div key={product.id ?? product._id} className="data-product-list-details">
                        <img src={product.image} alt={product.name || "product image"} />
                        <h3>{product.name}</h3>
                        <i>${product.price}</i>
                        <h5>{product.categery}</h5>
                        <p>{product.description}</p>
                        <div className="svg-icons">
                            <AiTwotoneDelete
                                style={{ cursor: "pointer" }}
                                onClick={() => Remove_Product(product.id)}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default ListProduct;