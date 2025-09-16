import React from "react";
import StudentRow from "./StudentRow";

export default function StudentTable({ students, onDelete }) {
  return (
    <table className="table table-bordered">
      <thead className="table-light">
        <tr>
          <th></th>
          <th>Tên sinh viên</th>
          <th>Email</th>
          <th>Địa chỉ</th>
          <th>Số điện thoại</th>
          <th>Lựa chọn</th>
        </tr>
      </thead>
      <tbody>
        {students.length > 0 ? (
          students.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              onDelete={onDelete}
            />
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              Không có dữ liệu
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
