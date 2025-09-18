import { useEffect } from "react";
import "./App.css";
import { increment, decrement, customIncrement, reset } from "./store/counter";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.counter);
  const dispatch = useDispatch();
  const incrementHandler = () => {
    return dispatch(increment());
  };

  const decrementHandler = () => {
    return dispatch(decrement());
  };

  const customIncrementHandler = () => {
    return dispatch(customIncrement(5));
  };

  const resetHandler = () => {
    return dispatch(reset());
  };

  return (
    <>
      <div>
        {count}
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={decrementHandler}>Decrement</button>
        <button onClick={customIncrementHandler}>customIncrement</button>
        <button onClick={resetHandler}>Reset</button>
      </div>
    </>
  );
}

export default App;
