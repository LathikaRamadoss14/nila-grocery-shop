import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import toast , {Toaster} from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [canceling, setCanceling] = useState(null);
  const navigate = useNavigate();

  const fetchOrders = async() => {
    const token = localStorage.getItem("token");
    if(!token){
      navigate('/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/orders-Collection', {
        method : 'GET',
        headers : {
          authorization : token,
        },
      });
      const data = await res.json();
      setOrders(data);
    } catch(err) {
      console.log(err);
      toast.error('Error fetching orders');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cancelOrder = async(orderId, status) => {
    if (!isOrderCancellable(status) || (status && status.toLowerCase().includes('on the way'))) {
      toast.error('This order cannot be cancelled because it has already been delivered or is on the way.');
      return;
    }

    if(!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    setCanceling(orderId);
    try {
      const res = await fetch(`http://localhost:3000/orders-Collection/${orderId}`, {
        method : 'DELETE',
        headers : {
          authorization : localStorage.getItem('token'),
        },
      });
      
      if(res.ok || res.status === 204) {
        toast.success('Order cancelled successfully');
        fetchOrders();
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to cancel order');
      }
    } catch(err) {
      console.log(err);
      toast.error('Error canceling order');
    } finally {
      setCanceling(null);
    }
  };

  const isOrderCancellable = (status) => {
    if (!status) return true;
    const normalizedStatus = status.toString().trim().toLowerCase();
    return !['delivered'].includes(normalizedStatus);
  };

  console.log(orders);

  return (
    <>
    <Toaster />
    <div className="order-page animate-fade-in-up">
      <h2 className="text-center fw-bold fs-2 text-info mb-4 animate-fade-in-up delay-1">My Orders</h2>
      {loading ? (
        <p className="text-center">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-muted">No orders found. Start shopping!</p>
      ) : (
        <div className="row g-4">
          {orders.map((order) => (
            <div key={order._id} className="col-lg-8 offset-lg-2">
              <div className="card border-info m-2 shadow-sm">
                <div className="card-header bg-info text-white">
                  <h5 className="mb-0">Order ID : {order._id}</h5>
                </div>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p><strong>Name :</strong> {order.name}</p>
                      <p><strong>Mobile :</strong> {order.mobileNumber}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Total :</strong> <span className="text-success fs-5">₹{order.totalAmount}</span></p>
                      <p><strong>Date & Time :</strong> {new Date(order.createdAt).toLocaleString('en-IN', {
                        day : 'numeric',
                        month : 'short',
                        year : 'numeric',
                        hour : 'numeric',
                        minute : 'numeric',
                        hour12 : true,
                      })}</p>
                      <p><strong>Delivery Address :</strong></p>
                      <p className="text-muted">{order.address}</p>
                      <p><strong>Delivery Status :</strong> <span className="text-success fs-4 fw-bold ">{order.status}</span></p>
                    </div>
                  </div>
                  
                  <hr />
                  <h6 className="mb-3"><strong>Products Ordered:</strong></h6>
                  {Array.isArray(order.products) && order.products.length > 0 ? (
                    <div className="row g-3">
                      {order.products.map((item, index) => {
                        const product = item.productId || {};
                        return (
                          <div key={product._id || index} className="col-md-6">
                            <div className="card h-100">
                              <div className="card-body text-center">
                                <img src={product.image ? `data:image/png;base64,${product.image}` : ''} alt="food image" className="img-fluid mb-2" style={{maxHeight: '150px'}} />
                                <h6 className="card-title">{product.name || 'Unknown Product'}</h6>
                                <p className="mb-1"><strong>Price:</strong> ₹{product.price != null ? product.price : 'N/A'}</p>
                                <p className="mb-0"><strong>Quantity:</strong> {item.quantity ?? item.qty ?? 0}</p>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-muted">No products available for this order.</p>
                  )}
                  <hr className="mt-4" />
                  <div className="text-end">
                    {isOrderCancellable(order.status) && (
                      <button 
                      className="btn btn-danger"
                      onClick={() => cancelOrder(order._id, order.status)}
                      disabled={canceling === order._id || (order.status && order.status.toLowerCase().includes('on the way'))}
                      title={(order.status && order.status.toLowerCase().includes('on the way')) ? 'This order cannot be cancelled' : ''}
                      >
                        {canceling === order._id ? 'Canceling...' : 'Cancel Order'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
      </>
  )
  
}

export default Orders;