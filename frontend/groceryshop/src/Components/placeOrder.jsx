import { useState } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import toast, { Toaster } from "react-hot-toast";

const PlaceOrder = () => {
    const [name, setName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [address, setAddress] = useState('');
    const [placing, setPlacing] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const productId = location.state?.productId;

    const OrderProduct = async () => {
        if (!name || !mobileNumber || !address) {
            toast.error('Please fill all fields');
            return;
        }

        setPlacing(true);
        const token = localStorage.getItem('token');

        try {
            const requestBody = { name, mobileNumber, address };
            if (productId) {
                requestBody.productId = productId;
            }

            const res = await fetch('http://localhost:3000/orders-Collection/orders-Collection', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    authorization: token,
                },
                body: JSON.stringify(requestBody),
            });
            const data = await res.json();
            alert(data.message);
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
        <div className="place-order-page">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="card border-info shadow-sm animate-fade-in-up">
                        <div className="card-header bg-info text-white">
                            <h5 className="mb-0">{productId ? 'Buy Now - Place Your Order' : 'Place Your Order'}</h5>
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
                            <div className="d-grid gap-2">
                                <button
                                    className="btn btn-success btn-lg"
                                    onClick={OrderProduct}
                                    disabled={placing}
                                >
                                    {placing ? 'Processing...' : 'Place Order'}
                                </button>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => navigate('/productMenuPage')}
                                    >
                                    Continue Shopping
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

export default PlaceOrder;
