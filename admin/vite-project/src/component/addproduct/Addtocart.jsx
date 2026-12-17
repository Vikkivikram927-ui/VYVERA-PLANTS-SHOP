import { useState } from "react";
import "./Addtocart.css";
import { FaCloudUploadAlt } from "react-icons/fa";
import { API } from "../../config";

function AddtocartPage() {
    const [image, setImage] = useState(null);
    const [productItem, setProductsItems] = useState({
        name: "",
        price: "",
        description: "",
        categery: "plants",
        image: "",
    });

    const hadnlerImage = (e) => {
        setImage(e.target.files[0]);
    };

    const ListofProductItmes = (e) => {
        setProductsItems({ ...productItem, [e.target.name]: e.target.value });
    };

    const Add_product = async () => {
        if (!image) {
            return alert("Please select an image first");
        }

        const token = localStorage.getItem("token");
        if (!token) {
            return alert("Please log in as admin first");
        }

        try {
            // 1. Upload image
            const formData = new FormData();
            formData.append("productimage", image);

            const uploadRes = await fetch(`${API}/upload`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const responceData = await uploadRes.json();

            if (!responceData.success) {
                return alert("Image upload failed: " + (responceData.message || "Unknown error"));
            }

            // 2. Add product to database
            const product = {
                ...productItem,
                image: responceData.image_URL,
            };

            const addRes = await fetch(`${API}/addproducts`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(product),
            });

            const data = await addRes.json();

            if (data.success) {
                alert("Product added");
                setProductsItems({
                    name: "",
                    price: "",
                    description: "",
                    categery: "plants",
                    image: "",
                });
                setImage(null);
            } else {
                alert("Failed: " + (data.message || "Could not add product"));
            }
        } catch (err) {
            console.error(err);
            alert("Server error while adding product");
        }
    };

    return (
        <>
            <div className="entry-column">
                <div className="product-name">
                    <p>Product Name</p>
                    <input
                        name="name"
                        value={productItem.name}
                        onChange={ListofProductItmes}
                        type="text"
                        placeholder="type here"
                    />
                </div>
                <div className="product-price">
                    <p>Product Price</p>
                    <input
                        name="price"
                        value={productItem.price}
                        onChange={ListofProductItmes}
                        type="number"
                        placeholder="type here"
                    />
                </div>
                <div className="product-decription">
                    <p>Description</p>
                    <input
                        name="description"
                        value={productItem.description}
                        onChange={ListofProductItmes}
                        type="text"
                        placeholder="type here"
                    />
                </div>
                <div className="products-catgery">
                    <p>Products Categery</p>
                    <select
                        name="categery"
                        value={productItem.categery}
                        onChange={ListofProductItmes}
                        className="select-categry"
                    >
                        <option value="plants">Plants</option>
                        <option value="seeds">Seeds</option>
                        <option value="pots">Pots</option>
                        <option value="products">Products</option>
                        <option value="Plantcare">Plantcare</option>
                        <option value="Stores">Stores</option>
                    </select>
                </div>
                <br />
                <p>Image Upload</p>
                <div className="upload-form">
                    <label htmlFor="file-input">
                        {image ? (
                            <img
                                src={URL.createObjectURL(image)}
                                alt="preview"
                                className="upload-preview"
                            />
                        ) : (
                            <FaCloudUploadAlt size={50} />
                        )}
                    </label>
                    <input
                        onChange={hadnlerImage}
                        type="file"
                        name="image"
                        id="file-input"
                        hidden
                    />
                </div>
                <br />

                <button onClick={Add_product} className="buttob-add-image">
                    Add
                </button>
            </div>
        </>
    );
}

export default AddtocartPage;