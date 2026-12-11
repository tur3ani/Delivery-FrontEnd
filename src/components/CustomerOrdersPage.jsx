import {useState, useContext} from "react";
import {AuthContext} from "../context/AuthContext";


const STEPS = ["Pending",  "Confirmed", "Preparing", "Shipped", "Delivered"];


const CustomerOrdersPage = ({orders}) => {
    const { user} = useContext(AuthContext);
    const [search, setSearch] = useState("");
    const [selectedId, setSelectedId] =  useState(null);

    const myOrders = orders.filter((o) => o.customerId === user.id);
    const filtered = myOrders.filter((o) => o.orderCode.toLowerCase().includes(search.toLowerCase()));

    const selected = filtered.find((o) => o.id === selectedId ) || filtered[0] || null;
    const stepIndex = selected ? STEPS.indexOf(selected.status): -1;

    return (
    <div className="page-container">
      <h2>My Orders & Tracking</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by Order ID (e.g. ORD-1042)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="muted-text">No orders found.</p>
      ) : (
        <div className="two-col-layout">
          <div className="card">
            <h3>My Orders ({filtered.length})</h3>
            {filtered.map((o) => (
              <div
                key={o.id}
                onClick={() => setSelectedId(o.id)}
                className={`order-list-item ${selected?.id === o.id ? "selected" : ""}`}
              >
                <div className="row-between">
                  <strong>{o.orderCode}</strong>
                  <span className={`status-badge status-${o.status.toLowerCase()}`}>
                    {o.status}
                  </span>
                </div>
                <p>ETA: {o.expectedDeliveryDate} • ${o.totalAmount.toFixed(2)}</p>
              </div>
            ))}
          </div>

          {selected && (
            <div className="card">
              <div className="row-between">
                <h3>Order #{selected.orderCode}</h3>
                <span className={`status-badge status-${selected.status.toLowerCase()}`}>
                  {selected.status}
                </span>
              </div>
              <p>
                Expected Delivery: <strong>{selected.expectedDeliveryDate}</strong> •
                Driver: <strong>{selected.driverName}</strong>
              </p>

              {/* 5-Step Progress Bar */}
              <div className="stepper">
                {STEPS.map((step, i) => (
                  <div
                    key={step}
                    className={`step-box ${
                      i < stepIndex
                        ? "step-done"
                        : i === stepIndex
                        ? "step-current"
                        : "step-todo"
                    }`}
                  >
                    {i + 1}. {step}
                  </div>
                ))}
              </div>

              {selected.status === "Delayed" && (
                <p className="error-banner">This order is currently Delayed.</p>
              )}

              <h4>Order Items</h4>
              <ul className="items-list">
                {selected.items.map((item, idx) => (
                  <li key={idx} className="row-between">
                    <span>{item.name} × {item.quantity}</span>
                    <strong>${(item.quantity * item.unitPrice).toFixed(2)}</strong>
                  </li>
                ))}
              </ul>
              <p><strong>Total: ${selected.totalAmount.toFixed(2)}</strong></p>

              <h4>Validated Delivery Location (Maps API Pin)</h4>
              <p>{selected.deliveryAddress}</p>
              {selected.lat && selected.lng && (
                <iframe
                  title="Delivery Map"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${selected.lng - 0.01},${selected.lat - 0.01},${selected.lng + 0.01},${selected.lat + 0.01}&layer=mapnik&marker=${selected.lat},${selected.lng}`}
                  width="100%"
                  height="220"
                  style={{ border: "1px solid #cbd5e1", borderRadius: "6px" }}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );


};

export default CustomerOrdersPage;