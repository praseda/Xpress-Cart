// import React from "react";
// import { useSelector } from "react-redux";

// const Order = () => {
//   const user = useSelector((state) => state.auth.user);
//   const orders = JSON.parse(localStorage.getItem(user.email)) || [];

//   return (
//     <div className="container mt-3">
//       <h3>My Orders</h3>
//       {orders.length === 0 ? (
//         <h5>No Order Found!!</h5>
//       ) : (
//         orders.map((order) => (
//           <div key={order.id} className="card mb-2 p-3">
//             <h5>Order ID : {order.id}</h5>
//             <h6>Order Date : {order.date}</h6>
//             <h5>Total : ₹ {order.total}</h5>
//             <ul>
//               {order.items.map((item) => (
//                 <li key={item.id}>
//                   {item.name} X {item.quantity} = ₹ {item.price * item.quantity}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Order;

import React, { useRef } from "react";
import { useSelector } from "react-redux";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import './Order.css';

const Order = () => {
  const user = useSelector((state) => state.auth.user);

  // ✅ Safe access to user.email
  const orders = user?.email
    ? JSON.parse(localStorage.getItem(user.email)) || []
    : [];

  // Store references for each order card
  const invoiceRefs = useRef({});

  const generatePDF = async (orderId) => {
    const input = invoiceRefs.current[orderId];

    if (!input) {
      return;
    }

    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${orderId}.pdf`);
  };
  return (
    <div className="container mt-3">
      <h3>🧾 My Orders</h3>

      {orders.length === 0 ? (
        <div className="alert alert-info">No orders found.</div>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="card mb-3 p-3 shadow"
            ref={(el) => (invoiceRefs.current[order.id] = el)}
          >
            <h4 className="text-center mb-3">INVOICE</h4>
            <div className="mb-3">
              <h5>
                <strong>Order ID:</strong> {order.id}
              </h5>
              <h6>
                <strong>Order Date:</strong> {order.date}
              </h6>
              <h6>Customer: {order.user?.name || "Guest"}</h6>
              <h6>Email: {order.user?.email}</h6>
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>₹{item.price}</td>
                      <td>{item.quantity}</td>
                      <td>
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h5>
                <strong>Total:</strong> ₹ {order.total.toLocaleString("en-IN")}
              </h5>
            </div>

            {/* <ul className="mt-2">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} × {item.quantity} = ₹{" "}
                  {(item.price * item.quantity).toLocaleString("en-IN")}
                </li>
              ))}
            </ul> */}

            {/* Invoice Download Button */}
            <div className="text-end mt-3 no-print">
              <button
                className="btn btn-sm btn-outline-primary mt-2"
                onClick={() => generatePDF(order.id)}
              >
                Download Invoice
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Order;
