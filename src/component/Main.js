import React from "react";
import "../index.css"

export default function Main(props) {
  
  return (
    <>
      <img src={`${process.env.PUBLIC_URL}/images/logo192.png`} alt="react logo" className="main-img" />
      <div className={props.darkMode ? "main-div" : "lightMode main-div"}>
        <h1>Fun facts about React</h1>
        <ul>
          <li>Was first released in 2013</li>
          <li>Was originally created by Jordan Walke</li>
          <li>Has well over 100K stars on Github</li>
          <li>Is maintained by Facebook</li>
          <li>Powers thousands of enterprise apps, including mobile apps</li>
        </ul>
      </div>
    </>
  );
}
