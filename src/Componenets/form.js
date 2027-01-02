import '../CSS/layout.css'
import { InputBlock } from '../Componenets/InputBlock.js';
import { useState } from 'react';
import { useRef } from "react";
import Dialog from "../Componenets/diag.js";
import { frmLoanContext } from '../Contexts/LoanFormContext.js';

export  function MyForm()
{
   const dialogRef = useRef(null);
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

   let ValidationFlags = {
    name : false ,
    age : false ,
    phone : false ,
    salary : false
   } 

      const [frm , setFrmObj] = useState(formObj);
         const [Validations , setValidations] = useState(ValidationFlags);

   const allowSubmit = Object.values(Validations).some((v) => v === false);
      

   function HandelChanging(e)
   {
    const { name, type, value, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFrmObj((prev) => ({ ...prev, [name]: nextValue }));
   
   }

   
   function LogSalary()
   {
    console.log("salary");
   }
   

   function Validate(e)
   {
    const { name, type, value } = e.target;

  let result = false;

  if (type === "checkbox") {
    result = true;
  } else {
    const pattern = Regex[name];
    if (!(pattern instanceof RegExp)) {
      console.warn(`No valid RegExp found for field "${name}"`);
      result = true;
    } else {
      const trimmed = String(value ?? "").trim();

      if (name === "phone") {
        result = pattern.test(trimmed.replace(/[\s().-]/g, ""));
      } else if (name === "age") {
        const num = Number(trimmed);
        result = pattern.test(trimmed) && num >= 18 && num <= 100;
      } else {
        result = pattern.test(trimmed);
      }
    }
  }

  setValidations((prev) => {
    const next = { ...prev, [name]: result };
    return next;
  });

  return result;
   }

  
    return (<form onSubmit={(e) => {e.preventDefault();
       dialogRef.current.showModal();
    }}>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <frmLoanContext.Provider value={{ name : "Wael kendouli" , value: 22 , LoggerFunction : LogSalary }}>
                  <InputBlock/>
                </frmLoanContext.Provider>
               

               <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.name} txtType='text' labelName="Name" inputName="name"/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.phone} labelName="Phone" inputName="phone" txtplaceholder='Phone Number ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.age}  txtType='number' labelName="Age" inputName="age" txtplaceholder='Enter age ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.salary}  txtType='number' labelName="Salary" inputName="salary" txtplaceholder='Enter salary ...'/>
                <InputBlock ValidationFunction={Validate} HandelingOnChangeFunction={HandelChanging} value = {frm.isEmployee} txtType='checkbox' labelName="Are you an Employee ?" inputName="isEmployee" txtplaceholder='Enter salary ...'/>
            </div>
            <button id="BtnSubmit" disabled ={allowSubmit} type="submit">Submit form</button>  
             <Dialog
        ref={dialogRef}
        fullname={frm.name}
        phone={frm.phone}
        age={frm.age}
        salary={frm.salary}
            />          
          </div>
        </form>);
}