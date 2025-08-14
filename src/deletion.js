import {React, useEffect, useState, useRef} from "react";
import "./main.css"
function Deletion({target, changetarget}) {
    let [fulldata, changefulldata] = useState(JSON.parse(localStorage.getItem("All data")))
    function func1() {
        const namesToRemove = new Set(target, changetarget);
        let res1 = target.filter((item) => {
            return item != ""
        })
        changetarget(res1)
        const res = fulldata.filter(obj => !namesToRemove.has(obj.name));
        console.log(res)
        target.forEach((item) => {
            if(item == localStorage.getItem("Name of the task")) {
                localStorage.setItem("Name of the task", "")
                localStorage.setItem("Time", "")
                localStorage.setItem("Day", "")

            }
        })
        let newarr = res.filter((item) => {
            return item.name != ""
        })
        console.log(newarr)
        localStorage.setItem("All data", JSON.stringify(newarr))
        localStorage.setItem("Filtered data", JSON.stringify(newarr))
        localStorage.setItem("Filtered data", JSON.stringify(res))
        window.location.reload();
    }
    return<>
    <button onClick={() => func1()}>Delete highlighted</button>
    </>
}
export default Deletion