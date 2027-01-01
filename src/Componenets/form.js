import '../CSS/layout.css'
import { InputBlock } from '../Componenets/InputBlock.js';
import { useState } from 'react';

export  function MyForm()
{
  const Regex = {
   name: /^[\p{L}\p{M}]+(?:[' -][\p{L}\p{M}]+)*$/u,
  phone: /^\+?[1-9]\d{9}$/,
  salary: /^(?:0|[1-9]\d{0,2}(?:,\d{3})*|[1-9]\d*)(?:\.\d{1,2})?$/,
  age: /^(?:1[0-9]|[2-9][0-9]|1[0-2][0-9])$/,
  }
   const formObj = {
    name : "" ,
    phone : "" ,
    salary : 0 ,
    isEmployee : true ,
    age : 0
   }
      const [frm , setFrmObj] = useState(formObj);

   function HandelChanging(e)
   {
    const { name, type, value, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFrmObj((prev) => ({ ...prev, [name]: nextValue }));
   
   }

   

   function Validate(e)
   {
    const { name, type, value } = e.target;

  if (type === "checkbox") {
    return true;
  }
  const entry = Regex[name];
  const pattern =
    entry instanceof RegExp
      ? entry
      : entry?.regex instanceof RegExp
        ? entry.regex
        : entry?.pattern instanceof RegExp
          ? entry.pattern
          : null;

  if (!pattern) {
    console.warn(`No valid RegExp found for field "${name}"`, entry);
    return true;
  }

  const trimmed = String(value ?? "").trim();

  if (name === "phone") {
    return pattern.test(trimmed.replace(/[\s().-]/g, ""));
  }

  if (name === "age") {
    const num = Number(trimmed);
    return pattern.test(trimmed) && num >= 18 && num <= 100;
  }

  return pattern.test(trimmed);
   }

  
    return (<form>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.name} txtType='text' labelName="Name" inputName="name"/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.phone} labelName="Phone" inputName="phone" txtplaceholder='Phone Number ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.age}  txtType='number' labelName="Age" inputName="age" txtplaceholder='Enter age ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.salary}  txtType='number' labelName="Salary" inputName="salary" txtplaceholder='Enter salary ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.isEmployee} txtType='checkbox' labelName="Are you an Employee ?" inputName="isEmployee" txtplaceholder='Enter salary ...'/>
            </div>
            <button type="submit">Submit form</button>            
          </div>
        </form>);
}