
import loader from "/loader.gif"

export default function Loading(){

    return(
        <div className="w-screen h-screen flex justify-center items-center bg-black"> 
            <img className="h-[50%]" src={loader} alt="Loading Gift Image" />
        </div>
    )
}