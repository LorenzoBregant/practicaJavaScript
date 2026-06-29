/*
VALIDAR FORMULARIO
*/

let txNombre;
txNombre = document.getElementById("nombre");

let btnValidar;
btnValidar = document.getElementById("btnValidar");

function valContenido() {
    if (txNombre.value == "")
        alert("Debe completar el campo.")
    txNombre.focus()
}

btnValidar.addEventListener("click", valContenido)

/*
OCULTAR CONTENIDO DEL PÁRRAFO
*/

let txParrafo;
txParrafo = document.getElementById("parrafo");

let btnOcultarMostrar;
btnOcultarMostrar = document.getElementById("ocultar");

function oculParrafo() {
    if (txParrafo.style.display == "none") {
        txParrafo.style.display = "block";
        btnOcultarMostrar.innerHTML = "Ocultar párrafo"
    }
    else {
        txParrafo.style.display = "none";
        btnOcultarMostrar.innerHTML = "Mostrar párrafo"
    }
}

btnOcultarMostrar.addEventListener("click", oculParrafo)

/*
SELECTOR DE COLOR
*/

let selectColor;
selectColor = document.getElementById("selectColor");

let formColor;
formColor = document.getElementById("formColor");

function cambioDeColor() {
    formColor.style.backgroundColor = selectColor.value;
}

selectColor.addEventListener("input", cambioDeColor)

/*
CONTADOR DE CLICKS
*/

let btnClick;
btnClick = document.getElementById("btnClick");

let contador;
contador = document.getElementById("contador");

let conteo;
conteo = 0;

function contadorClick() {
    conteo += 1
    contador.innerText = conteo
}

btnClick.addEventListener("click", contadorClick);

/*
MOSTRAR FECHA Y HORA ACTUAL
*/

let btnFechaHora;
btnFechaHora = document.getElementById("btnFechaHora");

let mostrar;
mostrar = document.getElementById("fechaHora");

function mostrarFechaHora() {
    let momentoActual;
    momentoActual = new Date().toLocaleString();
    
    mostrar.innerText = momentoActual;
}

btnFechaHora.addEventListener("click", mostrarFechaHora);

/*
CAMBIAR EL CONTENIDO DE UN PARRAFO
*/

let txCambiar;
txCambiar = document.getElementById("parrCambiar");

let txIngresado;
txIngresado = document.getElementById("txIngresado");

let btncambParrafo;
btncambParrafo = document.getElementById("btnCambParrafo")

function cambiarContParrafo() {
    if (txIngresado.value == "") {
        alert("Debe escribir algo.")
        txIngresado.focus()
    }
    else {
        txCambiar.innerText = txIngresado.value.toUpperCase();
    }
}

btncambParrafo.addEventListener("click", cambiarContParrafo)

/*
MOSTRAR MENSAJE DE BIENVENIDA
*/

let nombre;
nombre = document.getElementById("nomBienvenida");

let btnEnviar;
btnEnviar = document.getElementById("btnEnviar");

let msjBienvenida;
msjBienvenida = document.getElementById("msjBienvenida");

let txBienvenida;
txBienvenida = document.getElementById("txBienvenida");

function mostrarMjsBienvenida() {
    if (nombre.value != "") {
        msjBienvenida.style.display = "flex"
        txBienvenida.innerText = "Bienvenido/a " + nombre.value
        txBienvenida.style.textTransform = "uppercase";
    }
    if (nombre.value == "") {
        alert("Debe escribir su nombre.")
        nombre.focus()
    }
}

let btnCerrar;
btnCerrar = document.getElementById("btnCerrar");

function cerrarMsj() {
    msjBienvenida.style.display = "none"
}

btnEnviar.addEventListener("click", mostrarMjsBienvenida)
btnCerrar.addEventListener("click", cerrarMsj)