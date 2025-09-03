const contenido = document.getElementById("contenido");

let historial = [];

let operacionesUnicas = new Set();

const simbolos = new Map([
  ["sumar", "+"],
  ["restar", "-"],
  ["multiplicar", "*"],
  ["dividir", "÷"]
]);

document.querySelectorAll("nav button").forEach(boton => {
  boton.addEventListener("click", () => {
    mostrarSeccion(boton.dataset.section);
  });
});

function mostrarSeccion(seccion) {
  switch (seccion) {
    case "calculadora":
      renderCalculadora();
      break;
    case "historial":
      renderHistorial();
      break;
    default:
      contenido.innerHTML = "<p>Sección no encontrada</p>";
  }
}

function renderCalculadora() {
  contenido.innerHTML = "";

  const num1 = document.createElement("input");
  num1.type = "text";
  num1.placeholder = "Primer número";

  const num2 = document.createElement("input");
  num2.type = "text";
  num2.placeholder = "Segundo número";

  const botonesDiv = document.createElement("div");
  for (let [op, simbolo] of simbolos) {
    const btn = document.createElement("button");
    btn.textContent = simbolo;
    btn.dataset.op = op;
    botonesDiv.appendChild(btn);

    btn.addEventListener("click", () => {
      calcular(op, parseFloat(num1.value), parseFloat(num2.value));
    });
  }
const borrarBtn = document.createElement("button");
borrarBtn.type = "button";
borrarBtn.textContent = "Borrar";
borrarBtn.classList.add("btn-borrar");
borrarBtn.addEventListener("click", () => {
  num1.value = "";
  num2.value = "";
  resultado.textContent = "Resultado aquí...";
});
botonesDiv.appendChild(borrarBtn);



  const resultado = document.createElement("div");
  resultado.id = "resultado";
  resultado.textContent = "Resultado aquí...";

  // Añadir al contenedor
  contenido.append(num1, num2, botonesDiv, resultado);
}

function calcular(operacion, num1, num2) {
  const resultadoDiv = document.getElementById("resultado");
  let res;

  if (isNaN(num1) || isNaN(num2)) {
    resultadoDiv.textContent = "Ingresa números válidos";
    return;
  }

  switch (operacion) {
    case "sumar": res = num1 + num2; break;
    case "restar": res = num1 - num2; break;
    case "multiplicar": res = num1 * num2; break;
    case "dividir":
      if (num2 === 0) {
        resultadoDiv.textContent = "No se puede dividir entre 0";
        return;
      }
      res = num1 / num2;
      break;
  }

  resultadoDiv.textContent = res;

  historial.push(`${num1} ${simbolos.get(operacion)} ${num2} = ${res}`);
  operacionesUnicas.add(operacion);

  while (historial.length > 20) {
    historial.shift();
  }
}

function renderHistorial() {
  contenido.innerHTML = "<h2>Historial de Operaciones</h2>";

  if (historial.length === 0) {
    contenido.innerHTML += "<p>No hay operaciones aún</p>";
    return;
  }

  const lista = document.createElement("ul");

  for (let i = 0; i < historial.length; i++) {
    const li = document.createElement("li");
    li.textContent = historial[i];
    lista.appendChild(li);
  }

  contenido.appendChild(lista);

  const unicas = document.createElement("p");
  unicas.textContent =
    "Operaciones realizadas: " + Array.from(operacionesUnicas).join(", ");
  contenido.appendChild(unicas);
}


mostrarSeccion("calculadora");


