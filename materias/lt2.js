/* =====================================================================
   MATERIA · Lenguajes Tecnológicos II
   Basado en los apuntes y TPs de la materia (sótano, máquinas de obra,
   estructuras de H°A° y Steel Framing).
   Mismo formato que pt1.js. Agregá preguntas siempre AL FINAL de cada unidad.
   ===================================================================== */
(function(){
const MATERIA = {
  id: 'lt2',
  nombre: 'Lenguajes Tecnológicos II',
  corto: 'LT II',
  ciclo: 'basico',
  anio: '2.º año',
  ic: 'plan',
  biblioTitulo: 'Apuntes de la materia'
};

const LABS = [];

const BIBLIO = [
  { cap: '01', titulo: 'Apunte N°1 · Etapas constructivas de un sótano', unidades: ['sot', 'comp'],
    temas: ['Revoque hidrófugo', 'Máquinas de obra: movimiento de suelos', 'Máquinas de obra: hormigonado', 'Platea de fundación', 'Sótanos y aislación hidrófuga', 'Patologías constructivas', 'Cómputo métrico de materiales y trabajos', 'Ejemplos numéricos de cómputo'] },
  { cap: '02', titulo: 'Apunte N°2 · Máquinas de obra y formas de hormigonado', unidades: ['maq'],
    temas: ['Máquinas para movimiento de suelos', 'Formas de producción y colocación del hormigón', 'Comparación rápida para elegir', 'Mini ejemplos para pensar como técnico'] },
  { cap: '03', titulo: 'Apunte III · Estructuras', unidades: ['flex', 'carg', 'mod'],
    temas: ['Flexión y momento flector', 'Dimensionamiento y toma de decisiones', 'Sobrecargas y seguridad', 'Modulación y organización estructural'] },
  { cap: '04', titulo: 'Tema 3 · Estructuras de H°A°: elementos constructivos', unidades: ['flex', 'mod'],
    temas: ['Momento flector', 'Distribución de cargas', 'Losas unidireccionales y bidireccionales', 'Dimensionado', 'Modulación y alineación'] },
  { cap: '05', titulo: 'Apunte III · Introducción al Steel Framing', unidades: ['sf1', 'sf2'],
    temas: ['Construcción en seco', 'Perfiles PGC y PGU', 'Modulación de montantes', 'Componentes y capas del panel', 'Rigidización', 'Fijaciones y anclajes', 'Aberturas', 'Entrepisos y techos', 'Secuencia constructiva', 'Ventajas y desafíos'] }
];

const UNITS = [
  { id: 'sot', name: 'Sótanos y humedad', desc: 'Platea, revoque hidrófugo y patologías', ic: 'wall' },
  { id: 'comp', name: 'Cómputo métrico', desc: 'Volúmenes de excavación, platea, muros y losas', ic: 'ruler' },
  { id: 'maq', name: 'Máquinas de obra', desc: 'Movimiento de suelos y hormigonado', ic: 'truck' },
  { id: 'flex', name: 'Flexión y dimensionado', desc: 'Luces, momento flector y decisiones', ic: 'beam' },
  { id: 'carg', name: 'Cargas y seguridad', desc: 'Peso propio, sobrecargas y coeficientes', ic: 'bolt' },
  { id: 'mod', name: 'Losas y modulación', desc: 'Una o dos direcciones, grilla y alineación', ic: 'grid' },
  { id: 'sf1', name: 'Steel Framing: el sistema', desc: 'Construcción en seco, perfiles y capas', ic: 'frame' },
  { id: 'sf2', name: 'Steel Framing: paneles', desc: 'Rigidización, fijaciones, anclajes y aberturas', ic: 'window' }
];

const PREGUNTAS = [
  /* ---------- Sótanos y humedad ---------- */
  { u: 'sot', t: 'mc', q: '¿Qué es el revoque hidrófugo?', o: ['Una capa de mortero impermeable que evita la penetración de humedad', 'Un revoque fino decorativo para interiores', 'Una capa de yeso para nivelar paredes', 'Una pintura asfáltica para techos'], a: 0, e: 'Se compone de cemento, arena fina y aditivos hidrófugos, y bloquea la capilaridad.' },
  { u: 'sot', t: 'mc', q: '¿Qué espesor total se recomienda para el revoque hidrófugo?', o: ['Entre 1,5 y 2 cm', 'Entre 0,5 y 1 cm', 'Entre 4 y 5 cm', 'Unos 10 cm'], a: 0, e: 'Se aplica en 2 o 3 capas hasta llegar a 1,5 a 2 cm.' },
  { u: 'sot', t: 'mc', q: '¿En cuántas capas se aplica el revoque hidrófugo?', o: ['2 a 3 capas', 'Una sola capa gruesa', '5 a 6 capas', 'No lleva capas: se pinta'], a: 0, e: 'Se aplica en dos o tres capas de cemento, arena fina y aditivo impermeabilizante.' },
  { u: 'sot', t: 'mc', q: '¿Qué es una platea de fundación?', o: ['Una losa de hormigón armado de gran superficie que distribuye las cargas sobre el terreno', 'Un muro delgado que protege el hidrófugo', 'Una zanja perimetral de drenaje', 'Una viga ubicada sobre las aberturas'], a: 0, e: 'Distribuye las cargas de la construcción sobre el terreno.' },
  { u: 'sot', t: 'tf', q: 'La platea se usa en suelos de baja resistencia o cuando se necesita una base rígida y continua.', a: true, e: 'Por eso es común en sótanos y en suelos poco resistentes.' },
  { u: 'sot', t: 'mc', q: 'En una platea, ¿qué es la capa de limpieza?', o: ['Hormigón pobre que regulariza el terreno', 'La última mano de pintura', 'El lavado de las herramientas', 'Una membrana asfáltica'], a: 0, e: 'Es la base inicial de hormigón pobre que regulariza el terreno.' },
  { u: 'sot', t: 'mc', q: '¿Para qué sirven las juntas de dilatación en una platea?', o: ['Para controlar retracciones y movimientos', 'Para decorar la superficie', 'Para pasar caños', 'Para aumentar el peso'], a: 0, e: 'Permiten controlar retracciones y movimientos del hormigón.' },
  { u: 'sot', t: 'mc', q: '¿Qué función cumple el muro de panderete en un sótano?', o: ['Protege el revoque hidrófugo y ayuda a reducir filtraciones', 'Es el muro portante principal', 'Cierra el sótano por arriba', 'Distribuye las cargas al terreno'], a: 0, e: 'Es un tabique delgado exterior que resguarda el hidrófugo, sobre todo durante el relleno.' },
  { u: 'sot', t: 'mc', q: 'En el apunte, ¿de qué son los muros del sótano?', o: ['Ladrillo macizo de 0,30 m', 'Ladrillo hueco de 0,08 m', 'Placas de yeso', 'Perfiles de acero'], a: 0, e: 'Muros de ladrillo macizo de 0,30 m que contienen el terreno.' },
  { u: 'sot', t: 'tf', q: 'En un sótano, el revoque hidrófugo se aplica en la cara interior de los muros.', a: false, e: 'Se aplica en la cara exterior, la que está en contacto con el terreno.' },
  { u: 'sot', t: 'mc', q: '¿Qué hace la losa de cubierta de un sótano?', o: ['Lo cierra arriba y funciona como piso del nivel superior', 'Protege el hidrófugo', 'Drena el agua de la napa', 'Regulariza el terreno'], a: 0, e: 'Cierra el sótano y es el piso del nivel inmediato superior.' },
  { u: 'sot', t: 'mc', q: 'Si la napa está alta, ¿qué se recomienda agregar?', o: ['Un sistema de drenaje perimetral', 'Más capas de pintura', 'Un muro de panderete interior', 'Ladrillos huecos'], a: 0, e: 'Con napas altas se suma un drenaje perimetral a la aislación hidrófuga.' },
  { u: 'sot', t: 'ord', q: 'Ordená el esquema para analizar una patología.', o: ['Manifestación: ¿qué se observa?', 'Causa probable: ¿por qué pudo ocurrir?', 'Consecuencia: ¿qué problema genera?', 'Prevención o corrección'], e: 'No alcanza con nombrarla: manifestación, causa, consecuencia y prevención.' },
  { u: 'sot', t: 'mc', q: '¿Qué causa las eflorescencias?', o: ['Sales transportadas por la humedad', 'El exceso de acero', 'El viento', 'La falta de pintura'], a: 0, e: 'Se previenen evitando el ingreso de humedad y resolviendo la impermeabilización.' },
  { u: 'sot', t: 'mc', q: '¿Cuál es la causa de la humedad por capilaridad?', o: ['El ingreso de agua desde el terreno por materiales porosos', 'El agua de lluvia sobre el techo', 'La condensación de una ducha', 'Un caño roto en la losa'], a: 0, e: 'Se controla con una barrera hidrófuga continua y juntas bien resueltas.' },
  { u: 'sot', t: 'mc', q: '¿Qué puede causar fisuras en los muros de un sótano?', o: ['El empuje del terreno, movimientos o una ejecución deficiente', 'Un exceso de revoque hidrófugo', 'El color de los ladrillos', 'La falta de ventanas'], a: 0, e: 'Se previenen con un proyecto adecuado y control de ejecución.' },
  { u: 'sot', t: 'tf', q: 'El revoque hidrófugo puede dañarse durante el relleno; el muro de panderete ayuda a protegerlo.', a: true, e: 'La protección exterior evita la degradación del hidrófugo.' },
  { u: 'sot', t: 'mc', q: '¿Qué estudia la patología de la construcción?', o: ['Las fallas, lesiones o deterioros de una obra, sus causas, consecuencias y prevención', 'Las enfermedades de los trabajadores', 'Solo el cálculo de estructuras', 'El diseño de fachadas'], a: 0, e: 'En la materia también llamamos patología al problema constructivo observable.' },

  /* ---------- Cómputo métrico ---------- */
  { u: 'comp', t: 'mc', q: '¿Qué es el cómputo métrico?', o: ['Determinar las cantidades de obra necesarias para un proyecto', 'Calcular el sueldo de los obreros', 'Dibujar los planos de la obra', 'Elegir las máquinas'], a: 0, e: 'Permite cuantificar suelo a excavar, hormigón, mampostería, etc.' },
  { u: 'comp', t: 'mc', q: '¿En qué unidad se expresa un volumen?', o: ['m³', 'm²', 'm', 'kg'], a: 0, e: 'Volumen = largo × ancho × altura, en metros cúbicos.' },
  { u: 'comp', t: 'mc', q: '¿En qué unidad se expresa una superficie?', o: ['m²', 'm³', 'm', 'm/s'], a: 0, e: 'Superficie = largo × ancho, en metros cuadrados.' },
  { u: 'comp', t: 'mc', q: '¿Cuál es la fórmula de volumen para un elemento prismático?', o: ['V = largo × ancho × altura (o espesor)', 'V = largo + ancho + altura', 'V = largo × ancho', 'V = (largo × altura) / 2'], a: 0, e: 'Siempre con todas las medidas en metros.' },
  { u: 'comp', t: 'mc', q: '¿Cuánto son 20 cm en metros?', o: ['0,20 m', '2,0 m', '0,02 m', '20 m'], a: 0, e: '20 cm = 0,20 m. No mezcles centímetros y metros en la misma cuenta.' },
  { u: 'comp', t: 'num', q: '¿Cuánto son 15 cm expresados en metros?', a: 0.15, tol: 0.001, un: 'm', e: '15 cm = 0,15 m.' },
  { u: 'comp', t: 'tf', q: 'Se pueden mezclar centímetros y metros en una multiplicación si después se corrige el resultado.', a: false, e: 'Primero se unifican las unidades; para volumen, todo en metros.' },
  { u: 'comp', t: 'num', q: 'Calculá el volumen de excavación de un recinto de 2,50 m × 3,20 m × 1,80 m de profundidad.', a: 14.4, tol: 0.01, un: 'm³', e: 'V = 2,50 × 3,20 × 1,80 = 14,40 m³.' },
  { u: 'comp', t: 'num', q: 'Calculá el volumen de hormigón de una platea de 2,50 m × 3,20 m y 0,15 m de espesor.', a: 1.2, tol: 0.01, un: 'm³', e: 'V = 2,50 × 3,20 × 0,15 = 1,20 m³.' },
  { u: 'comp', t: 'num', q: 'Dos muros iguales miden 3,20 m × 2,40 m × 0,20 m cada uno. ¿Qué volumen suman?', a: 3.072, tol: 0.005, un: 'm³', e: 'Un muro: 1,536 m³. Por dos muros: 3,072 m³.' },
  { u: 'comp', t: 'num', q: 'Calculá el volumen de una losa de 2,50 m × 3,20 m y 0,12 m de espesor.', a: 0.96, tol: 0.005, un: 'm³', e: 'V = 2,50 × 3,20 × 0,12 = 0,96 m³.' },
  { u: 'comp', t: 'num', q: 'Una platea mide 4,00 m × 5,00 m y tiene 0,15 m de espesor. ¿Cuánto hormigón lleva?', a: 3, tol: 0.01, un: 'm³', e: 'V = 4,00 × 5,00 × 0,15 = 3,00 m³.' },
  { u: 'comp', t: 'ord', q: 'Ordená el procedimiento de cómputo.', o: ['Identificar el elemento', 'Unificar las unidades', 'Aplicar la fórmula', 'Multiplicar por la cantidad de elementos iguales', 'Escribir el resultado con su unidad'], e: 'Y al final, verificar que el resultado sea razonable.' },
  { u: 'comp', t: 'mc', q: '¿Cuál de estas NO es un error frecuente del cómputo?', o: ['Escribir la fórmula y la unidad', 'Confundir m² con m³', 'Olvidar la cantidad de elementos iguales', 'Redondear demasiado pronto'], a: 0, e: 'Escribir fórmula y unidad es justamente lo que hay que hacer.' },

  /* ---------- Máquinas de obra ---------- */
  { u: 'maq', t: 'mc', q: '¿Qué máquina es versátil y adecuada para pozos y zanjas?', o: ['Retroexcavadora', 'Camión mixer', 'Bomba con pluma', 'Hormigonera de obra'], a: 0, e: 'Combina pala cargadora y excavadora.' },
  { u: 'maq', t: 'mc', q: '¿Qué máquina conviene para excavaciones profundas y terrenos de difícil acceso?', o: ['Excavadora sobre orugas', 'Minicargadora', 'Pala cargadora frontal', 'Camión con canaleta'], a: 0, e: 'Las orugas mejoran la estabilidad. Necesita transporte especial entre obras.' },
  { u: 'maq', t: 'mc', q: '¿Para qué se usa la pala cargadora frontal?', o: ['Mover materiales sueltos, cargar camiones y formar acopios', 'Excavar a gran profundidad', 'Bombear hormigón en altura', 'Mezclar hormigón en el sitio'], a: 0, e: 'Tiene mucha capacidad por ciclo, pero no reemplaza a una excavadora para excavar profundo.' },
  { u: 'maq', t: 'mc', q: '¿Dónde conviene una minicargadora?', o: ['En obras urbanas y espacios reducidos', 'En grandes excavaciones', 'Para hormigonar un edificio alto', 'Para transportar 10 m³ de hormigón'], a: 0, e: 'Es muy maniobrable, pero mueve poco volumen por ciclo.' },
  { u: 'maq', t: 'tf', q: 'La capacidad del balde es igual a la productividad horaria de la máquina.', a: false, e: 'Productividad ≈ capacidad del balde × factor de llenado × ciclos por hora.' },
  { u: 'maq', t: 'num', q: 'Un balde de 1,0 m³ se llena en promedio al 85 % y hace 35 ciclos por hora. ¿Cuál es la productividad aproximada?', a: 29.75, tol: 0.1, un: 'm³/h', e: '1,0 × 0,85 × 35 ≈ 29,8 m³/h. Es una estimación teórica.' },
  { u: 'maq', t: 'num', q: 'Un sótano tiene 31,2 m³ para excavar con un balde de 0,48 m³. ¿Cuántos baldes llenos hacen falta como mínimo teórico?', a: 65, tol: 0.5, un: 'baldes', e: '31,2 / 0,48 = 65. En obra serán más, porque el balde no siempre se llena al 100 %.' },
  { u: 'maq', t: 'num', q: 'Hay que hormigonar 24 m³ con camiones mixer de 8 m³. ¿Cuántas cargas se necesitan idealmente?', a: 3, tol: 0, un: 'cargas', e: '24 / 8 = 3 cargas.' },
  { u: 'maq', t: 'mc', q: '¿Cuánto hormigón suele transportar un camión mixer por carga?', o: ['8 a 10 m³', 'Medio metro cúbico', '50 m³', '120 litros'], a: 0, e: 'Existen equipos menores y mayores, pero ese es el rango habitual.' },
  { u: 'maq', t: 'mc', q: 'El elemento a hormigonar está elevado o lejos del acceso del camión. ¿Qué sistema conviene?', o: ['Mixer con bomba y pluma', 'Mixer con canaleta', 'Hormigonera de obra', 'Minicargadora'], a: 0, e: 'La bomba da gran alcance y velocidad de colocación.' },
  { u: 'maq', t: 'mc', q: '¿Cuándo conviene la hormigonera de obra?', o: ['Para volúmenes pequeños, reparaciones o donde no llega el camión', 'Para un edificio de diez pisos', 'Para colar 200 m³ de corrido', 'Siempre, porque es la más rápida'], a: 0, e: 'Su productividad es menor y depende mucho de la dosificación y la mano de obra.' },
  { u: 'maq', t: 'tf', q: 'Para una platea de planta baja accesible desde la calle conviene siempre usar bomba.', a: false, e: 'Si el mixer se acerca y la canaleta alcanza, puede ser innecesario pagar el bombeo.' },
  { u: 'maq', t: 'tf', q: 'En Argentina "mixer" suele asociarse al camión, por eso conviene decir "hormigonera de obra" a la que mezcla en el sitio.', a: true, e: 'Así se evitan confusiones de terminología.' },
  { u: 'maq', t: 'mc', q: 'En una bomba de hormigón, ¿cómo se expresa su capacidad?', o: ['Como caudal de colocación, en m³/h', 'Como volumen del balde, en m³', 'Como peso operativo, en toneladas', 'Como capacidad del tambor, en litros'], a: 0, e: 'Capacidad no significa lo mismo en cada equipo.' },
  { u: 'maq', t: 'mc', q: '¿Cuál es la principal limitación de descargar con canaleta?', o: ['Su alcance es reducido', 'Es el sistema más caro', 'No sirve para hormigón elaborado', 'Necesita estabilizadores'], a: 0, e: 'No resuelve grandes alturas, fondos alejados ni accesos restringidos.' },
  { u: 'maq', t: 'mc', q: '¿Qué capacidad suele tener el tambor de una hormigonera de obra de carga manual?', o: ['Entre 120 y 460 litros', 'Entre 8 y 10 m³', 'Unos 2 m³', 'Unos 5 litros'], a: 0, e: 'Es decir, entre 0,12 y 0,46 m³ aproximadamente.' },

  /* ---------- Flexión y dimensionado ---------- */
  { u: 'flex', t: 'mc', q: 'Cuando una viga apoyada se flexiona, ¿cómo trabajan sus caras?', o: ['Arriba a compresión y abajo a tracción', 'Arriba a tracción y abajo a compresión', 'Toda la viga a tracción', 'Toda la viga a compresión'], a: 0, d: 'flexion', e: 'Por eso el acero se coloca principalmente en la zona inferior.' },
  { u: 'flex', t: 'mc', q: 'En una viga simplemente apoyada, ¿dónde va principalmente el acero?', o: ['En la zona inferior, que está traccionada', 'En la zona superior', 'Solo en los apoyos', 'En el centro de la sección'], a: 0, e: 'El acero absorbe las tracciones.' },
  { u: 'flex', t: 'tf', q: 'El hormigón resiste muy bien la tracción.', a: false, e: 'Resiste muy bien la compresión; la tracción la toma el acero.' },
  { u: 'flex', t: 'mc', q: '¿Qué es la luz estructural?', o: ['La distancia entre apoyos', 'La altura de la viga', 'La iluminación del ambiente', 'El espesor de la losa'], a: 0, e: 'Cuanto mayor es la luz, mayores son la flexión y la deformación.' },
  { u: 'flex', t: 'tf', q: 'Si aumenta la luz, aumentan la deformación, la flexión y el momento flector.', a: true, e: 'Por eso los grandes ambientes generan mayores esfuerzos.' },
  { u: 'flex', t: 'mc', q: '¿Qué representa el momento flector?', o: ['La tendencia de una carga a hacer doblar un elemento', 'El peso total del edificio', 'La cantidad de acero de una viga', 'El tiempo de fraguado'], a: 0, e: 'Mide la tendencia a flexionar un elemento.' },
  { u: 'flex', t: 'mc', q: '¿En qué unidad se mide el momento flector?', o: ['kN·m o tf·m', 'kg/m²', 'm³', 'm/s'], a: 0, e: 'Kilonewton-metro o tonelada fuerza-metro.' },
  { u: 'flex', t: 'tf', q: 'Una viga más alta resiste mejor la flexión y se deforma menos.', a: true, e: 'Por eso las vigas aumentan su altura cuando aumentan las luces.' },
  { u: 'flex', t: 'mc', q: 'Una viga está muy exigida. ¿Cuál NO es una solución válida?', o: ['Sacar el acero de la zona inferior', 'Aumentar su altura', 'Agregar un apoyo intermedio', 'Aumentar la cantidad de acero'], a: 0, e: 'Una estructura admite varias soluciones, pero quitar el acero traccionado la debilita.' },
  { u: 'flex', t: 'mc', q: 'Si se agrega una columna y se reduce la luz, ¿qué pasa?', o: ['Disminuyen el momento flector y la deformación', 'Aumenta el momento flector', 'La viga necesita más altura', 'No cambia nada'], a: 0, e: 'La estructura trabaja menos exigida.' },
  { u: 'flex', t: 'mc', q: '¿Qué significa dimensionar?', o: ['Determinar dimensiones, forma, acero, espesor y altura según las cargas', 'Dibujar la fachada', 'Comprar los materiales', 'Medir el terreno'], a: 0, e: 'Es interpretar esfuerzos y tomar decisiones estructurales coherentes.' },
  { u: 'flex', t: 'tf', q: 'Una estructura tiene una única solución posible.', a: false, e: 'Se puede aumentar altura, acero, apoyos o modificar el proyecto; cada opción cambia costo y construcción.' },
  { u: 'flex', t: 'mc', q: '¿Qué es el hormigón armado?', o: ['Hormigón con barras de acero', 'Hormigón con más cemento', 'Hormigón sin agua', 'Hormigón con ladrillos'], a: 0, e: 'El hormigón toma compresión y el acero, tracción.' },
  { u: 'flex', t: 'mc', q: '¿Qué es el esfuerzo de corte?', o: ['Una fuerza transversal al elemento', 'Una fuerza que estira el elemento', 'Una fuerza que acorta el elemento', 'Un giro alrededor del eje'], a: 0, d: 'corte', e: 'Compresión acorta, tracción estira, corte actúa transversalmente.' },
  { u: 'flex', t: 'ord', q: 'Ordená el proceso de dimensionado.', o: ['Predimensionado', 'Análisis de cargas', 'Cálculo de solicitaciones', 'Dimensionado de armaduras', 'Verificaciones', 'Dibujo en los planos'], e: 'Del predimensionado a la representación en planos.' },
  { u: 'flex', t: 'mc', q: 'En una viga simplemente apoyada con carga distribuida, ¿cuál es la fórmula del momento flector máximo?', o: ['M = q · L² / 8', 'M = q + L', 'M = q · L / 2', 'M = L² / q'], a: 0, e: 'q es la carga distribuida y L la luz entre apoyos.' },
  { u: 'flex', t: 'num', q: 'Una viga de 4 m de luz recibe una carga distribuida de 2 kN/m. Con M = q · L² / 8, ¿cuál es el momento flector?', a: 4, tol: 0.01, un: 'kN·m', e: 'M = 2 × 4² / 8 = 2 × 16 / 8 = 4 kN·m.' },
  { u: 'flex', t: 'num', q: 'Una viga de 6 m de luz recibe 3 kN/m. Con M = q · L² / 8, ¿cuál es el momento flector?', a: 13.5, tol: 0.01, un: 'kN·m', e: 'M = 3 × 36 / 8 = 13,5 kN·m.' },
  { u: 'flex', t: 'tf', q: 'Si la luz de una viga se duplica, el momento flector se cuadruplica.', a: true, e: 'En M = q · L² / 8 la luz está al cuadrado: 2² = 4.' },
  { u: 'flex', t: 'mc', q: '¿Cuál es la regla práctica para estimar la altura de una viga?', o: ['h = L / 10', 'h = L × 10', 'h = L / 2', 'h = L / 100'], a: 0, e: 'Es una regla aproximada de predimensionado.' },
  { u: 'flex', t: 'num', q: 'Una viga tiene 5 m de luz. Con la regla h = L / 10, ¿qué altura aproximada necesita?', a: 50, tol: 0.5, un: 'cm', e: 'h = 5 m / 10 = 0,50 m = 50 cm.' },
  { u: 'flex', t: 'num', q: 'Una viga tiene 4,20 m de luz. Con la regla h = L / 10, ¿qué altura aproximada necesita?', a: 42, tol: 0.5, un: 'cm', e: 'h = 4,20 m / 10 = 0,42 m = 42 cm.' },

  /* ---------- Cargas y seguridad ---------- */
  { u: 'carg', t: 'mc', q: '¿Qué son las sobrecargas?', o: ['Cargas variables producidas por el uso del edificio', 'El peso propio de la estructura', 'Las cargas de sismo', 'El peso de la fundación'], a: 0, e: 'Dependen de personas, muebles, equipamiento y uso del ambiente.' },
  { u: 'carg', t: 'mc', q: '¿Cuál de estos es peso propio?', o: ['Losas, vigas, columnas y muros', 'Las personas', 'Los muebles', 'El agua acumulada'], a: 0, e: 'El peso propio es el peso permanente de los elementos constructivos.' },
  { u: 'carg', t: 'mc', q: 'Según el apunte (CIRSOC 101), ¿qué sobrecarga corresponde a un balcón?', o: ['510 kg/m²', '203 kg/m²', '100 kg/m²', '1000 kg/m²'], a: 0, e: 'Un balcón puede acumular muchas personas a la vez.' },
  { u: 'carg', t: 'mc', q: 'Según el apunte (CIRSOC 101), ¿qué sobrecarga corresponde a un dormitorio?', o: ['203 kg/m²', '510 kg/m²', '50 kg/m²', '800 kg/m²'], a: 0, e: 'Dormitorios, cocinas y baños: 203 kg/m².' },
  { u: 'carg', t: 'mc', q: '¿Por qué un balcón tiene más sobrecarga que un dormitorio?', o: ['Porque puede acumular muchas personas al mismo tiempo', 'Porque está al aire libre', 'Porque es más chico', 'Porque no tiene muebles'], a: 0, e: 'Cada uso genera distintas exigencias.' },
  { u: 'carg', t: 'num', q: 'Un dormitorio de 3 m × 4 m tiene una sobrecarga de 203 kg/m². ¿Cuál es la carga total?', a: 2436, tol: 1, un: 'kg', e: 'Carga = sobrecarga × superficie = 203 × 12 = 2436 kg.' },
  { u: 'carg', t: 'num', q: 'Un balcón de 1,20 m × 3,00 m tiene una sobrecarga de 510 kg/m². ¿Cuál es la carga total?', a: 1836, tol: 1, un: 'kg', e: '510 × 3,6 m² = 1836 kg.' },
  { u: 'carg', t: 'mc', q: '¿Qué coeficiente de seguridad se usa de modo pedagógico en el apunte?', o: ['1,4', '0,5', '1,0', '10'], a: 0, e: 'Las estructuras se calculan para resistir más carga de la que normalmente recibirán.' },
  { u: 'carg', t: 'num', q: 'Una carga de 2000 kg con un coeficiente de seguridad de 1,4. ¿Para cuánto se calcula?', a: 2800, tol: 1, un: 'kg', e: 'Resistencia ≥ solicitación × coeficiente: 2000 × 1,4 = 2800 kg.' },
  { u: 'carg', t: 'mc', q: 'El viento y el sismo son cargas…', o: ['Accidentales', 'Permanentes', 'Variables por uso', 'De peso propio'], a: 0, e: 'También el impacto y la nieve.' },
  { u: 'carg', t: 'mc', q: 'Las personas y el mobiliario son cargas…', o: ['Variables', 'Permanentes', 'Accidentales', 'De fundación'], a: 0, e: 'Cambian según el uso.' },
  { u: 'carg', t: 'mc', q: 'Pisos, revestimientos e instalaciones fijas son cargas…', o: ['Permanentes', 'Variables', 'Accidentales', 'Dinámicas'], a: 0, e: 'Están siempre presentes.' },
  { u: 'carg', t: 'tf', q: 'Una estructura muy sobredimensionada siempre es la mejor opción.', a: false, e: 'Consume más material y tiempo. Se busca equilibrio entre seguridad, economía, resistencia y eficiencia.' },
  { u: 'carg', t: 'tf', q: 'La seguridad estructural no busca solo evitar el colapso: también limitar deformaciones y fisuras.', a: true, e: 'Además garantiza estabilidad y buen funcionamiento.' },
  { u: 'carg', t: 'mc', q: '¿Cuál es un ejemplo de cambio de uso?', o: ['Una vivienda que se transforma en oficina', 'Pintar una pared', 'Cambiar una lámpara', 'Colocar un piso nuevo igual al anterior'], a: 0, e: 'Por eso las estructuras deben contemplar situaciones futuras.' },
  { u: 'carg', t: 'ord', q: 'Ordená el camino de las cargas.', o: ['Losa', 'Vigas', 'Columnas', 'Fundaciones', 'Suelo'], e: 'Las cargas viajan de arriba hacia el terreno por recorridos simples y directos.' },

  /* ---------- Losas y modulación ---------- */
  { u: 'mod', t: 'mc', q: '¿Qué relación de lados tiene una losa bidireccional?', o: ['L₂/L₁ menor que 2', 'L₂/L₁ mayor o igual que 2', 'L₂/L₁ igual a 5', 'No depende de los lados'], a: 0, e: 'Trabaja en ambas direcciones y apoya en sus cuatro bordes.' },
  { u: 'mod', t: 'mc', q: '¿Qué relación de lados tiene una losa unidireccional?', o: ['L₂/L₁ mayor o igual que 2', 'L₂/L₁ menor que 2', 'L₂/L₁ igual a 1', 'No depende de los lados'], a: 0, e: 'Trabaja en una sola dirección, la menor.' },
  { u: 'mod', t: 'mc', q: '¿Cómo trabaja una losa de 3 m × 7 m?', o: ['Unidireccional', 'Bidireccional', 'No trabaja', 'Como una columna'], a: 0, e: '7 / 3 ≈ 2,33, mayor o igual que 2.' },
  { u: 'mod', t: 'mc', q: '¿Cómo trabaja una losa de 4 m × 5 m?', o: ['Bidireccional', 'Unidireccional', 'Como una viga simple', 'Como un muro'], a: 0, e: '5 / 4 = 1,25, menor que 2.' },
  { u: 'mod', t: 'mc', q: 'En una losa unidireccional, ¿en qué dirección va la armadura principal?', o: ['En la dirección corta', 'En la dirección larga', 'En diagonal', 'No lleva armadura principal'], a: 0, e: 'En la dirección larga va la armadura de distribución.' },
  { u: 'mod', t: 'mc', q: 'En una losa unidireccional, la armadura de distribución debe ser…', o: ['Al menos el 20 % de la principal', 'Igual a la principal', 'El doble de la principal', 'Innecesaria'], a: 0, e: 'Distribuye esfuerzos y controla fisuras.' },
  { u: 'mod', t: 'mc', q: '¿Qué espesor tienen generalmente las losas de H°A°?', o: ['Entre 10 y 25 cm', 'Entre 1 y 3 cm', 'Entre 50 y 80 cm', 'Más de 1 m'], a: 0, e: 'Depende de la luz y de las cargas.' },
  { u: 'mod', t: 'tf', q: 'Una losa bidireccional distribuye las cargas hacia sus cuatro apoyos.', a: true, e: 'La unidireccional, en cambio, las lleva a dos apoyos.' },
  { u: 'mod', t: 'mc', q: '¿Qué es la modulación estructural?', o: ['Una grilla ordenada y repetitiva de ejes estructurales', 'Pintar la estructura', 'Usar columnas de distintas formas', 'Agregar adornos a la fachada'], a: 0, e: 'Organiza columnas, vigas y losas.' },
  { u: 'mod', t: 'mc', q: '¿Cuál es una ventaja de modular?', o: ['Permite repetir elementos y reutilizar encofrados', 'Obliga a usar más acero', 'Hace más difícil leer los planos', 'Aumenta los desperdicios'], a: 0, e: 'También simplifica el cálculo y reduce costos.' },
  { u: 'mod', t: 'tf', q: 'Las columnas desalineadas generan mayores esfuerzos y aumentan la complejidad estructural.', a: true, e: 'Se puede resolver, pero suele requerir estructuras más importantes.' },
  { u: 'mod', t: 'mc', q: '¿Cuál de estos es un error común de alineación?', o: ['Una viga apoyada sobre otra viga', 'Columnas alineadas piso a piso', 'Vigas en los ejes de la grilla', 'Repetir luces similares'], a: 0, e: 'También: columnas fuera de eje o que desaparecen en plantas superiores.' },
  { u: 'mod', t: 'tf', q: 'La estructura se piensa recién cuando la arquitectura está terminada.', a: false, e: 'Ambas se desarrollan juntas; a veces hay que mover una abertura o un muro.' },
  { u: 'mod', t: 'mc', q: '¿Qué es la continuidad vertical?', o: ['Que las columnas estén alineadas piso a piso', 'Que todas las losas tengan el mismo color', 'Que las vigas sean cada vez más altas', 'Que no haya fundaciones'], a: 0, e: 'Garantiza la transmisión directa de cargas a las fundaciones.' },

  /* ---------- Steel Framing: el sistema ---------- */
  { u: 'sf1', t: 'mc', q: '¿Qué es el Steel Framing?', o: ['Un sistema industrializado y en seco de perfiles livianos de acero galvanizado', 'Una forma de colocar ladrillos', 'Un tipo de hormigón liviano', 'Una estructura de madera maciza'], a: 0, e: 'Los perfiles forman paneles, entrepisos y cubiertas que luego se completan con placas y aislaciones.' },
  { u: 'sf1', t: 'tf', q: 'El Steel Framing elimina la estructura.', a: false, e: 'No la elimina: cambia la forma de resolverla, con muchos perfiles delgados y modulados.' },
  { u: 'sf1', t: 'mc', q: '¿Por qué se llama construcción "en seco"?', o: ['Porque los muros se hacen sin mezclas húmedas como mortero o revoque', 'Porque solo se construye cuando no llueve', 'Porque no lleva aislaciones', 'Porque no usa agua en los baños'], a: 0, e: 'Se construye "armando, atornillando y revistiendo".' },
  { u: 'sf1', t: 'tf', q: 'En una vivienda de Steel Framing nunca aparece hormigón.', a: false, e: 'Generalmente hay una fundación de hormigón, como una platea.' },
  { u: 'sf1', t: 'mc', q: '¿Qué significa PGC?', o: ['Perfil Galvanizado tipo C', 'Placa de Gran Calibre', 'Panel General de Construcción', 'Perfil Grueso Cuadrado'], a: 0, e: 'Es el perfil que normalmente trabaja estructuralmente.' },
  { u: 'sf1', t: 'mc', q: '¿Para qué se usa principalmente el perfil PGU?', o: ['Como solera o guía donde se alojan los montantes', 'Como montante principal', 'Como aislación', 'Como terminación interior'], a: 0, e: 'El PGC es el parante; el PGU es la guía.' },
  { u: 'sf1', t: 'mc', q: 'En un panel, los elementos verticales repetidos suelen ser…', o: ['Perfiles PGC', 'Perfiles PGU', 'Placas de yeso', 'Flejes'], a: 0, e: 'Los montantes PGC reciben cargas y las bajan.' },
  { u: 'sf1', t: 'mc', q: '¿Cada cuánto se ubican habitualmente los montantes?', o: ['Cada 40 o 60 cm', 'Cada 10 cm', 'Cada 1,50 m', 'Cada 3 m'], a: 0, e: 'Se mide de eje a eje de montante.' },
  { u: 'sf1', t: 'mc', q: '¿Por qué conviene modular cada 40 o 60 cm?', o: ['Porque coincide con placas de 1,20 m y las juntas caen sobre montantes', 'Porque es más lindo', 'Porque así se usan más perfiles', 'Porque lo exige la pintura'], a: 0, e: '1,20 = 0,40 + 0,40 + 0,40 = 0,60 + 0,60.' },
  { u: 'sf1', t: 'num', q: 'Un muro de 6 m lleva montantes cada 60 cm. ¿Cuántos montantes lleva aproximadamente?', a: 11, tol: 0, un: 'montantes', e: '600 / 60 = 10 módulos; se necesitan 11 montantes (uno al inicio y otro al final).' },
  { u: 'sf1', t: 'num', q: 'Un muro de 4,80 m lleva montantes cada 40 cm. ¿Cuántos montantes lleva aproximadamente?', a: 13, tol: 0, un: 'montantes', e: '480 / 40 = 12 módulos, más uno: 13 montantes.' },
  { u: 'sf1', t: 'mc', q: '¿Qué función cumple la lana de vidrio?', o: ['Aislación térmica y acústica', 'Rigidizar el panel', 'Fijar el panel a la fundación', 'Ser la terminación exterior'], a: 0, e: 'Va entre los montantes.' },
  { u: 'sf1', t: 'mc', q: '¿Qué función puede cumplir la placa OSB?', o: ['Rigidizar el panel y servir de soporte a las capas exteriores', 'Aislar acústicamente', 'Ser la terminación interior para pintar', 'Unir perfiles entre sí'], a: 0, e: 'Ayuda a que el panel no se deforme lateralmente.' },
  { u: 'sf1', t: 'mc', q: '¿Para qué se usa la placa de yeso?', o: ['Como terminación interior', 'Como estructura', 'Como barrera de agua', 'Como anclaje'], a: 0, e: 'Deja superficies listas para masillar y pintar.' },
  { u: 'sf1', t: 'ord', q: 'Ordená las capas de un panel exterior, de afuera hacia adentro.', o: ['Revestimiento exterior', 'Membrana de agua y viento', 'Placa OSB', 'Perfiles PGC y PGU', 'Lana de vidrio', 'Placa de yeso interior'], e: 'Es un sistema de capas: cada una cumple una función.' },
  { u: 'sf1', t: 'mc', q: '¿Cuál es una desventaja o desafío del Steel Framing?', o: ['Requiere mano de obra capacitada', 'Es más pesado que la mampostería', 'Tarda más en secar', 'Genera más residuos húmedos'], a: 0, e: 'También exige precisión y buena documentación.' },
  { u: 'sf1', t: 'mc', q: '¿Por dónde pasan las instalaciones en Steel Framing?', o: ['Por perforaciones previstas en los perfiles o espacios del panel', 'Picando el muro', 'Por fuera de la vivienda', 'Por dentro del hormigón de la platea solamente'], a: 0, e: 'En mampostería, en cambio, muchas veces hay que picar.' },

  /* ---------- Steel Framing: paneles ---------- */
  { u: 'sf2', t: 'mc', q: '¿Qué es un panel portante?', o: ['Un panel que recibe cargas estructurales', 'Un panel solo decorativo', 'Una división interior liviana', 'Una puerta'], a: 0, e: 'Puede recibir la cubierta, un entrepiso u otro panel.' },
  { u: 'sf2', t: 'mc', q: '¿Qué función tiene la solera inferior?', o: ['Ser guía y base de los montantes y fijar el panel a la fundación', 'Aislar térmicamente', 'Sostener el dintel', 'Terminar el cielorraso'], a: 0, e: 'Es un perfil PGU vinculado a la platea mediante anclajes.' },
  { u: 'sf2', t: 'mc', q: '¿Qué evita la rigidización de un panel?', o: ['Que se deforme lateralmente como un paralelogramo', 'Que entre ruido', 'Que se oxide', 'Que se moje'], a: 0, e: 'Permite mantener la forma y transmitir esfuerzos horizontales.' },
  { u: 'sf2', t: 'mc', q: '¿Qué es la Cruz de San Andrés?', o: ['Un arriostramiento diagonal con flejes cruzados', 'Una unión entre dos vigas', 'Un tipo de tornillo', 'Un anclaje químico'], a: 0, e: 'Las diagonales triangulan y estabilizan el panel.' },
  { u: 'sf2', t: 'mc', q: '¿Para qué se usan los tornillos T1?', o: ['Para unir perfiles entre sí', 'Para fijar placas de yeso', 'Para anclar a la fundación', 'Para colgar cuadros'], a: 0, e: 'T1 = estructura con estructura.' },
  { u: 'sf2', t: 'mc', q: '¿Para qué se usan los tornillos T2?', o: ['Para fijar placas a la perfilería', 'Para unir PGC con PGU', 'Para anclar la solera', 'Para unir cabriadas'], a: 0, e: 'T2 = placa con estructura.' },
  { u: 'sf2', t: 'mc', q: '¿Cuándo se usan tornillos T2 con alas?', o: ['Para placas más rígidas como OSB, fenólicas o cementicias', 'Para unir dos perfiles', 'Para placas de yeso finas', 'Para la lana de vidrio'], a: 0, e: 'La elección del tornillo depende del material, el espesor y la función.' },
  { u: 'sf2', t: 'tf', q: 'El anclaje químico funciona como un tarugo común que se expande.', a: false, e: 'Funciona por adherencia: la resina pega la varilla roscada al hormigón.' },
  { u: 'sf2', t: 'ord', q: 'Ordená la colocación de un anclaje químico.', o: ['Perforar el hormigón', 'Limpiar el agujero', 'Colocar la resina', 'Introducir la varilla roscada', 'Esperar que la resina endurezca', 'Fijar la solera con tuerca y arandela'], e: 'Une la estructura liviana de acero con la fundación de hormigón.' },
  { u: 'sf2', t: 'mc', q: '¿Qué es el King Stud?', o: ['El montante lateral completo de una abertura', 'El montante corto que sostiene el dintel', 'La pieza horizontal sobre la abertura', 'Un tornillo especial'], a: 0, e: 'Va de la solera inferior a la superior al costado del vano.' },
  { u: 'sf2', t: 'mc', q: '¿Qué hace el Jack Stud?', o: ['Sostiene el dintel', 'Cierra el panel por arriba', 'Rigidiza en diagonal', 'Fija la placa de yeso'], a: 0, e: 'Es un montante más corto, junto al King Stud.' },
  { u: 'sf2', t: 'mc', q: '¿Qué función cumple el dintel?', o: ['Recibe las cargas de arriba y las desvía hacia los laterales', 'Aísla la ventana', 'Sostiene la placa de yeso', 'Fija el panel a la platea'], a: 0, e: 'Evita que la carga caiga sobre el hueco.' },
  { u: 'sf2', t: 'mc', q: '¿Qué es un Cripple Stud?', o: ['Un montante corto sobre el dintel o bajo una ventana', 'El montante completo lateral', 'Una solera superior', 'Una placa estructural'], a: 0, e: 'Completa la estructura alrededor de la abertura.' },
  { u: 'sf2', t: 'tf', q: 'Una abertura no elimina la carga: obliga a redirigirla.', a: true, e: 'Las cargas siempre deben encontrar un camino hacia el suelo.' },
  { u: 'sf2', t: 'ord', q: 'Ordená el recorrido de la carga en un panel con ventana.', o: ['La carga llega desde arriba', 'El dintel la recibe sobre el vano', 'El dintel la transmite a los laterales', 'Jack Studs y King Studs la reciben', 'Baja a la solera inferior', 'Llega a la fundación'], e: 'La abertura obliga a desviar la carga alrededor del vano.' },
  { u: 'sf2', t: 'mc', q: 'En un entrepiso seco, ¿cuál es la estructura principal?', o: ['Las vigas PGC', 'La placa de yeso', 'La lana de vidrio', 'El piso terminado'], a: 0, e: 'Reciben las cargas del piso y las llevan a los paneles portantes.' },
  { u: 'sf2', t: 'tf', q: 'Las vigas del entrepiso deberían coincidir con los montantes que las reciben.', a: true, e: 'Así la carga baja de forma directa.' },
  { u: 'sf2', t: 'ord', q: 'Ordená la secuencia constructiva básica de una vivienda en Steel Framing.', o: ['Proyecto y documentación', 'Ejecución de fundaciones', 'Colocación de anclajes', 'Montaje de paneles', 'Colocación de aislaciones', 'Revestimientos y terminaciones'], e: 'El sistema funciona mejor cuando está planificado previamente.' }
];

window.MATERIAS = window.MATERIAS || [];
window.MATERIAS.push(Object.assign(MATERIA, { units: UNITS, q: PREGUNTAS, labs: LABS, biblio: BIBLIO }));
})();
