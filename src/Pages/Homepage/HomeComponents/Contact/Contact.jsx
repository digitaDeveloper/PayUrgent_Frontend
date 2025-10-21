import React, { useState , useEffect} from 'react'
import './Contact.css'

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []); 
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    address: '',
    category: 'district-franchise', // set a default value
  });

  // Handle form input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

  };

  return (
    <div className='component contact'>
      <div className="contact-head mx-w-1300">
        <h1 className="head">Contact <span>Us</span></h1>
      </div>
      <div className="mx-w-1300 form">
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="firstName"
              placeholder="First Name*"
              value={formData.firstName}
              onChange={handleInputChange}
              style={{ margin: '0 20px 0 0' }}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name*"
              value={formData.lastName}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={formData.email}
              onChange={handleInputChange}
            />
            <input
              type="number"
              inputMode="numeric"
              name="mobile"
              placeholder="Mobile*"
              className="mobile-inp"
              value={formData.mobile}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleInputChange}
            />
          </div>
          <div className='radio-inp'>
            <div>
              <input
                type="radio"
                id="district-franchise"
                name="category"
                value="district-franchise"
                checked={formData.category === 'district-franchise'}
                onChange={handleInputChange}
              />
              <label htmlFor="district-franchise">District Franchise</label>
            </div>

            <div>
              <input
                type="radio"
                id="master-distributor"
                name="category"
                value="master-distributor"
                checked={formData.category === 'master-distributor'}
                onChange={handleInputChange}
              />
              <label htmlFor="master-distributor">Master Distributor</label>

            </div>

            <div>
              <input
                type="radio"
                id="distributor"
                name="category"
                value="distributor"
                checked={formData.category === 'distributor'}
                onChange={handleInputChange}
              />
              <label htmlFor="distributor">Distributor</label>
            </div>


            <div>
              <input
                type="radio"
                id="retailer"
                name="category"
                value="retailer"
                checked={formData.category === 'retailer'}
                onChange={handleInputChange}
              />
              <label htmlFor="retailer">Retailer</label>
            </div>

          </div>
          <div className='form-btn'>
            <input type="submit" value="Submit" />
          </div>
        </form>
      </div>
      <div className="getintouch mx-w-1300">
        <div>
          <div className="head">
            <img src="https://ezeepay.app/images_2022/email.png" alt="" />
            <h1>Email Address</h1>
          </div>
          <div className='getintouch-text'>
            <ul>
              <li><span>For Information :</span>      abc@gmail.com</li>
              <li><span>For Support :</span>     abs@gmail.com</li>
              <li><span>Legal :</span>    abc@gmail.com</li>
              <li><span>Grievance Officer :</span>    abc@gmail.com</li>
            </ul>
          </div>
        </div>
        <div>
          <div className="head">
            <img src="https://ezeepay.app/images_2022/phone-call.png" alt="" />
            <h1>Phone Number</h1>
          </div>
          <div className='getintouch-text'>
            <ul>
              <li><span>For Information :</span>  1234567890</li>
              <li><span>For Support :1234567890</span>  </li>
              <li><span>Corporate Office Number :</span>  1234567890</li>
              <li><span>Whatsapp :</span>  1234567890</li>
            </ul>
          </div>
        </div>
        <div>
          <div className="head">
            <img src="	https://ezeepay.app/images_2022/location.png" alt="" />
            <h1>Branch Office ( Regional office )</h1>
          </div>
          <div className='getintouch-text'>
            <a href="">
              Pallvika Nursery Sidcul Road, Industrial Area,<br /> Bahadarabad, Haridwar, <br />Uttarakhand - 249402
            </a>
          </div>
        </div>
        <div>
          <div className="head">
            <img src="	https://ezeepay.app/images_2022/location.png" alt="" />
            <h1>Branch Office ( Regional office )</h1>
          </div>
          <div className='getintouch-text'>
            <a href="">
              Pallvika Nursery Sidcul Road, Industrial Area,<br /> Bahadarabad, Haridwar, <br />Uttarakhand - 249402
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact