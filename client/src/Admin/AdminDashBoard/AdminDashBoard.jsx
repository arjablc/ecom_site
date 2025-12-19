import React from "react";
import "./AdminDashBoard.css";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { NavLink } from "react-router";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  // Sample data for charts
  const weeklySalesData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Orders",
        data: [45, 60, 75, 80, 90, 110, 95],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const popularItemsData = {
    labels: ["Burger", "Pizza", "Sushi", "Pasta", "Salad"],
    datasets: [
      {
        label: "Popular Items",
        data: [120, 90, 70, 50, 40],
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
      },
    ],
  };

  const revenueComparisonData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Current Month",
        data: [12000, 15000, 18000, 22000],
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.4,
      },
      {
        label: "Previous Month",
        data: [10000, 13000, 16000, 19000],
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        tension: 0.4,
      },
    ],
  };

  // Stats data
  const stats = [
    { title: "Total Orders", value: "1,234", change: "+15% from last week" },
    { title: "Active Customers", value: "567", change: "+8% from last week" },
    { title: "New Customers", value: "89", change: "+5% from last week" },
  ];

  const trendingItems = [
    { name: "Spicy Chicken Burger", orders: 156 },
    { name: "Margherita Pizza", orders: 134 },
    { name: "California Sushi Roll", orders: 98 },
    { name: "Truffle Pasta", orders: 76 },
    { name: "Caesar Salad", orders: 65 },
  ];

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>FoodExpress Admin</h1>
        <p className="subtitle">Site Administration</p>
      </header>

      <div className="dashboard-grid">
        {/* Navigation Sidebar */}

        {/* Performance Stats */}
        <section className="performance-stats">
          <h3>Performance Overview</h3>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h4>{stat.title}</h4>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-change">{stat.change}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Weekly Sales Chart */}

        {/* Popular Items Chart */}
        <section className="chart-container">
          <h3>Most Popular Items</h3>
          <div className="chart-wrapper pie-chart">
            <Pie
              data={popularItemsData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: "right",
                  },
                },
              }}
            />
          </div>
        </section>

        {/* Revenue Comparison Chart */}
        <section className="chart-container full-width">
          <h3>Monthly Revenue Comparison</h3>
          <div className="chart-wrapper">
            <Line
              data={revenueComparisonData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: "top",
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function (value) {
                        return "Rs. " + value.toLocaleString();
                      },
                    },
                  },
                },
              }}
            />
          </div>
        </section>
        <section className="chart-container">
          <h3>Weekly Orders</h3>
          <div className="chart-wrapper">
            <Bar
              data={weeklySalesData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: "top",
                  },
                },
              }}
            />
          </div>
        </section>
        {/* Trending Items */}
        <section className="trending-items">
          <h3>Trending This Week</h3>
          <ul>
            {trendingItems.map((item, index) => (
              <li key={index}>
                <span className="item-name">{item.name}</span>
                <span className="item-orders">{item.orders} orders</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Financial Summary */}
        <section className="financial-summary">
          <h3>Financial Overview</h3>
          <div className="financial-card">
            <h4>Total Revenue (October)</h4>
            <p className="amount">Rs. 1,234,567.89</p>
            <p className="change">+3% increase from September</p>
          </div>
          <div className="financial-stats">
            <div className="stat">
              <h5>Last Week Revenue</h5>
              <p>Rs. 123,456.78</p>
            </div>
            <div className="stat">
              <h5>Last Week Expenses</h5>
              <p>Rs. 45,678.90</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
