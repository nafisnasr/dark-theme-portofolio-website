import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
import "./Services.css"

function Services() {
    return (
        <section className='services'>
            <div className="container">
                <div className="wrapper row">

                    <div className="left-box col-lg-6">
                        <h2>My Awesome</h2>
                        <h2 >Service</h2>
                        <p>Eget malesuada tortor ut sed. Tincidunt viverra malesuada nisl vehicula vestibulum. Ut blandit fermentum, cursus nulla. Imperdiet neque mi convallis quis interdum sagittis.</p>
                    </div>

                    <div className="right-box col-lg-6">

                        <div className="service-box">
                            <div className="img-box">
                                <img src="/images/services/img-1.png" alt="" />
                            </div>
                            <div className="text-box">
                                <h2>Website Design</h2>
                                <span>80+ project</span>
                            </div>
                            <span className='icon-box'>
                                <FaLongArrowAltRight className='icon' />
                            </span>
                        </div>

                        <div className="service-box">
                            <div className="img-box">
                                <img src="/images/services/img-2.png" alt="" />
                            </div>
                            <div className="text-box">
                                <h2>Website Design</h2>
                                <span>80+ project</span>
                            </div>
                            <span className='icon-box'>
                                <FaLongArrowAltRight className='icon' />
                            </span>
                        </div>

                        <div className="service-box">
                            <div className="img-box">
                                <img src="/images/services/img-3.png" alt="" />
                            </div>
                            <div className="text-box">
                                <h2>Website Design</h2>
                                <span>80+ project</span>
                            </div>
                            <span className='icon-box'>
                                <FaLongArrowAltRight className='icon' />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services