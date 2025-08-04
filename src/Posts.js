import { Link } from "react-router-dom";
 import { useContext } from "react";
import { UserContex } from "./contexes/UserContex";
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';

export default function Posts(){
     const posts = useContext(UserContex);
    //  console.log(posts)
const postDef = posts.map((p) => {
    return (
     
    <div key={p.id}>
        <Link to={`/postDetails/${p.id}`}>
      <h1>{p.title}</h1></Link>
      {/* <p>{post.content}</p> */}
    </div>    
    );
    // console.log(p.id)
});
// console.log(postDef);
    return <>{postDef}</>;
}
