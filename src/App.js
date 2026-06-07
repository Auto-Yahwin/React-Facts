import React from "react"; 
import Main from "./component/Main"
import Navbar from "./component/Navbar"

export default function App(props) {
    
    const [bgMode, setBgMode]=React.useState(props.darkMode)

    function bgToggle() {
        setBgMode(
            (prevState)=>!prevState
        )
    }

    return(
        <div className="so">
        <Navbar darkMode={bgMode} toggle={bgToggle}/>
        <Main darkMode={bgMode}/>
        </div>
    )
}