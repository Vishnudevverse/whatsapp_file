import './search.css'
import { FaMagnifyingGlass } from "react-icons/fa6";

function Search() {
    return (
        <div className='searchbox'>
            <FaMagnifyingGlass style={{backgroundColor:'white'}} size={20}/>
            <input type='text' placeholder='Ask Meta AI or Search' />
        </div>
    );
}

export default Search;
