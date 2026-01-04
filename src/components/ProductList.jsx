import React, { useEffect, useState } from "react";
import axios from "axios";
import { base_url } from "../services/ProductApi";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const fetchProducts = async () => {
    const res = await axios.get(base_url);
    setProducts(res.data);
    setFilteredProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let temp = products;

    if (search) {
      temp = temp.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      temp = temp.filter((p) => p.category === category);
    }

    setFilteredProducts(temp);
  }, [search, category, products]);

  const categories = [...new Set(products.map((p) => p.category))];

  const onEdit = (product) => {
    setSelectedProduct({ ...product });
  };

  const handleChange = (e) => {
    setSelectedProduct({
      ...selectedProduct,
      [e.target.name]: e.target.value
    });
  };


  const updateProduct = async () => {
    try {
      const res = await axios.put(
        `${base_url}/${selectedProduct.id}`,
        selectedProduct
      );

      setProducts(
        products.map((p) =>
          p.id === selectedProduct.id ? res.data : p
        )
      );

      alert("Product updated successfully");
      document.getElementById("closeModal").click();
    } catch (error) {
      console.error("Update error:", error);
    }
  };


  const onDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`${base_url}/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <>

      <div className="card p-3 mb-3 shadow-sm">
        <div className="row g-2">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <button
              className="btn btn-secondary w-100"
              onClick={() => {
                setSearch("");
                setCategory("");
                setFilteredProducts(products);
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Title</th>
            <th>Image</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>
                <img src={p.image} alt="" width="40" />
              </td>
              <td>${p.price}</td>
              <td>{p.category}</td>
              <td>{p.description}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2 m-2"
                  data-bs-toggle="modal"
                  data-bs-target="#editModal"
                  onClick={() => onEdit(p)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger me-2"
                  onClick={() => onDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Update Product */}
      <div className="modal fade" id="editModal">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5>Edit Product</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="closeModal"
              ></button>
            </div>

            {selectedProduct && (
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  name="title"
                  value={selectedProduct.title}
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-2"
                  name="price"
                  type="number"
                  value={selectedProduct.price}
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-2"
                  name="category"
                  value={selectedProduct.category}
                  onChange={handleChange}
                />

                <textarea
                  className="form-control"
                  name="description"
                  value={selectedProduct.description}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={updateProduct}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;
