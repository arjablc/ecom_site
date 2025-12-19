import React from "react";
import "./Transactions.css";

const Transactions = () => {
  const transactions = [
    {
      gateway: "Khalti",
      orderId: "a1b2c3d4-e5f6-7890-1234-567890abcdef",
      amount: 149.99,
      requestedAt: "July 15, 2024, 10:15 a.m.",
      responseAt: "July 15, 2024, 10:17 a.m.",
      verificationAttempts: 1,
      status: "Completed",
      verified: true,
      verifiedAt: "July 15, 2024, 10:18 a.m.",
    },
    {
      gateway: "cashondelivery",
      orderId: "b2c3d4e5-f6a7-8901-2345-67890abcdef1",
      amount: 89.5,
      requestedAt: "July 16, 2024, 3:45 p.m.",
      responseAt: "-",
      verificationAttempts: 0,
      status: "Pending",
      verified: false,
      verifiedAt: "-",
    },
    {
      gateway: "cashondelivery",
      orderId: "c3d4e5f6-a7b8-9012-3456-7890abcdef12",
      amount: 225.75,
      requestedAt: "July 17, 2024, 9:30 a.m.",
      responseAt: "July 17, 2024, 9:31 a.m.",
      verificationAttempts: 1,
      status: "Completed",
      verified: true,
      verifiedAt: "July 17, 2024, 9:32 a.m.",
    },
    {
      gateway: "khalti",
      orderId: "d4e5f6a7-b8c9-0123-4567-890abcdef123",
      amount: 199.0,
      requestedAt: "July 18, 2024, 1:20 p.m.",
      responseAt: "July 18, 2024, 1:21 p.m.",
      verificationAttempts: 1,
      status: "Refunded",
      verified: true,
      verifiedAt: "July 18, 2024, 1:22 p.m.",
    },
    {
      gateway: "cashondelivery",
      orderId: "e5f6a7b8-c9d0-1234-5678-90abcdef1234",
      amount: 65.25,
      requestedAt: "July 19, 2024, 4:10 p.m.",
      responseAt: "-",
      verificationAttempts: 2,
      status: "Failed",
      verified: false,
      verifiedAt: "-",
    },
    {
      gateway: "Bank Transfer",
      orderId: "f6a7b8c9-d0e1-2345-6789-0abcdef12345",
      amount: 450.0,
      requestedAt: "July 20, 2024, 11:05 a.m.",
      responseAt: "July 20, 2024, 11:10 a.m.",
      verificationAttempts: 1,
      status: "Processing",
      verified: true,
      verifiedAt: "July 20, 2024, 11:12 a.m.",
    },
    {
      gateway: "khalti",
      orderId: "a7b8c9d0-e1f2-3456-789a-bcdef1234567",
      amount: 120.0,
      requestedAt: "July 21, 2024, 2:30 p.m.",
      responseAt: "July 21, 2024, 2:35 p.m.",
      verificationAttempts: 3,
      status: "Completed",
      verified: true,
      verifiedAt: "July 21, 2024, 2:40 p.m.",
    },
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "var(--status-completed)";
      case "pending":
        return "var(--status-pending)";
      case "failed":
        return "var(--status-failed)";
      case "refunded":
        return "var(--status-refunded)";
      case "processing":
        return "var(--status-processing)";
      default:
        return "var(--text-muted)";
    }
  };

  const getVerificationAttemptsColor = (attempts) => {
    if (attempts === 0) return "var(--attempts-none)";
    if (attempts === 1) return "var(--attempts-one)";
    return "var(--attempts-multiple)";
  };

  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <h1>Transaction History</h1>
        <div className="transactions-controls">
          <div className="search-box">
            <input type="text" placeholder="Search transactions..." />
          </div>
          <div className="filters">
            <select>
              <option>All Statuses</option>
              <option>Completed</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="transactions-table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Gateway</th>
              <th>Order ID</th>
              <th>Amount</th>
              <th>Requested At</th>
              <th>Status</th>
              <th>Verification</th>
              <th>Verified</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index}>
                <td className="gateway-cell">
                  <span
                    className={`gateway-badge ${tx.gateway
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {tx.gateway}
                  </span>
                </td>
                <td className="order-id">{tx.orderId}</td>
                <td className="amount">${tx.amount.toFixed(2)}</td>
                <td className="requested-at">{tx.requestedAt}</td>
                <td className="status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(tx.status) }}
                  >
                    {tx.status}
                  </span>
                </td>
                <td
                  className="verification-attempts"
                  style={{
                    color: getVerificationAttemptsColor(
                      tx.verificationAttempts
                    ),
                  }}
                >
                  {tx.verificationAttempts}{" "}
                  {tx.verificationAttempts === 1 ? "attempt" : "attempts"}
                </td>
                <td className="verified">
                  <span
                    className={`verified-badge ${
                      tx.verified ? "verified-true" : "verified-false"
                    }`}
                  >
                    {tx.verified ? "✓ Verified" : "✗ Unverified"}
                    {tx.verified && (
                      <span className="verified-at">{tx.verifiedAt}</span>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
