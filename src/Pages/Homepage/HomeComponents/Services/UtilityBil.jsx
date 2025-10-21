import React , {useEffect} from 'react'
import './Service.css'

import UtilityBillImg from '../../../../assets/home-over-service-2.png';
import OttImg from '../../../../assets/service-utility-ott.jpg';
import BharatImg from '../../../../assets/service-utility-bharat.jpg'
import RechargeImg from '../../../../assets/service-utility-recharge.jpg'


const UtilityBill = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <>
      <div className="service-banner component">
        <div className='mx-w-1300'>
          <div >
            <h1 className='head'>Utility and Bill <span>Payment</span></h1>
            <h3>Make different bill payments with A2zpay on behalf of your customers and get monetary rewards for your services</h3>
            <p>Being an A2zpay retailer also enables you to pay all kinds of utility and bill payments in a fast & secure manner. When our retailers pay someone’s bill, be it electricity or postpaid or anything else, they get a commission and hence, the money is made.</p>
            <button className='button'>Download App</button>
          </div>
          <div>
            <img src={UtilityBillImg} alt="" />
          </div>
        </div>
      </div>
      <div className="our-services component">
        <div className='mx-w-1300'>
          <div>
            <h1>Pay Bills, Earn Commissions, Every Month - </h1>
            <p>You, being an A2zpay retailer, can help your local rural customers pay utility bills through our safe & reliable portal. Every time you pay someone’s bill, you earn money. Some of the utility and bills payment services we provide are - </p>
          </div>
          <div>
            <div>
              <div>
                <img src={RechargeImg} alt="" />
              </div>
              <div>
                <h1>Mobile and DTH Recharge</h1>
                <p>Earn money while acting as a gateway for your customers as you recharge their DTH & mobiles or pay their utility bills. A2zpay changes any retailer into a one-stop solution-based destination for a customer that needs help with recharges and bill payments. </p>
              </div>
            </div>
            <div>
              <div>
                <img src={BharatImg} alt="" />
              </div>
              <div>
                <h1>Bharat Bill Payment System</h1>
                <p>The Bharat Bill Payment system puts retailers under one single network, enabling them to use different payments method to accept and send money and earn commission over every transaction over & above helping their local customers.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={OttImg} alt="" />
              </div>
              <div>
                <h1>OTT Recharge</h1>
                <p>If you are an A2zpay retailer, you can also recharge OTT platforms like Netflix, Amazon Prime, Disney+Hotstar, etc. for your customers and earn money. The Billing cycle for OTT recharges is usually a 30-Day cycle. </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UtilityBill