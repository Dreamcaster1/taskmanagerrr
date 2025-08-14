import {React, useEffect, useState, useRef} from "react";
import Adding from "./adding";
import { jsx } from "react/jsx-runtime";
import Deletion from "./deletion";
import "./main.css"
function Main() {
let [array, setArray]= useState(["Name", "Mon", "Tue", "Wed", "Thu", "Fri"]);
 let [current, changecurrent] = useState()
 let [indexes, changeindexes] = useState([])
 let [name, changename] = useState("")
  let [participants, changeparticipants] = useState([])
  let [day, changeday] = useState("")
  let [time, changetime] = useState("")
  let [alldata, changedata] = useState([])
  let tableref = useRef(null)
  let [bool, changebool] = useState(true)
  let [newarr, changenew] = useState([])
  let [target, changetarget] = useState([])
 useEffect(() => {
  changename(localStorage.getItem("Name of the task"))
  changeparticipants(JSON.parse(localStorage.getItem("People")))
  changeday(localStorage.getItem("Day"))
  changetime(localStorage.getItem("Time"))
  let obj = {
    participants: participants,
    name : name,
    day: day,
    time: time,
    ishide: false  
  }
  if(localStorage.getItem("All data") && localStorage.getItem("People") != null)  {
   alldata = JSON.parse(localStorage.getItem("All data")) || []
     changedata([...alldata, obj])
  }
  
 }, [day, time])

 useEffect(() => {
  alldata = JSON.parse(localStorage.getItem("All data")) || []
  if (alldata != null) {
  changedata(alldata.filter((item) => {
    return item.name != ""
  }))
  }
 }, [])

useEffect(() => {
  const stringified = alldata.map(obj => JSON.stringify(obj));
    const uniqueStrings = Array.from(new Set(stringified));
    const unique = uniqueStrings.map(str => JSON.parse(str));
    localStorage.setItem("Filtered data", JSON.stringify(unique))
    changenew(JSON.parse(localStorage.getItem("Filtered data")))
  localStorage.setItem("All data", JSON.stringify(unique))
}, [alldata])

  function func1(e,indexDay,indexTime) {
    changebool(!bool)
    changecurrent(e.target)
    
    if(e.target.style.backgroundColor != "gray") {
      e.target.style.backgroundColor = "Gray"
      changetarget([...target, e.target.textContent])
    }
    else {
      e.target.style.backgroundColor = "White"
      if(e.target.style.backgroundColor == "white") {
        let res = target.filter((item) => {
          return item != e.target.textContent
        })
        changetarget(res)
      }
      
      
    }
      

  }
  useEffect(() => {
      console.log(target)

  }, [bool])
  let arr = 
    ["10.00", "11.00", "12.00", "13.00", "14.00","15.00", "16.00", "17.00", "18.00"]
  useEffect(() => {
    let table = tableref.current;
       alldata = JSON.parse(localStorage.getItem("All data")) || []
   
       alldata.forEach((item)=> {
      let indexTime = arr.indexOf(item.time)
      let indexDay = array.indexOf(item.day)
      indexTime = indexTime + 1
      let  row = table.rows[indexTime]
      let cell = row.cells[indexDay]
      if(cell != null) {
        cell.textContent = ""
      }
    })
     newarr.forEach((item) => {
      let indexTime = arr.indexOf(item.time)
      let indexDay = array.indexOf(item.day)
      indexTime = indexTime + 1
      let  row = table.rows[indexTime]
      let cell = row.cells[indexDay]
      if(cell != null) {
        cell.textContent = item.name
      }
    })
    
   
   
  }, [newarr])
  
    return<>
    <div id="dashboard-container">
  <Adding
    target={target}
    changenew={changenew}
    newarr={newarr}
    changetarget = {changetarget}
  />
  <div id="board-container">
   <table ref={tableref} className="my-table">
    <thead>
      <tr>
        {array.map((item, index) => (
          <th key={index}>{item}</th>
        ))}
      </tr>
    </thead>
    <tbody>
       {
          arr.map((item, index)=> (
            <tr key={index}>
              <td>{item}</td> {
                array.slice(1).map((_, index2)=> (
                  <td onClick={(e) => func1(e, index2,index)} key={index2}></td>
                ))
              }
            </tr>
          ))
       }
    </tbody>
  </table>
   </div>
</div>
    </>
}
export default Main