import { useEffect } from "react"
import { getAllStudent} from "../services/studentService";

export default function StudentList() {
    useEffect (() => {
        getAllStudent().then((data) => {
            console.log("Danh sách sinh viên: ", data);
        }).catch((err) => {
            console.log("Lỗi khi fetch sinh viên: ", err);      
        })
    }, [])

    return (
        <div>
            <h2>Xem sinh viên trong console</h2>
        </div>
    )
}