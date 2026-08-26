import React from 'react'
import Tableset from './Tableset.jsx'
const Home = () => {
  return (
    <div className='floor'>

        <Tableset tableId={1} x={50} y={50} />
        <Tableset tableId={2} x={300} y={50} />
        <Tableset tableId={3} x={550} y={50} />
        <Tableset tableId={4} x={800} y={50} />
        <Tableset tableId={5} x={1050} y={50} />
         <Tableset tableId={7} x={1300} y={50} />
        

    </div>
  )
}

export default Home