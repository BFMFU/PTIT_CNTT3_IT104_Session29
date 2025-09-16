import React from "react";

export default function StudentRow({ student, onDelete }) {
  return (
    <tr>
      <td>
        <input type="checkbox" />
      </td>
      <td>{student.student_name}</td>
      <td>{student.email}</td>
      <td>{student.address}</td>
      <td>{student.phone}</td>
      <td>
        <button className="btn btn-warning btn-sm me-2">✏️</button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(student)}
        >
          🗑️
        </button>
      </td>
    </tr>
  );
}
