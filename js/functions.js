// Esperar a que el DOM esté cargado para iniciar
document.addEventListener("DOMContentLoaded", () => {
    // Estas funciones ya las tenemos para generar el HTML
    generarCanvases("container-set1", 1, 8);
    generarCanvases("container-set2", 9, 16);
    generarCanvases("container-set3", 17, 24);

    // Esta es la función mágica que vamos a definir ahora
    dibujarTodasLasIlusiones();
});



function generarCanvases(containerId, inicio, fin) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = inicio; i <= fin; i++) {
        const card = document.createElement("div");
        card.className = "card";
        // Importante: El ID del canvas debe coincidir con el que busca el dibujo
        card.innerHTML = `
            <canvas id="canvas${i}" width="300" height="300"></canvas>
            <p>Ilusión ${i}</p>
        `;
        container.appendChild(card);
    }
}

// Función auxiliar para obtener el contexto de dibujo de un canvas por ID
function getCtx(id) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpiar antes de dibujar
    ctx.strokeStyle = "#000"; // Color de línea por defecto
    ctx.lineWidth = 1;        // Grosor por defecto
    return ctx;
}

// Función principal que llama a las funciones de dibujo específicas
function dibujarTodasLasIlusiones() {


    dibujarSet1();
    dibujarSet2();
    dibujarSet3();
     // Esta es la función que dibuja la ilusión de la imagen 4, pero la dejo aquí para que se ejecute al final
}

// --- SET 1: Ilusiones Geométricas Básicas (Referencia: image_4.png) ---
function dibujarSet1() {
    dibujarVerticales("canvas1");
    dibujarHorizontales("canvas2");
    dibujarCuadricula("canvas3");
    dibujarRelojArenaVertical("canvas4");
    dibujarDiagonales("canvas5");
    dibujarCurvaUnaEsquina("canvas6");
    dibujarCurvaCuatroEsquinas("canvas7");
    dibujarRelojArenaHorizontal("canvas8");
}

// --- SET 2: Patrones Complejos y Concresionismo (Referencia: image_5.png) ---
function dibujarSet2() {
    dibujarEstrellaArtedeCuerdas("canvas9");
    dibujarRombosConcentricos("canvas10");
    dibujarHiperboloideArteCuerdas("canvas11");
    dibujarPetalosArteCuerdas("canvas12");
    dibujarIlusionGeometrica("canvas13");
    dibujarCuadradosConcentricos("canvas14");
    dibujarTriangulosConcentricos("canvas15");
    dibujarCirculosConcentricos("canvas16");
}

// --- SET 3: Ilusiones Personales ---
// Aquí puedes programar tus propias 8 ilusiones
function dibujarSet3() {
    // 17. Rejilla Moiré (Esta es la tuya, no la toco)
    dibujarRejillaMoire("canvas17");

    // Estas son las que me pediste
    dibujarEstrella("canvas18");   // Estrella vibrante con efecto muaré
    dibujarRombos("canvas19");     // Patrón de rombos op-art

    // Y aquí tienes las 5 que me inventé para ti
    dibujarTunelInfinito("canvas20"); // Efecto de túnel en perspectiva
    dibujarOndasOpArt("canvas21");     // Patrón ondulado op-art
    dibujarEspiralArtedeCuerdas("canvas22"); // Espiral hecha con líneas rectas
    dibujarCubosImposibles("canvas23"); // Estructura cúbica geométrica
    dibujarVorticeArtedeCuerdas("canvas24"); // Efecto de vórtice circular

}

// =========================================================
// === IMPLEMENTACIÓN DE FUNCIONES DE DIBUJO ESPECÍFICAS ===
// =========================================================

const SIZE = 300; // Tamaño del canvas asumido

// --- SET 1 ---
function dibujarVerticales(id) {
    const ctx = getCtx(id); if (!ctx) return;
    dibujarVerticalesRaw(ctx);
}

function dibujarHorizontales(id) {
    const ctx = getCtx(id); if (!ctx) return;
    dibujarHorizontalesRaw(ctx);
}

function dibujarCuadricula(id) {
    const ctx = getCtx(id); // Obtenemos y limpiamos el contexto UNA sola vez
    if (!ctx) return;

    // Pasamos el objeto ctx, no el ID
    dibujarVerticalesRaw(ctx);
    dibujarHorizontalesRaw(ctx);
}

function dibujarVerticalesRaw(ctx) {
    const step = 10;
    for (let x = 0; x <= SIZE; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, SIZE);
        ctx.stroke();
    }
}

function dibujarHorizontalesRaw(ctx) {
    const step = 10;
    for (let y = 0; y <= SIZE; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(SIZE, y);
        ctx.stroke();
    }
}

function dibujarRelojArenaVertical(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= SIZE; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(SIZE - x, SIZE); ctx.stroke();
    }
}

function dibujarDiagonales(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 15;
    for (let x = -SIZE; x <= SIZE; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + SIZE, SIZE); ctx.stroke();
    }
}

// String Art: Curva en una esquina
function dibujarCurvaUnaEsquina(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= SIZE; i += step) {
        // Une eje X con eje Y de forma inversa para crear la curva
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(SIZE, i); ctx.stroke();
    }
}

function dibujarCurvaCuatroEsquinas(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10; // Puedes bajarlo a 8 para más densidad
    ctx.lineWidth = 0.5;

    for (let i = 0; i <= SIZE; i += step) {
        // Curva Superior Izquierda (Une borde superior con borde izquierdo)
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(0, SIZE - i);
        ctx.stroke();

        // Curva Superior Derecha (Une borde superior con borde derecho)
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(SIZE, i);
        ctx.stroke();

        // Curva Inferior Izquierda (Une borde inferior con borde izquierdo)
        ctx.beginPath();
        ctx.moveTo(i, SIZE);
        ctx.lineTo(0, i);
        ctx.stroke();

        // Curva Inferior Derecha (Une borde inferior con borde derecho)
        ctx.beginPath();
        ctx.moveTo(i, SIZE);
        ctx.lineTo(SIZE, SIZE - i);
        ctx.stroke();
    }
}

function dibujarRelojArenaHorizontal(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    ctx.lineWidth = 0.5;
    for (let y = 0; y <= SIZE; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SIZE, SIZE - y); ctx.stroke();
    }
}

// --- SET 2 ---
// 1. Estrella (Cruces que forman puntas hacia el centro)
function dibujarEstrellaArtedeCuerdas(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    const m = SIZE / 2;
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= m; i += step) {
        // Superior izquierda
        ctx.beginPath(); ctx.moveTo(m, i); ctx.lineTo(m - i, m); ctx.stroke();
        // Superior derecha
        ctx.beginPath(); ctx.moveTo(m, i); ctx.lineTo(m + i, m); ctx.stroke();
        // Inferior izquierda
        ctx.beginPath(); ctx.moveTo(m, SIZE - i); ctx.lineTo(m - i, m); ctx.stroke();
        // Inferior derecha
        ctx.beginPath(); ctx.moveTo(m, SIZE - i); ctx.lineTo(m + i, m); ctx.stroke();
    }
}

// 2. Rombos Concéntricos (Diamantes uno dentro de otro)
function dibujarRombosConcentricos(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    const m = SIZE / 2;
    for (let i = 0; i <= m; i += step) {
        ctx.beginPath();
        ctx.moveTo(m, i);               // Arriba
        ctx.lineTo(SIZE - i, m);        // Derecha
        ctx.lineTo(m, SIZE - i);        // Abajo
        ctx.lineTo(i, m);               // Izquierda
        ctx.closePath();
        ctx.stroke();
    }
}

// 3. Hiperboloide (Forma de X con curvas hacia el centro de los bordes)
// Basado en image_9fea03.png
function dibujarHiperboloideArteCuerdas(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    const m = SIZE / 2;
    ctx.lineWidth = 0.5;

    for (let i = 0; i <= m; i += step) {
        // Lado Izquierdo (forma el "pico" que apunta al centro)
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(i, m); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, SIZE - i); ctx.lineTo(i, m); ctx.stroke();

        // Lado Derecho
        ctx.beginPath(); ctx.moveTo(SIZE, i); ctx.lineTo(SIZE - i, m); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(SIZE, SIZE - i); ctx.lineTo(SIZE - i, m); ctx.stroke();

        // Lado Superior
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(m, i); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(SIZE - i, 0); ctx.lineTo(m, i); ctx.stroke();

        // Lado Inferior
        ctx.beginPath(); ctx.moveTo(i, SIZE); ctx.lineTo(m, SIZE - i); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(SIZE - i, SIZE); ctx.lineTo(m, SIZE - i); ctx.stroke();
    }
}

// 4. Pétalos (4 hojas que se encuentran en el centro exacto)
function dibujarPetalosArteCuerdas(id) {
    const ctx = getCtx(id); if (!ctx) return;

    const step = 5;
    const s = SIZE;

    ctx.lineWidth = 0.5;

    for (let i = 0; i <= s; i += step) {

        // Familia 1
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(s, s - i);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(s - i, s);
        ctx.stroke();

        // Familia 2 (invertida)
        ctx.beginPath();
        ctx.moveTo(s - i, 0);
        ctx.lineTo(0, s - i);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(s, i);
        ctx.lineTo(i, s);
        ctx.stroke();
    }
}

// 5. Estrella de 4 puntas (Curvas hacia el centro)
// Basado en image_9fd702.png
function dibujarTrianguloArteCuerdas(id) {
       const ctx = getCtx(id); if (!ctx) return;

    const step = 5;
    const s = SIZE;

    ctx.lineWidth = 0.5;

    const topX = s / 2;

    for (let i = 0; i <= s; i += step) {

        // Lado izquierdo → base
        ctx.beginPath();
        ctx.moveTo(topX - i / 2, i);
        ctx.lineTo(i, s);
        ctx.stroke();

        // Lado derecho → base
        ctx.beginPath();
        ctx.moveTo(topX + i / 2, i);
        ctx.lineTo(s - i, s);
        ctx.stroke();

        // Base → lados (curva superior)
        ctx.beginPath();
        ctx.moveTo(i, s);
        ctx.lineTo(topX + i / 2, i);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(s - i, s);
        ctx.lineTo(topX - i / 2, i);
        ctx.stroke();
    }
}

// 6. Cuadrados Concéntricos
function dibujarCuadradosConcentricos(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 10;
    for (let i = 0; i <= SIZE / 2; i += step) {
        ctx.strokeRect(i, i, SIZE - 2 * i, SIZE - 2 * i);
    }
}

// 7. Triángulos Concéntricos
function dibujarTriangulosConcentricos(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 15;
    for (let i = 0; i < SIZE / 2; i += step) {
        ctx.beginPath();
        ctx.moveTo(SIZE / 2, i);                // Punta arriba
        ctx.lineTo(i, SIZE - i);                // Esquina abajo izq
        ctx.lineTo(SIZE - i, SIZE - i);         // Esquina abajo der
        ctx.closePath();
        ctx.stroke();
    }
}

// 8. Círculos Concéntricos
function dibujarCirculosConcentricos(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 8;
    const m = SIZE / 2;
    for (let r = 0; r <= m; r += step) {
        ctx.beginPath();
        ctx.arc(m, m, r, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// SET 3
// 1. Rejilla Moiré (Dos rejillas circulares que se superponen y crean un efecto de interferencia)
function dibujarRejillaMoire(id) {
    const ctx17 = getCtx("canvas17");
    if (ctx17) {
        ctx17.lineWidth = 0.5;
        for (let i = 0; i < 300; i += 5) {
            ctx17.beginPath();
            ctx17.arc(140, 150, i, 0, Math.PI * 2);
            ctx17.stroke();
            ctx17.beginPath();
            ctx17.arc(160, 150, i, 0, Math.PI * 2);
            ctx17.stroke();
        }
    }
}

// --- 18. Estrella vibrante (como la de la imagen 18) ---
// Utiliza líneas que nacen del centro para crear un efecto muaré y vibratorio
function dibujarEstrella(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 8; // Paso más pequeño para más densidad y vibración
    const m = SIZE / 2;
    ctx.lineWidth = 0.5;

    for (let i = 0; i <= m; i += step) {
        // Superior Izquierda
        ctx.beginPath(); ctx.moveTo(m, i); ctx.lineTo(m - i, m); ctx.stroke();
        // Superior Derecha
        ctx.beginPath(); ctx.moveTo(m, i); ctx.lineTo(m + i, m); ctx.stroke();
        // Inferior Izquierda
        ctx.beginPath(); ctx.moveTo(m, SIZE - i); ctx.lineTo(m - i, m); ctx.stroke();
        // Inferior Derecha
        ctx.beginPath(); ctx.moveTo(m, SIZE - i); ctx.lineTo(m + i, m); ctx.stroke();
        
        // --- EFECTO MUARÉ ADICIONAL ---
        // Dibujamos el mismo patrón pero ligeramente desplazado para vibración
        ctx.beginPath();
        ctx.strokeStyle = "rgba(0,0,0,0.5)"; // Color tenue
        ctx.moveTo(m + 2, i + 2); ctx.lineTo(m - i + 2, m + 2); ctx.stroke();
        ctx.moveTo(m - 2, i + 2); ctx.lineTo(m + i - 2, m + 2); ctx.stroke();
        ctx.strokeStyle = "#000"; // Reset a negro
    }
}

// --- 19. Patrón de Rombos Op-Art (como la de la imagen 19) ---
// Un patrón geométrico repetitivo que crea sensación de profundidad
function dibujarRombos(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const cols = 5; // Número de rombos por columna
    const rows = 5; // Número de rombos por fila
    const w = SIZE / cols;
    const h = SIZE / rows;
    
    ctx.lineWidth = 1;

    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
            const centerX = (i + 0.5) * w;
            const centerY = (j + 0.5) * h;

            // Dibujar el rombo básico
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - h/2);    // Arriba
            ctx.lineTo(centerX + w/2, centerY);    // Derecha
            ctx.lineTo(centerX, centerY + h/2);    // Abajo
            ctx.lineTo(centerX - w/2, centerY);    // Izquierda
            ctx.closePath();
            
            // Alternar el relleno para el efecto Op-Art
            if ((i + j) % 2 === 0) {
                ctx.fillStyle = "#fff";
            } else {
                ctx.fillStyle = "#000";
            }
            ctx.fill();
            ctx.stroke();
        }
    }
}

// ========================================================
// === TUS 5 ILUSIONES INVENTADAS (20 a 24) ===
// ========================================================

// --- 20. Túnel Infinito con Perspectiva ---
// Crea la ilusión de un túnel profundo que se aleja
function dibujarTunelInfinito(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const m = SIZE / 2;
    const numLines = 20;
    
    // Líneas de perspectiva (rayos)
    for (let i = 0; i < numLines; i++) {
        const angle = (i / numLines) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(m, m);
        ctx.lineTo(m + Math.cos(angle) * SIZE, m + Math.sin(angle) * SIZE);
        ctx.stroke();
    }

    // Círculos concéntricos que se hacen más densos hacia el centro
    for (let r = 10; r < m; r *= 1.15) {
        ctx.beginPath();
        ctx.arc(m, m, r, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// --- 21. Patrón Ondulado Op-Art ---
// Genera una sensación de movimiento y ondas en la rejilla
function dibujarOndasOpArt(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const step = 20;
    
    for (let x = 0; x <= SIZE; x += step) {
        for (let y = 0; y <= SIZE; y += step) {
            // Un pequeño círculo o cuadrado desplazado sutilmente
            const freq = 0.05;
            const amp = 8;
            const waveX = Math.sin(y * freq) * amp;
            const waveY = Math.cos(x * freq) * amp;

            ctx.strokeRect(x + waveX - step/4, y + waveY - step/4, step/2, step/2);
        }
    }
}

// --- 22. Espiral "Arte de Cuerdas" ---
// Una espiral fluida creada exclusivamente con líneas rectas
function dibujarEspiralArtedeCuerdas(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const m = SIZE / 2;
    const step = 5; // Muy denso
    const loops = 4;
    
    ctx.lineWidth = 0.5;
    
    for (let i = 0; i < step * loops; i++) {
        const angleStart = (i / step) * Math.PI * 2;
        const angleEnd = angleStart + (Math.PI / 2); // Un cuarto de vuelta

        const r1 = (i / (step * loops)) * m;
        const r2 = ((i + 1) / (step * loops)) * m;

        ctx.beginPath();
        ctx.moveTo(m + Math.cos(angleStart) * r1, m + Math.sin(angleStart) * r1);
        ctx.lineTo(m + Math.cos(angleEnd) * r2, m + Math.sin(angleEnd) * r2);
        ctx.stroke();
    }
}

// --- 23. Cubos Imposibles / Malla Cuboide ---
// Crea una estructura isométrica que engaña al ojo con la profundidad
function dibujarCubosImposibles(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const num = 10;
    const step = SIZE / num;
    ctx.lineWidth = 0.5;

    // Líneas isométricas principales
    for (let i = 0; i <= num; i++) {
        const offset = i * step;
        ctx.beginPath();
        // Líneas a 30 grados
        ctx.moveTo(offset, 0); ctx.lineTo(SIZE, SIZE - offset); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, offset); ctx.lineTo(SIZE - offset, SIZE); ctx.stroke();
        // Líneas a 150 grados
        ctx.beginPath();
        ctx.moveTo(SIZE - offset, 0); ctx.lineTo(0, SIZE - offset); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(SIZE, offset); ctx.lineTo(offset, SIZE); ctx.stroke();
    }

    // Líneas verticales para "cerrar" los cubos
    for (let x = 0; x <= SIZE; x += step * 2) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x, SIZE); ctx.stroke();
    }
}

// --- 24. Vórtice Circular "Arte de Cuerdas" ---
// Un efecto de remolino circular creado exclusivamente con líneas rectas
function dibujarVorticeArtedeCuerdas(id) {
    const ctx = getCtx(id); if (!ctx) return;
    const m = SIZE / 2;
    const numPoints = 60;
    const skipPoints = 20; // Cuántos puntos saltarse para crear el efecto

    ctx.lineWidth = 0.5;

    for (let i = 0; i < numPoints; i++) {
        const angle1 = (i / numPoints) * Math.PI * 2;
        const angle2 = ((i + skipPoints) / numPoints) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(m + Math.cos(angle1) * m, m + Math.sin(angle1) * m);
        ctx.lineTo(m + Math.cos(angle2) * m, m + Math.sin(angle2) * m);
        ctx.stroke();
    }
}

function dibujarIlusionGeometrica(id) {
    const ctx = getCtx(id); 
    if (!ctx) return;

    const size = SIZE;       // Tamaño del canvas (300 en tu código)
    const pasos = 30;        // Número de líneas por lado
    const intervalo = size / pasos;

    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;

    for (let i = 0; i <= pasos; i++) {
        let pos = i * intervalo;

        // Cuadrante Superior Izquierdo
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(0, 150 - pos);
        ctx.stroke();

        // Cuadrante Superior Derecho
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(size, pos);
        ctx.stroke();

        
    }
}


