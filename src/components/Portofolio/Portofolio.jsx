import React, { useState } from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
import "./Portofolio.css"
import ArticleBox from '../../moduls/ArticleBox/ArticleBox';

function Portofolio() {

    const articlesData = [
        { title: "Vpn Mobile App", desc: "Mobile App", img: "image-1.png" },
        { title: "Straming Mobile App", desc: "Mobile App", img: "image-2.png" },
        { title: "Creative Digital Agancy", desc: "Mobile App", img: "image-3.png" },
        { title: "Podcast Mobile App", desc: "Mobile App", img: "image-4.png" },
        { title: "Multimedia Design platform", desc: "Mobile App", img: "image-5.png" },
        { title: "Parking Mobile App", desc: "Mobile App", img: "image-6.png" }
    ]

    return (
        <section className='portofolio'>
            <div className="container">
                <div className="title-section">
                    <h2>Our Portoflio</h2>
                    <button>see All <FaLongArrowAltRight className='icon' /></button>
                </div>
                <div className="wrapper row">
                    {articlesData.map(item =>
                        <ArticleBox {...item} />
                    )}
                </div>
            </div>
            <img src="/images/Vector-3.png" className='img-bg' alt="" />
        </section>
    )
}

export default Portofolio