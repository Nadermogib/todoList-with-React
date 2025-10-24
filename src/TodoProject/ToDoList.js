import "./Todo.css";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import FormatListNumberedRtlIcon from "@mui/icons-material/FormatListNumberedRtl";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UnpublishedIcon from "@mui/icons-material/Unpublished";
import { useState, useEffect,  useMemo } from "react";
import { ModelContext } from "./TodoContext";
import UpdateModal from "./UpdataModel";
import { useTasks,useDespatchTasks } from "./TasksContexts";
let UpdateTaskTitel = "";
let UpdateTaskDes = "";
let UpdataId = -1;
export default function ToDoList() {
  const [Activ, setActiv] = useState("all");
 
  const  Tasks=useTasks()
  const  DespatchTasks =useDespatchTasks()
  const [inputTaxtTitel, setinputTaxtTitel] = useState("");
  const [inputTaxtDescripation, setinputTaxtDescripation] = useState("");
  const [openModel, setOpenModel] = useState(false);

  const Complited = useMemo(() => {
    return Tasks.filter((task) => {
      return task.isComblite;
    });
  }, [Tasks]);

    const NotComplited = useMemo(() => {
    return Tasks.filter((task) => {
      return !task.isComblite;
    });
  }, [Tasks]);



  let TasksToBeRendreng = Tasks;

  if (Activ === "done") {
    TasksToBeRendreng = Complited;
  } else if (Activ === "notdone") {
    TasksToBeRendreng = NotComplited;
  } else {
    TasksToBeRendreng = Tasks;
  }

  let TaskList = TasksToBeRendreng.map((task) => {
    return (
      <Grid key={task.id} size={{ sm: 6, xs: 12 }}>
        <div className="TaskBox">
          <div className="Task_info">
            <h3 className={task.isComblite ? "textDecorationline" : ""}>
              {task.taskTitele}
            </h3>
            <p
              className={task.isComblite ? "textDecorationline" : ""}
              style={{ fontFamily: "Alexandria", fontWeight: "200" }}
            >
              {task.taskDescribation}
            </p>
          </div>
          <div className="Task_Action">
            <IconButton
              onClick={() => {
                DespatchTasks({
                  Type: "delete",
                  paylode: { deletedID: task.id },
                });
              }}
            >
              <DeleteIcon />
            </IconButton>

            <IconButton
              disabled={task.isComblite}
              onClick={() => {
                setOpenModel(true);
                UpdataId = task.id;
                UpdateTaskTitel = task.taskTitele;
                UpdateTaskDes = task.taskDescribation;
              }}
            >
              <ModeEditOutlineIcon />
            </IconButton>

            <IconButton
              onClick={() => {
                DespatchTasks({
                  Type: "ChangeStutus",
                  paylode: { ChangeTaskStutusID: task.id },
                });
              }}
            >
              {task.isComblite ? <UnpublishedIcon /> : <CheckCircleIcon />}
            </IconButton>
          </div>
        </div>
      </Grid>
    );
  });

  const handleClose = () => setOpenModel(false);

  function setChangTasxTitel(Titel) {
    setinputTaxtTitel(Titel);
  }

  function setChangTasxDescripation(Desrib) {
    setinputTaxtDescripation(Desrib);
  }

  function Desplay() {
    if (openModel) {
      return (
        <ModelContext.Provider
          value={{
            openModel: openModel,
            handleClose: handleClose,
          }}
        >
          <UpdateModal
            UpdateTaskTitel={UpdateTaskTitel}
            UpdateTaskDes={UpdateTaskDes}
            UpdataId={UpdataId}
          />
        </ModelContext.Provider>
      );
    }
  }

  useEffect(() => {
    DespatchTasks({ Type: "getFromeLocalStoregAtfristTime" });
  }, []);

  return (
    <Container className="to_con" maxWidth="xl" style={{ color: "white" }}>
      <div className="TO_heder">
        <h3>مهامي</h3>
      </div>

      <div className="To_add ">
        <Grid container spacing={1}>
          <Grid size={{ md: 4, sm: 4, xs: 12 }}>
            <TextField
              label="عنوان المهمه"
              style={{ width: "100%" }}
              focused
              className="add_input"
              color="bg_2"
              value={inputTaxtTitel}
              onChange={(e) => {
                setChangTasxTitel(e.target.value);
              }}
            />
          </Grid>
          <Grid size={{ md: 7, sm: 7, xs: 12 }}>
            <TextField
              label="وصف المهمه"
              style={{ width: "100%" }}
              focused
              color="bg_2"
              value={inputTaxtDescripation}
              onChange={(e) => {
                setChangTasxDescripation(e.target.value);
              }}
            />
          </Grid>
          <Grid size={{ md: 1, sm: 1, xs: 12 }}>
            <Button
              variant="contained"
              style={{ width: "100%", height: "95%" }}
              color="bg_2"
              disabled={!(inputTaxtTitel && inputTaxtDescripation)}
              onClick={() => {
                DespatchTasks({
                  Type: "add",
                  paylode: { inputTaxtTitel, inputTaxtDescripation },
                });
                setinputTaxtTitel("");
                setinputTaxtDescripation("");
              }}
            >
              {<AddIcon />}
            </Button>
          </Grid>
        </Grid>
      </div>

      <div className="to_opthion ">
        <Grid container spacing={2}>
          <Grid size={4}>
            <Button
              variant={Activ === "all" ? "contained" : "outlined"}
              size="large"
              style={{ width: "100%", height: "95%" }}
              color="bg_2"
              onClick={() => {
                setActiv(() => {
                  return "all";
                });
              }}
            >
              {<FormatListNumberedRtlIcon />}
            </Button>
          </Grid>
          <Grid size={4}>
            <Button
              variant={Activ === "done" ? "contained" : "outlined"}
              size="large"
              style={{ width: "100%", height: "95%" }}
              color="bg_2"
              onClick={() => {
                setActiv(() => {
                  return "done";
                });
              }}
            >
              {<AssignmentTurnedInIcon />}
            </Button>
          </Grid>
          <Grid size={4}>
            <Button
              variant={Activ === "notdone" ? "contained" : "outlined"}
              size="large"
              style={{ width: "100%", height: "95%" }}
              color="bg_2"
              onClick={() => {
                setActiv(() => {
                  return "notdone";
                });
              }}
            >
              {<EventBusyIcon />}
            </Button>
          </Grid>
        </Grid>
      </div>

      <div className="TO_list">
        <Grid
          container
          spacing={2}
          rowSpacing={2}
          style={{ marginBottom: "20px" }}
        >
          {TaskList}
        </Grid>
      </div>

      <Desplay />
    </Container>
  );
}
