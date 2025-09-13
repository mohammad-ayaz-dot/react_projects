import { Link } from "react-router-dom";

export default function Cards({data ,title}){
    return(
        <div className="flex flex-wrap w-full h-full px-[2%] bg-[#1F1E24]">
            {data.map(cardData=>(
                <Link className="w-[20vw] mr-[3%] mb-[3%]" key={cardData.id}>
                    <img 
                    className="h-[40vh] shadow[(8px_17px_38px_2px_rgba(0,0,0,.5)]"
                    src={`https://image.tmdb.org/t/p/original/${cardData.backdrop_path || cardData.profile_path}`} alt="Movie || Series Poster" />
                   <h1 className="text-2xl text-zinc-400 mt-3 font-semibold">
                     {
    
                          cardData.title ||
                          cardData.name ||
                          cardData.orignal_name ||
                          cardData.original_title
                  }
                   </h1>
                </Link>
            ))}
        </div>
    )
}