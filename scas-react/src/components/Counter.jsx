import React,{useState} from 'react'

const Counter = () => {
    const [Count, setCount] = useState(0);




    const increase = () => {
        if(Count <10){
        setCount(Count + 1);
        }
    };

const decrease = () => {
    if(Count > 0) {
        setCount(Count - 1);
    }
};

  return (
    <>
    
    
    <h1>{Count}</h1>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>





        </>
    );

    };

export default Counter