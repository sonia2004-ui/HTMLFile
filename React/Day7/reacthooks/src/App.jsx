import {useState} from 'react'

const App = () => {

  const [countNumber, setCountNumber] = useState(0);
  
  const handleClick = ()=>{
    setCountNumber(countNumber+1)

  }
  
  const handleDec = ()=>{
    setCountNumber(countNumber-1)
  }
  const handleReset = ()=>{
    setCountNumber(0)
  }
  
  
  
  return (
    <>
    <div>
      <h1>{countNumber}</h1>
      <button onClick={handleClick}>+1
         </button>
      <button onClick={handleDec}>-1
       </button>
       <button onClick={handleReset}>Reset
       </button>
        </div>
 </>
  );
};

export default App
       