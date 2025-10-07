import { Link } from "react-router-dom";

function Card(props){
   
    return (
        <>
        
        <div className="card card1" style={{width:400}}>
            <img className="card-img-top" src={props.img} alt="Card image" />
            <div className="card-body card2">
                <h4 className="card-title">{props.id}{props.name}</h4>
                <h4 className="card-title">{props.price}</h4>
                <h4 className="card-title">{props.category}</h4>
                <a href="" className="btn btn-primary">See Profile</a>
                <Link to={`/product/${props.id}`}>Read More</Link>
            </div>
        </div>
        </>
    )
}

export default Card ;