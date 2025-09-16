import { useEffect } from "react"
import { getAllProduct } from "../services/productService"

export default function ProductList() {
    useEffect (() => {
        getAllProduct().then((data) => {
            console.log("Danh sách sản phẩm: ", data);
        }).catch((err) => {
            console.log("Lỗi khi fetch sản phẩm: ", err);
            
        })
    }, [])
    return (
        <div>
            <h2>Xem sản phẩm trong console</h2>
        </div>
    )
}