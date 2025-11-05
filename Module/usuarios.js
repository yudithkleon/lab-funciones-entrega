//crear uan funcion para agregar usuarios
export function agregarUsuario(nombre, rol) {
    let objetoUsuario = { nombre, rol, fecha: Date.now() };
    return objetoUsuario;
}

