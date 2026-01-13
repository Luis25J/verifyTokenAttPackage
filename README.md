# Package de manejo de token
realiza transacciones del token, especificamente valida en cache si ya existe un token valido y vigente y lo devuelve, en caso de que no va al servicio de crracion de token y solicita uno nuevo



## Instalación 🚀
Instrucciones paso a paso para poner el proyecto en marcha. 



# instalar la dependencia token-verify-att
npm install token-verify-att

# Instalar la dependencia axios
npm install axios

# Instalar la dependencia node-cache
npm install node-cache



# Request ejemplo
```json
{
    "URL_service_auth": "URL de creacion de token",
    "URL_service_revoke": "URL de revocacion de token",
    "client_id": "id del cliente",
    "client_secret": "secret del cliente",
    "grant_type": "client_credentials",
    "token_key" : "authToken (llave de token cache)",
    "exp_key": "expires_at",
    "exp_time": ""
}
```


# Response ejemplo
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
    "expires_at": 1768006225734,
    "expires_in": 3600,
    "token_type": "Bearer",
    "scope": "default"
}
```