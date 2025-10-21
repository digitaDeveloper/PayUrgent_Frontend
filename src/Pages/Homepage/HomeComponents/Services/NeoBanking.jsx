import React, {useEffect}  from 'react'
import './Service.css'

import NeoBankingImg from '../../../../assets/home-over-service-1.png';
import DigitalImg from '../../../../assets/service-neo-digital.jpg';
import InvestmentImg from '../../../../assets/service-neo-investment.jpg';
import LoanImg from '../../../../assets/service-neo-loan.jpg';
import UpiImg from '../../../../assets/service-neo-upi.jpg';
import PhysicalImg from '../../../../assets/service-neo-physical.jpg'

const NeoBanking = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <>
      <div className="service-banner component">
        <div className='mx-w-1300'>

          <div >
            <h1 className='head'>Neo Banking <span>Services</span></h1>
            <h3>Open bank accounts, receive/send money through, apply for credit/debit cards, and other neo-banking services with A2zpay </h3>
            <p>With Neo banking, be the bank for your customers. You can become its provider for every service that the bank provides, and this is not where it ends. Earn commissions on every transaction that happens via the platform. Interact with more people, make more money. </p>
            <button className='button'>Download App</button>
          </div>
          <div>
            <img src={NeoBankingImg} alt="" />
          </div>
        </div>
      </div>
      <div className="our-services component">
        <div className='mx-w-1300'>
          <div>
            <h1>Banking Services; More of everything</h1>
            <p>A2zpay has got you covered to assist you with every banking service that there is. Dive more into the details of the offered services below:</p>
          </div>
          <div>
            <div>
              <div>
                <img src={DigitalImg} alt="" />
              </div>
              <div>
                <h1>Digital Bank Account</h1>
                <p>A2zpay comes with banking tools for every financial service you will ever need. Retailers can choose from leading banks & offer multiple banking services to their local customers. Retailers can also open accounts digitally in the most secure, reliable, and fast way. Note that being associated with A2zpay ensures the retailers with cashback, rewards and commissions.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={PhysicalImg} alt="" />
              </div>
              <div>
                <h1>Physical Card</h1>
                <p>A2zpay retailers have the option to apply for both debit and credit cards on behalf of their customers and the card get delivered to their registered address by the respective bank. Each card issued to a customer gets you a good commission with no barriers to earning. </p>
              </div>
            </div>
            <div>
              <div>
                <img src={UpiImg} alt="" />
              </div>
              <div>
                <h1>UPI Payment</h1>
                <p>A2zpay retailers can receive and transfer money through UPI on behalf of their local customers too in exchange for a small commission. UPI payments have been proven to be highly reliable and allow your customer to transfer funds contactless. A2zpay brings you a handsome mode for accepting payments via UPI and QR. </p>
              </div>
            </div>
            <div>
              <div>
                <img src={LoanImg} alt="" />
              </div>
              <div>
                <h1>Loan</h1>
                <p>When we said to be the bank, we meant it. Be the bank and help your local customers by handing out loans easily. The idea is simple. Do not let the customer slip away just because they need something and our retailers cannot provide it. Handing out loans is easier than ever. Only on A2zpay! </p>
              </div>
            </div>
            <div>
              <div>
                <img src={InvestmentImg} alt="" />
              </div>
              <div>
                <h1>Investment</h1>
                <p>Allow your customers to invest via the platform & enjoy the gains. With each investment account opened via the platform, earn more. A2zpay is happy to help. </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default NeoBanking