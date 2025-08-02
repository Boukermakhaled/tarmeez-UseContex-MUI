import { useParams } from "react-router-dom"
import { UserContex } from "./contexes/UserContex";
import { useContext } from "react";


export default function PostDetails ({title}) {
    const {postId} = useParams();
   const posts = useContext(UserContex)
   const post = posts.find((p) => {
    return p.id == postId;
   });
   console.log(post)
    return (
        <>
        <h1>{post.title}</h1>
        <p>{post.content}</p>
        </>
    )
}