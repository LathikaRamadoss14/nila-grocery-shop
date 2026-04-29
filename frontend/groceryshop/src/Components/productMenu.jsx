import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

const ProductMenu = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

 
  useEffect(() => {
    fetch("http://localhost:3000/products-menu", { method: "GET" })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to fetch products");
        }
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        setError(error.message);
      })
  }, []);

  const handleSearch = async(e) => {
    const value = e.target.value;
    setSearch(value);

    try{
      const res = await fetch(`http://localhost:3000/products-menu/search?q=${value}`);

      const data = await res.json();
      setProducts(data);
    }
    catch(err){
      console.log("Error:",err);
      setSearch('product not found');
    }
  };

  const addToCart = async(productId) => {
    const token = localStorage.getItem('token');

    if(!token) {
      navigate('/login');
      return;
    }

    console.log('sending Id:', productId)

    try{
      const res = await fetch('http://localhost:3000/cart/add', {
        method : 'POST',
        headers : {
          'Content-Type' : 'application/json',
          authorization : token,
        },
        body : JSON.stringify({productId})
      })
      const data = await res.json();
      if(!res.ok){
        alert(data.message);
        return
      }
      alert('Added to cart')
    }
    catch(err){
      console.log(err);
      alert(err.message);
      
    }
    
  }

  const buyNow = async(productId) => {
    const token = localStorage.getItem('token');
    if(!token){
      alert('Please login first');
      navigate('/login');
      return;
    }
    try{
      navigate('/placeOrder', { state: { productId } });
    }
    catch(err){
      console.log(err);
      alert('Error navigating to checkout');
    }
  }

    return (
      <>
      <div className="product-menu-page animate-fade-in-up">
        <div className="product-menu-wrapper">
          <h1>Products Menu</h1>

          {error && (
            <p className="text-center text-danger py-3">Error: {error}</p>
          )}

          <div className="product-search-container">
            <input
              type="text"
              placeholder="Search Product..."
              value={search}
              onChange={handleSearch}
              className="product-search-input"
            />
          </div>

          <div className="product-grid">
            {products.map((item, index) => (
              <div key={item._id} className={`product-card animate-fade-in-up delay-${(index % 3) + 1}`}>
                <div className="product-image-container ">
                  <img
                    src={`data:image/png;base64, ${item.image}`}
                    className="product-image img-fluid"
                    alt="Food Image"
                    />
                </div>
                <div className="product-info">
                  <h3 className="product-name fw-bold fs-3 text-info">{item.name}</h3>
                  <i className="product-description">{item.description}</i>
                  <h4 className="card-text text-info">1 Kg - ₹{item.price} - <i>Offer Price</i></h4>
                  <p><i className="card-text text-dark">
                    Actual Price <strike>₹{item.actualPrice}</strike>
                  </i>
                  </p>
                  <div className="product-btn-group">
                    <button 
                      className="product-btn product-btn-secondary" 
                      onClick={() => addToCart(item._id)}
                      >
                      Add To Cart
                    </button>
                    <button 
                      className="product-btn product-btn-primary" 
                      onClick={() => buyNow(item._id)}
                      >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
    );
}


export default ProductMenu;