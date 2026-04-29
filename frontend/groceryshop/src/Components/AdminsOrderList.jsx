import React, { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AdminsOrderList = () => {

  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem('token');

  const navigate = useNavigate();

  //get all orders

  const getOrders = useCallback(async() => {
    const res = await fetch('http://localhost:3000/orders-Collection/admin/all', {
      method : 'GET',
      headers : {
        'Content-Type' : 'application/json',
          authorization :token,
      },
    });
    const data = await res.json();
    setOrders(data);
  }, [token])

  useEffect(() => {
    (async () => {
      getOrders();
    })();
  }, [getOrders]);

  //update status through adminorderlist to user order page

  const updateStatus = async(id, status) => {
    await fetch(`http://localhost:3000/orders-Collection/admin/status/${id}`, {
      method : 'PUT',
      headers : {
        'Content-Type' : 'application/json',
        authorization : token,
      },
      body : JSON.stringify({status}),
    });
    getOrders();
  };

    const role = localStorage.getItem('role');



    if (!token) {
    return (
      <div className="text-center mt-5  animate-fade-in-up">
        <h2 className="mt-5">Please login ADMIN id to view the orders</h2>
        <button className="btn btn-info mt-5" onClick={() => navigate("/login")}>
          Go to Login{" "}
        </button>
      </div>
    );
  } else {

  return (
    <>
      {role === 'admin' && (

      <div className="admin-order-page py-5">
        <div className="container">
          <div className="admin-order-hero text-center mb-5 px-3 py-4 rounded-4 bg-info bg-opacity-10 border border-info">
            <h2 className="admin-order-title mb-2">Admin Order List</h2>
            <p className="text-secondary mb-0">Review orders quickly with clean info cards, product summaries, and fast admin actions.</p>
          </div>

          {orders.length === 0 ? (
            <div className="admin-empty-state p-5 rounded-4 border border-info text-center">
              <h3 className="text-info mb-3">No orders available</h3>
              <p className="text-muted mb-0">Orders will appear here once users make purchases.</p>
            </div>
          ) : (
            <div className="order-grid">
              {orders.map((order) => (
                <div key={order._id} className="order-card rounded-4 shadow-sm mb-4">
                  <div className="order-card-header p-4 d-flex flex-column flex-lg-row justify-content-between gap-3 align-items-start">
                    <div>
                      <div className="order-tag mb-2">Order #{order._id.slice(-6).toUpperCase()}</div>
                      <h3 className="mb-1 fw-bold">{order.name || 'No order name'}</h3>
                      {order.userId?.name && (
                        <p className="mb-1 text-secondary">User Profile: {order.userId.name}</p>
                      )}
                      <div className="text-secondary">{order.address || 'No address provided'}</div>
                    </div>
                    <div className="text-lg-end">
                      <div className="fs-6 text-muted">Mobile</div>
                      <div className="fw-semibold">{order.mobileNumber || 'N/A'}</div>
                    </div>
                  </div>

                  <div className="order-card-body p-4">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
                      <div className="order-summary-panel p-3 rounded-4 bg-white border border-info bg-opacity-10">
                        <div className="text-secondary">Total amount</div>
                        <div className="h5 fw-bold text-info mb-0">₹{order.totalAmount ?? 0}</div>
                      </div>
                      <div className="order-summary-panel p-3 rounded-4 bg-white border border-info bg-opacity-10">
                        <div className="text-secondary">Current status</div>
                        <div className="order-status-pill mt-1">{order.status || 'Processing'}</div>
                      </div>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <button className="btn btn-outline-info btn-sm" onClick={() => updateStatus(order._id, 'Processing')}>Processing</button>
                      <button className="btn btn-outline-info btn-sm" onClick={() => updateStatus(order._id, 'on the way to deliver')}>On the Way</button>
                      <button className="btn btn-outline-info btn-sm" onClick={() => updateStatus(order._id, 'Delivered')}>Delivered</button>
                    </div>

                    <div className="order-products">
                      <h5 className="mb-3">Products</h5>
                      <div className="row g-3">
                        {order.products?.map((item) => {
                          const product = item.productId || {};
                          return (
                            <div key={item._id} className="col-12 col-md-6 col-xl-4">
                              <div className="product-summary-card d-flex gap-3 p-3 rounded-4 border border-info bg-white h-100">
                                {product.image ? (
                                  <img src={`data:image/png;base64,${product.image}`} alt="product" className="product-summary-img rounded-3" />
                                ) : (
                                  <div className="product-summary-img rounded-3 bg-light d-flex align-items-center justify-content-center text-info">No Img</div>
                                )}
                                <div>
                                  <h6 className="mb-1 fw-semibold">{product.name || 'Unknown Product'}</h6>
                                  <p className="mb-1 text-secondary">Price ₹{product.price ?? 'N/A'}</p>
                                  <p className="mb-0 text-secondary">Qty: {item.quantity || 0}</p>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      )}
    </>
  )
}
}

export default AdminsOrderList