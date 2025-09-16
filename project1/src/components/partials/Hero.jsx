import { Link } from "react-router-dom"


export default function Hero({data}){
    // console.log(data)
    return(
        <div style={{
            
            background:`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.7),rgba(0,0,0,.9)),url(https://image.tmdb.org/t/p/original/${data.backdrop_path || data.profile_path})`,

            backgroundPosition:"top 7",
            backgroundSize:"cover",
            backgroundRepeat:"no-repeat"

        }} className="w-full h-[50vh]  flex flex-col justify-end items-start p-[5%]">
            <h1 className=" text-3xl font-bold text-white">
                 {       
            (data.title ||
             data.name ||
             data.orignal_name ||
             data.original_title)
           }
            </h1>

            <p className="w-[70%] text-white">
                {
                    data?.overview?.slice(0,200)
                }.. <Link to={`/${data.media_type}/details/${data.id}`} className="text-blue-400">more</Link>
            </p>
            <p className=" mt-5 mb-3 text-white flex gap-x-5">
                <i className="text-yellow-200 ri-megaphone-fill">{data.release_date || "No Information"}</i>
                <i className="ml-5 text-yellow-200 ri-album-fill">{data.media_type.toUpperCase()}</i>
            </p>
            <Link to={`${data.media_type}/details/${data.id}/trailer`} className="mt-5 bg-[#6556CD] p-4 rounded text-white font-semibold">
            {" "}
            Watch Trailer
            </Link>
        </div>
    )
}