import "./TodoProject/Todo.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { orange } from "@mui/material/colors";
import ToDoList from "./TodoProject/ToDoList";
import TasksProvider from "./TodoProject/TasksContexts";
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
function App() {
  return (
    <ThemeProvider theme={theme}>
      <TasksProvider>
        <div className="app">
          <ToDoList />
        </div>
      </TasksProvider>
    </ThemeProvider>
  );
}

export default App;
