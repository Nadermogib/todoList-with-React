import "./styls.css";
import { useState } from "react";
let ID = 5;
function ArryCRUD() {
  const [inputadd, setinputadd] = useState("");

  const [inputupdete, setinputupdate] = useState("");
  const [idupdete, setidupdate] = useState(-1);
  const [Show, setShow] = useState(false);
  const [Tasks, SetTasks] = useState([
    { id: 1, Name: "go to sleeping" },
    { id: 2, Name: "Doin my home Work" },
    { id: 3, Name: "setting whit my family" },
    { id: 4, Name: "Doin my home Work" },
  ]);

  function DeletTask(id) {
    const NewTasks = Tasks.filter((Task) => {
      return Task.id !== id;
    });

    SetTasks(NewTasks);
  }

  function Desplayupdateinput() {
    if (Show) {
      return (
        <div>
          <div className="updatinput">
            <input
              type="text"
              className="inputadd"
              value={inputupdete}
              onChange={(e) => {
                setinputupdate(e.target.value);
              }}
            />

            <button className="btn btn_add" onClick={() => {

              const NewTasks=Tasks.map((Task)=>{

                if(Task.id==idupdete){

                  return {...Task,Name:inputupdete}
                }
                 return Task

              })
              SetTasks(NewTasks)
              setidupdate(-1)
              setinputupdate("")
              setShow(false
                
              )
            }}>
              Save
            </button>
          </div>
        </div>
      );
    }
  }

  const TasksList = Tasks.map((Task) => {
    return (
      <div key={Task.id} className="list_item">
        <li className="task">{Task.Name}</li>
        <div className="btn_div">
          <button
            className="btn"
            onClick={() => {
              setinputupdate(() => {
                return Task.Name;
              });

              setidupdate(Task.id);
              setShow(true);
            }}
          >
            {" "}
            Updet
          </button>
          <button
            className="btn"
            onClick={() => {
              DeletTask(Task.id);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    );
  });

  return (
    <div className="app">
      <div className="centerdiv">
        <Desplayupdateinput />
        <div className="addinput">
          <input
            type="text"
            className="inputadd"
            value={inputadd}
            onChange={(e) => {
              setinputadd(e.target.value);
            }}
          />

          <button
            className="btn btn_add"
            onClick={() => {
              ID = ID + 1;

              SetTasks([...Tasks, { id: ID, Name: inputadd }]);
            }}
          >
            ADD
          </button>
        </div>

        {TasksList}
      </div>
    </div>
  );
}

export default ArryCRUD;
