import { Link } from "react-router-dom";

export function Cards({data}){
    return(
        <div>
            {data.map(cardData=>(
                <Link id={cardData.id}>{
                          cardData.title ||
                          cardData.name ||
                          cardDataorignal_name ||
                          cardData.original_title
                }
                </Link>
            ))}
        </div>
    )
}