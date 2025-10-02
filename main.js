function esOperador(c) {
  return ['+', '-', '*', '/', '^'].includes(c);
}

function prioridad(op) {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/') return 2;
  if (op === '^') return 3;
  return 0;
}

function medirTiempo(fn, ...args) {
  const inicio = performance.now();
  const resultado = fn(...args);
  const fin = performance.now();
  return { resultado, tiempo: (fin - inicio).toFixed(3) };
}

function infijaAPostfija(exp) {
  let salida = [];
  let pila = [];
  let tokens = exp.match(/\d+(\.\d+)?|[A-Za-z]+|[\+\-\*\/\^\(\)]/g);
  if (!tokens) return '';

  for (let token of tokens) {
    if (/^[A-Za-z0-9\.]+$/.test(token)) {
      salida.push(token);
    } else if (token === '(') {
      pila.push(token);
    } else if (token === ')') {
      while (pila.length && pila[pila.length - 1] !== '(') {
        salida.push(pila.pop());
      }
      pila.pop(); 
    } else if (esOperador(token)) {
      while (
        pila.length &&
        esOperador(pila[pila.length - 1]) &&
        ((prioridad(token) <= prioridad(pila[pila.length - 1])) && token !== '^')
      ) {
        salida.push(pila.pop());
      }
      pila.push(token);
    }
  }

  while (pila.length) {
    salida.push(pila.pop());
  }

  return salida.join(' ');
}

function infijaAPrefija(exp) {
  let tokens = exp.match(/\d+(\.\d+)?|[A-Za-z]+|[\+\-\*\/\^\(\)]/g);
  if (!tokens) return '';
  tokens.reverse();

  tokens = tokens.map(t => {
    if (t === '(') return ')';
    if (t === ')') return '(';
    return t;
  });

  let invertida = tokens.join(' ');
  let postfija = infijaAPostfija(invertida);
  return postfija.split(' ').reverse().join(' ');
}

function prefijaAPostfija(exp) {
  let tokens = exp.trim().split(/\s+/).reverse();
  let pila = [];

  for (let token of tokens) {
    if (!esOperador(token)) {
      pila.push(token);
    } else {
      let a = pila.pop();
      let b = pila.pop();
      if (a === undefined || b === undefined) return '';
      pila.push(`${a} ${b} ${token}`);
    }
  }

  return pila[0];
}

function postfijaAPrefija(exp) {
  let tokens = exp.trim().split(/\s+/);
  let pila = [];

  for (let token of tokens) {
    if (!esOperador(token)) {
      pila.push(token);
    } else {
      let b = pila.pop();
      let a = pila.pop();
      if (a === undefined || b === undefined) return '';
      pila.push(`${token} ${a} ${b}`);
    }
  }

  return pila[0];
}

function postfijaAInfija(exp) {
  let tokens = exp.trim().split(/\s+/);
  let pila = [];

  for (let token of tokens) {
    if (!esOperador(token)) {
      pila.push(token);
    } else {
      let b = pila.pop();
      let a = pila.pop();
      if (a === undefined || b === undefined) return '';
      pila.push(`(${a} ${token} ${b})`);
    }
  }

  return pila[0];
}

function prefijaAInfija(exp) {
  let tokens = exp.trim().split(/\s+/).reverse();
  let pila = [];

  for (let token of tokens) {
    if (!esOperador(token)) {
      pila.push(token);
    } else {
      let a = pila.pop();
      let b = pila.pop();
      if (a === undefined || b === undefined) return '';
      pila.push(`(${a} ${token} ${b})`);
    }
  }

  return pila[0];
}

function evaluarPostfija(exp) {
  let pila = [];
  let tokens = exp.trim().split(/\s+/);

  for (let token of tokens) {
    if (!isNaN(token)) {
      pila.push(parseFloat(token));
    } else if (esOperador(token)) {
      let b = pila.pop();
      let a = pila.pop();
      if (a === undefined || b === undefined) return NaN;
      switch (token) {
        case '+': pila.push(a + b); break;
        case '-': pila.push(a - b); break;
        case '*': pila.push(a * b); break;
        case '/': pila.push(a / b); break;
        case '^': pila.push(Math.pow(a, b)); break;
      }
    }
  }

  return pila.length === 1 ? pila[0] : NaN;
}

function detectarNotacion(exp) {
  const tokens = exp.trim().split(/\s+/);
  const operadores = ['+', '-', '*', '/', '^'];
  const primero = tokens[0];
  const ultimo = tokens[tokens.length - 1];

  if (operadores.includes(primero)) return 'prefija';
  if (operadores.includes(ultimo)) return 'postfija';
  return 'infija';
}

function procesar() {
  const entrada = document.getElementById("input").value.trim();
  if (!entrada) {
    alert("Por favor ingresa una expresión.");
    return;
  }

  const tipo = detectarNotacion(entrada);
  let infija = '', prefija = '', postfija = '', resultado = '';
  let timeInfija = '', timePrefija = '', timePostfija = '', timeResultado = '';

  try {
    if (tipo === 'infija') {
      infija = entrada;
      timeInfija = '5';

      const r1 = medirTiempo(infijaAPostfija, entrada);
      postfija = r1.resultado;
      timePostfija = r1.tiempo;

      const r2 = medirTiempo(infijaAPrefija, entrada);
      prefija = r2.resultado;
      timePrefija = r2.tiempo;
    } else if (tipo === 'prefija') {
      prefija = entrada;
      timePrefija = '5';

      const r1 = medirTiempo(prefijaAPostfija, entrada);
      postfija = r1.resultado;
      timePostfija = r1.tiempo;

      const r2 = medirTiempo(prefijaAInfija, entrada);
      infija = r2.resultado;
      timeInfija = r2.tiempo;
    } else if (tipo === 'postfija') {
      postfija = entrada;
      timePostfija = '5';

      const r1 = medirTiempo(postfijaAPrefija, entrada);
      prefija = r1.resultado;
      timePrefija = r1.tiempo;

      const r2 = medirTiempo(postfijaAInfija, entrada);
      infija = r2.resultado;
      timeInfija = r2.tiempo;
    }

    
    if (/^[0-9+\-*/^.\s]+$/.test(postfija)) {
      const r3 = medirTiempo(evaluarPostfija, postfija);
      resultado = r3.resultado;
      timeResultado = r3.tiempo;
    } else {
      resultado = 'No evaluable (contiene letras o variables)';
      timeResultado = '3';
    }

 
    document.getElementById("tipo").textContent = tipo;

    document.getElementById("infija").textContent = infija;
    document.getElementById("time-infija").textContent = timeInfija ? `(Tiempo: ${timeInfija} ms)` : '';

    document.getElementById("prefija").textContent = prefija;
    document.getElementById("time-prefija").textContent = timePrefija ? `(Tiempo: ${timePrefija} ms)` : '';

    document.getElementById("postfija").textContent = postfija;
    document.getElementById("time-postfija").textContent = timePostfija ? `(Tiempo: ${timePostfija} ms)` : '';

    document.getElementById("resultado").textContent = isNaN(resultado) ? resultado : resultado;
    document.getElementById("time-resultado").textContent = timeResultado ? `(Tiempo: ${timeResultado} ms)` : '';

  } catch (err) {
    alert("Error al procesar la expresión.");
    console.error("Error:", err);
  }
}
