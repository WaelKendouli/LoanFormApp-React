import '../CSS/layout.css';

export function InputBlock({labelName , inputname , value ,  ValidationFunction , txtType="text"  ,txtplaceholder ="Enter Input"})
{
    let ErorrMessage = "";
return (<div className='inputContainer'>
<label>{labelName}</label>
 <input value={value} onChange={(e) => {
    if (ValidationFunction !== null || ValidationFunction !== undefined ) {
      if ( ValidationFunction(e)=== false) {
        ErorrMessage = "Input is not valid"
    }
    else
    {
        ErorrMessage = "";
    }   
     }
   
 }} 
 type={txtType} placeholder={txtplaceholder} name={inputname}/>
 <label className='Error'>{ErorrMessage}</label>
</div>
    );
} 