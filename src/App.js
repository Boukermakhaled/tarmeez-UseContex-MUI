import logo from './logo.svg';
import './App.css';
import {UserContex} from './contexes/UserContex'
import { Routes , Route, Link } from 'react-router-dom';
import Alt from './Alt';
import Posts from './Posts.js';
import PostDetails from './PostDetails';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import { Container } from '@mui/material';
import AccordionUsage from './Accordination.js';
import Hello from './HelloWorld.js';
import createTheme from '@mui/material';
import { Palette } from '@mui/icons-material';
import { orange } from '@mui/material/colors';
function App() {
// const them = createTheme({
//   Palette:{
//     primary:{
//       main: orange[500];
//     }
//   }
// })
  return (
    <div className="App">
      <Container maxWidth='md'>
        <AccordionUsage />
        {/* <Hello /> */}
      </Container>
    </div>






    
  );
}

export default App;
