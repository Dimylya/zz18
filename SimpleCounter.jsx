import { useState } from "react"

function SimpleCounter (){
    const [count, setCount] = useState(0);

    return (
        <>
            <p>{count}</p>
            
            <button onClick={()=> setCount(count-1)}>-1</button>
            <button onClick={()=> setCount(count+1)}>+1</button>
            
            <button onClick={()=> setCount(0)}>Сброс</button>
        </>

    )
}

export default SimpleCounter;