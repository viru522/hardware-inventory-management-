import React, { useEffect, useState } from "react";
import ProductService from "../service/ProductService";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const getAllProduct = () => {
    ProductService.getAll()
      .then((resp) => {
        setProducts(resp.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getAllProduct();
  }, []);

  const handleDelete = (id) => {
    console.log('Printing id', id);
    ProductService.deleteProduct(id)
      .then(response => {
        getAllProduct();
      })
      .catch(error => {
        console.log('Something went wrong', error);
      })
  }

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="card shadow p-3 bg-body rounded">
              <div className="card-header text-center bg-white">
                <h2 className="text-uppercase">Product-section</h2>
              </div>
              <div className="card-body">
                <table className="table table-striped shadow-lg table-hover p-3">
                  <thead className="text-center">
                    <tr>
                      
                      <th scope="col">PRODUCTNAME</th>
                      <th scope="col">PRICE</th>
                      <th scope="col">QUANTITY</th>
                      <th scope="col">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {products.map((items) => (
                      <tr key={items.id}>
                        
                        <td>{items.productname}</td>
                        <td>{items.price}</td>
                        <td>{items.quantity}</td>
                        <td>
                          <Link className="btn btn-outline-success ms-2 mb-2" to={`/singleProduct/${items.id}`}>View</Link>
                          <Link className="btn btn-outline-info ms-2 mb-2" to={`/updateProduct/${items.id}`}>Update</Link>
                          <button onClick={() => {
                            handleDelete(items.id)
                          }} className="btn btn-outline-danger ms-2 mb-2">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;
