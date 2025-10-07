import { useState } from "react";

function About(){

    const [formData,setformData]=useState({
        fname:'',
        lname:'',
        email:'',
        pass:'',
        add:'',
        city:'',
        sub:''
    });

    const[error,seterror] =useState({});

    const onSubmitHandler =(event)=>{
        event.preventDefault();
        seterror({});
        if(formData.fname===''||formData.fname===null){
            // alert("Cant Submit blank form");
            seterror({
                fname:"Cant Submit blank form"
            })
        }
        else if(formData.pass.length<3||formData.pass.length>9){
            // alert("Password Should Be in Range")
            seterror({
                pass:"Password Should Be in Range"
            })
        }
        else{
            console.log(formData);
        }
    }
    
    const onchangeHanlder =(event)=>{
        setformData({
            ...formData,
            [event.target.name]: event.target.type==='checkbox'?event.target.checked: event.target.value 
        })
    }
    return (
        <>
            <p>This Is About </p>
            <form onSubmit={onSubmitHandler}>
                <input name="fname" onChange={onchangeHanlder}value={formData.fname} /> <p style={{color:"red"}}>{error.fname}</p> <br /><br />
                <input name="lname"onChange={onchangeHanlder}value={formData.lname}/>   <br /><br />
                <input name="email" onChange={onchangeHanlder}value={formData.email} />  <br /><br />
                <input name="pass"onChange={onchangeHanlder}value={formData.pass}/> <p style={{color:"red"}}>{error.pass}</p> <br /><br />
                <textarea name="add" onChange={onchangeHanlder}value={formData.add}/>  <br /><br />
                <select name="city" onChange={onchangeHanlder} value={formData.city}>
                    <option value="Pune">Pune</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Vita">Vita</option>
                </select> <br /> <br />

                <input type="checkbox"name="sub"onChange={onchangeHanlder} checked={formData.sub}/> <br /> <br />

                <button>Submit</button>
            </form>
            <p>{JSON.stringify(formData)}</p>
        </>
    )
}
export default About;