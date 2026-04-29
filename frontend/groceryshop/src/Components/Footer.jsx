import { FaInstagram } from 'react-icons/fa';
import React from 'react'

export const Footer = () => {
  return (
    <footer className='footer bg-dark mt-auto'>
        <div className="container">
            
              <h1 className='text-info text-center text-shadow m-2'>CONTACT US</h1>
                
                <p className='text-light text-shadow text-center' >Got a question about your order, need help finding a <br /> product, 
                    or just want to share feedback? We’d love to hear from you!</p>
                
                <div className='d-flex text-center align-items-center text-light mt-2 mb-2'>
                    <div className='row gap-2 justify-content-evenly mt-4 mb-2'>
                        <div className="col-lg-3 col-xl-3 col-sm-3">
                            <h4 className='mt-3 text-success fw-bold'>VISIT AT SHOP </h4>
                            <h6 className='mt-3'>no.149, Nila's Grocery, <br />
                                Small Street, Cheyyar, <br />
                                Tiruvannamalai district -6004 407.
                                </h6>
                        </div>
                        <div className="col-lg-3 col-xl-3 col-sm-3">
                            <h4 className='mt-3 text-success fw-bold'>CALL US NOW </h4>
                            <h6 className='mt-3'>Have a questionn? Contact us 24 hours a day 7 days a week for the best customer service!
                                <br /> <span className='text-info mt-2'>call : 8973499366 </span> <br />
                                <span className='text-info'>Whastapp : 8925440891</span>
                            </h6>
                        </div>
                        <div className="col-lg-3 col-xl-3 col-sm-3">
                            <h4 className='mt-3 text-success fw-bold'>MESSAGE US</h4>
                            <h6 className='mt-3'>you can send a message to inform feedback about us in a through messages</h6>
                            <div className="social">
                              <FaInstagram className="text-warning fs-4" />
                            </div>

                        </div>
                    </div>
            </div>
        </div>
    </footer>
  )
}

