import React from 'react'
import './About.css'
import ThreePerson from '../../../../assets/about.png';
import VisionImgfrom from '../../../../assets/about-vision.jpg';

function About() {
  const style = {
    display: "flex",
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  }
  return (
    <div style={style}>
      {/* <!-- about start --> */}
      <div className="component" id='about'>
        <div className="about mx-w-1300">
          <div className="content">
            <div className="content-head">
              <p className="main-head">About Us</p>
              <h1 className="head content-heading"> One of The Fastest Way To Gain <span>Business Success</span> With Us.
              </h1>
            </div>
            <div className="para">
              <p>A2zpay Digital Bhara is leading service aggregator and payments solution provider based in India. We
                currnetly have more than 60+ services like AEPs, Domaestic Minry Transfer, Mobile recharge, Bill
                Payments, insurance, Travel booking (Bus, Railway, Flight), taxation and others. </p>
              <p>In a very short space of time, as A2zpay Digital Bharat. we have experienced rapid groeth and have
                established our company as one of the leading player in Indian market.</p>
              <p>As a rural fintech company A2zpay Digital Bharat has aimed to make banking more easier and conveient
                in rural areas of India, following that we're expanding our retail base and channel partners. in
                terms of number of retail outlets, the company has grown 5000 to 500,000, and now aiming an
                expectation to triple its headcount by the end of 2023.</p>
            </div>
          </div>
          <div className="img">
            <img src={ThreePerson} alt="" />
          </div>
        </div>
      </div>
      {/* <!-- about end --> */}



      {/* <!-- our vission start--> */}
      <div className="component">
        <div className="vision mx-w-1300">
          <div className="vision-head">
            <p className="main-head">Our Vision and Mission</p>
            <h1 className="head content-heading">The values that drive everything <span>we do </span></h1>
          </div>
          <div className="content">
            <div className="img">
              <img src={VisionImgfrom} alt="" />
            </div>
            <div className="box-parents">
              <div className="box">
                <div className="box-img">
                  <img src="https://ezeepay.app/images_2022/our_vision.png" alt="" />
                </div>
                <div className="box-text">
                  <h1>Our <span>Vision</span></h1>
                  <p>Make digital banking and financial service easy, convenient and accesible for rural india.
                  </p>
                </div>
              </div>
              <div className="box">
                <div className="box-img">
                  <img src="https://ezeepay.app/images_2022/our_mission.png" alt="" />
                </div>
                <div className="box-text">
                  <h1>Our <span>Mission</span></h1>
                  <p>Build the largest banking network of A2zpay retailers that help to create more progressive
                    society through easy access to financial services.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- our vission end--> */}



      {/* <!-- score card start  --> */}
      <div className="score-bg component">
        <div className="score mx-w-1300">
          <div className="score-head">
            <p className="main-head">Our Vision and Mission</p>
            <h1 className="head content-heading">Checkout our Score and <span>Growth!</span></h1>
          </div>
          <div className="main-content">
            <div className="img">
              <img src="https://ezeepay.app/images_2022/our_score.png" alt="" />
            </div>
            <div className="score-box">
              <div className="box-container">
                <div className="box-line">
                  <div className="box">
                    <h1>5 <span>Lakhs+</span></h1>
                    <p>No. of retailer</p>
                  </div>
                  <div className="box">
                    <h1>5 <span>Cr+</span></h1>
                    <p>No. of customer served</p>
                  </div>
                </div>
                <div className="box-line">
                  <div className="box">
                    <h1>10,000+</h1>
                    <p>No. of pin codes served</p>
                  </div>
                  <div className="box">
                    <h1>1 <span>Lakhs+</span></h1>
                    <p>Avg. financial transaction per day</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      {/* <!-- score card end  --> */}
    </div>
  )
}

export default About