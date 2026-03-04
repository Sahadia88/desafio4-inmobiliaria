# MÓDULO 3 DESAFÍO ACADEMIA LATAM
# 💻 Desafío 4 – Inmobiliaria

Este proyecto forma parte del **Desafío 4 – Inmobiliaria**, donde se aplican conceptos de
JavaScript relacionados con **arreglos de objetos**, **funciones** y **manipulación del DOM**.

En este ejercicio se implementa un sitio web que muestra propiedades en **venta** y **alquiler**
de forma dinámica según la página que se esté visualizando.

---

## 🧠 Aprendizajes aplicados

- Uso de **arreglos de objetos**.
- Uso de **funciones** para reutilizar lógica.
- Uso de ciclos `for`.
- Uso de condicionales (`if`).
- Manipulación del DOM con `getElementById` e `innerHTML`.
- Renderizado dinámico de contenido.
- Uso de clases en el `<body>` para detectar la página actual.

---

## ⚙️ Lógica del ejercicio

1. **Arreglos de propiedades**
   - Se crean dos arreglos:
     - `propiedades_venta`
     - `propiedades_alquiler`
   - Cada arreglo contiene objetos con:
     - nombre
     - imagen (`src`)
     - descripción
     - ubicación
     - habitaciones
     - precio (`costo`)
     - si permite fumar (`smoke`)
     - si permite mascotas (`pets`)

2. **Función `renderizarPropiedades(lista, contenedor, limite)`**
   - Se encarga de:
     - Recorrer el arreglo recibido como parámetro.
     - Generar el HTML de cada propiedad.
     - Insertar el contenido dentro del contenedor indicado.
   - El parámetro `limite` permite mostrar solo una cantidad determinada de propiedades.

3. **Selección de contenedores**
   - Se obtienen los contenedores del HTML:
     - `ventaRow`
     - `alquilerRow`

4. **Renderizado en `index.html`**
   - Si existe el contenedor `ventaRow`, se renderizan:
     - 3 propiedades en venta.
   - Si existe el contenedor `alquilerRow`, se renderizan:
     - 3 propiedades en alquiler.

5. **Renderizado en páginas individuales**
   - Si el `<body>` contiene la clase:
     - `"venta"` → se renderizan todas las propiedades en venta.
     - `"alquiler"` → se renderizan todas las propiedades en alquiler.

6. **Indicadores visuales**
   - Se muestran íconos que indican:
     - Si se permite fumar.
     - Si se permiten mascotas.

---

## 🧩 Ejemplo de funcionamiento

- Al ingresar a `index.html`:
  - Se muestran 3 propiedades en venta.
  - Se muestran 3 propiedades en alquiler.

- Al ingresar a `propiedades_venta.html`:
  - Se muestran todas las propiedades en venta.

- Al ingresar a `propiedades_alquiler.html`:
  - Se muestran todas las propiedades en alquiler.

---

## ✅ Resultado esperado

El usuario debe visualizar:

- Listado dinámico de propiedades.
- Tarjetas con información:
  - Imagen.
  - Nombre.
  - Descripción.
  - Ubicación.
  - Habitaciones.
  - Precio.
  - Indicadores de fumar y mascotas.
- Navegación entre:
  - Propiedades en venta.
  - Propiedades en alquiler.

---

## 📂 Estructura del proyecto

Los nombres de los archivos corresponden a los requerimientos del enunciado del desafío:

- `index.html`
- `propiedades_venta.html`
- `propiedades_alquiler.html`
- `assets/js/inmobiliaria.js`
- Carpeta `assets/img` para imágenes
- Carpeta `assets/css` para estilos

---

## 👩‍💻 Autora

Proyecto desarrollado por **Jeannette Palacios** como parte de un desafío práctico del módulo 3 de JavaScript.

---

## 📌 Observaciones

Este proyecto fue realizado con fines educativos para reforzar:

- Uso de arreglos.
- Uso de objetos.
- Uso de funciones.
- Uso de ciclos.
- Renderizado dinámico.
- Manipulación del DOM.

