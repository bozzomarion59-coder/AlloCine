import axios from "axios";
import { HEADER, TOKEN } from "./config";

function getPeoples(page) {
    return axios.get('https://api.themoviedb.org/3/person/popular?language=fr-FR&page=' + page, HEADER)
}

function getPeople(id) {
    return axios.get('https://api.themoviedb.org/3/person/' + id +"?language=fr-FR", HEADER)
}

export default {
    getPeoples,
    getPeople
}
