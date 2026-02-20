function descargar(){
    const dato=false;
        
return new Promise((resolve, reject) => {
    if(dato){
        resolve("Descarga completa");
    }else{
        reject("Descarga fallida");
    }
})
}
async function ejecutar(){
    const respuesta =await descargar();
    console.log(respuesta);
}
descargar()
 .then(ejecutar => console.log(ejecutar))
 .catch (error => console.log(error));