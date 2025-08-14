import { useEffect, useState } from "react"
import "./main.css"
function Dropdown({changenew, newarr}) {
    let [filteredarr, changefiltered] = useState([])
    let alldata2 = JSON.parse(localStorage.getItem("All data"))
    useEffect(() => {
        changefiltered(alldata2)
    }, [])
    function func1(e) {
        
        if(e.target.value != "Everyone" ) {
            changefiltered([])
            alldata2.forEach((item) => {
              if(item.participants.includes(e.target.value)) {
                item.participants.forEach(i =>
                {
                    if(i === e.target.value)
        {
        changefiltered(prev => [...prev, {
            "participants": [e.target.value],
            "name": item.name,
            "day": item.day,
            "time": item.time,
            "ishide": item.ishide
        }])}
                }
                )
              }
              

            })
          
        }
       else {
        changefiltered(alldata2)
       }
   
    }
    useEffect(()=>
    {
        localStorage.setItem("Filtered data", JSON.stringify(filteredarr))
    },[filteredarr])
    useEffect(() => {
        changenew(JSON.parse(localStorage.getItem("Filtered data")) || [])
    }, [filteredarr])
    return<>
    <select onChange={(e) => func1(e)}>
        <option>Everyone</option>
        <option>Maria</option>
        <option>Bob</option>
        <option>Dylan</option>
    </select>
    </>
}
export default Dropdown