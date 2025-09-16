

import ReactPlayer from "react-player"
import { useSelector } from "react-redux"
import { useLocation,Link,useNavigate} from "react-router-dom"
import NotFound from "../NotFound"

export default function Trailer(){

const {pathname} = useLocation()
const category = pathname.includes("movie")?"movie":"tv"
const ytVideo = useSelector(state => state[category]?.info?.videos)
const navigate = useNavigate()


// console.log(ytVideo)
// console.log(pathname)

    return (
        <div className=" bg-[rgba(0,0,0,.9)] absolute z-1 top-0 left-0  w-screen h-screen flex items-center justify-center">
             <Link onClick={()=> navigate(-1)}> 
                      <i className="absolute ri-close-fill text-white
                      right-[8%] top-[8%] text-3xl hover:text-[#6556CD]">
                    </i>{" "}
                </Link>
          {ytVideo ? (  <ReactPlayer
            controls
            height={500}
            width={1000}
            src={`https://www.youtube.com/watch?v=${ytVideo?.key}`}
            />):<NotFound/>}
        
        </div>  
    )
}