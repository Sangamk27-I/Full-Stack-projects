import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{
      textAlign:"cener",
      marginTop:"100px"}}>
        <h1 >Counter App</h1>
        <h2 style={{color:count<0 ? 'red' : 'green'}}>Count: {count}</h2>
     
<button onClick={() => setCount(count + 1)} style={{marginRight:"10px"}}>Increment</button>
<button onClick={() => setCount(count - 1)} style={{marginRight:"10px"}}>Decrement</button>
<button onClick={() => setCount(0)}>Reset</button> </div>
  );
}
export default App
