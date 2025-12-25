Desafío – Mi Repertorio

Autor:
Celeste Nicole Lluen Delgado

Descripción

Este proyecto corresponde al Desafío – Mi Repertorio, cuyo objetivo es desarrollar un servidor backend utilizando Express.js, que permita gestionar un repertorio de canciones mediante operaciones CRUD.

La información es almacenada en un archivo JSON local, el cual es manipulado mediante el módulo File System de Node.js.

Tecnologías utilizadas

Node.js v16

Express.js v4

JavaScript

File System (fs)

Visual Studio Code

Estructura del proyecto:

Mi_Repertorio_Celeste_Lluen/
├── index.js
├── repertorio.json
├── README.md
└── public/
    └── index.html

Ejecución del proyecto
Instalación de dependencias

Desde la terminal ubicada en la carpeta del proyecto:

npm install express@4

Levantar el servidor
node index.js


El servidor se ejecuta en:

http://localhost:3000

Rutas disponibles
GET /

Devuelve una página web de prueba como respuesta, confirmando que el servidor se encuentra activo.

GET /canciones

Devuelve un JSON con todas las canciones registradas en el repertorio.

POST /canciones

Agrega una nueva canción al repertorio.

Ejemplo de body enviado en formato JSON:

{
  "cancion": "A Dios le pido",
  "artista": "Juanes",
  "tono": "Dm"
}

PUT /canciones/:id

Actualiza la información de una canción existente según su identificador (id).

DELETE /canciones/:id

Elimina una canción del repertorio utilizando su identificador (id).

Almacenamiento de datos

Los datos se almacenan en el archivo repertorio.json, el cual es leído y modificado directamente desde el servidor mediante el uso del módulo File System.

Evidencias

Se adjuntan capturas de pantalla que evidencian:
<img width="1361" height="768" alt="image" src="https://github.com/user-attachments/assets/e9443352-a0c9-45e4-a95c-02493baf9087" />
<img width="1379" height="692" alt="image" src="https://github.com/user-attachments/assets/64fd5dad-2b1a-4fc0-8fbb-9cd05e4d40d5" />
<img width="1363" height="768" alt="image" src="https://github.com/user-attachments/assets/76022cf9-9d69-42c3-b760-dacc0aa9b6e3" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/714e2977-80c2-4032-89e2-aef65843c1bb" />
<img width="1343" height="748" alt="image" src="https://github.com/user-attachments/assets/f07affbb-99e0-4f00-b8b7-34376798502b" />
<img width="1380" height="736" alt="image" src="https://github.com/user-attachments/assets/6bca335b-3554-4a1a-ad2b-cba1a95a1804" />





