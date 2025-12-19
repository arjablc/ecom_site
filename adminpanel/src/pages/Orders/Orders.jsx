import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Orders.css";

const OrderManagement = () => {
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [action, setAction] = useState("");

  // Sample order data
  const orders = [
    {
      id: "FD-000014",
      customer: "John Doe",
      amount: 272.89,
      status: "Processing",
      date: "2023-11-15",
    },
    {
      id: "FD-000012",
      customer: "Jane Smith",
      amount: 1088.53,
      status: "Processing",
      date: "2023-11-14",
    },
    {
      id: "FD-000010",
      customer: "Mike Johnson",
      amount: 272.89,
      status: "Pending",
      date: "2023-11-14",
    },
    {
      id: "FD-000013",
      customer: "Sarah Williams",
      amount: 1088.53,
      status: "Pending",
      date: "2023-11-13",
    },
    {
      id: "FD-000011",
      customer: "David Brown",
      amount: 272.89,
      status: "Pending",
      date: "2023-11-13",
    },
    {
      id: "FD-000000",
      customer: "Emily Davis",
      amount: 1097.79,
      status: "Processing",
      date: "2023-11-12",
    },
    {
      id: "FD-000016",
      customer: "Robert Wilson",
      amount: 568.95,
      status: "Processing",
      date: "2023-11-12",
    },
    {
      id: "FD-000015",
      customer: "Lisa Taylor",
      amount: 568.95,
      status: "Processing",
      date: "2023-11-11",
    },
  ];

  const toggleOrderSelection = (orderId) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleBulkAction = () => {
    // Implement bulk action logic here
    console.log(`Performing ${action} on orders:`, selectedOrders);
    alert(`Action "${action}" applied to ${selectedOrders.length} orders`);
    setSelectedOrders([]);
    setAction("");
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Processing":
        return "status-processing";
      case "Pending":
        return "status-pending";
      case "Completed":
        return "status-completed";
      case "Cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  };

  return (
    <div className="order-management">
      <header className="management-header">
        <h1>FoodExpress Admin</h1>
        <p className="subtitle">Select order to change</p>
      </header>

      <div className="management-container">
        {/* Main Content */}
        <main className="order-content">
          <div className="order-header">
            <h2>Orders</h2>
            <div className="order-actions">
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                disabled={selectedOrders.length === 0}
              >
                <option value="">Select action</option>
                <option value="process">Mark as Processing</option>
                <option value="complete">Mark as Completed</option>
                <option value="cancel">Cancel Order</option>
                <option value="print">Print Receipts</option>
              </select>
              <button
                onClick={handleBulkAction}
                disabled={!action || selectedOrders.length === 0}
              >
                Go
              </button>
            </div>
          </div>

          <div className="order-selection">
            <input
              type="checkbox"
              id="select-all"
              checked={
                selectedOrders.length === orders.length && orders.length > 0
              }
              onChange={() => {
                if (selectedOrders.length === orders.length) {
                  setSelectedOrders([]);
                } else {
                  setSelectedOrders(orders.map((order) => order.id));
                }
              }}
            />
            <label htmlFor="select-all">
              {selectedOrders.length} of {orders.length} selected
            </label>
          </div>

          <div className="order-list-container">
            <table className="order-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleOrderSelection(order.id)}
                      />
                    </td>
                    <td>
                      <Link to={`/admin/orders/${order.id}`}>{order.id}</Link>
                    </td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>Rs. {order.amount.toFixed(2)}</td>
                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn view-btn">View</button>
                      <button className="action-btn edit-btn">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrderManagement;
