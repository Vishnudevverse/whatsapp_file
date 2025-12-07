import './chats.css'
import { IoPersonCircleOutline } from "react-icons/io5";
import { chats } from './data'

function chatbox(obj) {
    const { name, date, msg, unrC } = obj;
    return (
        <li>
            <div className='left'>
                <IoPersonCircleOutline size={60} className='chatsicon' style={{ backgroundColor: 'inherit' }} />
                <div className="dcb">
                    <h4 className="hcb">{name}</h4>
                    <p className="pcb_msg">{msg}</p>
                </div>
            </div>
            <div className="ddcb">
                <p className="hcb">{date}</p>
                {unrC > 0 && <p className="pcb">{unrC}</p>}
            </div>
        </li>);
}


function Chats() {
    return (
        <div className="chats">
            <ul>
                {
                    chats.map((val) => chatbox(val))
                }
            </ul>
        </div>
    );
}

export default Chats;
