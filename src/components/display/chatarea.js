import './chatarea.css'
import { gymMsg } from './chat';
function Chatarea() {
    return (
        <div className='chatarea'>
            <h6 className='day'>12/ 01/ 2025</h6>
            <ul className='msgarea'>
                {gymMsg.map((ms) => (
                    <li className={ms.isMe ? 'rec' : 'sent'}>
                        <h6 className='sender'>
                            {ms.sender}
                            <p className='text'>
                                {ms.text}
                                <p className='time'>
                                    {ms.time}
                                </p>
                            </p>
                        </h6>
                    </li>
                ))
                }
            </ul>
        </div>
    );
}

export default Chatarea;
