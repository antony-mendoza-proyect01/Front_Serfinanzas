# Resumen de compras (Angular 17)

Pantalla que consulta `GET /api/clientes/{id}/resumen` y muestra los productos y el total.

Requiere Node 18.13+ o 20.9+ y la API de .NET corriendo en `http://localhost:5080`.

```bash
npm install
npm start        # http://localhost:4200
npm test
npm run build
```

En desarrollo, `proxy.conf.json` reenvía `/api` a la API, por eso no hace falta CORS.
En producción, sirve la web y la API bajo el mismo dominio, o habilita CORS en la API.
