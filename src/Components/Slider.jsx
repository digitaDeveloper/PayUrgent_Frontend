import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./Slider.css";


const Slider = ({props}) => {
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

  return (
    <div className="slider">
      <Carousel {...carouselProps}>
        {props.map((e) => {
            return(
          <div key={e.id} >
            <img src={e.path} alt="slider image" />
          </div>
            )
        })}
      </Carousel>
    </div>
  );
};

export default Slider;
