import "./styls.css";
import { useState } from "react";
export default function CallengOne() {
  const [Info,SetInfo ] = useState({TextBtn:"ShowTexte",Text:"",Count:0});

  return (
    <div className="contenerbtn">

        <button className="btn"
        onClick={(e)=>{

            if(Info.TextBtn==="ShowTexte"){

                SetInfo({...Info,TextBtn:"HideText",Text:"Evry Things WILL be Okey",Count:Info.Count+1})

            }
            else{

                 SetInfo({...Info,TextBtn:"ShowTexte",Text:"",Count:Info.Count+1})


            }
        }}
         >{Info.TextBtn}</button>
          
          <p style={{margin:"10px"}}>{Info.Text}</p>

          <div>NumberOfClick:{Info.Count}</div>

 
    </div>
  );
}
