import axios from "axios";

const API_URL = "http://localhost:3000/students";

export async function getAllStudent() {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi fetch danh sách sinh viên:", error);
    throw error;
  }
}

