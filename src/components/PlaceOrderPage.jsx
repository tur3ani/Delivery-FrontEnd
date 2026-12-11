import {useState, useContext} from "react";
import { useNavigate } from "react-router-dom";
import {AuthContext} from "../context/AuthContext";
import { mockProducts } from "../data/mockData";

const PlaceOrderPage = ({orders, setOrders}) => {
    const {user} = useContext(AuthContext);
    const navigate = useNavigate();

    const [productId, setProductId] = useState(mockProducts[0].id);
    const [quantity, setQuantity] = useState(1);
    const [items, setItems] = useState([]);
    const [address, setAddress] = useState("");
    const [coords, setCoords] = useState("");
    const [ error , setError] = useState("");


    const totalAmount = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);

    const handleAddItem = () => {
        const product = mockProducts.find((p) => p.id === Number(productId));
        const qty = Number(quantity);
        if (!product || qty < 1) return;

        setItems([...items, {
            productId: product.id,
            name: product.name,
            quantity: qty,
            unitPrice: product.unitPrice,
        }]);
        setQuantity(1);

    };

    const handleRemoveItem = (index) => {
        setItems(items.filter((_,i) => i !==index));
    };

    const handleValidateAddress = async () => {
        setError("");
        if(!address.trim()) {
            setError("Enter a delivery address first");
            return;
        } try {
            const res = await fetch( `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(address)}`);
            const data = await res.json();
            if (data.length === 0) {
                setError("Address not found");
                setCoords(null);
            } else {
                setCoords({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon)});
            }


        } catch {
            setError("failed to validate Address");
        }

    };
    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        if(items.length ===0 || !address.trim()) {
            setError("Please add at least one product and address");
            return;
        }
          const newOrder = {
      id: Date.now(),
      orderCode: `ORD-${1043 + orders.length}`,
      customerId: user.id,
      customerName: user.fullName,
      driverId: null,
      driverName: "Unassigned",
      status: "Pending",
      deliveryAddress: address.trim(),
      lat: coords ? coords.lat : 31.9539,
      lng: coords ? coords.lng : 35.9106,
      expectedDeliveryDate: "2026-12-15",
      items,
      totalAmount,
    };
    setOrders([newOrder, ...orders]);
    navigate("/customer/orders");
    }

    return(
        <div className="page-container">
      <h2>Place New Order</h2>
      {error && <p className="error-banner">{error}</p>}

      <div className="two-col-layout">
        <div className="card">
          <h3>1. Add Products</h3>
          <div className="product-picker">
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              {mockProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ${p.unitPrice}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
            <button type="button" onClick={handleAddItem} className="btn-outline">
              + Add
            </button>
          </div>

          {items.length === 0 ? (
            <p className="muted-text">No products added yet.</p>
          ) : (
            <ul className="items-list">
              {items.map((item, idx) => (
                <li key={idx} className="row-between">
                  <span>
                    {item.name} × {item.quantity} (${(item.quantity * item.unitPrice).toFixed(2)})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(idx)}
                    className="btn-danger-sm"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="totals-box">
            <strong>Order Total: ${totalAmount.toFixed(2)}</strong>
          </div>
        </div>

        <form className="card" onSubmit={handleSubmit}>
          <h3>2. Delivery Address</h3>
          <div className="form-group">
            <label>Address *</label>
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

          <button type="submit" className="btn-primary">
            Place Order
          </button>
        </form>
      </div>
    </div>
    );


};

export default PlaceOrderPage;