import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./Reducer.css";
import { useState, useReducer } from "react";
import { ResultReducer } from "./Reduserlogic";

// function ResultReducer(CurntResult, { Tepy, paylode }) {
//   const { FristNum, SecondNum } = paylode;
//   let Res = 0;
//   if (Tepy === "add") {
//     Res = FristNum + SecondNum;
//   } else if (Tepy === "sub") {
//     Res = FristNum - SecondNum;
//   } else if (Tepy === "mult") {
//     Res = FristNum * SecondNum;
//   } else if (Tepy === "div") {
//     Res = FristNum / SecondNum;
//   }

//   return Res;
// }

export default function Fristapp() {
    
  const [FristNum, setFristnum] = useState("");
  const [SecondNum, setSecondnum] = useState("");
  const [Result, Dispatch] = useReducer(ResultReducer,0 );


  // HANDLING ACTIONS OF BTNS
  function HeandelClickBtns(TypeOpration) {
  
    Dispatch({
      Tepy: TypeOpration,
      paylode: { FristNum: Number(FristNum), SecondNum: Number(SecondNum) },
    });

  }
  return (
    <Container

      maxWidth="md"
      style={{ background: "#bea5a5ff", marginTop: "100px", padding: "10px" }}
    >
      <Grid container spacing={4}>
        <Grid size={{ md: 6 }}>
          <TextField
            style={{ width: "100%" }}
            focused
            value={FristNum}
            onChange={(e) => {
              setFristnum(e.target.value);
            }}
          />
        </Grid>

        <Grid size={{ md: 6 }}>
          <TextField
            style={{ width: "100%" }}
            focused
            value={SecondNum}
            onChange={(e) => {
              setSecondnum(e.target.value);
            }}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          {/* AddBtn */}
          <Button
            variant="contained"
            color="primary"
            style={{ width: "20%", paddingRight: "5px" }}
            value="add"
            onClick={(e) => {
              HeandelClickBtns(e.target.value);
            }}
          >
            ADD
          </Button>

          {/* SubBtn */}
          <Button
            variant="contained"
            color="primary"
            style={{ width: "20%", paddingRight: "5px" }}
            value="sub"
            onClick={(e) => {
              HeandelClickBtns(e.target.value);
            }}
          >
            Sub
          </Button>
          {/* MultBtn */}
          <Button
            variant="contained"
            color="primary"
            style={{ width: "20%", paddingRight: "5px" }}
            value="mult"
            onClick={(e) => {
              HeandelClickBtns(e.target.value);
            }}
          >
            Mult
          </Button>
          {/* DivtBtn */}
          <Button
            variant="contained"
            color="primary"
            style={{ width: "20%", paddingRight: "5px" }}
            value="div"
            onClick={(e) => {
              HeandelClickBtns(e.target.value);
            }}
          >
            Divied
          </Button>
        </Grid>
        {/* Result */}
        <Grid size={{ md: 12 }}>
          <h4>Result:{Result}</h4>
        </Grid>
      </Grid>
    </Container>
  );
}
