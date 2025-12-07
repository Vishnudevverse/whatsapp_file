import './input.css'
import { FaRegFaceSmileWink } from "react-icons/fa6";
import { GrAttachment } from "react-icons/gr";
import { FaMicrophone } from "react-icons/fa6";

function Input() {
    return (
        <div className='chatinput'>
            <FaRegFaceSmileWink size={22} color='white' style={{ cursor: 'pointer', margin: '5px', backgroundColor: 'inherit' }} />
            <GrAttachment size={22} color='white' style={{ cursor: 'pointer', margin: '5px', backgroundColor: 'inherit' }} />
            <input type='text' placeholder='Type a message' />
            <FaMicrophone size={22} color='white' style={{ cursor: 'pointer', margin: '5px', backgroundColor: 'inherit' }} />
        </div>
    );
}

export default Input;
