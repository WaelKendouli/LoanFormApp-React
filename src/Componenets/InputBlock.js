import '../CSS/layout.css';
import { useState } from 'react';
import { MutedTitle } from './mutedTitle';


export function InputBlock({labelName ,  inputName , value , HandelingOnChangeFunction , ValidationFunction , txtType="text"  ,txtplaceholder ="Enter Input"})
{
    const [ErorrMessage , setError] = useState("");
    
    function HandleInput(e)
    { 
    if (ValidationFunction !== null && ValidationFunction !== undefined ) {
      if ( ValidationFunction(e)=== false) {
        setError(`${e.target.name} is not valid.`);  
    }
    else
    {
        setError("");
       
    }
    /* if (ErorrMessage[e.target.name]) {
      setError((prev) => ({ ...prev, [e.target.name]: "" }));
    }*/
    if ( HandelingOnChangeFunction!== undefined && HandelingOnChangeFunction!== null) {
        HandelingOnChangeFunction(e);
    }   
    }
    }


return (<div className='inputContainer'>
    <MutedTitle></MutedTitle>
<label>{labelName}</label>
 <input value={value} onChange={(e) => {
    HandleInput(e);
 }} 
 type={txtType} placeholder={txtplaceholder} name={inputName}/>
 <label className='Error'>{ErorrMessage}</label>

</div>
    );
} 