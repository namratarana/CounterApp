import { useEffect, useState } from "react";
import Counter from "./Counter";

const initialCounters = [{count:0}, {count:0}, {count:0}];

export default function CountersList()
{
    const[counters, setCounters] = useState(initialCounters);
    const incrementCount = (i) => {
        setCounters(prev => prev.map((c,ind) => 
            ind == i? {...c, count: c.count+1} : c
        ));
    }
    const decrementCount = (i) => {
        setCounters(prev => prev.map((c,ind) => 
            ind == i? {...c, count: c.count-1}:c
        ))
    }
    const resetCount = (i) => {
        setCounters(prev => prev.map((c,ind) => 
            ind == i? {...c, count: 0} : c
        ));
    }
    const totalCounters = counters.length;
    const sumofAllCounters = counters.reduce((sum,c) =>  sum + c.count, 0)
    const activeCounters = counters.filter(c => c.count>0).length;
    const addNewCounter = () => {
        setCounters(prev => [...prev, {count: 0}]);
    }
    const removeCounter = (i) => {
        setCounters(prev => prev.filter((c,ind) => i != ind))
    }

    return (
        <div>
            <div>
                <h5>Total Counters : {totalCounters}</h5>
                <h5>Sum of all Counters : {sumofAllCounters}</h5>
                <h5>Total Active Counters : {activeCounters}</h5>
            </div>

            <button onClick={addNewCounter}> Add Counters + </button>
            {
                counters.map((counter, i) =>(
                    <div>
                        <Counter 
                            key={i} 
                            count={counter.count}  
                            onIncrement = {() => incrementCount(i)}
                            onDecrement = {() => decrementCount(i)}
                            onReset = {() => resetCount(i)}
                        />
                        <button onClick={() => removeCounter(i)}> Remove </button>
                    </div>
                ))
            }

        </div>
    )
    
}