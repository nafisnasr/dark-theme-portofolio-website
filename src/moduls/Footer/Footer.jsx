import React from 'react'
import "./Footer.css"

function Footer() {
    return (
        <footer className='footer'>
            <div className="container">
                <div className="wrapper row">
                    <div className="social-media">
                        <h4>Follow Us</h4>
                        <div className="social">
                            <div className="box">
                                <img src="/images/social/facebook.png" alt="" />
                            </div>
                            <div className="box">
                                <img src="/images/social/gmail.png" alt="" />
                            </div>
                            <div className="box">
                                <img src="/images/social/instagram.png" alt="" />
                            </div>
                            <div className="box">
                                <img src="/images/social/slack.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer