import { useForm } from "react-hook-form";

function About2(){

    const{register,handleSubmit,formState:{errors}} =useForm();
    const onSubmitHandler = (data) =>{
        console.log(data);
    }

    return(
    <>
    <form onSubmit={handleSubmit(onSubmitHandler)}>
        <input type="text" {...register('fname',{required:"This is Mandetory !!!"})} />
        {errors.fname && <p>{errors.fname.message}</p>}
        <br /> <br />
        <input type="text" {...register('lname',{required:"This is Mandetory !!!",
            pattern:/^[A-Za-z]+$/i
        })}/> 
        {errors.lname && <p>{errors.lname.message}</p>}<br /> <br />
        <input type="email"{...register('email')} /><br /> <br />
        <input type="password" {...register('password',{required:"This is Mandetory !!!",
        minLength:{value:3,message:"Minimum Lenght Should be 3"},
        maxLength:{value:8,message:"Maximum Length Can be 8"}
        })}/>
        {errors.password && <p>{errors.password.message}</p>}
        <br /> <br />
        <input type="number" {...register('age',{required:"This is Mandetory !!!",
        min:{value:18,message:"Minimum age Should be 18"},
        max:{value:70,message:"Maximum age Can be 70"}
        })}/>
        {errors.age && <p>{errors.age.message}</p>}
        <br /><br />
        <button>Submit</button> 
    </form>  
    </>)
}

export default About2;