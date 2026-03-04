//1. DATOS

const propiedades_venta = [
//propiedad venta 1
{
nombre: "Amplio departamento en Providencia",
src: "./assets/img/img1-venta-providencia.jpg",
descripcion: "Ubicado en una tranquila zona residencial a pasos de strip center",
ubicacion: "Av. Holanda 123, comuna de Providencia, Santiago",
habitaciones: 3,
costo: "240.000.000",
smoke: true,
pets: false
},
//propiedad venta 2
{
nombre: "Casa acogedora en sector de San Damian",
src: "./assets/img/img2-venta-san-damiam.jpg",
descripcion: "Esta acogedora vivienda está situada a pasos de exclusivo parque",
ubicacion: "Av. Las Condes N°11285, Comuna de Las Condes",
habitaciones: 4,
costo: "740.000.000",
smoke: true,
pets: true
},
//propiedad venta 3
{
nombre: "Casa de dos pisos en sector privado",
src: "./assets/img/img3-venta-zapallar.jpg",
descripcion: "Esta casa de lujo ofrece una terraza panorámica con playa privada",
ubicacion: "Carlos Ossandon 1705 El Pangue, Zapallar, región de Valparaíso",
habitaciones: 3,
costo: "566.000.000",
smoke: false,
pets: true
},
//propiedad venta 4
{
nombre: "Casa de dos pisos en sector privado",
src: "./assets/img/img4-venta-chicureo.jpg",
descripcion: "Casa de lujo en condominio cerrado",
ubicacion: "Carlos Ossandon 1705 El Pangue, Zapallar, Valparaíso",
habitaciones: 3,
costo: "566.000.000",
smoke: false,
pets: true
},
//propiedad venta 5
{
nombre: "Casa de dos pisos en sector privado",
src: "./assets/img/img5-venta-santo-domingo.jpg",
descripcion: "Ofrece una terraza panorámica con playa privada",
ubicacion: "Carlos Ossandon 1705 El Pangue, Zapallar, Valparaíso",
habitaciones: 3,
costo: "566.000.000",
smoke: false,
pets: true
}
]

const propiedades_alquiler = [
//propiedad alquiler 1
{
nombre: "Amplia cabaña con vista a frondoso bosque",
src: "./assets/img/img1-alquiler-valdivia.jpg",
descripcion: "Paz y tranquilidad, rodeado de naturaleza",
ubicacion: "Ruta T - 340 494, Valdivia, región de Los Rios",
habitaciones: 3,
costo: "520.000",
smoke: false,
pets: false
},
//propiedad alquiler 2
{
nombre: "Amplio departamento en Ñuñoa",
src: "./assets/img/img2-alquiler-nunoa.jpg",
descripcion: "A pasos de parque y restaurantes (barrio protegido 24/7)",
ubicacion: "Brown sur 456, Ñuñoa, Santiago",
habitaciones: 3,
costo: "520.000",
smoke: true,
pets: true
},
//propiedad alquiler 3
{
nombre: "Apartamento luminoso con vista al mar",
src: "./assets/img/img3-alquiler-matanza.jpg",
descripcion: "Este hermoso apartamento ofrece una vista impresionante al mar",
ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
habitaciones: 3,
costo: "520.000",
smoke: false,
pets: false
},
//propiedad alquiler 4
{
nombre: "Tranquilo apartamento cercano a comercio",
src: "./assets/img/img4-alquiler-pudahuel.jpg",
descripcion: "ubicado en condominio cerrado",
ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
habitaciones: 3,
costo: "520.000",
smoke: false,
pets: false
},
//propiedad alquiler 5
{
nombre: "hermosa casona con vista privilegiada",
src: "./assets/img/img5-alquiler-maitencillo.jpg",
descripcion: "cercana a comercio y playa caminando",
ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
habitaciones: 4,
costo: "640.000",
smoke: false,
pets: false
}
]

//2. FUNCIONES

//template de card
function crearCard(propiedad) {

    let smokeHTML ="";
    let petsHTML ="";

    //condicional de cigarro
    if (propiedad.smoke === true){
        smokeHTML = `<p class="text-success">
                  <i class="fas fa-smoking-ban"></i> Permitido fumar
                </p>`;
    } else {
        smokeHTML = `<p class="text-danger">
                  <i class="fas fa-smoking-ban"></i> No se permite fumar
                </p>`;
    }

    //condicional de mascotas
    if (propiedad.pets === true) {
        petsHTML = `<p class="text-success">
                  <i class="fas fa-paw"></i> Mascotas permitidas
                </p>`;
    } else {
        petsHTML = `<p class="text-danger">
                    <i class="fas fa-ban"></i> No se permiten mascotas
                  </p>`;
    }

    //creación de tarjeta completa con bootstrap
    return `
    <div class="col-md-4 mb-4">
        <div class="card">
            <img src="${propiedad.src}" class="card-img-top" alt="Imagen de casa en alquiler en Valdivia"/>
            <div class="card-body">
            <h5 class="card-title">${propiedad.nombre}</h5>
            <p class="card-text">${propiedad.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i>${propiedad.ubicacion}</p>
            <p><i class="fas fa-bed"></i>${propiedad.habitaciones}</p>
            <p><i class="fas fa-dollar-sign"></i>$${propiedad.costo}</p>
            ${smokeHTML}
            ${petsHTML}
            </div>
        </div>
    </div>
    `;
}

//función para seleccionar el arreglo, dónde se colocará y si hay o no un límite de propiedades (cuántas mostrar)
function renderizarPropiedades(arreglo, contenedor, limite = arreglo.length) {
  let html = ""; //acá se guardará todo el html

  for (let i = 0; i < limite; i++) { //acá recorremos el arreglo con for clásico desde cero hasta el límite
    html += crearCard(arreglo[i]);
  } //en html vamos agregando las card

  contenedor.innerHTML = html; //se mete todo el HTML dentro del div
}

//3. Decisión: ¿estoy en venta o alquiler?

// Seleccionamos los contenedores
const ventaRow = document.querySelector("#venta .row");
const alquilerRow = document.querySelector("#alquiler .row");


// INDEX: muestra solo 3 y 3
if (document.body.classList.contains("index")) {
  if (ventaRow) {
    renderizarPropiedades(propiedades_venta, ventaRow, 3);
  }
  if (alquilerRow) {
    renderizarPropiedades(propiedades_alquiler, alquilerRow, 3);
  }
}


// PÁGINA SOLO VENTA (no agrego límite porque quiero que se muestren todas)
if (document.body.classList.contains("venta")) {
  renderizarPropiedades(propiedades_venta, ventaRow);
}

// PÁGINA SOLO ALQUILER (no agrego límite porque quiero que se muestren todas)
if (document.body.classList.contains("alquiler")) {
  renderizarPropiedades(propiedades_alquiler, alquilerRow);
}