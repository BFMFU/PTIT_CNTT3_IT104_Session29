import React, { useEffect } from "react";
import axios from "axios";

const getAllStudent = async () => {
  try {
    const response = await axios.get("http://localhost:8000/student");
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API:", error);
    return [];
  }
};

export default function Ex03VaEx04() {
  useEffect(() => {
    getAllStudent().then((students) => {
      console.log("Danh sách sinh viên:");
      students.forEach((s:any) => {
        console.log(
          `ID: ${s.id}, Tên: ${s.student_name}, Email: ${s.email}, Trạng thái: ${s.status}`
        );
      });
    });
  }, []);

  return (
    <div>
      <h2>Ex03 & Ex04</h2>
      <p>👉 Mở console để xem danh sách sinh viên</p>
    </div>
  );
}
