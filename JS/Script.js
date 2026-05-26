//El punto de partida de este programa es el boton de calcular precios 

//1. Controlamos el boton de calcular precio utilizando JS
const btnCalcular = document.getElementById("btnCalcular");

//2. Agregamos un "Event Listener" cuando haga click en el.
btnCalcular.addEventListener("click",function(e){


    //3. Evitamos que el formulario se envie y se recarge la pagina 
    e.preventDefault(); //El form no se manda

    //4. Obtenemos los valores ingresados por el usuario
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value) || 0;
    const cantidad = parseInt(document.getElementById("cantidad").value) || 0;
    const descuento = parseFloat(document.getElementById("descuento").value) || 0;
    const opcionIva = document.getElementById("iva").value;

    let valorIva;
    //5. Obtener valor del IVA
    if(opcionIva == 1){
        valorIva = 13; // IVA del 13%
    }
    else{
        valorIva = 0; //No se aplica IVA
    }

    //6.Obtener los valores Calculados
    const subtotal = precio * cantidad;
    const valorDescuento = subtotal * (descuento / 100);
    const precioConDescuento = subtotal - valorDescuento;

    const valorDeIva = subtotal * (valorIva/100);
    const PrecioConIva = subtotal - valorDeIva;

    const total = subtotal - valorDescuento + valorDeIva;

    //7. Mostrar los resultados al usuario

    document.getElementById("precioOriginal").textContent = "$" +subtotal.toFixed(2);
    document.getElementById("valorIva").textContent = "$" + valorDeIva.toFixed(2);
    document.getElementById("valorDescuento").textContent = "$" + valorDescuento.toFixed(2);
    document.getElementById("precioFinal").textContent = "$" + total.toFixed(2);

    //8. Retitar la clase "d-none" para mostrar el div de los resultados
    document.getElementById("resultado").classList.remove("d-none");
});