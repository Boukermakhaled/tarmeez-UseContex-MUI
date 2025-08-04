import { Alert } from "@mui/material";
export default function Alt(){
  console.log("clicked");
      return(<>
      <Alert  severity="success">
              Here is a gentle confirmation that your action was successful.
            </Alert>
      </>)
    }