import "/src/Gig.css"

const Gig = (props) => {
    return (
    <>
    <div className="gig-card">
    <h3 className="gig-artist"> { props.name } </h3>
    <img className="gig-image" src={ props.image }></img>
    <p className="gig-description"> { props.description } </p>
    <p className="gig-date-time"> { props.date_time } </p>
    <p className="gig-location"> { props.location } </p>
    </div>
    </>)
}

export default Gig;