import { useEffect, useCallback } from "react";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const getCart = useCallback(async () => {
        try{
            const res = await fetch('http://localhost:3000/cart', {
                headers : {
                    authorization : token,
                },
            });
            const data = await res.json();
            setCart(Array.isArray(data) ? data : data.products || []);
        }catch(error){
            console.error('error fetching cart:', error);
            setCart([]);           
        }
    }, [token]);

    useEffect(() => {
        (async() => {
            getCart();
        })();
    }, [getCart]);

    const updateQuantity = async(productId, type) => {
        const token = localStorage.getItem('token');
        await fetch('http://localhost:3000/cart/update', {
            method : 'PUT',
            headers : {
                'Content-Type' : 'application/json',
                authorization : token,
            },
            body : JSON.stringify({productId,type}),
        });
        getCart();
    };

  const total = cart.reduce((acc,item) => {
    return acc + item.productId.price*item.quantity
  }, 0)

    const removeItem = async (id) => {
        const token = localStorage.getItem('token');
        await fetch(`http://localhost:3000/cart/remove/${id}`, {
            method : 'DELETE',
            headers : {
                authorization : token,
            },
        });
        getCart();
    };

    if(!token) {
        return (
            <div className="cart-page d-flex justify-content-center align-items-center py-5 animate-fade-in-up">
                <div className="cart-empty-card p-5 text-center shadow-sm rounded-4">
                    <div className="mb-3 display-1 text-info">🔒</div>
                    <h2 className="mb-2 fw-bold">Login Required</h2>
                    <p className="text-secondary mb-4">Please login to access your cart and continue shopping.</p>
                    <button className="btn btn-info btn-lg px-4" onClick={() => navigate('/login')}>Go To Login</button>
                </div>
            </div>
        );
    }else{
        return (
            <div className="cart-page py-5 animate-fade-in-up">
                <div className="container">
                    <div className="cart-header d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-4">
                        <div>
                            <h2 className="cart-title mb-1 text-info fw-bold">My Cart</h2>
                            <p className="text-muted mb-0">Review your selected items before checkout.</p>
                        </div>
                        <div className="cart-summary text-md-end">
                            <div className="fs-5 text-secondary">Total</div>
                            <div className="fs-3 fw-bold">₹{total}</div>
                        </div>
                    </div>

                    {cart.length > 0 && (
                        <div className="text-end mb-4">
                            <button className="btn btn-info btn-lg px-4 shadow-sm" onClick={() => navigate('/checkoutCart')}>
                                Place Order
                            </button>
                        </div>
                    )}

                    {cart.length === 0 ? (
                        <div className="cart-empty-card p-5 text-center shadow-sm rounded-4 border border-info">
                            <div className="mb-3 display-1 text-info">🛒</div>
                            <h3 className="fw-bold">Your cart is empty</h3>
                            <p className="text-secondary mb-4">Add products from the menu to see them here.</p>
                            <button className="btn btn-info px-4" onClick={() => navigate('/productMenuPage')}>Explore Products</button>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {cart.map((item, index) => {
                                const product = item.productId || {};
                                return (
                                    <div key={product._id || index} className="col-sm-12 col-md-6 col-lg-4">
                                        <div className="cart-item-card p-3 border rounded-4 shadow-sm h-100 d-flex flex-column">
                                            <div className="d-flex align-items-center gap-3 mb-3">
                                                <img
                                                    src={`data:image/png;base64,${product.image}`}
                                                    alt="Food"
                                                    className="cart-item-img rounded-3"
                                                />
                                                <div>
                                                    <h5 className="mb-1 fw-bold">{product.name || "Unknown Product"}</h5>
                                                    <div className="text-info fw-semibold">₹{product.price != null ? product.price : 'N/A'}</div>
                                                </div>
                                            </div>

                                            <div className="text-secondary mb-3">Quantity</div>
                                            <div className="d-flex gap-2 align-items-center mb-3">
                                                <button
                                                    className="btn btn-outline-info flex-fill"
                                                    onClick={() => updateQuantity(product._id, 'dec')}
                                                    disabled={item.quantity === 1}
                                                >
                                                    −
                                                </button>
                                                <div className="qty-display flex-fill text-center py-2 rounded-3 bg-light fw-bold">{item.quantity || 0}</div>
                                                <button
                                                    className="btn btn-info flex-fill text-white"
                                                    onClick={() => updateQuantity(product._id, 'inc')}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div className="mt-auto d-flex justify-content-between gap-2">
                                                <button
                                                    className="btn btn-outline-danger flex-fill"
                                                    onClick={() => removeItem(product._id)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>
        )
    }
}

export default Cart;