import { urlLogin } from "../common/constants";
import jsonResponse from './fetch-helper'

export async function loginUserApi(payload) {
    
    const response = await jsonResponse(urlLogin, {
        method : 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body : JSON.stringify(payload),
        mode: 'cors'
    });

    return response
    
}