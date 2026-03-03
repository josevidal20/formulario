document.getElementById("imagen").addEventListener("change" , function(event){
    let file = event.target.files[0];
    let preview = document.getElementById("previewImg")

    if (file) {
        let reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        }
        reader.readAsDataURL(file);
    }else{
        preview.src = "";
        preview.style.display = "none";

    }
});

document.getElementById("productoForm").addEventListener("submit" , function(event){
    event.preventDefault(); //evita el envio y recarga la pagina

    let nombre = document.getElementById("nombre").value.trim();
    let precio = document.getElementById("precio").value.trim();
    let categoria = document.getElementById("categoria").value.trim();
    let imagenInput = document.getElementById("imagen");
    let imagen = document.getElementById("previewImg").src;

    //validaimagen

    if (imagenInput.files.length === 0){
        alert("porfa, seleccionar una imagen");
        return
    }
    // valido que los campos no esten vacios
    if (!nombre  || !precio || !categoria){
        alert("porfa, completar los campos");
        return;
    }

    //recupera el array de productos del localStore si no existe crea un array
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.push({nombre, precio, categoria, imagen});

    //guarda el array en el local
    localStorage.setItem("productos" , JSON.stringify(productos));

    alert("producto guardado en localStorage ")

    location.reload()//recarga de la pagina
});

