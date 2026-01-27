# Package de manejo de token
realiza transacciones del token, especificamente valida en cache si ya existe un token valido y vigente y lo devuelve, en caso de que no va al servicio de crracion de token y solicita uno nuevo



## Instalación 🚀
Instrucciones paso a paso para poner el proyecto en marcha.



# instalar la dependencia token-verify-att
npm install token-verify-att


# Request ejemplo
```json
{
    "url_service_auth": "https://gateway-am-uat.mx.att.com:8243/CustomToken/2.0.0/oauth2/token",
    "client_id": "SkO#######",
    "client_secret": "4ovlZx#######",
    "grant_type": "password",
    "username": "att.userAtt#######",
    "password": "D0O42UBqkN2CyIjOs#########",
    "token_key" : "authToken",
    "exp_key": "expires_at"
}
```


# Response ejemplo
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
    "expires_in": 3600,
    "expires_at": 1769552819059,
    "token_type": "Bearer",
    "scope": "default"
}

```