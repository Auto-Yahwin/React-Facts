import React from "react";
import "../index.css"

export default function Navbar(props) {

  return (
    <nav className={props.darkMode ? "" : "lightMode"}>
      <div className="L-div">
        <img src={`${process.env.PUBLIC_URL}/images/logo192.png`} alt="logo-img" />
        <h2>ReactFacts</h2>
      </div>
      <div className={props.darkMode ? "R-div" : "lightMode R-div"}>
        <h6 className={props.darkMode ? "h6-switched" : ""}>Light</h6>
        <div className={props.darkMode ? "switch" : "switched switch"}>
          <button onClick={props.toggle} className={props.darkMode ? "" : "lightMode"}/>
        </div>
        <h6 className={props.darkMode ? "" : "h6-switched"}>Dark</h6>
      </div>
    </nav>
  );
}
