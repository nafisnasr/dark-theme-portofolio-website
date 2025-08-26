import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
import "./Header.css"

function Header() {
  return (
    <section className='header'>
      <img src="/images/Vector-1.png" alt="" className='color-bg-1' />
{/*       <img src="/images/Vector-2.png" alt="" className='color-bg-2' />
 */}      <div className="container">
        <div className="wrapper row">
          <div className="col-lg-3 left-col">
            <h3 className='title title-1'>UI/UX Designer</h3>
            <div className="second-title-box">
              <h1 className='title title-2'>Stefan Wiliam</h1>
            </div>
            <div className="devider"></div>
            <p>Eget malesuada tortor ut sed. Tincidunt viverra malesuada nisl vehicula vestibulum. Ut blandit fermentum, cursus nulla. Imperdiet neque mi convallis quis interdum sagittis.</p>
            <button>Let's Talk  <FaLongArrowAltRight className='mx-4 icon' /></button>
          </div>
          <div className="col-lg-5 center-col"><img src="/images/profile.png" alt="" /></div>
          <div className="col-lg-3 right-col">
            <div className="box">
              <h4 className='title'>Years of Experience</h4>
              <h3 className='text'>+5</h3>
            </div>
            <div className="box">
              <h4 className='title'>Complete Project</h4>
              <h3 className='text'>+220</h3>
            </div>
            <div className="box">
              <h4 className='title'>clients</h4>
              <h3 className='text'>+60</h3>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Header