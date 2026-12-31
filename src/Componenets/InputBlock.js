import '../CSS/layout.css';

export function InputBlock({labelName , inputname, txtType="text" ,txtplaceholder ="Enter Input"})
{
return (<div className='inputContainer'>
<label>{labelName}</label>
 <input type={txtType} placeholder={txtplaceholder} id="fname" name={inputname}/>
</div>
    );
} 