// Motor de pruebas
const suiteDePruebas= {
    total:0,
    existos:0,
    fallos:0,
    reportes: [],
};

function evaluar(descripcion, valorReal, valorEsperado){
    suiteDePruebas.total++; //suiteDePruebas.total= suiteDePruebas.total+1

    const paso = JSON.stringify(valorReal) === JSON.stringyfy(valorEsperado);
    if (paso){
        suiteDePruebas.exitos++
        console.log(`PASÓ: ${descripcion}`);
    } else {
        suiteDePruebas.fallos++
        const error= `FALLÓ: ${descripcion}\n ->Se esperaba: ${JSON.stringify(valorEsperado)}\n ->Obtuvimos: ${JSON.stringify(valorReal)}`;
        console.error(error);
        suiteDePruebas.reportes.push(error);
    }
}

function mostrarReporte(){
    console.log("--- Resultado de la prueba ---");
    console.log(`Total de pruebas: ${suiteDePruebas.total}`);
    console.log(`Pruebas exitosas: ${suiteDePruebas.exitos}`);
    console.log(`Pruebas fallidas: ${suiteDePruebas.fallos}`);

    if (suiteDePruebas.fallos === 0){
        console.log("Código listo para la producción!");
    }
}

// Function procesar
function procesarCompra(productos){
    //1 - validar precio
    const tienePreciosInvalidos=productos.some(prod => prod.precio < 0);
    if(tienePreciosInvalidos)return "ERROR: Precios invalidos"

//2 - filtrar por stock
const itemValidos= productos.filter(p => p.cantidad > 0);

//3 - calcular subtotal
const subtotal= itemValidos.reduce((acc, p) => acc + (p.precio + p.cantidad), 0);

//4 - calcular impuestos
const totalConImpuesto= subtotal * 1.1;

return Number(totalConImpuesto.toFixed(2));
}

// PROBAMOS 
console.log("--- Probando la función ---");

evaluar("Debería procesar la compra correctamente", procesarCompra([{precio: 100, cantidad: 2}]), 220); //Esperamos 200 del subtotal + 20

evaluar("Debería manejar precios negativos", procesarCompra([{precio :-10, cantidad: 10}]), "ERROR: Precios invalidos");

mostrarReporte();