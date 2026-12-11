import { useContext } from "react";

import {AuthContext} from "../context/AuthContext";

const DriverDeliveriesPage = ({orders,setOrders}) => {
    const {user} = useContext(AuthContext);

    const myDeliveries = orders.filter((o) => o.driverId === user.id);

    const handleUpdateStatus = (orderId, newStatus) => {
        setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus}: o)));
    };

    return ( <div className="page-container">
      <h2>My Assigned Deliveries ({myDeliveries.length})</h2>

      {myDeliveries.length === 0 ? (
        <p className="muted-text">No deliveries assigned to you yet.</p>
      ) : (
        myDeliveries.map((order) => (
          <div key={order.id} className="card row-between">
            <div>
              <h3>
                {order.orderCode} —{" "}
                <span className={`status-badge status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </h3>
              <p>Customer: {order.customerName}</p>
              <p>Address: {order.deliveryAddress}</p>
              <small>Expected Date: {order.expectedDeliveryDate}</small>
            </div>

            <div className="form-group">
              <label>Update Status</label>
              <select
                value={order.status}
                onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Preparing">Preparing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Delayed">Delayed</option>
              </select>
            </div>
          </div>
        ))
      )}
    </div>);

};

export default DriverDeliveriesPage;