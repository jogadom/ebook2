import { useRouteError } from "react-router-dom";

function Error(){
    const err = useRouteError();
    return(<>
        <h1>{err.status}</h1>
        <h2>{err.statusText}</h2>
        <h3>{err.data}</h3>
        <img src="https://th.bing.com/th/id/OIP.qr-BIUTihOfyJ7gaambjqQHaFA?w=255&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7"/>
    </>)
}
export default Error ;