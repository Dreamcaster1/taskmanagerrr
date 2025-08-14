import {React, useEffect, useState} from "react";
import { useNavigate } from 'react-router-dom';
import "./main.css"
import Dropdown from "./dropdown.js";
import Deletion from "./deletion.js";
function Adding({changenew, newarr, target, changetarget}) {
    let navigate = useNavigate()
    function func1() {
        navigate("/create-an-event")
    }
    return<>
   
    <div id="menu-div">
    <h2>Calendar</h2>
    <div id="smaller-part-menu">
    <Deletion
        target = {target}
        changetarget = {changetarget}
    />
    <Dropdown
        changenew = {changenew}
        newarr = {newarr}
    />
    <button onClick={() => func1()} id="adding-event">New event +</button>
    </div>
    </div>
    </>
}
export default Adding