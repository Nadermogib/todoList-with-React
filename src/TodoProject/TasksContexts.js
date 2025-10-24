import { createContext,useReducer,useContext } from "react";
import { TodoReduser } from "./TodoReduser";
export const TasksContexts=createContext([])
export const DespatchTasksContexts=createContext(null)

const TasksProvider=({children})=>{

    const [Tasks,DespatchTasks]=useReducer(TodoReduser,[])
        
  return(

    <TasksContexts.Provider value={Tasks}>
      <DespatchTasksContexts.Provider value={DespatchTasks}>
        {children}
      </DespatchTasksContexts.Provider>
    </TasksContexts.Provider>
  );

}
export const useTasks=()=>{

  return useContext(TasksContexts)
}

export const useDespatchTasks=()=>{

  return useContext(DespatchTasksContexts)
}

export default TasksProvider