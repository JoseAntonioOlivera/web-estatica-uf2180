const datos = [
    "El paparajote es una hoja de limonero rebozada.",
    "La Catedral de Murcia tiene la segunda torre más alta de España.",
    "El río Segura cruza la ciudad y es el alma de la huerta murciana.",
    "El pastel de carne murciano tiene una receta que data de la época medieval.",
    "Murcia tiene más de 300 días de sol al año."
];

const boton = document.getElementById('btnDato');
const display = document.getElementById('txtDato');

boton.addEventListener('click', () => {
    const indice = Math.floor(Math.random() * datos.length);
    display.textContent = datos[indice];
});

const formulario = document.getElementById('formMurciano');
const resultado = document.getElementById('resultadoMurciano');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const valorHoja = parseInt(document.getElementById('hoja').value);
    const valorCaña = parseInt(document.getElementById('caña').value);
    
    let porcentaje = (valorHoja + valorCaña) * 50;
    
    if (valorHoja === 0 && valorCaña === 0) {
        resultado.textContent = `0% - No eres de Murcia.`;
    } else if (porcentaje === 100) {
        resultado.textContent = `100% - ¡Acho, eres un murciano de pura cepa!`;
    } else {
        resultado.textContent = `${porcentaje}% - Vas por buen camino, zagalico.`;
    }
});

