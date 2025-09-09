import React from 'react'

const Child = (props) => {
  return (
    <div>
      <h5>Child Component..</h5>
      <p>Hello {props.name}</p>
    </div>
  )
}

export default Child
