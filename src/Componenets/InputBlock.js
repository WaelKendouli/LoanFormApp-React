import '../CSS/layout.css';

export function InputBlock({labelName , inputname , value , txtType="text" , ErorrMessage ="" ,txtplaceholder ="Enter Input"})
{
return (<div className='inputContainer'>
<label>{labelName}</label>
 <input value={value}  type={txtType} placeholder={txtplaceholder} name={inputname}/>
 <label className='Error'>{ErorrMessage}</label>
</div>
    );
} 