import React from 'react'
import './Popup.css'

function Popup(props){
    return(props.trigger) ? ( //checks if something was passed through, if not then nothing is displayed
            <div className="popup">
                <div className="popup-inner">
                    <button className="close-button" onClick={()=>props.setTrigger(false)}>close</button> {/*the trigger is set to false so that the popup closes*/}
                    {props.children} {/*renders what is in the popup tags in App.jsx*/}
                </div>
            </div>
    ): "";
}

export default Popup