import {useState} from "react";
function Form()
{
  const[res,SetResult] = useState(0);

  function Addnum()
  {
    let x=parseInt(document.getElementById("fn").value);
    let y=parseInt(document.getElementById("sn").value);
    SetResult(x+y);
  }
   function Subnum()
  {
    let x=parseInt(document.getElementById("fn").value);
    let y=parseInt(document.getElementById("sn").value);
    SetResult(x-y);
  }

  return (
           <div>
            <table>
              <tr>
                 <td> First Number:</td>
                 <td><input type="text" id="fn"/></td>
                </tr>
                 <tr>
                 <td> Second  Number:</td>
                 <td><input type="text" id="sn"/></td>
                 </tr>
                  <tr>
                  <td><button onClick={()=>Subnum()}>Subtract</button></td>
                   <td><button onClick={()=>Addnum()}>Add</button></td>
                   </tr>
                  <tr>
                  <td>Result:</td>
                   <td><input type="text" value={res}/></td>
                  </tr>
                  </table>
                  </div>
  
  )
}
export default Form;