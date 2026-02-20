function login(usuario, callback) {
  setTimeout(() => {
    console.log("Usuario autenticado");
    callback(null, { id: 1, nombre: usuario });
  }, 500);
}

function obtenerPerfil(userId, callback) {
  setTimeout(() => {
    console.log("Perfil obtenido");
    callback(null, { userId, rol: "admin" });
  }, 500);
}

function obtenerPermisos(rol, callback) {
  setTimeout(() => {
    console.log("Permisos obtenidos");
    callback(null, ["leer", "escribir", "borrar"]);
  }, 500);
}


login("Juan", function(err, usuario) {
  if (err) return console.error("Error en login");

  obtenerPerfil(usuario.id, function(err, perfil) {
    if (err) return console.error("Error obteniendo perfil");

    obtenerPermisos(perfil.rol, function(err, permisos) {
      if (err) return console.error("Error obteniendo permisos");

      console.log("Permisos finales:", permisos);
    });
  });
});