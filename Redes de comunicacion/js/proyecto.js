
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
    document.querySelector("#imgcab").setAttribute("src","img/carru" + contador + ".jpg");
    document.querySelector("#imgcab").style.opacity="3";
    //En la trancision, ponemos que la imagen demore 2 segundos en aparecer.
    document.querySelector("#imgcab").style.transition="all 2s";
    //Invocamos a la funcion animaciones()
    setTimeout("animaciones()",3500);
}
document.body.setAttribute("onload","carrusel()","mensaje()");
parpadear();
function parpadear(){
let rojo = Math.floor(Math.random()*256);
let verde =Math.floor(Math.random()*256);
let azul = Math.floor(Math.random()*256);
document.getElementById("parpadear").style.color="rgb("+rojo+","+verde+","+azul+")";
setTimeout("parpadear()",100);
}




var usuario = document.querySelector("input[type='text']");

var contrasenia = document.querySelector("input[type='password']");

usuario.addEventListener('focus', function(evento){
    evento.target.style.color = "green";
})

contrasenia.addEventListener('focus',function(evento){
    evento.target.style.background = "black";
    evento.target.style.color      = "white";
})


function registro(frm){
        let test = /^([a-zA-Z0-9])+[@]([a-z])+[.][a-z]{2,3}$/;
        if(!test.test(frm.text.value)){
            window.event.preventDefault();
            alert("Estimado usuario, el formato de email es incorrecto"); return;}
            
        test =  /^\d{8}$/;
        if(!test.test(frm.password.value)){
            window.event.preventDefault();
            alert("Estimado Usuario, solo se permiten caracteres numericos y de 8 digitos "); return;}
            
            alert("Bienvenido, sus datos fueron registrados correctamente");
}