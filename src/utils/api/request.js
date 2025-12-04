import axios from 'axios'
import { baseURL, setInstances } from './baseURL'

//base request
export const requestLogin = axios.create({
    baseURL: baseURL + 'users/',
})

const request = axios.create({
    baseURL,
})

setInstances(requestLogin, request);

request.setAuthToken = (jwtToken) => {
    request.defaults.headers.common.Authorization = `Bearer ${jwtToken}`
}

export default request