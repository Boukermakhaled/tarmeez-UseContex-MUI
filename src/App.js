import logo from './logo.svg';
import './App.css';
import {UserContex} from './contexes/UserContex'
import { Routes , Route, Link } from 'react-router-dom';
import Posts from './Posts';
import PostDetails from './PostDetails';
function App() {
  let posts = [
    {
        id:1,
        title:"Hello friend!",
        content:"catch me if you can, try like the red rubbit"
    },
    {
        id:2,
        title:"Hello world",
        content:"this paragraph enters you to a big world, be stronge"
    },
    {
        id:3,
        title:"lo7 '5 ya 3atot",
        content:"هاذو قهاوي هاذو اتايات, والله لاعولتك راجل ا حكيم ولكن راك راجل"
    }
];
  return (
    <UserContex.Provider value={posts}>
    <div className="App">
      {/* <Posts /> */}

      <Routes >
        <Route path='/' element={<Posts />}/>
      <Route path='/postDetails/:postId'element={<PostDetails />}/>
    </Routes>
    </div>
    </UserContex.Provider>





    
  );
}

export default App;
