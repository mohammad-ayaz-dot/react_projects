import { Link } from "react-router-dom";
import noImage from "/noImage.jpg"

export default function Cards({data ,title}){
    return(
        <div className="flex flex-wrap w-full h-full px-[2%] bg-[#1F1E24]">
            {data.map(cardData=>(
                <Link to={`/${cardData.media_type || title}/details/${cardData.id}`}  className=" relative w-[20vw] mr-[3%] mb-[3%]" key={cardData.id}>
                   
                    <img 
                    className="h-[40vh] shadow[(8px_17px_38px_2px_rgba(0,0,0,.5)]"
                    src={
                        cardData.poster_path || cardData.backdrop_path || cardData.profile_path ?
                        `https://image.tmdb.org/t/p/original/${cardData.poster_path || cardData.backdrop_path || cardData.profile_path}`

                        : noImage
                    }
                         alt="Movie || Series Poster" />

                   <h1 className="text-2xl text-zinc-400 mt-3 font-semibold">
                     {
    
                          cardData.title ||
                          cardData.name ||
                          cardData.orignal_name ||
                          cardData.original_title
                  }
                   </h1>

                 {/* Rating Circle */}
                   {cardData.vote_average && (
                    <div className="absolute right-[-10%] bottom-[20%] text-white bg-yellow-600 w-[9vh] h-[9vh] flex justify-center items-center rounded-[50%]">
                     {(cardData?.vote_average *10).toFixed()}<sup>%</sup>
                   </div>
                   )}
                </Link>
            ))}
        </div>
    )
}