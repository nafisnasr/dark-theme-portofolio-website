import React from 'react'
import { FaLongArrowAltRight , FaLongArrowAltLeft } from "react-icons/fa";
import "./ReviewBox.css"
function ReviewBox() {
  return (
    <section className='reviewbox'>
      <div className="container">
        <div className="wrapper row">
          <div className="col-lg-4 img-box">
            <img src="/images/reviewer.png" alt="" />
          </div>
          <div className="col-lg-7 text-box">
            <div className="logo-box">
              <img src="/images/qoute.png" alt="" />
            </div>
            <h2>Stefan is a profesional</h2>
            <h2>Worker who always give</h2>
            <h2>resuslts that are beyond our</h2>
            <h2>expectacions, thanks for</h2>
            <h2>your services</h2>
            <div className="writer-box">
              <div className="text">
                <h5 className='title'>Jasmin</h5>
                <span>Businessman</span>
              </div>
              <div className="see-more">
                <FaLongArrowAltLeft  className='icon prev'/>
                <FaLongArrowAltRight className='icon next'/>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img className='img-bg' src="/images/Vector-1.png" alt="" />
    </section>
  )
}

export default ReviewBox