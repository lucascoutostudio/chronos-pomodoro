import { PlayCircleIcon } from "lucide-react";
import { DefaultButton } from "../DefaultButton";
import { Cycles } from "../Cycles";
import { DefaultInput } from "../DefaultInput";

export function MainForm(){
    return (
    <form className="form" action="">
        <div className="formRow">
          <DefaultInput labelText='task' id='meuInput' type='text' placeholder='Digite alguma coisa'/>
        </div>
        <div className="form">
          <Cycles />
        </div>
        <div className="form">
          <DefaultButton icon={ <PlayCircleIcon />} color='green'/>          
        </div>

    </form>
    )
};