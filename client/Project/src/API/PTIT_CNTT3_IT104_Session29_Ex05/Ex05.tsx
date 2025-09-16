import React, { useEffect } from "react";
import axios from "axios";

const getStudentById = async (id:any) => {
  try {
    const response = await axios.get(`http://localhost:8000/student/${id}`);
    return response.data;
  } catch (error:any) {
    if (error.response && error.response.status === 404) {
      console.error("Không tìm thấy bản ghi");
    } else {
      console.error("Lỗi khi gọi API:", error);
    }
    return null;
  }
};

export default function Ex05() {
  useEffect(() => {
    getStudentById(3).then((student) => {
      if (student) {
        console.log("Thông tin sinh viên:", student);
      } else {
        console.log("Không tìm thấy bản ghi");
      }
    });
  }, []);

  return (
    <div>
      <h2>Ex05</h2>
      <p>👉 Mở console để xem kết quả tìm sinh viên</p>
    </div>
  );
}
