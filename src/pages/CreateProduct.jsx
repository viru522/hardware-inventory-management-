import React, { useEffect, useState } from "react";
import Base from "../components/Base";
import ProductService from "../service/ProductService";
import { useNavigate, useParams } from "react-router-dom";

const CreateProduct = () => {
  const [productname, setProductname] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  const createProduct = (e) => {
    e.preventDefault();

    const product = { productname, price, quantity, url, id };
    if (id) {
      //update
      console.log(id);
      ProductService.updteProduct(id ,product)
        .then((response) => {
          console.log("Employee data updated successfully", response.data);
          navigate("/");
        })
        .catch((error) => {
          console.log("Something went wrong", error);
        });
    } else {
      //create
      ProductService.createProduct(product)
        .then((response) => {
          console.log("employee added successfully", response.data);
          navigate("/")
        })
        .catch((error) => {
          console.log("something went wroing", error);
        });
    }
  }
  useEffect(() => {
    if (id) {
        ProductService.getSingleProduct(id)
            .then(products => {
                setProductname(products.data.productname);
                setPrice(products.data.price);
                setQuantity(products.data.quantity);
                setUrl(products.data.url);
            })
            .catch(error => {
                console.log('Something went wrong', error);
            })
    }
}, [])

  return (
    <div>
      <Base>
        <div className="container mt-3">
          <div className="row">
            <div className="col-6 offset-3">
              <div className="card shadow p-3 bg-body rounded">
                <div className="card-body">
                  <form>
                    <div className="mb-3">
                      <label
                        htmlFor="exampleInputProductName"
                        className="form-label"
                      >
                        ProductName
                      </label>
                      <input
                        type="text"
                        name="productname"
                        value={productname}
                        onChange={(e) => setProductname(e.target.value)}
                        className="form-control"
                        id="exampleInputProductName"
                        aria-describedby="ProductNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="exampleInputPrice" className="form-label">
                        Price
                      </label>
                      <input
                        type="number"
                        name="price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="form-control"
                        id="exampleInputPrice"
                        aria-describedby="PriceNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="exampleInputQuntity"
                        className="form-label"
                      >
                        Quantity
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="form-control"
                        id="exampleInputQuntity"
                        aria-describedby="QuantityNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="exampleInputUrl" className="form-label">
                        Url
                      </label>
                      <input
                        type="text"
                        name="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="form-control"
                        id="exampleInputUrl"
                        aria-describedby="UrlHelp"
                      />
                    </div>

                    <button type="submit" onClick={(e)=>createProduct(e)} className="btn btn-primary col-12">
                      Submit
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Base>
    </div>
  );
};

export default CreateProduct;
