import React, { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';

const Dashboard = () => {

    return (
        <div className="container-fluid mt-4">
            <h3 className="mb-4">Product Dashboard</h3>

            <div className="row">
                <div className="col-md-4">
                    <ProductForm />
                </div>
                <div className="col-md-8">
                    <ProductList />
                </div>
            </div>
        </div>
    )
}

export default Dashboard;