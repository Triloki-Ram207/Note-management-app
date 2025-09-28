import React from "react";
import "../cssFile/homeImg.css";
import preview1 from "../assets/image-removebg-preview 1.png";

function HomeImg() {
  return (
    <div className="home-img">
      <div className="inner-div">
        <img src={preview1} alt="image" />
        <h2>Pocket Notes</h2>
        <p>
          Send and receive messages without keeping your phone online. Use
          Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
      </div>
    </div>
  );
}

export default HomeImg;
