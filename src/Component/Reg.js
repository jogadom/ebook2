import { useSearchParams } from "react-router-dom";

function Reg(){
    const [data,setData] = useSearchParams();
    console.log(data.get("name"));
    console.log(data.get("age"));

   return (
    <>
        <p>This is Registration </p>
        <button
        onClick={()=>setData({name:"abcedf",age:data.get('age')})}
        >Change</button>
    </>
   ) 
}
export default Reg  ;