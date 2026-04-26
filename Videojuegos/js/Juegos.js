//Definimos "animaciones()"
//y asi generar nuestro slider.
var contador=1;
function animaciones(){
    document.querySelector("#imgcab").style.opacity="0";
    document.querySelector("#imgcab").style.transition="all 1s";
    setTimeout("carrusel()",1000)
}
//Definimos "carrusel()"
function carrusel(){
    //nuestro contador aumenta de uno en uno
    contador++;
    //Si el contador es mayor a seis este regesara a uno.
    if(contador>6) contador=1;
    //usando el metodo querySelector(), al cual le pondremos
    //el id de la etiqueta img.
    document.querySelector("#imgcab").setAttribute("src","imagenes/v" + contador + ".jpg");
    document.querySelector("#imgcab").style.opacity="3";
    //En la trancision, ponemos que la imagen demore 2 segundos en aparecer.
    document.querySelector("#imgcab").style.transition="all 2s";
    //Invocamos a la funcion animaciones()
    setTimeout("animaciones()",3500);
}
document.body.setAttribute("onload","carrusel()","mensaje()");