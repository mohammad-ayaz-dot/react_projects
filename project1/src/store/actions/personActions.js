export {removeperson} from "../reducers/movieSlice"
import axios from "../../utils/axios"
import { loadperson } from "../reducers/movieSlice"

export const asyncLoadMovie  = (id) => async(dispatch,getState)=>{

    try{

        const details = await axios.get(`/person/${id}`)
        const externalid = await axios.get(`/person/${id}/external_ids`)
        const combinedCredits =  await axios.get(`/person/${id}/combined_credits`)
        const tvCredits =  await axios.get(`/person/${id}/tv_credits`)
        const movieCredits =  await axios.get(`/person/${id}/movie_credits`)
      

        let ultimateDetails={
            details:details?.data,
            externalid:externalid?.data,
            combinedCredits:combinedCredits,
            tvCredits:tvCredits,
            movieCredits:movieCredits
        };

        dispatch(loadperson(ultimateDetails))

        // console.log(ultimateDetails)
    }catch(error){
        console.log("Error",error);
    }
}