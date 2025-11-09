import { forwardRef } from "react";

export const TextInput = forwardRef(({ placeholder, value, onChange }, ref) => {
  return (
    <input
      ref={ref}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
});
