import {useState} from "react"

const StaffCustomersPage = ({customers,setCustomers, orders}) => {
    const [editingId, setEditingId] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");


    const completedCount = orders.filter((o) => o.status === "Delivered").length;
    const pendingCount = orders.filter((o) => o.status !== "Delivered" && o.status !== "Delayed").length;
    const delayedCount = orders.filter((o) => o.status === "Delayed").length;


    const resetForm =() => {
        setEditingId(null);
        setFullName("");
        setPhone("");
        setEmail("");
        setAddress("");
        setError("");




    };


    const handleSave = (e) => {
        e.preventDefault();
        if(!fullName.trim() || !email.trim() || !phone.trim() || !address.trim()) {
            setError("All fields are required");
            return;

        }
        if (editingId) {
            setCustomers(
                customers.map((c) => c.id === editingId ? {...c,fullName,email,phone,address}: c)
            ); 

        } else {
            const newCustomer = {
                id: Date.now(),
                fullName: fullName.trim(),
                email: email.trim(),
                phone: phone.trim(),
                address: address.trim(),
                role: "customer",
            }
            setCustomers([...customers,newCustomer]);

        }
        resetForm();
    };

    const handleEdit = (customers) => {
        setEditingId(customers.id);
        setAddress(customers.address);
        setPhone(customers.phone);
        setFullName(customers.fullName);
        setEmail(customers.email);
        setError("");

    }

    const handleDelete = (id) => {
        setCustomers(customers.filter((c) => c.id !== id));
        if(editingId === id) resetForm;

    };
      return (
    <div className="page-container">
      <h2>Customers & Order Reports</h2>

      {/* Report Summary Cards */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-ok">
          <span>Completed (Delivered)</span>
          <h3>{completedCount}</h3>
        </div>
        <div className="kpi-card kpi-warn">
          <span>Pending / In Progress</span>
          <h3>{pendingCount}</h3>
        </div>
        <div className="kpi-card kpi-err">
          <span>Delayed Orders</span>
          <h3>{delayedCount}</h3>
        </div>
      </div>

      <div className="two-col-layout">
        {/* Left: Customer List */}
        <div className="card">
          <h3>Registered Customers ({customers.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>{c.fullName}</td>
                  <td>{c.phone}</td>
                  <td>{c.address}</td>
                  <td>
                    <button onClick={() => handleEdit(c)} className="btn-outline">
                      Edit
                    </button>{" "}
                    <button onClick={() => handleDelete(c.id)} className="btn-danger-sm">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right: Add / Edit Customer Form */}
        <form className="card" onSubmit={handleSave}>
          <h3>{editingId ? "Edit Customer" : "Register Customer"}</h3>
          {error && <p className="error-banner">{error}</p>}

          <div className="form-group">
            <label>Full Name</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Delivery Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>

          <button type="submit" className="btn-primary">
            {editingId ? "Update Customer" : "Add Customer"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="btn-outline">
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
};


export default StaffCustomersPage;

