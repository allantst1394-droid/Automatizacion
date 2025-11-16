const { convert_number } = require("../src/ConvertRomanos_Arabidos");



test('debería convertir el número romano "III" a "3"', () => {
  expect(convert_number("III")).toBe("3");
});

test('debería convertir el número romano "XX" a "20"', () => {
  expect(convert_number("XX")).toBe("20");
});


test('debería convertir el número romano "I" a "1"', () => {
  expect(convert_number("I")).toBe("1");
});

test('debería convertir el número romano "II" a "2"', () => {
  expect(convert_number("II")).toBe("2");
});

test('El numero romano "X" no se puede convertir a "3"', () => {
  expect(convert_number("X")).toBe("3");
});

// El caso borde detectado podria ser el siguiente:  IM = 999
// Esto es una combinación ilegal. I (1) solo puede restar a V (5) o X (10), no a M (1000).

test('El numero romano "IM" no se puede convertir a "999" \n I (1) solo puede restar a V (5) o X (10), no a M (1000)', () => {
  expect(convert_number("IM")).toBe("999");
});

// Caso borde para detectar una regla invalida
test('El numero romano "VL" no se puede convertir a "45" \n V (5) no se puede restar a ningun otro numero romano', () => {
  expect(convert_number("VL")).toBe("45");
});
