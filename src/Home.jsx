import { useState } from "react";

function Home(){
  //useState learning
  // use can also do this
  // const useStateArray = useState(0)
  // const number = useStateArray[0];
  // const numberFunc = useStateArray[1];
  const [number, setNumber] = useState(0)

  function increaseNumber(){
    setNumber(number + 1)
  }
  function decreaseNumber(){
    setNumber(number - 1)
  }
  return(
    <div>
      <h1>Showing demo of useState</h1>
      <button onClick={increaseNumber}> + </button>
      <p>{number}</p>
      <button onClick={decreaseNumber}> - </button>
    </div>
  )
}

export default Home;