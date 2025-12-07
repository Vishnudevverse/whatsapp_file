import { IoPersonCircleOutline } from "react-icons/io5";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { IoVideocamOutline } from "react-icons/io5";
import Chatarea from "./chatarea";
import Input from "./input";
import './dis.css'
function Dis() {
    return (
        <div className='desktop'>
            <div className='deskhead'>
                <div className='deskuser'>
                    <IoPersonCircleOutline size={50} style={{ cursor: 'pointer', backgroundColor: 'inherit', color: 'white' }} />
                    <h3>Gym Buddies</h3>
                </div>
                <div className='deskicon'>
                    <div className="deskiconleft">
                        <IoVideocamOutline size={25} style={{ color: 'white', cursor: 'pointer', backgroundColor: 'inherit' }} />
                        <div></div>
                        <IoCallOutline size={25} style={{ color: 'white', cursor: 'pointer', backgroundColor: 'inherit' }} />
                    </div>
                    <FaMagnifyingGlass style={{ color: 'white', cursor: 'pointer' }} size={20} />
                </div>
            </div>
            <Chatarea />
            <Input />
        </div>
    );
}

export default Dis;
