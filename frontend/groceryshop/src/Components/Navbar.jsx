import { Link } from 'react-router-dom'
import moon from '../assets/moon.avif';
import { ImCart } from "react-icons/im";
import { BsFillBox2HeartFill } from "react-icons/bs";



export default function Navbar(){

  return  <>
      <nav className="navbar navbar-expand-lg shadow-lg sticky-top top-0 end-0 start-0 bg-black">
        <div className="container-fluid">
          <a href="/" className='navbar-brand text-info bg-black rounded p-2'>
              <img src={moon} alt="logo" className='d-inline rounded-pill align-text-top' width={30} />
              NILA'S GROCERY
              </a>
              <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                
                <ul className="navbar-nav nav-underline me-auto mb-2 ps-2 mb-lg-0">
                  <li className="nav-item">
                    <Link className="nav-link border-end ps-2 pe-2 text-info" aria-current="page" to="/" >Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link border-end ps-2 pe-2 text-info" to="/aboutPage">About</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link border-end ps-2 pe-2 text-info" to="/productMenuPage">
                      Products Menu
                    </Link>
                    </li>
                    <li className="nav-item">
                    <Link className="nav-link border-end ps-2 pe-2 text-info" to="/profile">
                      Profile
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link border-end ps-2 pe-2 text-info" to="/login">
                      Login
                    </Link>
                  </li>

                </ul>
                <div>
                  <Link to="/addToCart"><ImCart className='text-info fw-bold fs-3 m-3' /></Link>
                  <Link to="/orders" title="Your Orders"><BsFillBox2HeartFill className='text-info fw-bold fs-3 m-3'/></Link>
                </div>
              </div>
            </div>
          </nav>
          
      </>
  

 }