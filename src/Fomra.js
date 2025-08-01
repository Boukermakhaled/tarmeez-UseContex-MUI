import { useContext } from "react"
import { UserContex } from "./contexes/UserContex"
export default function Fomra(){
    const userData = useContext(UserContex);
    return(
        <>
        <form>
            <label>{userData.name}: </label>
            <input name="Name"value={userData.password}></input>
        </form>
        </>
    )
}