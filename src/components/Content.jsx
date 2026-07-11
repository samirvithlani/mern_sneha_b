import React from 'react'

export const Content = () => {

     var year = 2026
  var country = "India"
  var isClean = true
  //json object
  var user = {
    name:"ram",age:23
  }
  return (
    <div>
          <h1>HELLO</h1>
      {year}
      <h1>Year = {year}</h1>
      <h2>Country : {country}</h2>
      <h3>Clean ? {isClean == true ? "CLEAN":"NOT CLEAN"}</h3>
      <h2>Name = {user.name}</h2>
      <h3>Age = {user.age}</h3>
    </div>
  )
}
