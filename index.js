//Pregunta 1: Edad y año en que nacio
const edadStr = prompt('Ingresa tu edad:');
const resultado1 = document.getElementById('resultado1');//esto hace que se vea el prompt vinculandose con la etiqueta html

if (edadStr === null) {  //Respuesta en caso le presione a "Cancelar"
  resultado1.innerHTML = '<strong>Se ha cancelado el proceso</strong>'; 
} else {
  const edad = Number(edadStr);
  if (!isNaN(edad)) {//Esto verifica que el valor ingresado sea un numero y no un string
    const yearNow = new Date().getFullYear();
    const anoNacimiento = yearNow - edad; //aca sacara el aproximado de en que año naciste

    if (edad >= 18) {
      resultado1.innerHTML = `<strong>Eres mayor de edad</strong><br>Año de nacimiento aproximado: ${anoNacimiento}`;
    } else {
      resultado1.innerHTML = `<strong>Eres menor de edad</strong><br>Año de nacimiento aproximado: ${anoNacimiento}`;
    }
  } else {
    resultado1.innerHTML = '<strong>Solo se pueden colocar números</strong>';
  }
}

//Pregunta 2: Día de la semana

const diaStr = prompt('Ingresa un número del 1 al 7:');
const resultado2 = document.getElementById('resultado2');

if (diaStr === null) {
  resultado2.innerHTML = '<strong>Se ha cancelado el proceso</strong>';
} else {
  const dia = Number(diaStr);
  if (!isNaN(dia)) {
    let mensaje;
    switch (dia) {
      case 1: mensaje = 'Día 1: Lunes'; break; //En cada uno se coloca el "break" para indicar que ahi acaba el case
      case 2: mensaje = 'Día 2: Martes'; break;
      case 3: mensaje = 'Día 3: Miércoles'; break;
      case 4: mensaje = 'Día 4: Jueves'; break;
      case 5: mensaje = 'Día 5: Viernes'; break;
      case 6: mensaje = 'Día 6: Sábado'; break;
      case 7: mensaje = 'Día 7: Domingo'; break;
      default: mensaje = 'Número inválido'; //En caso de colocar un dato que no este en un case arrojara eso
    }
    resultado2.innerHTML = '<strong>' + mensaje + '</strong>'; //Esto arroja el dia de la semana que corresponda segun el numero
  } else {
    resultado2.innerHTML = '<strong>Solo se pueden colocar números</strong>';
  }
}


// Pregunta 3: Color del texto
const colorStr = prompt('Ingresa un color (rojo o azul):');
const texto = document.getElementById('texto');

if (colorStr === null) {
  texto.textContent = 'Se ha cancelado el proceso';
  texto.style.color = 'black'; //Color predeterminado en caso que el proceso se cancele sera negro
} else {
  const color = colorStr.toLowerCase(); //Esto convierte el texto si tiene mayusculas, en minusculas (ROJO, Rojo, RoJo etc... = rojo)
  if (color === 'rojo') {
    texto.textContent = 'TEXTO ROJO';
    texto.style.color = 'red';
  } else if (color === 'azul') {
    texto.textContent = 'TEXTO AZUL';
    texto.style.color = 'blue';
  } else {
    texto.textContent = 'Color no válido';
    texto.style.color = 'black';
  }
}


// Pregunta 4: Sistema de login
const usuario = prompt('Ingresa tu usuario:');
const contraseña = prompt('Ingresa tu contraseña:');
const resultado3 = document.getElementById('resultado3');

if (usuario === null || contraseña === null) {
  resultado3.innerHTML = '<strong>Se ha cancelado el proceso</strong>';
} else {
  if (usuario === 'admin' && contraseña === '1234') { //Esto es para que si o si tenga que colocar esos datos
    resultado3.innerHTML = `<strong style="color:green">Usuario: ${usuario} - Acceso concedido</strong>`; // aca es el resultado para cuando coloca los datos correctos
  } else {
    resultado3.innerHTML = `<strong style="color:red">Usuario: ${usuario} - Papi esa contraseña o usuario esta como incorrecto</strong>`; //Aca pa cuando este barro
  }
}

//todo esta bien melo profe pongame 5