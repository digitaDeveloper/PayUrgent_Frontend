import React, {useEffect}  from 'react'
import './Service.css'

import TravelImg from '../../../../assets/home-over-service-4.png';
import IrctcImg from '../../../../assets/service-travel-irctc.jpg';
import HotelImg from '../../../../assets/service-travel-hotel.jpg';
import FlightImg from '../../../../assets/service-travel-flight.jpg';
import BusImg from '../../../../assets/service-travel-bus.jpg';

const Travel = () => {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);
  return (
    <>
      <div className="service-banner component">
        <div className='mx-w-1300'>

          <div >
            <h1 className='head'>Travel <span>Services</span></h1>
            <h3>Earn Money when you book different tickets for your customers, including buses, flights, trains, etc. with A2zpay portal</h3>
            <p>Retailers can benefit a lot from the A2zpay application on their smart phones. They can make some great commission by booking different types of tickets for their customers living in villages or rural areas, like IRCTC, flights, buses, etc. Moreover, retailers can even book hotel rooms for their clients and earn good money on every transaction.</p>
            <button className='button'>Download App</button>
          </div>
          <div>
            <img src={TravelImg} alt="" />
          </div>
        </div>
      </div>
      <div className="our-services component">
        <div className='mx-w-1300'>
          <div>
            <h1>Serve all travel booking services with A2zpay</h1>
            <p>By using the A2zpay merchant app, retailers can book tickets for their customers from any location. They also get a fast and easy transaction facility from their bank using the application.</p>
          </div>
          <div>
            <div>
              <div>
                <img src={IrctcImg} alt="" />
              </div>
              <div>
                <h1>IRCTC Ticket Booking</h1>
                <p>A2zpay is happy to announce that we are among the few vendors who are authorised by IRCTC to book tickets. So, retailers can easily book tickets for different trains going to various places. They can choose the class of the berth as per the customer’s need. Your customers don’t need to worry about their bookings; our services are fast, safe, and secure. So, download our app and earn money.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={FlightImg} alt="" />
              </div>
              <div>
                <h1>Flight Booking</h1>
                <p>We at A2zpay know that people from rural areas have a dream to sit in aeroplane. You, as a retailer, can fulfil their dream by booking a flight ticket for them using our application. Our application is quick and confirms the seat of the flight, be it domestic or international, both quickly and securely. Our dedicated team of agents and customer service take care of the bookings. So, you can relax.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={BusImg} alt="" />
              </div>
              <div>
                <h1>Bus Booking</h1>
                <p>A2zpay knows that rural or village areas have less transportation and buses are mostly full. Hence, they do not get a seat and have to travel standing throughout the journey. So, you, as a retailer, can help them by booking a seat using the mobile phone application according to the time of arrival and departure. So, you can make their travel easier by providing them with a seat to sit in.</p>
              </div>
            </div>
            <div>
              <div>
                <img src={HotelImg} alt="" />
              </div>
              <div>
                <h1>Hotel Booking</h1>
                <p>A2zpay has agreements and associations with many hotel chains in several places. So, by using our app, you can search for the best hotels, learn about their features, and know about their different plans before booking for clients. You can also learn about different travel agencies. Hence, do not forget to book a ticket for your customers through it and make money while you do so.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Travel