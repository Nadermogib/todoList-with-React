import "./styls.css";
import { TypeUserMaseege, UserContext } from "./Context/UserCotext";
import { useContext } from "react";
export default function Model( ){
  let UserInfo=useContext(UserContext)
  let Maseeg=useContext(TypeUserMaseege)

    return (

       <div className="contener_Model" onClick={()=>{
         
       }}>

        <div className="Maseeg">

         <p className= {Maseeg.Tepy=="SUCSESS"?"SUSESS":"ERORR "} >Hi{UserInfo.UserName} {Maseeg.Maseeg}</p>

        </div>

       </div>

    );
}