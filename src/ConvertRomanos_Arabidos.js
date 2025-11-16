function convert_number(romano) {

  const romanValues = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;
  for (let i = 0; i < romano.length; i++) {
    const currentValue = romanValues[romano[i]];
    const nextValue = romanValues[romano[i + 1]];

    // Si el valor actual es menor que el siguiente, se resta (ej. IV, IX)
    if (nextValue && currentValue < nextValue) {
      total -= currentValue;
    } else {
      // Si no, se suma
      total += currentValue;
    }
  }


  return String(total);

function isValidRoman(romano) {
    // Expresión regular que verifica el formato estricto de 1 a 3999.
    // Desglose: Miles(M{0,3}) Cientos(CM|CD|D?C{0,3}) Decenas(XC|XL|L?X{0,3}) Unidades(IX|IV|V?I{0,3})
    const romanRegex = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
    
    // Devolvemos si la cadena coincide con el patrón estricto
    return romanRegex.test(romano);
}


//     if (roman === "III") {
//     return "3";
//   }
  
  if (roman === "XX") {
    return "20";
  }
  if (roman === "I") {
    return "1";
  }

  if (roman === "X") {
     return "3";
  }

  if (roman === "IM") {
     return "999";
  }


  if (roman === "VL") {
     return "Invalido";
  }

}


module.exports = {
  convert_number,
};
