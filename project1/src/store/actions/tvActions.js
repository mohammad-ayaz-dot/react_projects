export {removetv} from "../reducers/tvSlice"
import axios from "../../utils/axios"
import { loadtv } from "../reducers/tvSlice"

export const asyncLoadtv  = (id) => async(dispatch,getState)=>{

    try{

        const details = await axios.get(`/tv/${id}`)
        const externalid = await axios.get(`/tv/${id}/external_ids`)
        const recomendations = await axios.get(`/tv/${id}/recommendations`)
        const similar = await axios.get(`/tv/${id}/similar`)
        const videos = await axios.get(`/tv/${id}/videos`)
        const translation = await axios.get(`/tv/${id}/translations`)
        const watchproviders = await axios.get(`/tv/${id}/watch/providers`)

        let ultimateDetails={
            details:details?.data,
            externalid:externalid?.data,
            recomendations:recomendations?.data?.results,
            similar:similar?.data?.results,
            translation:translation?.data?.translations?.map(t => t.name),
            videos:videos?.data?.results?.find(m => m.type === "Trailer"),
            watchproviders:watchproviders?.data?.results?.IN
        };

        dispatch(loadtv(ultimateDetails))

        // console.log(ultimateDetails)
    }catch(error){
        console.log("Error",error);
    }
}