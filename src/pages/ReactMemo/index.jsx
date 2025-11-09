import { useState, useCallback, memo } from "react";

const ChildComponent1 = memo(({ value, onIncrease }) => {
  console.log("Render Child 1");
  return (
    <div>
      <p>Child 1 Count: {value}</p>
      <button onClick={onIncrease}>Tăng Count 1</button>
    </div>
  );
});

const ChildComponent2 = memo(({ value, onIncrease }) => {
  console.log("Render Child 2");
  return (
    <div>
      <p>Child 2 Count: {value}</p>
      <button onClick={onIncrease}>Tăng Count 2</button>
    </div>
  );
});

export const ReactMemo = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const increase1 = useCallback(() => setCount1((prev) => prev + 1), []);
  const increase2 = useCallback(() => setCount2((prev) => prev + 1), []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>React.memo & useCallback</h2>
      <ChildComponent1 value={count1} onIncrease={increase1} />
      <ChildComponent2 value={count2} onIncrease={increase2} />
    </div>
  );
};
