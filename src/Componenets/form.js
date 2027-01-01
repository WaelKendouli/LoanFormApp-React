import '../CSS/layout.css'
import { InputBlock } from '../Componenets/InputBlock.js';
import { useState } from 'react';

export  function MyForm()
{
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
    const Copy = {...frm , [e.target.name] : e.target.value }
    setFrmObj(Copy);
    console.log(Copy);
   }

   function HandleChangingCheckBox(e)
   {
    const Copy = {...frm , isEmployee : e.target.checked }
    setFrmObj(Copy);
    console.log(Copy);
   }

   function DummyValidate(e)
   {
    console.log(e.target.name);
    return false;
   }

  
    return (<form>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <InputBlock ValidationFunction={DummyValidate} HandelingOnChangeFunction={HandelChanging} value = {frm.name} txtType='text' labelName="Name" inputName="name"/>
                <InputBlock ValidationFunction={DummyValidate} HandelingOnChangeFunction={HandelChanging} value = {frm.phone} labelName="Phone" inputName="phone" txtplaceholder='Phone Number ...'/>
                <InputBlock ValidationFunction={DummyValidate} HandelingOnChangeFunction={HandelChanging} value = {frm.age}  txtType='number' labelName="Age" inputName="age" txtplaceholder='Enter age ...'/>
                <InputBlock ValidationFunction={DummyValidate} HandelingOnChangeFunction={HandelChanging} value = {frm.salary}  txtType='number' labelName="Salary" inputName="salary" txtplaceholder='Enter salary ...'/>
                <InputBlock ValidationFunction={DummyValidate} HandelingOnChangeFunction={HandleChangingCheckBox} value = {frm.isEmployee} txtType='checkbox' labelName="Are you an Employee ?" inputName="isEmployee" txtplaceholder='Enter salary ...'/>
            </div>
            <button type="submit">Submit form</button>            
          </div>
        </form>);
}