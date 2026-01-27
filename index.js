const axios = require("axios");
const cache = require("node-cache");

const tokenCache = new cache({ stdTTL: 3600 }); // Cache con tiempo de vida de 1 hora

async function getToken(body) {
    const cachedToken = tokenCache.get(body.token_key);
    if (cachedToken && cachedToken.expires_at > Date.now()) {
        console.log("Devolviendo token de caché");
        return cachedToken;
    }
    return requestNewToken(body);
}



async function requestNewToken(request) {
    try {
        // codificacion de credenciales en base64
        const data = {
            grant_type: request.grant_type,
            password: request.password,
            username: request.username,
            client_id: request.client_id,
            client_secret: request.client_secret
        }
        console.log("Solicitando nuevo token...");

        // consumo de API de creacion de token
        const response = await axios.post(
            request.url_service_auth, data
        );

        // extraccion de datos del token
        const { access_token, expires_in, token_type, scope } = response.data;
        const expires_at = Date.now() + expires_in * 1000;

        // almacenamiento del token en cache
        const exito = cargaTokenCache(response.data.access_token, response.data.expires_in, expires_at, 
            request.token_key, response.data.token_type, response.data.scope);

        console.log("Nuevo token obtenido y almacenado en caché: ", exito);

        return { access_token, expires_at, expires_in, token_type, scope };

    } catch (error) {
        console.error("Error al solicitar token:", error.response?.data || error);
        throw error;
    }

}

function revocaToken(token) {
    // Lógica para revocar el token
    console.log(`Token ${token} revocado.`);
}

function cargaTokenCache(token, expiresIn, expiresAt, tokenKey, tokenType, scope) {

    const authData = {
        access_token: token,
        expires_in: expiresIn,
        expires_at: expiresAt,
        token_type: tokenType,
        scope: scope
    };
    const clave = tokenKey;

    const exito = tokenCache.set(clave, authData);

    return exito;
}

module.exports = {
    getToken,
    revocaToken
};