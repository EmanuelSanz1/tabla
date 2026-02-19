console.log("conectado:");

const listapersonas= [];

function mostrarlista(){
    console.log(listapersonas);
}

var persona;
function guardarDatos(){
    let Nombredata= document.getElementById('Nombre:').value;
    let edadData= document.getElementById('Edad:').value;
    let colordata= document.getElementById('Color').value;
    let textodata= document.getElementById('texto').value;
    persona={
    Nombre: Nombredata,
    Edad: edadData,
    Color: colordata,
    texto: textodata,
  }
listapersonas.push(persona);
mostrar();

}
function mostrar(){
    console.log(persona);
  }

  function insertarTabla(){

    let tabla='<table class="table table-striped">';
    tabla = tabla +'<tr> <th>1.Nombre</th> <th>2.Edad</th> <th>3.Color</th> <th>4.Texto</th> </tr>';
    listapersonas.forEach(ob => {
      tabla = tabla + '<tr>';
      tabla = tabla + '<td>' +ob.Nombre+ '</td>';
      tabla = tabla + '<td>' +ob.Edad+ '</td>';
      tabla= tabla + '<td>' +ob.Color+ '</td>';
      tabla= tabla + '<td>' +ob.texto+ '</td>';
      tabla = tabla + '</tr>';
        
    });


    tabla = tabla +'</table>';

  document.getElementById('lista').innerHTML=tabla;
}