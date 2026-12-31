import '../CSS/layout.css'
import { InputBlock } from '../Componenets/InputBlock.js';

export  function MyForm()
{
    return (<form>
          <h1>Loan management form</h1>
          <hr></hr>
          <div className='ExContainer'>
            <div className='Block'>
                <InputBlock labelName="Name" inputName="Name"/>
                <InputBlock labelName="Phone" inputName="PhoneName" txtplaceholder='Phone Number ...'/>
                <InputBlock labelName="Phone" inputName="PhoneName" txtplaceholder='Phone Number ...'/>
                <InputBlock txtType='number' labelName="Age" inputName="Age" txtplaceholder='Enter age'/>

            </div>            
          </div>
        </form>);
}