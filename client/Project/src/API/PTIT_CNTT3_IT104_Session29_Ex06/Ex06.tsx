import React, { useEffect } from "react";
import axios from "axios";

const createStudent = async (student:any) => {
  try {
    const response = await axios.post("http://localhost:8000/student", student);
    console.log("Kết quả từ server:", response.data);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi thêm sinh viên:", error);
    return null;
  }
};

export default function Ex06() {
  useEffect(() => {
    const newStudent = {
      id: 6,
      name: "Nguyễn Văn D",
      age: 21,
      email: "nguyenvand@example.com",
      address: "Đà Nẵng",
    };

    createStudent(newStudent);
  }, []);

  return (
    <div>
      <h2>Ex06</h2>
      <p>👉 Mở console để xem kết quả thêm sinh viên</p>
    </div>
  );
}
