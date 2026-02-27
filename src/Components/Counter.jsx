export default function Counter({count, onIncrement, onDecrement, onReset})
{
    return(
        <div className="d-flex gap-2">
            <h5> {count} </h5>
            <button disabled= {count == 0} onClick={onDecrement}> - </button>
            <button disabled ={count == 10} onClick={onIncrement}> + </button>
            <button onClick={onReset}> Reset </button>
        </div>
    )
}