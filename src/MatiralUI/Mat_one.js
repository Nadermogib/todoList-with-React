import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Checkbox from '@mui/material/Checkbox';

export default function Matone() {
  return (
    <Stack spacing={10} direction="row">

      <Button variant="text" color="success">Text</Button>
      <Button  variant="contained" color="primary" disableElevation>Contained</Button>
      <Button variant="contained"  color="secondary" size="large">Outlined</Button>
        <Checkbox defaultChecked  color="primary"/>
          <Checkbox defaultChecked  color="secondary"/>

      

    </Stack>
  );
}
