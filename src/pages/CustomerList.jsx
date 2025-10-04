import React, { useEffect, useState } from "react";
import CustomerService from "../service/CustomerService";
import Base from "../components/Base";



const CustomerList = () => {
    const [Customers, setCustomers] = useState([]);

    const getAllCustomer = () => {
      CustomerService.getAll()
        .then((resp) => {
          setCustomers(resp.data);
        })
        .catch((error) => {
          console.log(error);
        });
    };
    useEffect(() => {
        getAllCustomer();
    }, []);

    const handleDelete = (id) => {
        console.log('Printing id', id);
       CustomerService.deleteCustomer(id)
          .then(response => {
            getAllCustomer();
          })
          .catch(error => {
            console.log('Something went wrong', error);
          })
      }
  
  
    return (
      <>
       <Base>
       <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="card shadow p-3 bg-body rounded mt-4">
                <div className="card-header text-center bg-white">
                  <h2 className="text-uppercase">Order-History</h2>
                </div>
                <div className="card-body p-md-3">
                  <table className="table table-secondary table-hover p-3 m-3">
                    <thead className="text-center">
                      <tr>
                        
                        <th scope="col">CustomerName</th>
                        <th scope="col">ContactNumber</th>
                        <th scope="col">OrderName</th>
                        <th scope="col">Total</th>
                        <th scope="col">Action</th>

                      </tr>
                    </thead>
                    <tbody className="text-center">
                      {Customers.map((items) => (
                        <tr key={items.id}>
                          
                          <td>{items.name}</td>
                          <td>{items.contactnumber}</td>
                          <td>{items.productname}</td>
                          <td>{items.quantity*items.price}</td>
                          <td><button onClick={() => {
                            handleDelete(items.cid)
                          }} className="btn btn-danger ms-2 mb-2">Delete</button></td>
                          
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
       </Base>
      </>
    );
}

export default CustomerList
