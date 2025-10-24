import React, { useState } from 'react';




function Counter() {
const [count, setCount] = useState(0);

// funçaõ para incremento
const increment = () => {
    setCount(count + 1);
}

// função para decremento
const decrement = () => {
    setCount(count - 1);
}

//reset
const reset = () => {
    setCount(0);
}

return (<div className="counter-container">
<p>Counter: {count}</p>
<button onClick={increment}>Increment</button>
<button onClick={decrement}>Decrement</button>
<button onClick={reset}>Reset</button>  

</div>)
}
export default Counter;
