import React from 'react'
import { Link } from 'react-router-dom'
import ProductMenu from './productMenu'
import cartImage2 from '../assets/background3.jpg'


export const HomePage = () => {
  return <>
            <div className="align-middle text-light bg-opacity-50 overflow-hidden" style={{backgroundSize: "cover",
                backgroundImage : `url(${cartImage2})`,            
                backgroundPosition: "center",
                height: "100vh",
                width: "100%"}}>
                <div className="d-flex ">
                    <div className="col-lg-4">
                    </div>
                    <div className="container-fluid d-flex flex-column col-lg-6 pt-5">
                    <h1 className=" ms-5 mt-5 mb-5 text-info fw-bold fs-1 pt-5 animate-fade-in-up">Nila's Grocery</h1>
                    <h4 className="ms-5 text-secondary fs-3 mb-3 fw-bold animate-fade-in-up delay-1">Enjoy the <br />
                        <span className='fs-2 text-lightfs-3 text-secondary fw-bold'>fresh and Organic Fruits and Veggies from our Grocery shop.</span>
                        </h4>
                        <Link className="btn btn-info border-secondary fs-4 text-light w-25 mt-3 ms-5 mb-5 fw-bold animate-fade-in-up delay-2" to="/productMenuPage">Shop Now</Link>
                    </div>
                    </div>
                </div>
            </>
}

