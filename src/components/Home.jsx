import React, { useState } from 'react'

const Home = () => {
  const [count , setCount] = useState(0);

  if(count < 0){
    setCount(0);
  }

  return (
    <div>
      <h3>Home Page..</h3>
      <p>{count}</p>
      <button style={{margin:'20px'}} onClick={()=>{
        setCount(count+1)
      }}>Increment</button>

      <button onClick={()=>{
        setCount(count-1)
      }}>Decrement</button>
    </div>
  )
}

export default Home
