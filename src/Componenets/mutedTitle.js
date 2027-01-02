import { useContext } from "react";
import { frmLoanContext } from "../Contexts/LoanFormContext";
export function MutedTitle()
{
    const context = useContext(frmLoanContext);
    console.log("Context has been extracted from /Contexts/LoanFormContext");
    console.log(context);
    if (context.LoggerFunction != null ) {
        context.LoggerFunction();
    }
return (<>
<label className="MutedTitle">{context.name}  {context.value}</label>
</>)
}