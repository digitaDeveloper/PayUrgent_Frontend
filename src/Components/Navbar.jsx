import React from 'react'
import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom'
import "../Components/Navbar.css";

function Index() {
  const scrollToTop = () => {
    window.scrollTo(0, 0); 
  };
  const toggleResponsiveNav = () => {
    let container = document.querySelector(".nav-service-container");
    container.classList.remove("res-nav-service-ul-show")
    let nav = document.querySelector(".responsive-nav-container");
    nav.classList.toggle("responsive-nav-show")
  }

  const toggleResponsiveNavService = () => {
    let container = document.querySelector(".nav-service-container");
    container.classList.toggle("res-nav-service-ul-show")
  }

  const onClickLink = () =>{
    let nav = document.querySelector(".responsive-nav-container");
    nav.classList.remove("responsive-nav-show")
  }

  return (
    <div className='nav-sticky'>
      <div className="nav-container">
        <div className="nav">
          <div className="logo">
            <img src={Logo} alt="" />
          </div>
          <div className="links">
            <ul>
              <li><Link to="/"  onClick={scrollToTop}  >Home</Link></li>
              <li><Link to="/about"  onClick={scrollToTop}  >About</Link></li>
              <li className='nav-service'>
                <div className='service-link'>Service<i className="fa-solid fa-chevron-down service-icon"></i><div> </div></div>
                <div className="service-dropdown">
                  <div>
                    <div className="dropdown-container">
                      <div className='services'>
                        <div>
                          <h1><Link to="/" onClick={scrollToTop}  >Banking Services </Link></h1>
                          <ul>
                            <li>AePS</li>
                            <li>Money Transfer(DMT)</li>
                            <li>Micro Atm Withdrawal</li>
                          </ul>
                        </div>

                        <div>
                          <h1><Link to="/" onClick={scrollToTop}  >Utility and Bill Payment</Link></h1>
                          <ul>
                            <li>Mobile and DTH Recharge</li>
                            <li>BBPS</li>
                            <li>OTT Recharge</li>
                          </ul>
                        </div>

                        <div>
                          <h1> <Link to="/" onClick={scrollToTop}  >Insurance</Link></h1>
                          <ul>
                            <li>Health Insurance</li>
                            <li>Shop Insurance</li>
                            <li>Motor Insurance</li>
                          </ul>
                        </div>
                      </div>

                      <div className='services'>
                        <div>
                          <h1> <Link to="/"  onClick={scrollToTop}  >Travels Services</Link></h1>
                          <ul>
                            <li>IRCTC Ticket Booking</li>
                            <li>Flight Booking</li>
                            <li>Bus Booking</li>
                            <li>Hote Booking</li>
                          </ul>
                        </div>
                        <div>
                          <h1> <Link to="/"  onClick={scrollToTop}  >E-Governance Services</Link></h1>
                          <ul>
                            <li>Pan Card</li>
                            <li>ITR</li>
                            <li>GST Registration</li>
                            <li>MSME Registration</li>
                          </ul>
                        </div>
                        <div>
                          <h1> <Link to="/"  onClick={scrollToTop}  >Neo Banking Services</Link></h1>
                          <ul>
                            <li>Digital Bank Account</li>
                            <li>Physical Card</li>
                            <li>UPI Payment</li>
                            <li>Loan</li>
                          </ul>
                        </div>
                      </div>


                    </div>
                  </div>
                </div>
              </li>
              <li><Link to="/contact"  onClick={scrollToTop}  >Contact</Link></li>
            </ul>
          </div>
          <div className="nav-btn">
            <Link to="/login"  onClick={scrollToTop}  ><button className="button">Login</button></Link>
            <Link style={{ margin: '0 0 0 20px' }} target='blank' to="https://play.google.com/store/search?q=payurgent&c=apps&hl=en-IN"><button className="button">Download App</button></Link>
          </div>
          <div className="responsive-bar">
            <div onClick={toggleResponsiveNav}><i className="fa-solid fa-bars"></i></div>
          </div>
        </div>
      </div>
      <div className="responsive-nav-container">
        <div >
          <ul>
            <li onClick={onClickLink} className='res-nav-link'><Link to="/">Home</Link></li>
            <li onClick={onClickLink}  className='res-nav-link'><Link to="/about">About</Link></li>
            <li className='responsive-nav-service'>
              <div className='responsive-nav-service-link' onClick={toggleResponsiveNavService}>
                <p>Service<i className="fa-solid fa-chevron-down service-icon"></i></p>
              </div>
              <ul className='nav-service-container'>
                <li><Link onClick={scrollToTop}  to="/">Banking Services</Link></li>
                <li><Link onClick={scrollToTop}  to="/">Utility and Bill Payment</Link></li>
                <li><Link onClick={scrollToTop}  to="/">Insurance</Link></li>
                <li><Link onClick={scrollToTop}  to="/">Travel Services</Link></li>
                <li><Link onClick={scrollToTop}  to="/">E-Governance Services</Link></li>
                <li><Link onClick={scrollToTop}  to="/">Neo Banking Services</Link></li>
              </ul>
            </li>
            <li onClick={onClickLink}  className='res-nav-link'><Link  onClick={scrollToTop}  to="/contact">Contact</Link></li>
            <li onClick={onClickLink}  className='res-nav-link'><Link  onClick={scrollToTop}  to="/login">Login</Link></li>
          </ul>
        </div>
      </div>
    </div>

  )
}

export default Index