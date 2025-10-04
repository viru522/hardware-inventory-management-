import React, {  useState } from "react";
import Base from "../components/Base";
import CustomerService from "../service/CustomerService";

const CreateCustomer = () => {
  const[customer,setCustomer]=useState({
    name:"",
    contactnumber:"",
    productname:"",
    quantity:"",
    price:""
  })
  
  
  const handleChange=(field,event)=>{
    
    setCustomer({...customer,[event.target.name]:event.target.value});
  
  }

  const onSubmit=(event)=>{
   event.preventDefault();
  CustomerService.createCustomer(customer).then((resp)=>{
    setCustomer(resp.data);
  }).catch((error)=>{
    console.log(error)
  })
  }

  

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
                        htmlFor="exampleInputCustomerName"
                        className="form-label"
                      >
                        CustomerName
                      </label>
                      <input
                        type="text"
                       name="name"
                       value={customer.name}
                       onChange={(e)=>handleChange("name",e)}
                        className="form-control"
                        id="exampleInputCustomerName"
                        aria-describedby="CustomerNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="exampleInputCustomerName"
                        className="form-label"
                      >
                        Contactnumber
                      </label>
                      <input
                        type="text"
                        name="contactnumber"
                       value={customer.contactnumber}
                       onChange={(e)=>handleChange("contactnumber",e)}
                        className="form-control"
                        id="exampleInputCustomerName"
                        aria-describedby="CustomerNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="exampleInputPrice" className="form-label">
                      productname
                      </label>
                      <input
                        type="text"
                        name="productname"
                       value={customer.productname}
                       onChange={(e)=>handleChange("productname",e)}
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
                        price
                      </label>
                      <input
                      type="text"
                      name="price"
                      value={customer.price}
                      onChange={(e)=>handleChange("price",e)}
                        className="form-control"
                        id="exampleInputQuntity"
                        aria-describedby="QuantityNameHelp"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="exampleInputUrl" className="form-label">
                      quantity
                      </label>
                      <input
                      name="quantity"
                      value={customer.quantity}
                      onChange={(e)=>handleChange("quantity",e)}
                        className="form-control"
                        id="exampleInputUrl"
                        aria-describedby="UrlHelp"
                      />
                    </div>

                    <button type="submit" onClick={(e)=>onSubmit(e)}  className="btn btn-primary col-12">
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

export default CreateCustomer;
