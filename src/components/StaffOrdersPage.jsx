import {useState} from "react"
import { mockProducts } from "../data/mockData"


const STATUSES = ["Pending", "Confirmed", "Preparing", "Shipped","Delivered", "Delayed"];

const StaffOrdersPage = ({orders, setOrders, customers, drivers}) => {
    const [statusFilter, setStatusFilter] = useState("All");

    const [customerId, setCustomerId] = useState(customers[0]?.id || "");
  const [productId, setProductId] = useState(mockProducts[0].id);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");
  const [coords, setCoords] = useState(null);
  const [expectedDate, setExpectedDate] = useState("2026-12-15");
  const [error, setError] = useState("");

  const visibleOrders =
  statusFilter === "All"
  ? orders
  : orders.filter((o) => o.status === statusFilter);


  const handleStatusChange =(orderId, newStatus) => {
    setOrders(
        orders.map((o) => (o.id === orderId ? { ...o, status: newStatus} : o))
    );


  };

  const handleAssignDriver = (orderId, newDriverId) => {
    const driver = drivers.find((d) => d.id === Number(newDriverId));
    setOrders(
        orders.map((o) =>
        o.id === orderId
        ? {
            ...o,
            driverId: driver ? driver.id : null,
            driverName: driver ? driver.fullName : "Unassigned",

        } : o)
    );
  };

  const handleDeleteOrder = (orderId) => {
    setOrders(orders.filter((o) => o.id !== orderId));
  };

  const handleValidateAddress = async () => {
    setError("");
    if (!address.trim()) {
    setError("Enter an address first");
    return;
    }
    try {
        const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(address)}`
        );

        const data = await res.json();
        if (data.length === 0) {
            setError("Address not found");
            setCoords(null);
        } else {
            setCoords({lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon)});
        } }
        catch {
            setError("Failed to validate address");

        }
            
        };
        const handleCreateOrder = (e) => {
            e.preventDefault();
            setError("");

            const customer = customers.find((c) => c.id === Number(customerId));
            const product = mockProducts.find((p) => p.id === Number(productId));
            const qty = Number(quantity);

            if (!customer || !product || qty < 1 || !address.trim()) {
                setError("Please fill in all order fields");
                return;

            }

            const newOrder = {
                 id: Date.now(),
      orderCode: `ORD-${1043 + orders.length}`,
      customerId: customer.id,
      customerName: customer.fullName,
      driverId: null,
      driverName: "Unassigned",
      status: "Pending",
      deliveryAddress: address.trim(),
      lat: coords ? coords.lat : 31.9539,
      lng: coords ? coords.lng : 35.9106,
      expectedDeliveryDate: expectedDate,
      items: [
        {
          productId: product.id,
          name: product.name,
          quantity: qty,
          unitPrice: product.unitPrice,
        },
      ],
      totalAmount: qty * product.unitPrice,
            };
        

        setOrders([newOrder, ...orders]);
        setAddress("");
        setCoords(null);
        setQuantity(1);


    };

    return (
    <div className="page-container">
      <h2>Staff — Orders Management</h2>

      <div className="two-col-layout">
        {/* Left: Orders Table */}
        <div className="card">
          <div className="row-between">
            <h3>All Orders ({visibleOrders.length})</h3>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Driver</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((o) => (
                <tr key={o.id}>
                  <td>{o.orderCode}</td>
                  <td>{o.customerName}</td>
                  <td>${o.totalAmount.toFixed(2)}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      value={o.driverId || ""}
                      onChange={(e) => handleAssignDriver(o.id, e.target.value)}
                    >
                      <option value="">Unassigned</option>
                      {drivers.map((d) => (
                        <option key={d.id} value={d.id}>{d.fullName}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button onClick={() => handleDeleteOrder(o.id)} className="btn-danger-sm">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right: Simple Create Order Form */}
        <form className="card" onSubmit={handleCreateOrder}>
          <h3>Create Order</h3>
          {error && <p className="error-banner">{error}</p>}

          <div className="form-group">
            <label>Customer</label>
            <select value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.fullName}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Product</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              {mockProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (${p.unitPrice})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <input
              type="text"
              placeholder="King Abdullah II St, Amman"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <button type="button" onClick={handleValidateAddress} className="btn-outline">
            Validate Address (Maps API)
          </button>
          {coords && (
            <p className="success-banner">
              ✓ Verified: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </p>
          )}

          <div className="form-group">
            <label>Expected Delivery Date</label>
            <input
              type="date"
              value={expectedDate}
              onChange={(e) => setExpectedDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">Create Order</button>
        </form>
      </div>
    </div>
  );

}
export default StaffOrdersPage;




 



