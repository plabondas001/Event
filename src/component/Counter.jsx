import { useState } from "react";

const Counter = ()=>{
    const [count, setCount] = useState(0);
    const handle = ()=> {
        const newCount = count + 1;
        setCount(newCount)
    }
    const counterStyle = {
        border: '2px solid orange',
        padding:'30px',
        color: 'orange',
        margin: '20px'


    }
    return(
        <div style={counterStyle}>
            <h1>Count : {count}</h1>
            <button onClick={handle}>Add</button>
        </div>
    )
}

export default Counter;