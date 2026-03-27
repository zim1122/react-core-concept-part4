import { useState } from "react"

export default function Batsman(){

    const[runs,setRuns] = useState(0);

    const handleSingle=()=>{
        const updateRuns = runs+1;
       setRuns(updateRuns);
    }

    const handleSix=()=>{
        const updatedRuns=runs+6;
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>Player: bangla Batsman</h3>
            <h1>Score:{runs}</h1>
            <button onClick={handleSingle}>Single</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}