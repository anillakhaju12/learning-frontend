import { useEffect, useState } from "react"


function LearningUseEffect(){

  //useState
  const [number, setNumber] = useState(0)
    const [number1, setNumber1] = useState(0)

  function increaseNumber1(){
    setNumber1(number1 + 1)
  }

  function increaseNumber(){
    setNumber(number + 1)
  }
  //type one
  // triggered when this component is called or pageload
  useEffect(()=>{
    console.log("type one useEffect triggered !")
  },[])
  //type two
  //state are given ie number through which this is triggered as well as when page is load also it trigged
  useEffect(()=>{
    console.log('type two useEffect triggered !')
  },[number])// you can give numbers of states in dependency array

  //type three
  // triggered on every action browser like page load or change in state or anything
  useEffect(()=>{
    console.log("type three useEffect triggered !")
  })
    return(
    <div>
      <h1>This is page of learning useEffect</h1>
      <h1>{number}</h1>
      <button onClick={increaseNumber}>+</button>
      <h1>{number1}</h1>
      <button onClick={increaseNumber1}>+</button>
    </div>
  )
}
export default LearningUseEffect