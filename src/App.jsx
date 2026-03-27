// import { useState } from "react"

import { useState } from "react"
import LoginPage from "./pages/LoginPage"


function App() {
  // state for count
  // const [count, setCount] = useState(0)
  // const [text, setText] = useState("")

  // const increment = () => {
  //   setCount(count + 1)
  // }

  // const decrement = () => {
  //   setCount(count - 1)
  // }

  return (
    <div >
      <LoginPage />
      {/* increment and dicrement using state */}
      {/* <button className=" w-10 h-10" onClick={decrement}>-</button>
      <span className=" text-3xl ">{count}</span>
      <button className=" w-10 h-10" onClick={increment}>+</button> */}
      {/* <input
        className=" border-2 border-gray-300 rounded-md p-2 ml-4"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      /> */}
    </div>
  )
}

export default App
