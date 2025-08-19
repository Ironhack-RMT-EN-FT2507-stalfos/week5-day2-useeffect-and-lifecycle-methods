import { useState } from "react"
import Timer from "./Timer"

function TimerControl() {

  const [ isTimerShowing, setIsTimerShowing ] = useState(false)

  const handleToggleTimer = () => {
    // console.log("clicking")
    setIsTimerShowing(!isTimerShowing)

  }

  return (
    <div>
      
        <h1>Timer Control</h1>

        <button onClick={handleToggleTimer}>Show Timer</button>

        { isTimerShowing && <Timer setIsTimerShowing={setIsTimerShowing}/> }

    </div>
  )
}
export default TimerControl