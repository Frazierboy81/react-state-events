
import { useState } from "react";



function Counter() {
    const [count, setCount] = useState(0);
    const addFive = () => {
        setCount(count + 5)
    }


        return(
<div>
    <h2>Counter</h2>
    <h3>Count: {count}</h3>
    <div>
        <button onClick={() => setCount(count + 1)} className="increment">Increment</button>
        <button onClick={() => setCount (count - 1)} className="decrement">Decrement</button>
        <button onClick={() => setCount (0)} className="reset">Reset</button>
        <button onClick={addFive} className="addFive">Add 5</button>
        <button onClick={() => setCount(prevCount => prevCount + 10)} className="addTen">Add 10</button>
    </div>
</div>
    )
}      
  
export default Counter;