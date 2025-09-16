import React, { useEffect, useState } from "react";
import axios from "axios";
import StudentTable from "./components/StudentTable";
import DeleteModal from "./components/DeleteModal";

export default function Ex07_Ex08_Ex09() {
  const [students, setStudents] = useState([]);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8000/student");
      setStudents(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách sinh viên:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (student:any) => {
    setStudentToDelete(student);
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;

    try {
      await axios.delete(`http://localhost:8000/student/${studentToDelete.id}`);
      setStudentToDelete(null);
      fetchData();
    } catch (error) {
      console.error("Lỗi khi xóa sinh viên:", error);
    }
  };

  const handleCancelDelete = () => {
    setStudentToDelete(null);
  };

  const totalRecords = students.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = students.slice(indexOfFirstRecord, indexOfLastRecord);

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h4>
            Quản lý <b>sinh viên</b>
          </h4>
          <button className="btn btn-success">+ Thêm mới sinh viên</button>
        </div>
        <div className="card-body">
          <StudentTable students={currentRecords} onDelete={handleDeleteClick} />

          <p>
            Hiển thị {currentRecords.length}/{totalRecords} bản ghi
          </p>

          <nav>
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                >
                  Trước
                </button>
              </li>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <li
                  key={page}
                  className={`page-item ${page === currentPage ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setCurrentPage(page)}>
                    {page}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                >
                  Sau
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {studentToDelete && (
        <DeleteModal
          student={studentToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  );
}
