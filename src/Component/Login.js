import { useState } from "react";

function Login(){

    const [username,setUsername] = useState("om");
    const onSubmithandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }

    const onchangeHanlder = (event)=>{
        setUsername(event.target.value);
        console.log(username);
    }
    return (
        <>
            <p>This is Login </p>
            <form onSubmit={onSubmithandler}>
                <input type="text"
                name="username"
                onChange={onchangeHanlder}
                value={username}
                />
                <button>Submit</button>
            </form>
        </>
    )
}

export default Login ;