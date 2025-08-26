import React from 'react'
import "./ArticleBox.css"

function ArticleBox({ title, img, desc }) {
    return (
        <div className='col-lg-4 col-md-6 col-12'>
            <div className="portofolio-box">
                <div className="img-box">
                    <img className='container-fluid' src={`/images/portofolio/${img}`} alt={title} />
                </div>
                <div className="text-box">
                    <h5 className='title'>{title}</h5>
                    <p>{desc}</p>
                </div>
            </div>
        </div>
    )
}

export default ArticleBox