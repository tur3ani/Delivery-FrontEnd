import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./components/LoginPage";
import NotFound from "./components/NotFound";
import { mockOrders, mockUsers } from "./data/mockData";
import StaffOrdersPage from "./components/StaffOrdersPage";
import StaffCustomersPage from "./components/StaffCustomersPage";
import DriverDeliveriesPage from "./components/DriverDeliveriesPage";

// Temporary placeholders until we build each page
const CustomerOrdersPage = () => <h2>Customer Orders & Tracking (Next)</h2>;
const PlaceOrderPage = () => <h2>Customer Place New Order (Next)</h2>;
const StaffOrdersPage = () => <h2>Staff Orders & Create (Next)</h2>;
const StaffCustomersPage = () => <h2>Staff Customers & Reports (Next)</h2>;
const DriverDeliveriesPage = () => <h2>Driver Assigned Deliveries (Next)</h2>;

function App() {
const [orders, setOrders] = useState(mockOrders);
const [customers, setCustomers] = useState(
  mockUsers.filter((u) => u.role === "customer")
);
const drivers = mockUsers.filter((u) => u.role === "driver");

  return (
    <>
      <AuthProvider>
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/customer/orders"
              element={
                <ProtectedRoute allowedRoles={["customer"]}>
                  <CustomerOrdersPage orders={orders} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/new-order"
              element={
                <ProtectedRoute allowedRoles={["customer"]}>
                  <PlaceOrderPage orders={orders} setOrders={setOrders} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/staff/orders"
              element={
                <ProtectedRoute allowedRoles={["staff"]}>
                  <StaffOrdersPage
                    orders={orders}
                    setOrders={setOrders}
                    customers={customers}
                    drivers={drivers}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/staff/customers"
              element={
                <ProtectedRoute allowedRoles={["staff"]}>
                  <StaffCustomersPage
                    customers={customers}
                    setCustomers={setCustomers}
                    orders={orders}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/driver/deliveries"
              element={
                <ProtectedRoute allowedRoles={["driver"]}>
                  <DriverDeliveriesPage orders={orders} setOrders={setOrders} />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
    </>
  );
}

export default App
