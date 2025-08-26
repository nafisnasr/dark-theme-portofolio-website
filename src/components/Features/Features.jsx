import React from 'react'
import "./Features.css"

function Features() {
    return (
        <section className='features'>
            <div className="container">
                <div className="wrapper row">
                    <div className="logo-box col-lg-3 col-md-4 col-5">
                        <img className='container-fluid'
                            src="/images/companies/behance-logo.png"
                            alt=""
                        />
                    </div>
                    <div className="logo-box col-lg-3 col-md-4 col-5">
                        <img className='container-fluid'
                            src="/images/companies/dribbble-logo.png"
                            alt=""
                        />
                    </div>
                    <div className="logo-box col-lg-3 col-md-4 col-5">
                        <img className='container-fluid'
                            src="/images/companies/Fiverr-logo.png"
                            alt=""
                        />
                    </div>
                    <div className="logo-box col-lg-3 col-md-4 col-5">
                        <img className='container-fluid'
                            src="/images/companies/upwork-logo.png"
                            alt=""
                        />
                    </div>
                </div>
                <img
                    className='img-bg'
                    src="/images/Vector-2.png"
                />
            </div>
        </section>
    )
}

export default Features