import { useState } from 'react'
import './App.css'

function App() {
  const [bgchange,setBgchange]=useState("")

  return (
    <>

    
      <div className='flex flex-col h-screen gap-4' style={{backgroundColor:bgchange}}>

        <h1 className="text-3xl font-semibold py-1 px-2" style={{marginTop:"150px"}}>Click any Button to change color</h1>

        <div className='flex justify-center items-center gap-4' >
            <button onClick={()=>setBgchange("green")} className='bg-[white] border border-[black] rounded text-[green] text-2xl font-semibold py-1 px-2 hover:bg-green-500 transition'>Green</button>
            <button onClick={()=>setBgchange("blue")} className='bg-[white] border border-[black] rounded text-[blue] text-2xl font-semibold py-1 px-2 hover:bg-blue-500 transition'>blue</button>
            <button onClick={()=>setBgchange("red")} className='bg-[white] border border-[black] rounded text-[red] text-2xl font-semibold py-1 px-2 hover:bg-red-500 transition'>red</button>
            <button onClick={()=>setBgchange("yellow")} className='bg-[white] border border-[black] rounded text-[yellow] text-2xl font-semibold py-1 px-2 hover:bg-yellow-500 transition'>yellow</button>
        </div>
      </div>
    </>
  )
}

export default App
