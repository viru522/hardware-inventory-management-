import React, { useEffect, useState } from 'react'
import Base from '../components/Base'
import { Link, useParams } from 'react-router-dom';
import ProductService from '../service/ProductService';

const SingleProduct = () => {
    const [singlepro, setSinglePro] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            ProductService.getSingleProduct(id).then((resp) => {
                setSinglePro(resp.data);
            }).catch((error) => {
                console.log(error);
            })
        }
    })

    return (
        <Base>
            <div className="container">
                <div className="row">
                    <div className="col-4 offset-3">
                        <div className="card mt-2 shadow p-3 bg-body rounded  d-flex justify-content-center  align-items-center" >
                            <img src={singlepro.url} className="card-img-top rounded shadow-sm p-3 mb-auto bg-body  " style={{height:"300px",width:"300px"
                            }} alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Productname : {singlepro.productname}</h5>
                                <h5 className="card-title">Price       :{singlepro.price}</h5>
                                <h5 className="card-title mb-3">Quantity Available :{singlepro.quantity}</h5>
                                
                                
                                <Link to="/" className="btn btn-primary col-12">Back</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </Base>
    )
}

export default SingleProduct