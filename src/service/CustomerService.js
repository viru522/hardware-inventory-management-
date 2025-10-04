import httpCommon from "./http-common"


const getAll = () => {
    return httpCommon.get("/getAllCustomer");
}

const createCustomer = (Customer) => {
    return httpCommon.post("/createCustomer", Customer)
}

const getSingleCustomer = (id) => {
    return httpCommon.get(`/getSingleCustomer/${id}`)
}

const updteCustomer = (id, Customer) => {
    return httpCommon.put(`/updateCustomer/${id}`, Customer)
}

const deleteCustomer = (id) => {
    return httpCommon.delete(`/deleteCustomer/${id}`)
}

export default { getAll, createCustomer, getSingleCustomer, updteCustomer, deleteCustomer };