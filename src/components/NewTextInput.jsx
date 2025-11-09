import { forwardRef, useImperativeHandle, useRef } from "react";

export const NewTextInput = forwardRef(
  ({ placeholder, value, onChange }, ref) => {
    const inputRef = useRef();

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current.focus(),
    }));

    return (
      <input
        ref={inputRef}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    );
  },
);
