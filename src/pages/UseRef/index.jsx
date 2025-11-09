import { useRef, useState } from "react";
import { NewTextInput } from "../../components/NewTextInput";
import { TextInput } from "../../components/TextInput";

export const UseRef = () => {
  const clickCount = useRef(0);
  const inputRef = useRef(null);
  const newInputRef = useRef(null);
  const [value, setValue] = useState("");

  const handleClick = () => {
    clickCount.current += 1;
    if (clickCount.current % 5 === 0) {
      alert(`Click ${clickCount.current} lần!`);
    }
  };

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.remove();
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>useRef Demo</h2>
      <button onClick={handleClick}>Click me</button>
      <p>Số lần click (không gây re-render): {clickCount.current}</p>

      <h3>TextInput</h3>
      <TextInput
        ref={inputRef}
        placeholder="Nhập gì đó..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <br />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <button onClick={handleRemove}>Remove</button>

      <h3>NewTextInput</h3>
      <NewTextInput
        ref={newInputRef}
        placeholder="Chỉ có thể focus()"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <br />
      <button onClick={() => newInputRef.current?.focus()}>
        Focus (via useImperativeHandle)
      </button>
    </div>
  );
};
