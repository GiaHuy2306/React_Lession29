import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentId() {
    const [value, setValue] = useState([]);
    useEffect(() => {
        axios
        .get("http://localhost:3000/students/1")
        .then((res) => {
            setValue(res.data);
        })
        .catch(() => {
            console.log("Không lấy đc dữ liệu");
        })
    }, []);
    useEffect (() => {
        if (value) {
            console.log("Thông tin sinh viên:", value);
            
        }
    }, [value]);
    return(
        <div>
            <h2>Sinh viên theo id</h2>
        </div>
    )
}