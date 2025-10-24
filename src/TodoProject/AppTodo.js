
import "./TodoProject/Todo.css"
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { orange } from "@mui/material/colors";
import ToDoList from "./TodoProject/ToDoList";

const theme = createTheme({
  palette: {
    primary: {
      main: orange[700],
    },
    secondary: {
      main: orange[500],
    },
    bg_2: {
      main: "#2c5b7aff",
    },
  },
});
function AppTodo() {
  return (
    <ThemeProvider theme={theme}>
    
        <div className="app">
          <ToDoList />
        </div>
      
    </ThemeProvider>
  );
}

export default AppTodo;
