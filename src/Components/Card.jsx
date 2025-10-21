import React from "react";

const Card = ({ card }) => {
    return (
      <div key={card.id} className={`${card.visible ? "active" : ""}`}>
        <div className="shadow"></div>
        <div className="img">
          <img src={card.imgPath} alt="" />
        </div>
        <div className="content">
          <h5>{card.h5}</h5>
          <h1>{card.h1}</h1>
          <p className="text">{card.p}</p>
          <div className="btn">
            <a href={card.btnLink} target="_blank" rel="noopener noreferrer">
              <button className="button">Learn more</button>
            </a>
            <a href="https://play.google.com/store/search?q=a2zpay&c=apps&hl=en">
              <button className="button">Download App</button>
            </a>
          </div>
        </div>
      </div>
    );
  };

export default Card