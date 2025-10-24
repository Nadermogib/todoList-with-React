import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "primary",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1b3758ff",
  }),
}));
export default function Lyout() {
  return (
    <Container fixed>
      <Box sx={{ bgcolor: "#cfe8fc", height: "100vh", flexGrow: 1 }}>
        <Grid
          container
          spacing={{ xs: 4, md: 2 }}
          columns={{ xs: 6, sm: 8, md: 12 }}
        >
          {
          Array.from(Array(15)).map((_, index) => (

            <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
              <Item>{index + 1}</Item>
            </Grid>

          )
        )
          }


        </Grid>

        
      <Grid container  spacing={6} rowSpacing={1} >
         <Grid container size={{lg:8, md:12, sm:12 ,xs:12}} spacing={2}>
              
               <Grid size={4}>
                  <Item>size=4</Item>
              </Grid>

              <Grid size={4}>
                 <Item>size=4</Item>
             </Grid>

             <Grid size={4}>
                 <Item>size=4</Item>
             </Grid>

             
              
        </Grid>


        <Grid size={{md:4,sm:6,xs:12}}>
          <div>jjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj</div>
        </Grid>


        <Grid size={4}>
          <Item>size=4</Item>
        </Grid>


        <Grid size={8}>
          <Item>size=8</Item>
        </Grid>


      </Grid>
      </Box>
    </Container>
  );
}
