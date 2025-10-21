import React from 'react'
import './Product.css'

const Product = () => {
    return (
        <div className='products component'>
            <div className='mx-w-1300'>
                <div className="product-top">
                    <p className="main-head">A2zpay - Digital Bharat</p>
                    <h1 className="head">Our <span>Products</span></h1>
                </div>
                <div className='machines'>
                    <div>
                        <div className="img"><img className='img-mx-width-350' src="https://ezeepay.app/images_2022/product_1.png" alt="" /></div>
                        <div className='text'>
                            <h1>Biometric Device <span>(Mantra & Morpho)</span></h1>
                            <div>
                                <p>A2zpay offers biomatric finger scanner which is high quality USB fingerprint biomatric device for fingerprint authentication. This device is based on optical sensing technology which efficiently recognize poor quality fingerprints easily. <br /> </p>
                                <p>Plug and play USB 2.0 high speed interface, Scratch free sensor surface, 500 dpi optical fingerprint sensor</p>
                            </div>
                            <button className='button'>Order Now</button>
                        </div>
                    </div>
                    <div>
                        <div className="img"><img className='img-mx-width-350' src="https://ezeepay.app/images_2022/product_3.png" alt="" /></div>
                        <div className='text'>
                            <h1>Micro ATM</h1>
                            <div>
                                <p> Micro ATM meant to be a device that is used by a million Business Correspondents (BC) to deliver basic banking services. The platform will enable Business Correspondents (who could be a local kirana shop owner and will act as micro ATM) to conduct instant transactions.                                </p>
                                <p> The micro platform will enable function through low cost devices (micro ATMs) that will be connected to banks across the country. This would enable a person to instantly deposit or withdraw funds regardless of the bank associated with a particular BC. This device will be based on a mobile phone connection and would be made available at every BC. Customers would just have to get their identity authenticated and withdraw or put money into their bank accounts. This money will come from the cash drawer of the BC. Essentially, BCs will act as bank for the customers and all they need to do is verify the authenticity of customer using customers UID. The basic transaction types, to be supported by micro ATM, are Deposit, Withdrawal, Fund transfer and Balance enquiry.</p>
                            </div>
                            <button className='button'>Order Now</button> 
                        </div>
                    </div>
                    <div className='last-product'>
                        <div className="img"><img className='img-mx-width-350' src="	https://ezeepay.app/images_2022/product_4.png" alt="" /></div>
                        <div className='text'>
                            <h1>mPOS Device</h1>
                            <div>
                                <p>Ezeepay mPOS is a lightweight portable payment terminal which can be used to accepet payments through credit and debit cards. </p>
                                <p>Supports all payment methods including EMV Chip, Pin, Magnetic Stripe card, Apple/Samsung Pay, etc. to provide your customers with ease and convenience and it keeps Security and reliability at the core, certified by PCI, EMV & PBOC to ensure transaction safety.</p>
                            </div>
                            <button className='button'>Order Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Product