
import '../CSS/layout.css';


import { forwardRef } from "react";

const Dialog = forwardRef(function Dialog({ fullname, phone, age, salary }, ref) {
  return (
    <dialog ref={ref}>
      <h2>Confirm submission</h2>
      <p>Name: {fullname}</p>
      <p>Phone: {phone}</p>
      <p>Age: {age}</p>
      <p>Salary: {salary}</p>
      <button type="button" onClick={() => ref.current.close()}>close</button>
    </dialog>
  );
});

export default Dialog;