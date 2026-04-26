function validar(){
    var nombre, apellidos, correo, clave,expre;
    nombre =document.getElementById("nombre").value;
    apellidos = document.getElementById("apellidos").value;
    correo = document.getElementById("correo").value;
    clave=document.getElementById("clave").value;
    expre=/^([a-zA-Z0-9])+[@]([a-z])+[.][a-z]{2,3}$/; 

    if(nombre === ""|| apellidos === "" || correo === "" || clave ===""){
        alert("Todos los campos son obligatorios");
        return false;        
    }
    else if(nombre.length>30) {
        alert("El nombre es muy largo");
        return false;
    }
    else if(/^([0-9])*$/.test(nombre)){
        alert("El nombre no puede tener números")
        return false
    }
    else if(apellidos.length>30) {
        alert("El apellido es muy largo");
        return false;
    }
    else if(/^([0-9])*$/.test(apellidos)){
        alert("Los apellidos no puede tener números")
        return false
    }
    
    else if(!expre.test(correo)){
        alert("El correo no es válido");
        return false;
    }
    else if(correo.length>100) {
        alert("El correo es muy largo");
        return false;
    }
    
    alert("Eso Tilin, te has registrado exitosamente");

}