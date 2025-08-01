import logo from './logo.svg';
import './App.css';
import Fomra from './Fomra';
import {UserContex} from './contexes/UserContex'
function App() {
  return (
    <div className="App">
      <UserContex.Provider value={{name:"3atchane", password:"hhhh"}}>
      <Fomra />
      </UserContex.Provider>
    </div>
  );
}

export default App;
