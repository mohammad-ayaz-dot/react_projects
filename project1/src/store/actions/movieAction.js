export {removemovie} from "../reducers/movieSlice"
import axios from "../../utils/axios"
import { loadmovie } from "../reducers/movieSlice"

export const asyncLoadMovie  = (id) => async(dispatch,getState)=>{

    try{

        const details = await axios.get(`/movie/${id}`)
        const externalid = await axios.get(`/movie/${id}/external_ids`)
        const recomendations = await axios.get(`/movie/${id}/recommendations`)
        const similar = await axios.get(`/movie/${id}/similar`)
        const videos = await axios.get(`/movie/${id}/videos`)
        const translation = await axios.get(`/movie/${id}/translations`)
        const watchproviders = await axios.get(`/movie/${id}/watch/providers`)

        let ultimateDetails={
            details:details?.data,
            externalid:externalid?.data,
            recomendations:recomendations?.data?.results,
            similar:similar?.data?.results,
            translation:translation?.data?.translations?.map(t => t.name),
            videos:videos?.data?.results?.find(m => m.type === "Trailer"),
            watchproviders:watchproviders?.data?.results?.IN
        };

        dispatch(loadmovie(ultimateDetails))

        // console.log(ultimateDetails)
    }catch(error){
        console.log("Error",error);
    }
}