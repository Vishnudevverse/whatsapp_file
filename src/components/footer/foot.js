import './foot.css';
import { MdOutlineMessage } from "react-icons/md";
import { LuMessageCircleMore } from "react-icons/lu";
import { MdOutlineGroups } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";

function Foot() {
    return (
        <div className="foot">
            <ul>
                <li>
                    <MdOutlineMessage size={25} style={{color:'white'}}/>
                    <h5>Chats</h5>
                </li>
                <li>
                    <LuMessageCircleMore size={25} style={{color:'white'}}/>
                    <h5>Updates</h5>
                </li>
                <li>
                    <MdOutlineGroups size={25} style={{color:'white'}}/>
                    <h5>Communites</h5>
                </li>
                <li>
                    <IoCallOutline size={25} style={{color:'white'}}/>
                    <h5>Call</h5>
                </li>
            </ul>
        </div>
    );
}

export default Foot;
