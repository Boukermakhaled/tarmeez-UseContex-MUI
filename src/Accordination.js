import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Switch } from '@mui/material';
import { green,pink } from '@mui/material/colors';
import Hello from './HelloWorld';
import { useState } from 'react';
import Collapse from '@mui/material/Collapse';

export default function AccordionUsage() {
    const [isChecked, setChecked] = useState(true);
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span">Accordion 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Switch  checked={isChecked} onChange={()=>{
            setChecked(!isChecked);
          }} color='success'/>
        </AccordionDetails>
      </Accordion>
     <Collapse in={isChecked} collapsedSize={65}> <Hello/></Collapse>
    
    </div>
  );
}