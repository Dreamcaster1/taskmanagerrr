import "./main.css"
import {React, useEffect, useState} from "react";
import { useNavigate } from 'react-router-dom';
import { ReactComponent as Logo } from './thh.svg';
import { ReactComponent as Logo2 } from './closee.svg';
import "./main.css"
function Formpage() {
    let navigate = useNavigate()
    let [name, changename] = useState("")
    let [participants, changeparticipants] = useState([])
    let [day, changeday] = useState("Mon")
    let [time, changetime] = useState("10.00")
    let [isavailable, changeavailable] = useState(false)
    function func1() {
        navigate("/")
    }
    function func2(e) {
       let {value,checked} = e.target
        if(!participants.includes(value) && checked == true) {
           participants.push(value)
        }
        if(checked == false) {
           let res = participants.filter((item) => {
                if(item != value) 
                {
                    return true
                }
            })
            changeparticipants(res)

           
        }
        
    }
    function func3(e) {
        changeday(e.target.value)
    }
    function func4(e) {
        changetime(e.target.value)
    }
    function func5() {
        let GetData = JSON.parse(localStorage.getItem("All data")) || []
        let istaken =  GetData.some((item) => {
           return item.day == day && item.time == time
        })
        if(istaken)
        {
            changeavailable(true)
        }
        else {
          if(name != "") {
            localStorage.setItem("Name of the task", name)
            localStorage.setItem("People", JSON.stringify(participants))
            localStorage.setItem("Day", day)
            localStorage.setItem("Time", time)
            navigate("/")
          }
          else {
            changeavailable(true)}
          
        }
        
    }
    function closing() {
        changeavailable(false)
    }
    return<>
    <div style={isavailable ? {opacity: 1}: {opacity: 0}} id="error-window">
        <div id="error-subdiv">
            <Logo width={50} height={50}></Logo>
            <p id="error-text">Failed to create an event. This slot is already booked or the name is blank</p>
        </div>
        <div id="second-sub" onClick={() => closing()} style={{cursor: "pointer"}}>
            <Logo2 width={30} height={30}></Logo2>
        </div>
    </div>
    <div id="new-window">
        <div id="event-name-div">
            <p>Name of the event:</p>
            <input onChange={(e) => changename(e.target.value)} id="event-name-input"/>
        </div>
        <div id="participants-choice">
            <p id="participants-p">Participants:</p>
            <p>Maria</p>
            <input value={"Maria"} onChange={(e) => func2(e)} type="checkbox"/>
            <p>Bob</p>
            <input value={"Bob"} onChange={(e) => func2(e)} type="checkbox"/>
            <p>Dylan</p>
            <input value={"Dylan"} onChange={(e) => func2(e)} type="checkbox"/>
        </div>
        <div id="day-choice-div">
            <p>Day:</p>
            <select onClick={(e) => func3(e)} id="day-choice-input">
                <option >
                    Mon
                </option>
                <option >
                    Tue
                </option>
                <option >
                    Wed
                </option>
                <option >
                    Thu
                </option>
                <option >
                    Fri
                </option>
            </select>
        </div>
        <div id="time-choice-div">
            <p>Time:</p>
            <select onClick={(e) => func4(e)} id="time-choice-input">
                <option>
                    10.00
                </option>
                <option>
                    11.00
                </option>
                <option>
                    12.00
                </option>
                <option>
                    13.00
                </option>
                <option>
                    14.00
                </option>
                <option>
                    15.00
                </option>
                <option>
                    16.00
                </option>
                <option>
                    17.00
                </option>
                <option>
                    18.00
                </option>
            </select>
        </div>
    </div>
    <div id="buttons-div">
        <button onClick={() => func5()}>Create</button>
        <button onClick={() => func1()}>Cancel</button>
    </div>
    </>
}
export default Formpage