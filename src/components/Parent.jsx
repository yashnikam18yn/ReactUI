import React from 'react'
import Child from './Child';

const Parent = () => {

  const name="yash";

  return (
    <div>
      <h5>Parent component</h5>
      <Child name={name}/>
    </div>
  )
}

export default Parent
