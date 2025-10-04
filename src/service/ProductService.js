import httpCommon from "./http-common"


const getAll=()=>{
    return httpCommon.get("/getAllProduct");
}

const createProduct=(product)=>{
    return httpCommon.post("/createProduct",product)
}

const getSingleProduct=(id)=>{
    return httpCommon.get(`/getSingleProduct/${id}`)
}

const updteProduct=(id ,product)=>{
    return httpCommon.put(`/updateProduct/${id}`,product)
}

const deleteProduct=(id)=>{
    return httpCommon.delete(`/deleteProduct/${id}`)
}

export default{getAll,createProduct,getSingleProduct,updteProduct,deleteProduct};