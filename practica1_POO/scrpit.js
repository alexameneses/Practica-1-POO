<script>
        function mostrarDatos() {   
        let name = document.getElementById("nombre").value;
        let age =Number(document.getElementById("edad").value);
        let mail = document.getElementById("correo").value;
        let ocupa = document.getElementById("ocupacion").value;
            document.getElementById("datos").innerHTML = " <br> <br>Tus datos son <br>" + "<br>" + "Nombre: " + name + "<br>"  + "Edad: "+ age + "<br>" + "Correo: "+ mail + "<br>" + "Ocupación: " + ocupa;
          console.log("Los datos ingresados son: " + "Nombre: " + name  + "Edad: "+ age + "Correo: "+ mail + "Ocupación: " + ocupa );  
    if(name === "") {
        alert("Tienes que poner tu nombre >:(");
    }

    if(age<0 || age === 0 ){
        alert("Edad no válida");
    }
    if(!mail.includes("@")) {
        alert("Correo no válido");
    }
  
    }

    function borrarDatos() {
        document.getElementById("nombre").value="";
        document.getElementById("edad").value="";
        document.getElementById("correo").value="";
        document.getElementById("ocupacion").value="";
        document.getElementById("datos").innerHTML ="";
    }

    