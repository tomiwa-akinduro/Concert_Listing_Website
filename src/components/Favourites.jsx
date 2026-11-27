import { useState } from "react";

const Favourites = (props) => {
    const [favourite, setFavourite] = useState(false)

    const changeFavourite = () => {
        setFavourite(!favourite)
        console.log(props.name, !favourite)
    };

    return (
        <div>
            <button onClick = {changeFavourite}>
                {favourite ? `★ ${props.name} favourited` : `☆ Favourite ${props.name}`}
            </button>
        </div>
    );
};

export default Favourites;
