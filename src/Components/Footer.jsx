import React from 'react'
import Logo from '../assets/logo.png'
import DownloadImg from '../assets/downloadImg.png'
import { Link } from 'react-router-dom'
import "./Footer.css"

function Footer() {
    const scrollToTop = () => {
        window.scrollTo(0, 0); // Scroll to the top of the page
      };
    
  return (
    <>
        {/* downloas app section start */}
    <div className="download-bg component">
        <div className="download mx-w-1300">
            <div className="download-img">
                <img src={DownloadImg} alt="" />
            </div>
            <div className="download-content">
                <h1>Download payurgent App Now</h1>
                <h3>Download our app to get all kind of banking benifits from anywhere</h3>
                <div>
                    <input type="text" placeholder="Enter phone No." />
                    <button>Get App Link</button>
                </div>
                <p>Use payurgent app & tale charge of all your transactions to grow your business</p>
            </div>
        </div>
    </div>
    {/*  downloas app section end  */}



     {/* footer start */}
    <div className="footer-bg component">
        <div className="footer mx-w-1300">
            <div className="top">
                <div className="left">
                    <img src={Logo} alt="" />
                    <h1>payurgent</h1>
                    <p>payurgent is provides e-services to small sacle busines to earn revenues and make their business
                        digital
                        . payurgent serves as a companion to facilitate various online services backed by trusted servers
                        and
                        qualified team.</p>
                </div>
                <div className="right">
                    <div className="links">
                        <ul>
                            <h1>Services</h1>
                            <Link onClick={scrollToTop} to="/banking-service"><li>Banking Services</li></Link>
                            <Link onClick={scrollToTop} to="/utility-bill-payment"><li>Utility Bill Payment</li></Link>
                            <Link onClick={scrollToTop} to="/travel"><li>Travel Service</li></Link>
                            <Link onClick={scrollToTop} to="/insurance"><li>Insurance Services</li></Link>
                            <Link onClick={scrollToTop} to="/e-governance"><li>E-Governanace services</li></Link>
                            <Link onClick={scrollToTop} to="/neo-banking"><li>Neo Banking Services</li></Link>
                        </ul>
                        <ul>
                            <h1>Other Links</h1>
                            <Link onClick={scrollToTop} to="/"><li>Home</li></Link>
                            <Link onClick={scrollToTop} to="/about"><li>About Us</li></Link>
                            <Link onClick={scrollToTop} to="/contact"><li>Contact Us</li></Link>
                            <Link onClick={scrollToTop} to="/policy"><li>Privacy Policy</li></Link>
                            <Link onClick={scrollToTop} to="/terms"><li>Terms & Condition</li></Link>
                            <Link onClick={scrollToTop} to="/refundPolicy"><li>Refund Policy</li></Link>
                        </ul>

                    </div>
                    <div className="footer-social-link">
                        <div className="social-link">
                            <Link onClick={scrollToTop} to="/"><i className="fa-brands fa-square-facebook"></i></Link>
                            <Link onClick={scrollToTop} to="/"><i className="fa-brands fa-square-instagram"></i></Link>
                            <Link onClick={scrollToTop} to="/"><i className="fa-brands fa-linkedin"></i></Link>
                            <Link onClick={scrollToTop} to="/"><i className="fa-brands fa-square-youtube"></i></Link></div>
                        <div className="footer-text">
                            Made in <span>India</span> with ❤️
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <hr />
        <div className="sub-footer mx-w-1300">
            <h1>payurgent </h1>
            <p>payurgent is not a bank but a technology platform for digital financial services and advisory in partnership with RBI licensed Banks, SEBI licensed AMCs and IRDAI licensed Insurers. All funds in the bank account are insured as per limits under the RBI’s deposit insurance scheme.</p>
            <p>Never share your password, card number, expiry date, CVV, PIN, OTP or other confidential information with anyone even if the person claims to be from payurgent.</p>
        </div>
    </div>
    {/*  footer end */}
    
    </>
  )
}

export default Footer