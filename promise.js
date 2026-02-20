function obtenernombre (){
    return new Promise((resolve, reject) => {
        resolve("mensaje");
    })
}
obtenernombre()
   .then(nombre => console.log(nombre))
   .catch(error => console.log(error));