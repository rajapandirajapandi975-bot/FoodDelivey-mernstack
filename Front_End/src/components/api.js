import axios from "axios";

const API = axios.create({
    baseURL: "http://food-delivey-mernstack-zfs8.vercel.app"
});

export default API;