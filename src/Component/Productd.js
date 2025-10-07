import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../useApi";

function Productd (){

    const navigate=useNavigate();
    const params = useParams();
    console.log(params.pid);

    const {products} =useApi(`http://localhost:3000/products/${params.pid}`);
    console.log(products)
    return (
        <>
            <h2>Product Details</h2>
             <div className="card card1" style={{width:400}}>
                <img className="card-img-top" src={products.img} alt="Card image" />
                <div className="card-body card2">
                    <h4 className="card-title">{products.id}{products.name}</h4>
                    <h4 className="card-title">{products.price}</h4>
                    <h4 className="card-title">{products.category}</h4>
                    <h4 className="card-title">{products.description}</h4>
                    <a href="" className="btn btn-primary">Add to Cart</a>
                    <button className="btn btn-primary"
                    onClick={()=>setTimeout(() => {
                        navigate("/home")
                    }, 2000)}
                    >Go Back</button>
                </div>
            </div>
        </>
    )
}

export default Productd ; 