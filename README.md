# ACT4-B3-MichaelAquino-2025436

## 1. API que usé
Para esta práctica usé la API pública de **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/users`). Trae información simulada de usuarios y de cada uno solo guardé lo más importante: su `id`, nombre, usuario, correo, empresa y ciudad.

---

## 2. Cómo funciona el programa
El código está ordenado en carpetas con TypeScript y hace tres cosas en orden:

1. **Pide los datos:** Usa `fetch` con `async/await` para conectarse a la API y traer la lista de usuarios.
2. **Los arregla:** Toma la respuesta de la API y se queda solo con los campos que me interesan (y le agrega la fecha y la cantidad de registros).
3. **Los guarda:** Toma esos datos limpios y crea un archivo llamado `usuarios.json` en mi computadora.

---

## 3. Manejo de errores
Para evitar que el programa se trabe o se cierre si algo sale mal, metí todo dentro de un bloque `try / catch`:

* **Sin Internet:** Si no hay conexión o falla la red, detecta que la petición falló y me avisa que es un error de red.
* **Link malo o error de servidor:** Si la URL cambia o la API responde con un error (como un 404), reviso con `!response.ok` y tiro un mensaje explicando el código de error.
* **Error al guardar:** Si no se puede escribir el archivo en el disco, también lo atrapa y lo muestra en la consola de forma limpia.

---

## 4. Conclusiones de los tiempos
Usé `performance.now()` para medir cuánto tarda cada parte del código:

* **El fetch a la API** fue lo que más tardó (casi más del 99% del tiempo, más de 4 segundos en mi prueba) porque depende de la velocidad de mi internet y del servidor.
* **Procesar los datos y guardar el archivo JSON** tomó apenas unos 2 o 3 milisegundos, que es facilísimo para Node.js porque lo hace en memoria y en disco local.

---

## 5. Evidencias de Pruebas

### Prueba 1: Ejecución Normal (Conexión Exitosa)
![alt text](image.png)


### Prueba 2: Desconexión a Internet
![alt text](image-1.png)


### Prueba 3: URL Incorrecta
![alt text](image-2.png)
