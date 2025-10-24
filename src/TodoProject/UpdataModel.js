
import "./Todo.css"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import { ModelContext } from "./TodoContext";
import { useContext } from "react";
import { useState } from "react";

import { useDespatchTasks } from "./TasksContexts";
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  p: 4,
};

export default function UpdateModal(props) {  
  
   const DespatchTasks=useDespatchTasks()
  let ModelLesiner = useContext(ModelContext);

  const [taskTitel,settaskTitel]=useState(props.UpdateTaskTitel)

  const [taskDecrip,settaskDecrip]=useState(props.UpdateTaskDes)

  return (
    <div className="model_con">
      <Modal
        open={ModelLesiner.openModel}
        // onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="model_con">
          <Grid container spacing={3} rowSpacing={5} className="model_con">
            <Grid size={{ xs: 12 }}>
              <TextField
                label="عنوان المهمه"
                style={{ width: "100%" }}
                focused
                className="add_input"
                color="bg_2"
                value={taskTitel}
                onChange={(e)=>{settaskTitel(e.target.value)}}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="وصف المهمه"
                style={{ width: "100%" }}
                focused
                className="add_input"
                color="bg_2"
                value={taskDecrip}
                onChange={(e)=>{settaskDecrip(e.target.value)}}
              />
            </Grid>
            <Grid>
              <Button
                variant="contained"
                size="medium"
                style={{ height: "95%" }}
                color="bg_2"
                disabled={!(taskTitel&&taskDecrip)}
                onClick={() => {


                  DespatchTasks({Type:"update",paylode:{UpdataId:props.UpdataId,taskTitel:taskTitel,taskDecrip:taskDecrip},})

                    ModelLesiner.handleClose();
                  
                }

            
            }
                

              >
                <SaveIcon />
              </Button>

              <Button
                variant="contained"
                size="medium"
                color="bg_2"
                style={{ marginRight: "10px", height: "95%" }}
                onClick={() => {
                  ModelLesiner.handleClose();
                }}
              >
                <CancelIcon />
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Modal>
    </div>
  );
}
