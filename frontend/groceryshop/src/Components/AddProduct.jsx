import { useEffect, useRef, useState } from "react";
import moon from '../assets/moon.avif';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from "react-hot-toast";


const AddProducts = () => {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [actualPrice, setActualPrice] = useState("");
  const fileInputRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate();

  //editing and updating

  const [edit, setEdit] = useState(-1);
  const [editFile, setEditFile] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState();
  const [editActualPrice, setEditActualPrice] = useState("");
  const [editPreview , setEditPreview] = useState(null);

  //uploading product

  const uploadProduct = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a file before uploading.");
      return;
    }
    if (!name) {
      toast.error("Please Fill name before uploading.");
      return;
    }
    if (!description) {
      toast.error("Please write description before uploading.");
      return;
    }
    if (!price) {
      toast.error("Please Price Set before uploading.");
      return;
    }
    if (!actualPrice) {
      toast.error("Please Actual Price Set before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("actualPrice", actualPrice);

    const res = await fetch("http://localhost:3000/products-menu", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (data.success) {
      toast.success("Product Added Successfully");
      // setMessage(data.message);
      setFile(null);
      setName("");
      setDescription("");
      setPrice("");
      setActualPrice("");
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
    getProducts(); // products ui show
    console.log(data);
  };

  //get products from database

  const getProducts = async () => {
    //image show ui
    const res = await fetch("http://localhost:3000/products-menu");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];
    //5mb = 5 * 1024 * 1024
    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("❌ File size Must be less than 5MB");
      // setMessage("");
      fileInputRef.current.value = "";
      return;
    } else {
      setPreview(URL.createObjectURL(selectedFile));
    }
    setFile(selectedFile);
  };

  //handling edit button

  const handleEdit = (item) => {
    setEdit(item._id);
    setEditFile(item.file);
    setEditName(item.name);
    setEditDescription(item.description);
    setEditPrice(item.price);
    setEditActualPrice(item.actualPrice);
    setEditPreview(`data:image/png;base64, ${item.image}`);
  }

  //handling file selection while editing

  const handleFileChange = (e) => {
    const editSelectFile = e.target.files[0];
    setEditPreview(URL.createObjectURL(editSelectFile));
    setEditFile(editSelectFile);
  }

  //updating details

  const handleUpdate = async() =>{
    const newFormData = new FormData();
    if(editFile) newFormData.append("image", editFile);
    newFormData.append("name", editName);
    newFormData.append("description", editDescription);
    newFormData.append("price", editPrice);
    newFormData.append("actualPrice", editActualPrice);

    const res = await fetch("http://localhost:3000/products-menu/" + edit, {
      method : "PUT",
      body : newFormData
    });

    const data = await res.json();
    setEdit(-1);
    if(data.success){
      toast.success("Product updated successfully")
      
    }
    getProducts();
  }

  //handle edit change

  const handleEditCancel = () => {
    setEdit(-1);
  }

  const handleDelete = (_id) => {
    if(window.confirm("Are you sure want to delete ? ")){
        fetch("http://localhost:3000/products-menu/" + _id, {
        method : "DELETE"
      }).then(() => {
        toast.error("item deleted")
        setProducts((prev) => prev.filter((item) => item._id !== _id))
      })
    }
  }

  //role access

  const role = localStorage.getItem('role');

   const token = localStorage.getItem("token");

    if (!token) {
    return (
      <div className="text-center mt-5  animate-fade-in-up">
        <h2 className="mt-5">Please login ADMIN id to add product</h2>
        <button className="btn btn-info mt-5" onClick={() => navigate("/login")}>
          Go to Login{" "}
        </button>
      </div>
    );
  } else {
  return (
    <>
    <Toaster />
     {role === 'admin' && ( 
      <div className="add-product-page">
          <h1 className="text-info text-center  mt-5 p-5 animate-fade-in-up"><img src={moon} alt="logo" className="d-inline rounded-pill align-text-top m-2" width={40} /> Nila Groceries </h1>
          <div className="form-div shadow animate-fade-in-up delay-1">
          <form className="form-container p-5">
            <h2 className="text-center fw-bold text-secondary mb-3 text-decoration-underline">
                  ADD PRODUCTS TO PRODUCT MENU
                </h2>
                <br />
                <div className="row mb-3">
                  <label htmlFor="" className="col-sm-2 col-form-label fw-bold fs-5">Select Image</label>
                  <div className="col-sm-10">
                  <input
                    className="form-control"
                    ref={fileInputRef}
                    placeholder="upload Image"
                    type="file"
                    onChange={handleChange}
                  />
                  </div>
                  </div>
                  {preview && <img src={preview} alt="" width={180} className="img-fluid rounded"/>}

                  <div className="row mb-3">
                    <label htmlFor="" placeholder="enter product name" className="col-sm-2 col-form-label fw-bold fs-5" >Product Name</label>
                  <div className="col-sm-10">
                  <input
                    className="form-control"
                    placeholder="Product Name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  </div>
                  </div>

                  <div className="row mb-3">
                    <label htmlFor="" placeholder="enter product description" className="col-sm-2 col-form-label fw-bold fs-5" >Product Description</label>
                  <div className="col-sm-10">
                  <input
                    className="form-control"
                    placeholder="Product Description"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  </div>
                  </div>

                  <div className="row mb-3">
                    <label htmlFor="" placeholder="enter product Offer Price" className="col-sm-2 col-form-label fw-bold fs-5" >Product Offer Price</label>
                  <div className="col-sm-10">
                  <input
                    className="form-control"
                    placeholder="Product Price"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  </div>
                  </div>

                  <div className="row mb-3">
                    <label htmlFor="" placeholder="enter product Actual Price" className="col-sm-2 col-form-label fw-bold fs-5" >Product Actual Price</label>
                  <div className="col-sm-10">
                  <input
                    className="form-control"
                    placeholder="Product Actual Price"
                    value={actualPrice}
                    type="text"
                    onChange={(e) => setActualPrice(e.target.value)}
                  />
                  </div>
                  </div>

                    <button
                    onClick={uploadProduct}
                    className="btn btn-info fw-bold px-6 mb-3 w-50 fs-4"
                  >
                    Add Product
                  </button>              

                  </form>
                </div>
          </div>

       ) } 
       <hr />

       {role === 'admin' && (

        <div className="row m-4 add-product-page animate-fade-in-up">
            <h3 className="text-center fw-bold mt-5">PRODUCTS LISTS</h3>
            <div className="product-grid ">
            {products.map((item, index) => (
              <div key={item._id} className={`product-grid delay-${(index % 3) + 1}`}>
                <div className="d-flex flex-column m-4 border rounded shadow">
                <div className="p-3 gap-2 ">

                {edit !== item._id ? <>

                <span> <img
                  src={`data:image/png;base64, ${item.image}`}
                  alt="Product Image"
                  width={200} className="img-fluid rounded product-image-container"
                /> </span>
                <span> <h3 className="fw-bold text-info mb-2 mt-2 fs-3 fw-bold"> {item.name}</h3> </span>
                <span>  <i className="text-secondary">{item.description}</i> </span> 
                <span> <h5 className="mt-2 mb-2 text-info"> 1 Kg - ₹{item.price} - <i>Offer Price</i> </h5> </span>
                <span> <i className="mb-2 text-secondary">Actual Price <strike>₹{item.actualPrice}</strike></i> </span>
                </> :  <>
                  
                    <div className="form-group d-flex flex-column gap-2">
                        <input type="file"  onChange={handleFileChange} />
                        {editPreview && <img src={editPreview} alt="" width={180} className="img-fluid rounded"/>}
                        <input type="text" onChange={(e) => setEditName(e.target.value)} value={editName} />
                        <input type="text" onChange={(e) => setEditDescription(e.target.value)} value={editDescription} />
                        <input type="number" onChange={(e) => setEditPrice(e.target.value)} value={editPrice} />
                        <input type="text" onChange={(e) => setEditActualPrice(e.target.value)} value={editActualPrice} />
                    </div>
                  </>
                  }
                </div>
                <div className="d-flex gap-2">
                  {
                    edit !== item._id ? <>
                      <button onClick={() => handleEdit(item)} className="btn btn-warning m-2" >Edit</button>
                      </> : <>
                        <button className="btn btn-info m-2" onClick={handleUpdate}>Update</button> 
                      </>
                  }
                  {
                    edit !== item._id ? <>
                    <button className="btn btn-dark m-2" onClick={ () => handleDelete(item._id)}>Delete</button>
                    </> : <>
                    <button className="btn btn-danger m-2" onClick={handleEditCancel}>Cancel</button>
                    </>
                  }
                </div>
                </div>
              </div>
            ))}
                </div>

          </div>

       )}
        </>
  );
};
}

export default AddProducts;