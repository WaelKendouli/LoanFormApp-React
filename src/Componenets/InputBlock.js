import '../CSS/layout.css';

export function InputBlock({labelName , inputname , value , HandelingOnChangeFunction , ValidationFunction , txtType="text"  ,txtplaceholder ="Enter Input"})
{
    let ErorrMessage = "";
return (<div className='inputContainer'>
<label>{labelName}</label>
 <input value={value} onChange={(e) => {
    let ValidationResult = false ;
    if (ValidationFunction !== null && ValidationFunction !== undefined ) {
      if ( ValidationFunction(e)=== false) {
        ErorrMessage = "Input is not valid"
        ValidationResult = false;
    }
    else
    {
        ErorrMessage = "";
        ValidationResult = true;
    }   
    if (ValidationResult === true && HandelingOnChangeFunction!== undefined && HandelingOnChangeFunction!== null) {
        HandelingOnChangeFunction(e);
    }
     }
   
 }} 
 type={txtType} placeholder={txtplaceholder} name={inputname}/>
 <label className='Error'>{ErorrMessage}</label>
</div>
    );
} 