import '../CSS/layout.css'
import { InputBlock } from '../Componenets/InputBlock.js';
import { useState } from 'react';

export  function MyForm()
{
    return (<form>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <InputBlock  txtType='text' labelName="Name" inputName="Name"/>
                <InputBlock  labelName="Phone" inputName="PhoneName" txtplaceholder='Phone Number ...'/>
                <InputBlock  txtType='number' labelName="Age" inputName="Age" txtplaceholder='Enter age ...'/>
                <InputBlock  txtType='number' labelName="Salary" inputName="Salary" txtplaceholder='Enter salary ...'/>
                <InputBlock  txtType='checkbox' labelName="Are you an Employee ?" inputName="quest" txtplaceholder='Enter salary ...'/>
            </div>
            <button type="submit">Submit form</button>            
          </div>
        </form>);
}