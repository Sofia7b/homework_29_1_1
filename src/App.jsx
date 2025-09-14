import React from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store";
import { inc, dec } from "./features/counterSlice";
import "./index.css";

function Counter() {
  const value = useSelector((s) => s.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="card">
      <div className="value"><b>Value: {value}</b></div>
      <div className="buttons">
        <button onClick={() => dispatch(inc())}>+</button>
        <button onClick={() => dispatch(dec())}>-</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}
