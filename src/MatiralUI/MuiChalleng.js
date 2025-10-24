import Container from "@mui/material/Container";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import { useState } from "react";
import Switch from '@mui/material/Switch';

import './../styls.css'

export default function MuiChalleng() {

    const[HeightDiv,SetHeightDiv]=useState("100px")

    const [checked, setChecked] = useState(false);

      const handleChange = (event) => {

        if(event.target.checked===true){

            SetHeightDiv("400px")
        }else{
            SetHeightDiv("100px") 
        }
     setChecked(event.target.checked);
  };

  return (

    <Container maxWidth="md">
      <div>
        <Accordion>
            
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          
          <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </AccordionDetails>

        </Accordion>


        <Accordion>


          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>


          <AccordionDetails style={{textAlign:"center"}}>
              <Switch
      checked={checked}
      onChange={handleChange}
      slotProps={{ input: { 'aria-label': 'controlled' } }}
    />
          </AccordionDetails>

        </Accordion>



      </div>

      <div className="div_accordian" style={{height:HeightDiv}}> 

        <h1>helloo</h1>


      </div>
    </Container>
  );
}
