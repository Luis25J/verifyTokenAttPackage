const axios = require("axios");
const cache = require("node-cache");

const tokenCache = new cache({ stdTTL: 3600 }); // Cache con tiempo de vida de 1 hora

async function getToken(body) {
    const cachedToken = tokenCache.get(body.token_key);
    console.log("Usando token en caché");
    if (cachedToken && cachedToken.expires_at > Date.now()) {
        return cachedToken;
    }
    return requestNewToken(body);
}



async function requestNewToken(request) {
    try {
        // codificacion de credenciales en base64
        const credentials = Buffer.from(`${request.client_id}:${request.client_secret}`).toString('base64');
        const data = {
            grant_type: request.grant_type
        }
        console.log("Solicitando nuevo token...");

        // consumo de API de creacion de token
        const response = await axios.post(
            request.URL_service_auth, data,
            {
                headers:
                {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Authorization": `Basic ${credentials}`
                }
            }
        );

        // extraccion de datos del token
        const { access_token, expires_in, token_type, scope } = response.data;
        const expires_at = Date.now() + expires_in * 1000;

        // almacenamiento del token en cache
        const exito = cargaTokenCache(response.data.access_token, response.data.expires_in, expires_at, request.token_key);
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

function cargaTokenCache(token, expiresIn, expiresAt, tokenKey) {

    const authData = {
        access_token: token,
        expires_in: expiresIn,
        expires_at: expiresAt
    };
    const clave = tokenKey;

    const exito = tokenCache.set(clave, authData);

    return exito;
}

module.exports = {
    getToken,
    revocaToken
};