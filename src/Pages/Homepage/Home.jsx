import React, { useEffect, useRef, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Slide1 from "../../assets/home-slide-1.avif";
import Slide2 from "../../assets/home-slide-2.png";
import Overview1 from "../../assets/home-overview-1.png";
import OverLogoBank from "../../assets/home-logo-bank.png";
import OverLogoBill from "../../assets/home-logo-bill.png";
import OverLogoTravel from "../../assets/home-logo-travel.png";
import OverLogoRecharge from "../../assets/home-logo-rechage.png";
import OverLogoOtt from "../../assets/home-logo-ott.png";
import OverLogoJoin from "../../assets/home-logo-join.png";
import KnowUsImg from "../../assets/home-know-us.png";
import CommaImg from "../../assets/home-comma.png";
import { Link } from "react-router-dom";
import "./Home.css"

function Home() {
  const style = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  // ==================================
  //       slider
  // ==================================
  const carouselProps = {
    showThumbs: false,
    autoPlay: true,
    interval: 5000,
    infiniteLoop: true,
    showStatus: false,
    stopOnHover: false,
    showArrows: false,
    swipeable: false,
  };

  // ==================================
  //       Overview
  // ==================================
  const [activeOverviewService, setActiveOverviewService] = useState("bank");

  const handleOverviewServiceClick = (service) => {
    setActiveOverviewService(service);
  };

  const getOverviewServiceClassName = (service) => {
    return service === activeOverviewService
      ? "over-service over-service-active "
      : "over-service";
  };

  // ==================================
  //       Our Service
  // ==================================

  const [aciveService, setActiveService] = useState("digiService");

  const handleServiceClick = (service) => {
    setActiveService(service);
  };
  const getServiceClassName = (service) => {
    return service === aciveService
      ? "digital-service-content active-digital-service-content"
      : "digital-service-content ";
  };

  // ==================================
  //            testinomial
  // =================================
  const [testinomial, setTestinomial] = useState("testinomial-1");

  const handleTestinomialClick = (service) => {
    setTestinomial(service);
  };
  const getTestinomialClassName = (service) => {
    return service === testinomial
      ? "testinomial-review testinomial-active"
      : "testinomial-review";
  };

  // scrolling animation

  // for know us img
  const animationKnowRef = useRef(null);
  const [isKnowVisible, setIsKnowVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (animationKnowRef.current) {
        const elementTop = animationKnowRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setIsKnowVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // for digital  img
  const animationDigifirstRef = useRef(null);
  const [isDigifirstVisible, setIsDigifirstVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (animationDigifirstRef.current) {
        const elementTop =
          animationDigifirstRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setIsDigifirstVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const animationDigiSecondRef = useRef(null);
  const [isDigiSecondVisible, setIsDigiSecondVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (animationDigiSecondRef.current) {
        const elementTop =
          animationDigiSecondRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setIsDigiSecondVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const animationDigiThirdRef = useRef(null);
  const [isDigiThirdVisible, setIsDigiThirdVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (animationDigiThirdRef.current) {
        const elementTop =
          animationDigiThirdRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setIsDigiThirdVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const animationDigiFourthRef = useRef(null);
  const [isDigiFourthVisible, setIsDigiFourthVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (animationDigiFourthRef.current) {
        const elementTop =
          animationDigiFourthRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setIsDigiFourthVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // know counter animation
  const [countStart, setCountStart] = useState(false);

  const [counters, setCounters] = useState([
    { count: 0, value: 1200 },
    { count: 0, value: 2473 },
    { count: 0, value: 8726 },
    { count: 0, value: 400000 },
  ]);

  const speed = 300;

  useEffect(() => {
    if (countStart) {
      const incrementNums = counters.map((counter) =>
        Math.trunc(counter.value / speed)
      );
      const intervals = counters.map((_, index) =>
        setInterval(() => {
          setCounters((prevCounters) =>
            prevCounters.map((prevCounter, i) => {
              if (prevCounter.count < counters[i].value) {
                prevCounter.count = Math.min(
                  counters[i].value,
                  prevCounter.count + incrementNums[i]
                );
              }
              return prevCounter;
            })
          );
        }, incrementNums[index])
      );
      return () => {
        intervals.forEach((interval) => clearInterval(interval));
      };
    }
  }, [counters, countStart]);

  const numberCountContainer = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      if (numberCountContainer.current) {
        const elementTop =
          numberCountContainer.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight) {
          setCountStart(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div style={style}>
      {/* <!-- slider start --> */}
      <Carousel {...carouselProps}>
        <div>
          <img src={Slide1} alt="Image1" />
        </div>
        <div>
          <img src={Slide2} alt="Image2" />
        </div>
       
      </Carousel>

      {/* <!-- slider end  --> */}

      {/* <!-- overview start  --> */}
      <div className="overview component">
        <div className="center mx-w-1300">
          <div className="top">
            <p className="main-head">Overview</p>
            <h1 className="head">
              Single App <span>Multiple Services</span>
            </h1>
          </div>
          <div className="bottom">
            <div className="img">
              <img className="img-mx-width-350" src={Overview1} alt="" />
            </div>
            <div className="content">
              <div className="text">
                <p className="text">
                  A great earning potential with the opportunity to grow your
                  bussiness with minimal one time investment and zero working
                  capital.
                </p>
                <p className="text">
                  As an emerging player in the payments and utility service
                  provider, payurgent help you Transfer payments through a robust,
                  highly secure and ultra user-friendly framework. with a family
                  of more then 500,000 agents.
                </p>
              </div>
              <div className="logos ">
                <ul>
                  <Link to="/banking-service">
                    <li className=" BankingServices over-logo ">
                      <div className="main-logos-bg">
                        <img src={OverLogoBank} alt="" />
                      </div>
                      <p>Banking Services</p>
                    </li>
                  </Link>
                  <Link to="/utility-bill-payment">
                    <li className="BillPayment over-logo ">
                      <div className="main-logos-bg">
                        <img src={OverLogoBill} alt="" />
                      </div>
                      <p> Bill Payment Services</p>
                    </li>
                  </Link>
                  <Link to="/travel">
                    <li className="TravelBooking over-logo ">
                      <div className="main-logos-bg">
                        <img src={OverLogoTravel} alt="" />
                      </div>
                      <p>Travel Booking</p>
                    </li>
                  </Link>
                  <Link to="/utility-bill-payment">
                    <li className="Recharge over-logo ">
                      <div className="main-logos-bg">
                        <img src={OverLogoRecharge} alt="" />
                      </div>
                      <p>Recharge DTH & Mobile</p>
                    </li>
                  </Link>
                  <Link to="/utility-bill-payment">
                    <li className="RechargeOTT over-logo ">
                      <div className="main-logos-bg">
                        <img src={OverLogoOtt} alt="" />
                      </div>
                      <p>Recharge OTT</p>
                    </li>
                  </Link>
                  <Link to="/contact">
                    <li className="manymore over-logo ">
                      <div className="main-logos-bg">
                        <img
                          className="OverLogoJoin"
                          src={OverLogoJoin}
                          alt=""
                        />
                      </div>
                      <p>Join us to see many more</p>
                    </li>
                  </Link>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
      {/* <!-- overview end  --> */}

      {/* <!-- our service start  --> */}
      <div className="component">
        <div className="service mx-w-1300">
          <div className="service-head">
            <p className="main-head">Our Services</p>
            <div className="service-btn">
              <div
                style={{
                  borderBottom:
                    aciveService === "digiService"
                      ? "3px solid #00b7ff"
                      : "none",
                }}
                className=" digital-service banking-services-active"
                onClick={() => handleServiceClick("digiService")}
              >
                <div className="digital-service-icon">
                  <img
                    src="https://ezeepay.app/images_2022/digital_service.svg"
                    alt=""
                  />
                </div>
                <p
                  style={{
                    color:
                      aciveService === "digiService" ? "#00b7ff" : "#77838f",
                  }}
                >
                  Banking & Digital Service
                </p>
              </div>

              <hr
                className="service-btn-horizontal"
                style={{
                  display: aciveService === "digiService" ? "none" : "block",
                }}
              />
              <hr className="service-btn-verticle" />

              <div
                style={{
                  borderBottom:
                    aciveService === "neoBankService"
                      ? "3px solid #00b7ff"
                      : "none",
                }}
                className="banking-services"
                onClick={() => handleServiceClick("neoBankService")}
              >
                <div className="banking-services-icon">
                  <img
                    src="https://ezeepay.app/images_2022/neo_banking.svg"
                    alt=""
                  />
                </div>
                <p
                  style={{
                    color:
                      aciveService === "neoBankService" ? "#00b7ff" : "#77838f",
                  }}
                >
                  NEO Banking Service
                </p>
              </div>
            </div>
          </div>

          <div className="service-detail">
            <div className={getServiceClassName("digiService")}>
              <div className="banking-services-detail">
                <h1 className="head">
                  Banking & Digital <span>Service</span>
                </h1>
                <p>
                  All the banking and digial services by us are fully secured.
                  you can help your customers with digital money transfer,
                  payments, and other banking facilites through payurgent
                </p>
                <div className="services">
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Aeps Services</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Aadhar Pay</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Money Transfer</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p className="micro-atm"> Micro ATM</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Open Bank Account</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Cash Collection</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={getServiceClassName("neoBankService")}>
              <div className="banking-services-detail">
                <h1 className="head">
                  Neo <span>Banking Service</span>
                </h1>
                <p>
                  Join the new age banking revolution with payurgent today. With
                  payurgent, you can offer all the loading banking service to your
                  customer at a minimum cost by just uding their aadhar
                  information and earning a good income as commision.
                </p>
                <div className="services">
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Digitalbank Account</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Physical Card</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>UPI Payment</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p className="micro-atm">Loan</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Investment</p>
                    </div>
                  </div>
                  <div className="service-aeps">
                    <div>
                      <div>
                        <img src="" alt="" />
                      </div>
                      <p>Other Service</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- know us start --> */}
      <div className="know-us-parent component">
        <div className="know-us mx-w-1300">
          <div className="know-head">
            <p className="main-head">Know Us</p>
            <h1 className="head">
              डिजिटल जमाने का <span>डिजिटल बिजनेस</span>
            </h1>
          </div>
          <div className="know-content">
            <div className="know-img">
              <img
                ref={animationKnowRef}
                className={`img-animation img-mx-width-350 ${
                  isKnowVisible ? "img-animation-active" : ""
                }`}
                src={KnowUsImg}
                alt=""
              />
            </div>
            <div className="know-text">
              <h1>
                sab kuch <br />
                <span>pay karo</span>
                <br /> payurgent karo
              </h1>
              <p className="text">
                In this era of digital revolution throughout the nation, payurgent
                has emerged as a leading service provider for money transfer
                through the proven Aadhar Enabled Payment Systems (AEPS)
                alongside all the other major banking and utility services.{" "}
              </p>
              <h2>Our Vision</h2>
              <p className="text">
                We strive to create digital banking service easy, convenient and
                accessible in every village and rural area of india.{" "}
              </p>
            </div>
          </div>
          <div ref={numberCountContainer} className="know-distributor">
            <ul>
              <h1 className="know-distributor-num ">{counters[0].count}+</h1>
              <div className="main-logos-bg"></div>
              <p>District Franchise</p>
            </ul>
            <ul>
              <h1 className="know-distributor-num">{counters[1].count}+</h1>
              <div className="main-logos-bg"></div>
              <p>Super distributor</p>
            </ul>
            <ul>
              <h1 className="know-distributor-num">{counters[2].count}+</h1>
              <div className="main-logos-bg"></div>
              <p>distributors</p>
            </ul>
            <ul>
              <h1 className="know-distributor-num">{counters[3].count}+</h1>
              <div className="main-logos-bg"></div>
              <p>merchant Outlet</p>
            </ul>
          </div>
        </div>
      </div>
      {/* <!-- know us end --> */}

      {/* <!-- join us start --> */}
      <div className="component">
        <div className="join mx-w-1300">
          <div className="join-head">
            <p className="main-head">Why Join Us</p>
            <h1 className="head">
              Benifits Of <span>Joining Us</span>
            </h1>
          </div>

          <div className="join-benifits">
            <div className="benifits">
              <div className="benifits-head">
                <i>
                  <img
                    src="https://ezeepay.app/images_2022/minimum_investment.svg"
                    alt=""
                  />
                </i>
                <p>Minimum Investment</p>
              </div>
              <div className="benifits-text">
                We offer all the service with a minimum investment and with a
                secure platform.
              </div>
            </div>
            <div className="benifits">
              <div className="benifits-head">
                <i>
                  <img
                    src="https://ezeepay.app/images_2022/big_bunch.svg"
                    alt=""
                  />
                </i>
                <p>Big bunch of Products & Services</p>
              </div>
              <div className="benifits-text">
                We offers 60+ services to our agents to serve best way to
                possible their customer.
              </div>
            </div>
            <div className="benifits">
              <div className="benifits-head">
                <i>
                  <img
                    src="https://ezeepay.app/images_2022/earn_commission.svg"
                    alt=""
                  />
                </i>
                <p>Earn Commision on Every Transaction</p>
              </div>
              <div className="benifits-text">
                payurgent offers maximum commission to their agents for all the
                service transaction.
              </div>
            </div>
            <div className="benifits">
              <div className="benifits-head">
                <i>
                  <img
                    src="https://ezeepay.app/images_2022/prestige_customer_loyalty.svg"
                    alt=""
                  />
                </i>
                <p>Prestige & Customer Loyalty</p>
              </div>
              <div className="benifits-text">
                payurgent family became a family of 500k agents with the trust and
                Loyalty of our agents.
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- join us end --> */}

      {/* <!-- digital start  --> */}
      {/* <div className="component">
        <div className="digital mx-w-1300">
          <div className="digital-head">
            <p className="main-head">payurgent digital</p>
            <h1 className="head">
              डिजिटल सदी का <span>डिजिटल भारत </span>
            </h1>
          </div>
          <div className="digital-part">
            <div className="digital-part-head">
              <h1>Become A Part Of Us</h1>
              <p>
                We are inviting all distributors, retailer and individuals to be
                a part of our digital and smart solutions that can help them
                earn profits and prestige.{" "}
              </p>
            </div>
            <div className="digital-become">
              <div>
                <div className="digital-img-sec">
                  <div ref={animationDigifirstRef}>
                    <img
                      className={`img-animation img-mx-width-350 ${
                        isDigifirstVisible ? "img-animation-active" : ""
                      }`}
                      src={Digital1}
                      alt=""
                    />
                  </div>
                </div>
                <div className="digital-text">
                  <div className="top">
                    <h1>Become An Agent</h1>
                    <p className="text">
                      Agents have a chance to select from our different products
                      and provide services to thier customer. It can help them
                      manage the credits in a better way. you can also assist{" "}
                    </p>
                    <p className="text">
                      your customer and increase your income.
                    </p>
                    <p className="text">
                      You don't invest any working capital or money. Also, you
                      get the chance to earn more then Rs. 25,000 a month by
                      associating with us like others agents and retailers.{" "}
                    </p>
                    <h3>
                      Join over 5,00,000 retailer. earn more then 30,000 per
                      month. No working capital required{" "}
                    </h3>
                  </div>
                  <div className="bottom">
                    <h1>Agents categories:</h1>
                    <div>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Kirana shop
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Medical shop
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Apperal shop
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Mobile recharge Center
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Hardware Store
                        </li>
                      </ul>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Restaurant
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Fertilizer shop
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          tailoring shop
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Insurance Agency
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Travel Agency and more
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="digital-btn">
                    <Link to="/contact">
                      <button className="button">Apply Online</button>
                    </Link>
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href="https://play.google.com/store/apps/details?id=com.app.payurgent&hl=en-IN"
                    >
                      <button className="button">Download App </button>
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <div className="digital-img-sec">
                  <img
                    ref={animationDigiSecondRef}
                    className={`img-animation img-mx-width-350 ${
                      isDigiSecondVisible ? "img-animation-active" : ""
                    }`}
                    src={Digital2}
                    alt=""
                  />
                </div>
                <div className="digital-text">
                  <div className="top">
                    <h1>Become A distributor</h1>
                    <p className="text">
                      You can make more money through your distribution services
                      using payurgent. you have a chance to earn more than 25% of
                      the money invested as a commision by providing your
                      network with our services.
                    </p>
                    <p className="text">
                      You do not need to make any physical effort or rent a big
                      fat store or have any staff.
                    </p>
                    <p className="text">
                      you have a chance to be among our 10,000 distributors
                      across India who are earning more then 50,000/- per month{" "}
                    </p>
                    <h3>
                      Join over 10,000 distributor. Earn more than 50,000 per
                      month{" "}
                    </h3>
                  </div>
                  <div className="bottom">
                    <h1>Distributor categories:</h1>
                    <div>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Telecom
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Retail
                        </li>
                      </ul>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Pharma
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          FMCG and many more
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="digital-btn">
                    <Link to="/contact">
                      <button className="button">Apply Online</button>
                    </Link>
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href="https://play.google.com/store/apps/details?id=com.app.payurgent&hl=en-IN"
                    >
                      <button className="button">Download App </button>
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <div className="digital-img-sec">
                  <img
                    ref={animationDigiThirdRef}
                    className={`img-animation img-mx-width-350 ${
                      isDigiThirdVisible ? "img-animation-active" : ""
                    }`}
                    src={Digital3}
                    alt=""
                  />
                </div>
                <div className="digital-text">
                  <div className="top">
                    <h1>Become A Master Distributor</h1>
                    <p className="text">
                      As a master distributer, you can set up a huge chain of
                      distribution and agents. you don't need to make an
                      investment to rent a store or pay for your help. Also, you
                      have a oppurtunity to earn 25 per cent as a commission on
                      your overvall investment. it can be done by selling our
                      digital products, thus, no physical hard work.
                    </p>
                    <p className="text">
                      you can make more then Rs 100,000 per month by joining our
                      chain of distribution. So, be a part of our network.
                    </p>
                    <h3>
                      Join us and earn more then 150,000 per month with us
                    </h3>
                  </div>
                  <div className="bottom">
                    <h1>Master Distributor categories:</h1>
                    <div>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Griha udyog Members
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Teachers
                        </li>
                      </ul>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Self Help Groups
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="digital-btn">
                    <Link to="/contact">
                      <button className="button">Apply Online</button>
                    </Link>
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href="https://play.google.com/store/apps/details?id=com.app.payurgent&hl=en-IN"
                    >
                      <button className="button">Download App </button>
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <div className="digital-img-sec">
                  <img
                    ref={animationDigiFourthRef}
                    className={`img-animation img-mx-width-350 ${
                      isDigiFourthVisible ? "img-animation-active" : ""
                    }`}
                    src={Digital4}
                    alt=""
                  />
                </div>
                <div className="digital-text">
                  <div className="top">
                    <h1>Become A District Franchise</h1>
                    <p className="text">
                      By joining the payurgent business franchise model, you have a
                      chance to make more than Rs. 200,000 a month without
                      spending a single paise on stores, godowns, or staff
                      members, it's all digital. make use of your contacts and
                      network to earn a 255 commission on the total investment.
                      you can be a part of our membership and be as successful
                      as they are.
                    </p>
                    <h3>
                      Join us and earn more than 200,000 per month with us
                    </h3>
                  </div>
                  <div className="bottom">
                    <h1>District Franchise categories:</h1>
                    <div>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Griha udyog Members
                        </li>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Teachers
                        </li>
                      </ul>
                      <ul>
                        <li>
                          <div>
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Self Help Groups
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="digital-btn">
                    <Link to="/contact">
                      <button className="button">Apply Online</button>
                    </Link>
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href="https://play.google.com/store/apps/details?id=com.app.payurgent&hl=en-IN"
                    >
                      <button className="button">Download App </button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* <!-- digital end   --> */}
      {/* <!-- testinomial start  --> */}
      <div className="testinomial-bg component">
        <div className="testinomial mx-w-1300">
          <div className="testinomial-head">
            <p className="main-head">Testinomial</p>
            <h1 className="head">
              What Our <span>Customer</span> Say.
            </h1>
          </div>

          <div className="testinomial-bottom">
            <div className="testinomial-review-box">
              <div className="testinomial-reviews">
                <div className={getTestinomialClassName("testinomial-1")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    Earlier it was a hard to manage cash of my galla but ever
                    since i became a payurgent agent, it has changed things now i
                    can utilise my cash to serve my customer with aeps services.
                    the cashflow is amazing and the commisions add upto a
                    handsome amount of income every month.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
                <div className={getTestinomialClassName("testinomial-2")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    {" "}
                    payurgent, not only has my income increased, but the hassle of
                    depositing money in bank has gone. With AePS and Money
                    transfer services, the money in my galla is being utilized
                    and cash is managed. Around 100-120 customers come to me
                    daily for AePS. It is a very easy, convenient method. It has
                    helped me to being self dependent.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
                <div className={getTestinomialClassName("testinomial-3")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    {" "}
                    payurgent has not only helped me revive my passion to help
                    people but being a retailer, i have earned more money than a
                    lot of different jobs that my friends are doing. It feels
                    great to be connected with such an amazing organization.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
                <div className={getTestinomialClassName("testinomial-4")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    {" "}
                    payurgent has helped me increase my income and has also
                    relieved me from so many tensions. I had a two wheeler loan
                    and now it is cleared. Since i am a retailer myself, My
                    Cibil Score has increased and now i am looking to buy a flat
                    for my family. All thanks to Ezeepay.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
                <div className={getTestinomialClassName("testinomial-5")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    {" "}
                    payurgent has helped me overcome my fear of a financial crisis
                    ever since i have been a retailer with them. The best part
                    is that cashflow is seamless and commissions are deposited
                    instantly.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
                <div className={getTestinomialClassName("testinomial-6")}>
                  <div className="comma">
                    <img src={CommaImg} alt="" />
                  </div>
                  <p>
                    {" "}
                    payurgent has made me a different person. I have seen days
                    where even the basic needs were a luxury to me and i could
                    not afford them. Ever since i have been connected with
                    Ezeepay, my income has increased and being a retailer has
                    exposed to more money making opportunities than ever.
                  </p>
                  <h5>-By Rajesh, Patna </h5>
                </div>
              </div>
            </div>
            <div className="testinomial-carousel-indicators">
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-1" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-1")}
                className="testinomial-carousel "
              ></button>
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-2" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-2")}
                className="testinomial-carousel"
              ></button>
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-3" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-3")}
                className="testinomial-carousel"
              ></button>
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-4" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-4")}
                className="testinomial-carousel "
              ></button>
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-5" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-5")}
                className="testinomial-carousel"
              ></button>
              <button
                style={{
                  backgroundColor:
                    testinomial === "testinomial-6" ? "#00b7ff" : "transparent",
                }}
                onClick={() => handleTestinomialClick("testinomial-6")}
                className="testinomial-carousel"
              ></button>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- testinomial end  --> */}

    </div>
  );
}

export default Home;
