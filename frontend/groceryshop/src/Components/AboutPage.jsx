import React from 'react'
import '../Components/Components.css';

export const AboutUs = () => {
  return <>
        <div className='container-fluid' id='aboutPage' style={{
            background: "linear-gradient(135deg, #fff7e6 0%, rgba(13, 202, 240, 1) 100%)",
            backgroundPosition:"center",
            backgroundSize:"cover",
            minHeight: "calc(100vh - 80px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px 16px",
            width:"100%"
        }}>
            <div className="text-center text-dark m-3">
                <h1 className="text-dark text-shadow pt-5 animate-fade-in-up">ABOUT US</h1>
                <h4 className="text-secondary animate-fade-in-up delay-1">.......</h4>
                <h4 className="text-shadow text-secondary mt-3 animate-fade-in-up delay-2">👉 At NILA GROCERY, we believe that good food is the foundation of a healthy, happy life. <br /> 
                                                            That’s why we bring you fresh, chemical-free, 
                                                            and sustainably <br /> sourced groceries straight from trusted local farmers and ethical producers.
                                                            </h4>
                <h4 className="text-shadow text-secondary mt-3 mb-5 animate-fade-in-up delay-3">👉 Every product is grown naturally,without harmful pesticides or additives,  <br />
                                                            ensuring pure taste and wholesome nutrition for you and your family. <br />
                                                            With convenient online ordering and timely home delivery, <br />
                                                            eating healthy has never been this easy. Choose organic, live better."</h4>
            </div>
           
        </div>
  </>
}