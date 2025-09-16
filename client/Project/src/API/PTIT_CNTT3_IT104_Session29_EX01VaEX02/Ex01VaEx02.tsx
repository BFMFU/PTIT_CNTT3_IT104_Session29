import React, { useEffect } from 'react';

export default function Ex01VaEx02() {
  useEffect(() => {
    fetch("http://localhost:8000/product")
      .then(response => response.json())
      .then(data => {
        console.log("Danh sách sản phẩm:", data);

        data.forEach((product:any) => {
          console.log(
            `${product.id}. ${product.product_name} - ${product.price} VND (SL: ${product.quantity})`
          );
        });
      })
      .catch(error => {
        console.error("Lỗi khi gọi API:", error);
      });
  }, []);

  return (
    <div>
      <h2>Ex01 & Ex02</h2>
      <p>👉 Mở console để xem danh sách sản phẩm được in ra</p>
    </div>
  );
}
