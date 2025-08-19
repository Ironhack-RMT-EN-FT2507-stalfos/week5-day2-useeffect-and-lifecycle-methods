import { useEffect, useState } from "react"

function Timer(props) {

  const [timerValue, setTimerValue] = useState(10)
  const [intervalId, setIntervalId] = useState(null)

  useEffect(() => {
    // component did mount
    console.log("component did mount")

    const intervalIdTemp = setInterval(() => {
      console.log("running the interval")
      setTimerValue((state) => {
        return state - 1
      })
      // console.log(timerValue)
      // setTimerValue( timerValue - 1 )
    }, 1000)

    setIntervalId(intervalIdTemp)

    return () => {
      console.log("component will unmount", intervalId)
      clearInterval(intervalIdTemp) // stop the interval when the component is removed
    }

  }, [])

  // console.log("this will be executed every time the state changes")

  useEffect(() => {
    console.log("component did update (timerValue)")
    if (timerValue === 0) {
      //1. stop the timer
      clearInterval(intervalId)

      //2. destroying the component
      // props.setIsTimerShowing(false)

      //3. restarting the value
      // setTimerValue(10)
    }
  }, [timerValue])

  return (
    <div>
      
      <h3>Timer Running</h3>

      <h1>{timerValue}</h1>

    </div>
  )
}
export default Timer