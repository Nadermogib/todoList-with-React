import "./styls.css";
import Output from "./Output";
import { useState } from "react";
export default function InputChalleng() {
  const [Info, SetInfo] = useState({
    Name: "",
    Age: "",
    Password: "",
    Six: "femal",
    IsStudent: false,
    City: "",
    IsMarrid: "NO",
  });
  const [Show,SetShow]=useState(false)
  function DesplyOutput(){
    if(Show){
    return(
      <Output Name={Info.Name} Age={Info.Age} Password={Info.Password}  Six={Info.Six} IsStudent={Info.IsStudent} City={Info.City} IsMarrid={Info.IsMarrid} />
    )
  }
    
    
  }
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(Info)
          SetShow(true)
        }}
      >
        <div>
          <label>Name:</label>
          <input
            type="text"
            defaultValue={Info.Name}
            onChange={(e) => {
              SetInfo({ ...Info, Name: e.target.value });
            }}
          />
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            defaultValue={Info.Age}
            onChange={(e) => {
              SetInfo({ ...Info, Age: e.target.value });
            }}
          />
        </div>

        <div>
          <label>Name:</label>
          <input
            type="Password"
            defaultValue={Info.Password}
            onChange={(e) => {
              SetInfo({ ...Info, Password: e.target.value });
            }}
          />
        </div>

        <div>
          <label>six:</label>
          <input
            type="radio"
            name="studnt"
            value="femal"
            checked={Info.Six == "femal"}
            onChange={(e) => {
              SetInfo({ ...Info, Six: e.target.value });
            }}
          />
          femal
          <input
            type="radio"
            name="studnt"
            value="mal"
            checked={Info.Six == "mal"}
            onChange={(e) => {
              SetInfo({ ...Info, Six: e.target.value });
            }}
          />
          mal
        </div>

        <div>
          <label>Are You student</label>
          <input
            type="Checkbox"
            checked={Info.IsStudent}
            onChange={(e) => {
              SetInfo({ ...Info, IsStudent: e.target.checked });
            }}
          />
        </div>

        <div>
          <label>yourCity</label>

          <select 
          value={Info.City}
          onChange={(e)=>{
            SetInfo({...Info,City:e.target.value})
          }}
          >
            <option value=""> </option>
            <option value="aden"> aden</option>
            <option value="taiz"> taiz</option>
            <option value="Sanna"> Sanna</option>
          </select>
        </div>

        <div>
          <label>Are You Marrid:</label>
          <input 
          type="radio"
           name="marrid"
            value="NO"
            checked={Info.IsMarrid=="NO"} 
            onChange={(e)=>{
             SetInfo({...Info,IsMarrid:e.target.value})
            }}/>
          no
          <input 
          type="radio" 
          name="marrid"
           value="YES" 
            checked={Info.IsMarrid=="YES"} 
           onChange={(e)=>{
            SetInfo({...Info,IsMarrid:e.target.value})
           }}
           
           />
          yes
        </div>

        <button className="btn" type="submit">
          sand
        </button>
      </form>
     <DesplyOutput/>
      
    </div>
  );
}
