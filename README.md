# 🎬 CRUD de Series - Angular

Aplicación web desarrollada con Angular que permite gestionar una lista de series mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

Este proyecto utiliza una API temporal para simular un backend y demostrar el funcionamiento completo del CRUD en un entorno real.

---

## 🚀 Funcionalidades

* 📄 Listado de series
* ➕ Crear nuevas series
* ✏️ Editar información existente
* ❌ Eliminar registros
* 🔄 Actualización dinámica de datos

---

## 🛠 Tecnologías utilizadas

* Angular
* TypeScript
* HTML5
* CSS3
* Consumo de API REST

---

## 🌐 API utilizada (IMPORTANTE)

Este proyecto utiliza la API gratuita de:

👉 https://crudcrud.com/

⚠️ **IMPORTANTE:**

* La API genera endpoints temporales
* La URL expira después de un tiempo
* Es necesario actualizarla manualmente

---

## ⚙️ Configuración de la API

1. Ingresa a:
   👉 https://crudcrud.com/

2. Copia la URL generada, ejemplo:

```bash
https://crudcrud.com/api/TU_ID
```

3. Dirígete al archivo:

```bash
src/environments/environment.ts
```

4. Reemplaza el valor de la API:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://crudcrud.com/api/TU_ID'
};
```

5. El servicio Angular debe consumirla así:

```ts
private apiUrl = environment.apiBaseUrl + '/series';
```

---

## ▶️ Cómo ejecutar el proyecto

1. Clonar el repositorio:

```bash
git clone https://github.com/Sebas-avila-hash/crud_series_Angular
```

2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar la aplicación:

```bash
ng serve
```

4. Abrir en el navegador:

```
http://localhost:4200/
```

---

## 📷 Vista del proyecto

![Vista del proyecto](https://github.com/user-attachments/assets/115882f2-16bb-4d96-a12f-b7fd8a44433d)
![Vista del proyecto](https://github.com/user-attachments/assets/8903d1c7-30a8-434b-99bd-9ebbb9338a16)

---

## 🧠 Aprendizajes

* Implementación de operaciones CRUD en Angular
* Consumo de APIs REST
* Uso de environment para configuración dinámica
* Manejo de servicios y componentes

---

## 👨‍💻 Autor

Desarrollado por **Thomas Avila**

🔗 https://github.com/Sebas-avila-hash

---

## 🤝 Colaboración

Este proyecto fue desarrollado en conjunto con:

**David Sopo**
* 🔗 https://github.com/Davidhsqxd18

**Nota:** Mi contribución principal fue el desarrollo de la lógica CRUD en Angular y la integración con la API.
