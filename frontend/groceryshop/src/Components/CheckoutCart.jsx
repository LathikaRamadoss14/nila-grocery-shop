import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import toast , { Toaster} from 'react-hot-toast';

const CheckoutCart = () => {
    const [name, setName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [address, setAddress] = useState('');
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [placing, setPlacing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        
        const getCart = async () => {
            try {
                const res = await fetch('http://localhost:3000/cart', {
                    headers: {
                        authorization: token,
                    },
                });
                const data = await res.json();
                const cartItems = Array.isArray(data) ? data : data.products || [];
                setCart(cartItems);
                
                // Calculate total
                const cartTotal = cartItems.reduce((acc, item) => {
                    return acc + item.productId.price * item.quantity;
                }, 0);
                setTotal(cartTotal);
            } catch (error) {
                console.error('Error fetching cart:', error);
                toast.error('Error loading cart');
            }
        };
        
        getCart();
    }, [navigate]);

    const placeOrder = async () => {
        if (!name || !mobileNumber || !address) {
            toast.error('Please fill all fields');
            return;
        }

        setPlacing(true);
        const token = localStorage.getItem('token');

        try {
            const res = await fetch('http://localhost:3000/orders-Collection/orders-Collection', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    authorization: token,
                },
                body: JSON.stringify({ name, mobileNumber, address }),
            });
            const data = await res.json();
            toast.success(data.message);
            if (res.ok) {
                navigate('/orders');
            }
        } catch (error) {
            console.error(error);
            toast.error('Error placing order');
        } finally {
            setPlacing(false);
        }
    };

    return (
        <>
        <Toaster />
        <div className="checkout-page">
            <div className="row g-4">
                {/* Order Summary */}
                <div className="col-lg-5">
                    <div className="card border-info shadow-sm animate-fade-in-up">
                        <div className="card-header bg-info text-white">
                            <h5 className="mb-0">Order Summary</h5>
                        </div>
                        <div className="card-body">
                            {cart.length === 0 ? (
                                <p className="text-muted">Your cart is empty</p>
                            ) : (
                                <>
                                    {cart.map((item) => (
                                        <div key={item.productId._id} className="mb-3 pb-3 border-bottom">
                                            <div className="d-flex justify-content-between">
                                                <div>
                                                    <h6 className="mb-1">{item.productId.name}</h6>
                                                    <p className="mb-0 text-muted small">Qty: {item.quantity}</p>
                                                </div>
                                                <div className="text-end">
                                                    <p className="mb-0">₹{item.productId.price * item.quantity}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <hr />
                                    <div className="d-flex justify-content-between fw-bold fs-5">
                                        <span>Total Amount:</span>
                                        <span className="text-success">₹{total}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Checkout Form */}
                <div className="col-lg-7">
                    <div className="card border-info shadow-sm mb-3 animate-fade-in-up delay-1">
                        <div className="card-header bg-info text-white">
                            <h5 className="mb-0">Delivery Details</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label"><strong>Full Name</strong></label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    />
                            </div>
                            <div className="mb-3">
                                <label className="form-label"><strong>Mobile Number</strong></label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    placeholder="Enter your mobile number"
                                    value={mobileNumber}
                                    onChange={(e) => setMobileNumber(e.target.value)}
                                    pattern="[0-9]{10}"
                                    />
                            </div>
                            <div className="mb-3">
                                <label className="form-label"><strong>Delivery Address</strong></label>
                                <textarea
                                    className="form-control"
                                    placeholder="Enter your complete delivery address"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    rows="4"
                                    ></textarea>
                            </div>
                            <div className="d-flex gap-2">
                                <button
                                    className="btn btn-success flex-grow-1"
                                    onClick={placeOrder}
                                    disabled={placing || cart.length === 0}
                                >
                                    {placing ? 'Placing Order...' : 'Place Order'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => navigate('/addToCart')}
                                    >
                                    Back to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
                                    </>
    );
};

export default CheckoutCart;
