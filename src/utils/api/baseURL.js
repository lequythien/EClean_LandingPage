//server global
export let baseURL = 'https://api.eclean.dev/'

const apiURLs = [
    'https://api.eclean.dev/',
    'https://apidanang.eclean.dev/'
]

let loginInstance = null;
let defaultInstance = null;

export function setInstances(loginInst, defaultInst) {
    loginInstance = loginInst;
    defaultInstance = defaultInst;
}

export async function switchApiURL(domain) {
    baseURL = apiURLs.find(url => url.includes(domain)) || apiURLs[0];
    localStorage.setItem('domain', domain);
    if (loginInstance) loginInstance.defaults.baseURL = baseURL + 'users/';
    if (defaultInstance) defaultInstance.defaults.baseURL = baseURL;
    console.log('Switched baseURL to:', baseURL);
}

const saveDomain = localStorage.getItem('domain');
if (saveDomain) await switchApiURL(saveDomain);

export const baseIdCompany = '6662bce9a94adad42b78325a'



//server dev mới nhất
// export const baseURL = 'https://api.eclean.dev/'
// export const baseIdCompany = '6662bce9a94adad42b78325a'