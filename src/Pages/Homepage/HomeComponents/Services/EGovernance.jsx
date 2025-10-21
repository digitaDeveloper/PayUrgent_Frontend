import React, {useEffect}  from 'react'
import './Service.css'

import EGovernanceImg from '../../../../assets/home-over-service-5.png';
import PanImg from '../../../../assets/service-e-pan.jpg';
import MsmeImg from '../../../../assets/service-e-msme (2).jpg';
import ItrImg from '../../../../assets/service-e-itr.jpg';
import GstImg from '../../../../assets/service-e-gst.jpg';



const EGovernance = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <>
    <div className="service-banner component">
      <div className='mx-w-1300'>

        <div >
          <h1 className='head'>E-Governance <span>Services</span></h1>
          <h3>Retailers can register GST, file ITR, fill forms of MSME for their customers' businesses with A2zpay and get that extra side income</h3>
          <p>A2zpay allows retailers to provide different e-governance services to their customers living in rural areas, including PAN card making, ITR filing, GST registration, MSME registration, and other financial documents. A2zpay has features which can help customers in generating these important government-recognized documents without visiting a government office. </p>
          <button className='button'>Download App</button>
        </div>
        <div>
          <img src={EGovernanceImg} alt="" />
        </div>
      </div>
    </div>
    <div className="our-services component">
      <div className='mx-w-1300'>
        <div>
          <h1>Offer the best e-governance services</h1>
          <p>Provide all e-governance services to your customers using A2zpay in the comfort of your shop and help people living in rural areas</p>
        </div>
        <div>
          <div>
            <div>
              <img src={PanImg} alt="" />
            </div>
            <div>
              <h1>PAN Card</h1>
              <p>A Permanent Account Number, or PAN card, is a unique identification document that is created once for a customer. Retailers and agents can help people living in remote areas or villages file for PAN card easily. You can fill out the form online sitting at your store and submit it easily using the internet connection. You will also earn money for providing these services.  </p>
            </div>
          </div>
          <div>
            <div>
              <img src={ItrImg} alt="" />
            </div>
            <div>
              <h1>ITR</h1>
              <p>People staying in cities have several options to file their income tax returns. However, in rural areas, it is difficult. Agents and retailers can help rural people by helping them file the ITR using A2zpay. You can find all the options that are available on a computer screen. Retailers can follow all the steps, provide earning and investment proofs, submit them and get a good commission. </p>
            </div>
          </div>
          <div>
            <div>
              <img src={GstImg} alt="" />
            </div>
            <div>
              <h1>GST Registration</h1>
              <p>Goods and Service Tax registration is important for every business, be it in metro cities or villages. A2zpay can be used by retailers and agents to provide the registration of GST services to people living far away in a village or remote place. The app has an option through which important documents can be submitted easily with a few clicks. Retailers can make it a business and make a good living out of it. </p>
            </div>
          </div>
          <div>
            <div>
              <img src={MsmeImg} alt="" />
            </div>
            <div>
              <h1>MSME Registration</h1>
              <p>The registration of micro, small & medium enterprises (MSME) has several benefits for businesses. Retailers can help local people looking for MSME registration by filling out the form using A2zpay. It takes a few minutes to enrol in it. It is also quick, safe, and secure. An agent or retailer gets a commission by helping their customers with the registration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
  )
}

export default EGovernance