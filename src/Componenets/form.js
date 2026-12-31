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
    return (<form>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <InputBlock value = {frm.name} txtType='text' labelName="Name" inputName="Name"/>
                <InputBlock value = {frm.phone} labelName="Phone" inputName="PhoneName" txtplaceholder='Phone Number ...'/>
                <InputBlock value = {frm.age}  txtType='number' labelName="Age" inputName="Age" txtplaceholder='Enter age ...'/>
                <InputBlock value = {frm.salary}  txtType='number' labelName="Salary" inputName="Salary" txtplaceholder='Enter salary ...'/>
                <InputBlock value = {frm.isEmployee} txtType='checkbox' labelName="Are you an Employee ?" inputName="quest" txtplaceholder='Enter salary ...'/>
            </div>
            <button type="submit">Submit form</button>            
          </div>
        </form>);
}