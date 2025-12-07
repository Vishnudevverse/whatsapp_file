import './header.css';
import { BiQrScan } from "react-icons/bi";
import { MdOutlineCameraAlt } from "react-icons/md";
import { CiMenuKebab } from "react-icons/ci";

function Header() {
  return (
    <div className="header">
      <h3 style={{ fontWeight: '700', fontSize: '1.35rem' }}>WhatsApp</h3>
      <div className='iconholder'>
        <BiQrScan size={25} />
        <MdOutlineCameraAlt size={25} />
        <CiMenuKebab size={25}/>
      </div>
    </div>
  );
}

export default Header;
