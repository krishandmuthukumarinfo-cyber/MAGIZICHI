import React from 'react'
import "./App.css"
import Card from './components/card'
function App() {
  return (
    <>
      <h1 className='heading'>TOP SHOE SELLING</h1>
      <div className='div-sample'>
        <Card/>
        <Card/>
        <Card/> 
      </div>
    </>
  )
}

export default App