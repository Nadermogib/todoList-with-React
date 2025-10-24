import { v4 as uuidv4 } from "uuid";

export function TodoReduser(CurntTasks, action) {
  switch (action.Type) {
    case "add": {
      const NewList = [
        ...CurntTasks,
        {
          id: uuidv4(),
          taskTitele: action.paylode.inputTaxtTitel,
          taskDescribation: action.paylode.inputTaxtDescripation,
        },
      ];
      localStorage.setItem("Tasks", JSON.stringify(NewList));
      return NewList;
    }

    case "delete": {
      const Newlist = CurntTasks.filter((tasx) => {
        if (tasx.id !== action.paylode.deletedID) {
          return tasx;
        }
      });

      localStorage.setItem("Tasks", JSON.stringify(Newlist));
      return Newlist;
    }
    case "update": {
      
      const newlist = CurntTasks.map((Task) => {
        if (Task.id === action.paylode.UpdataId) {
          return {
            ...Task,
            id: Task.id,
            taskTitele: action.paylode.taskTitel,
            taskDescribation: action.paylode.taskDecrip,
          };
        } else {
          return Task;
        }
      });

      localStorage.setItem("Tasks", JSON.stringify(newlist));
      return newlist;
    }

    case "ChangeStutus": {
      const Newlist = CurntTasks.map((task) => {
        if (task.id === action.paylode.ChangeTaskStutusID) {
          return { ...task, isComblite: !task.isComblite };
        } else {
          return task;
        }
      });

      localStorage.setItem("Tasks", JSON.stringify(Newlist));
      return Newlist;
    }

    case "getFromeLocalStoregAtfristTime": {
      const tasksfromLocalStoreg =
        JSON.parse(localStorage.getItem("Tasks")) ?? [];

      return tasksfromLocalStoreg;
    }

    default: {
      throw "error frome reduce";
    }
  }
}
