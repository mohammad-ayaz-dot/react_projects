
import notfound from "/404Page.jpg"

export default function NotFound(){

    return(
        <div className="w-screen h-screen flex justify-center items-center bg-black"> 
            <img className="h-[50%]" src={notfound} alt="Loading Gift Image" />
        </div>
    )
} 