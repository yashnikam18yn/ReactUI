import React, { useEffect, useState } from 'react'

const GetData = () => {

  const [data, setData]=useState("");

  useEffect(()=>{
    fetch('https://dummyjson.com/users?limit=5')
  .then(res => res.json())
  .then(data => {
    console.log(data);
  })
  },[]);

  return (
    <div>
      <h3>Fetch Data called..</h3>
    </div>
  )
}

export default GetData
