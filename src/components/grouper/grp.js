import './grp.css'
const a = ['All', 'Unread', 'Favorites', 'Groups', '+']
function Eachbox(it) {
    return (<li>{it}</li>);
}
function Grp() {
    return (
        <div className="grp">
            <ul>
                {a.map((it, ix) => (Eachbox(it)))}
            </ul>
        </div>
    );
}

export default Grp;
