import React from "react";
import axios from "axios";
import { base_url } from "../services/ProductApi";
import { useForm } from "react-hook-form";

function ProductForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        const payload = {
            title: data.title,
            price: Number(data.price),
            category: data.category,
            description: data.description,
            image: data.image,
            rating: {
                rate: Number(data.rate),
                count: Number(data.count)
            }
        };

        try {
            const response = await axios.post(base_url, payload);
            console.log("Product added:", response.data);
            alert("Product added successfully");
            reset();
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Error submitting form");
        }
    };

    return (
        <div style={{ margin: "0px auto" }}>

            <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm">
                <h5 className="mb-3">Add Product</h5>


                <div className="mb-3">
                    <label className="form-label">Product Title</label>
                    <input
                        type="text"
                        className={`form-control ${errors.title ? "is-invalid" : ""}`}
                        placeholder="Enter product title"
                        {...register("title", { required: "Title is required" })}
                    />
                    {errors.title && (
                        <div className="invalid-feedback">{errors.title.message}</div>
                    )}
                </div>


                <div className="mb-3">
                    <label className="form-label">Price</label>
                    <input
                        type="number"
                        className={`form-control ${errors.price ? "is-invalid" : ""}`}
                        placeholder="Enter price"
                        {...register("price", { required: "Price is required" })}
                    />
                    {errors.price && (
                        <div className="invalid-feedback">{errors.price.message}</div>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label">Category</label>
                    <input
                        type="text"
                        className={`form-control ${errors.category ? "is-invalid" : ""}`}
                        placeholder="Enter category"
                        {...register("category", { required: "Category is required" })}
                    />
                    {errors.category && (
                        <div className="invalid-feedback">{errors.category.message}</div>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                        rows="3"
                        className={`form-control ${errors.description ? "is-invalid" : ""}`}
                        placeholder="Enter description"
                        {...register("description", { required: "Description is required" })}
                    />
                    {errors.description && (
                        <div className="invalid-feedback">
                            {errors.description.message}
                        </div>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                        type="text"
                        className={`form-control ${errors.image ? "is-invalid" : ""}`}
                        placeholder="https://example.com/image.png"
                        {...register("image", { required: "Image URL is required" })}
                    />
                    {errors.image && (
                        <div className="invalid-feedback">{errors.image.message}</div>
                    )}
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Rating</label>
                        <input
                            type="number"
                            step="0.1"
                            className={`form-control ${errors.rate ? "is-invalid" : ""}`}
                            placeholder="4.5"
                            {...register("rate", { required: "Rating is required" })}
                        />
                        {errors.rate && (
                            <div className="invalid-feedback">{errors.rate.message}</div>
                        )}
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Rating Count</label>
                        <input
                            type="number"
                            className={`form-control ${errors.count ? "is-invalid" : ""}`}
                            placeholder="120"
                            {...register("count", { required: "Rating count is required" })}
                        />
                        {errors.count && (
                            <div className="invalid-feedback">{errors.count.message}</div>
                        )}
                    </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Add Product
                </button>
            </form>

        </div>
    );
}

export default ProductForm;
