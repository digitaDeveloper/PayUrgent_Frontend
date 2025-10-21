import React, { useEffect } from "react";
import "./Service.css";

import BankingImg from "../../../../assets/home-over-service-1.png";
import AepsImg from "../../../../assets/service-bank-aeps.jpg";
import AtmImg from "../../../../assets/service-bank-atm.jpg";
import MoneyImg from "../../../../assets/service-bank-money.jpg";

const Banking = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <div className="service-banner component">
        <div className="mx-w-1300">
          <div>
            <h1 className="head">
              Banking <span>Services</span>
            </h1>
            <h3>
              Provide all basic services to your customers at one stop and earn
              commissions with A2zpay
            </h3>
            <p>
              Became an A2zpay agent and convert your shop into Mini Bank
              through AePS, Micro-ATM & Money Transfer. Provide cash withdrawal,
              domestic money transfer service and earn best commission with
              A2zpay banking service
            </p>
            <button className="button">Download App</button>
          </div>
          <div>
            <img src={BankingImg} alt="" />
          </div>
        </div>
      </div>
      <div className="our-services component">
        <div className="mx-w-1300">
          <div>
            <h1>Getting More helping Banking services</h1>
            <p>Become a banker in your area with A2zpay Banking services</p>
          </div>
          <div>
            <div>
              <div>
                <img src={AepsImg} alt="" />
              </div>
              <div>
                <h1>Aadhar Enabled Payment System</h1>
                <p>
                  A2zpay app in your hands makes banking services easiest
                  possible for your customers. It not only is simple, fast, and
                  convenient but equally hassle-free too. A2zpay app enables you
                  to complete every transaction request of your customers. As an
                  A2zpay retailer you can offer Cash withdrawal, Cash Deposit,
                  Balance enquiry, Aadhar Pay, Mini statement service to your
                  customers.{" "}
                </p>
              </div>
            </div>
            <div>
              <div>
                <img src={MoneyImg} alt="" />
              </div>
              <div>
                <h1>Money Transfer (DMT)</h1>
                <p>
                  At A2zpay we understand your concerns and try to come up with
                  solutions for addressing those issues. We realized that
                  sending money to your friends and family was still a difficult
                  task for many people and for solving that problem, we bring
                  you the A2zpay money transfer feature. This can be used to
                  send money anywhere across India and Nepal. It is highly safe,
                  secure, and reliable
                </p>
              </div>
            </div>
            <div>
              <div>
                <img src={AtmImg} alt="" />
              </div>
              <div>
                <h1>Micro Atm Withdrawal</h1>
                <p>
                  Are you tired of long queues, technical glitches, and cash
                  unavailability at your nearest bank outlet. Well then, don't
                  worry about it anymore, because A2zpay brings you Micro ATM
                  feature which can magically convert your regular shop into an
                  ATM outlet. With us, you would be able to provide basic ATM
                  services like cash withdrawal and balance enquiry to your
                  customers{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banking;
