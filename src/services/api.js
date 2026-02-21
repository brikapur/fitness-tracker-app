import axios from 'axios';

export const fetchExercises = async () => {
    const response = await axios.get("https://wger.de/api/v2/exercise/?language=2&limit=20");
    return response.data.results;
};