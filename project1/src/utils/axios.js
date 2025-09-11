
// To access TMDB in INDIA open setting in chrome search DNS > security>Select DNS provider> 1.1.1.1
// enjoy :)
import axios from 'axios';

const options =axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YTgzNzU5MzIzMmI4OTY0N2RjODk2YmNiMDdhNWMzMyIsIm5iZiI6MTY4MTE2MjMyMy42NjQsInN1YiI6IjY0MzQ4MDUzMjJhZjNlMDExMzk3Mjg1MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-LI1sACt2iKeK2GTMNsVKKOlO-ppGg2Ec2Ftfz1fc4k'
  }
});

export default options;