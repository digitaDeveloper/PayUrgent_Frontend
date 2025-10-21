import React , {useEffect} from 'react'
import './Service.css'

import InsuranceImg from '../../../../assets/home-over-service-3.png';
import MotorImg from '../../../../assets/service-incurance-motor.jpg';
import HealthImg from '../../../../assets/service-insurance-health.jpg';
import ShopImg from '../../../../assets/service-insurance-shop.jpg'


const Insurance = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <>
      <div className="service-banner component">
        <div className='mx-w-1300'>

          <div >
            <h1 className='head'>Insurance <span>Services</span></h1>
            <h3>Insure your customers vehicles, devices, health & life and make money through insurance cover with A2zpay </h3>
            <p>Now you can provide your local customers with different types of insurance policies, ranging from life insurance to motor insurance using A2zpay. Retailers can check different plans, check the premiums, and then offer different insurance policies to their local people, as per their needs. By selling insurance plans, you can earn a good commission.  </p>
            <button className='button'>Download App</button>
          </div>
          <div>
            <img src={InsuranceImg} alt="" />
          </div>
        </div>
      </div>
      <div className="our-services component">
        <div className='mx-w-1300'>
          <div>
            <h1>Get the Best Insurance Policies</h1>
            <p>A2zpay can help you find different types of insurance policies as per the needs of your rural customers and secure their lives & livelihood. There are several affordable plans available </p>
          </div>
          <div>
            <div>
              <div>
                <img src={HealthImg} alt="" />
              </div>
              <div>
                <h1>Health Insurance</h1>
                <p>A2zpay helps retailers find the best health insurance policies from varied options available for their customers. Retailers can help their clients avoid huge hospital bills, medical bills, diagnostic bills, etc., by providing them with health insurance at a reasonable premium per year. You can search for individual or family health insurance and can ask for the type of plan your customers need and find it accordingly.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={MotorImg} alt="" />
              </div>
              <div>
                <h1>Motor Insurance</h1>
                <p>With A2zpay, retailers can book motor insurance for their customers. There are different policies available for two-wheelers, four-wheelers, and other heavy and light vehicles. As per the requirement, you can search for suitable motor insurance and help people living in your local areas avoid heavy expenditure after accidents involving their vehicles.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={ShopImg} alt="" />
              </div>
              <div>
                <h1>Shop Insurance</h1>
                <p>Insurance for shops is important because they are the major source of livelihood, especially in village areas. Retailers that join A2zpay have the option to find a decent insurance plan for their customers' shops and help them stay tension-free from any theft or incident of fire or other problems that can harm their shops. You can use A2zpay to see what insurance company offers the most suitable plan for their shop.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Insurance