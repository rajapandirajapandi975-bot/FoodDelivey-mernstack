import axios from "axios";

const API = axios.create({
    baseURL: "https://food-delivey-mernstack-kioo.vercel.app"
});

export default API;