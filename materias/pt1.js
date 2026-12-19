/* =====================================================================
   MATERIA · Procedimientos Técnicos I
   Para sumar otra materia: copiá este archivo (por ejemplo materias/lt2.js),
   cambiá los datos de abajo y agregalo en index.html, junto a este.
   ciclo: 'basico' (estilo claro, como el Lab de mezclas)
          'superior' (estilo oscuro, como Sanitarias)
   ===================================================================== */
(function(){
const MATERIA = {
  id: 'pt1',
  nombre: 'Procedimientos Técnicos I',
  corto: 'PT I',
  ciclo: 'basico',
  anio: '1.er año',
  ic: 'trowel'
};

/* Laboratorios de la materia: archivo dentro de /laboratorios */
const LABS = [
  { id: 'mezclas', nombre: 'Laboratorio 1 · Materiales y mezclas', desc: 'Dosificá, mezclá y ensayá probetas', archivo: 'laboratorios/mezclas.html', unidad: 'mez' }
];

/* Bibliografía: índice del manual teórico, con la unidad de práctica que le corresponde */
const BIBLIO = [
  { cap: '01', titulo: 'Elementos de Protección Personal y Seguridad e Higiene', unidades: ['epp'],
    temas: ['Consideraciones generales', 'Clasificación de los EPP'] },
  { cap: '02', titulo: 'Las Herramientas', unidades: ['her', 'niv'],
    temas: ['De la Antigüedad a la Modernidad', 'Tipos y usos de herramientas', 'Herramientas de albañilería manuales', 'Herramientas de nivelación'] },
  { cap: '03', titulo: 'Los Materiales y las Mezclas', unidades: ['mez', 'hor'],
    temas: ['Introducción general', '¿A qué llamamos mezcla?', 'Componentes de una mezcla', 'Tipos de mezclas', 'El encofrado', 'Fraguado y curado', 'Dosificación y consistencia'] },
  { cap: '04', titulo: 'Estructuras y Muros', unidades: ['est', 'mur'],
    temas: ['De la mezcla a la estructura', 'Estructuras, fuerzas y cargas', 'Esfuerzos', 'Comportamiento del hormigón armado', 'Elementos estructurales', 'Estudio de suelo', 'Dimensionado de una estructura', 'Tipos de ladrillo', 'Terminación de muros y revoques', 'Aparejos y muros', 'Sistemas constructivos'] },
  { cap: '05', titulo: 'Documentación Técnica', unidades: ['doc'],
    temas: ['De la idea a la obra', 'Dibujo técnico y planos', 'Representaciones gráficas', 'Tipos de planos', 'Escalas', 'Ejes medianeros y línea municipal', 'Código de edificación'] }
];

/* Cómo agregar o cambiar preguntas:
   - u: id de la unidad (ver UNITS)
   - t: tipo de pregunta
       mc  = opción múltiple  -> o: opciones, a: índice de la correcta (empieza en 0)
       tf  = verdadero/falso  -> a: true o false
       num = cálculo          -> a: resultado, tol: margen aceptado, un: unidad
       ord = ordenar pasos    -> o: los pasos EN EL ORDEN CORRECTO (la app los mezcla)
   - q: la pregunta
   - e: explicación que aparece después de responder
   - d: (opcional) dibujo que acompaña la pregunta (ver DIBUJOS en index.html)
   Agregá preguntas siempre AL FINAL de cada unidad para no mezclar el progreso guardado.
   ===================================================================== */

const UNITS = [
  { id: 'epp', name: 'Seguridad y EPP', desc: 'Elementos de protección personal', ic: 'helmet' },
  { id: 'her', name: 'Herramientas manuales', desc: 'Para qué sirve cada una', ic: 'trowel' },
  { id: 'niv', name: 'Herramientas de nivelación', desc: 'Plomada, nivel de burbuja y de manguera', ic: 'level' },
  { id: 'mez', name: 'Materiales y mezclas', desc: 'Áridos, aglomerantes y agua', ic: 'bucket' },
  { id: 'hor', name: 'Hormigón', desc: 'Encofrado, fraguado, curado y Abrams', ic: 'mixer' },
  { id: 'est', name: 'Estructuras', desc: 'Cargas, esfuerzos y elementos', ic: 'beam' },
  { id: 'mur', name: 'Ladrillos y muros', desc: 'Ladrillos, revoques, aparejos y sistemas', ic: 'wall' },
  { id: 'doc', name: 'Documentación técnica', desc: 'Planos, escalas y replanteo', ic: 'plan' }
];

const PREGUNTAS = [
  /* ---------- 1. SEGURIDAD Y EPP ---------- */
  { u: 'epp', t: 'mc', q: '¿Qué son los EPP?', o: ['Equipos o dispositivos que protegen al trabajador de los riesgos de la obra', 'Las herramientas eléctricas de la obra', 'Los planos de seguridad del edificio', 'Los materiales que se usan para la mezcla'], a: 0, e: 'Elementos de Protección Personal: cascos, guantes, gafas, botines, arnés, etc. En Argentina se toman como referencia las normas IRAM.' },
  { u: 'epp', t: 'mc', q: '¿Cuál es el único EPP de protección craneana?', o: ['La careta', 'El casco de seguridad', 'Las gafas', 'El arnés'], a: 1, e: 'El casco protege de la caída de objetos, golpes y, según el tipo, de corrientes eléctricas.' },
  { u: 'epp', t: 'mc', q: '¿De qué material está fabricado el casco de seguridad?', o: ['Acero', 'Polietileno de alta densidad', 'Madera', 'Vidrio templado'], a: 1, e: 'Es resistente a los impactos, liviano y cómodo. Por dentro lleva goma espuma que absorbe los golpes.' },
  { u: 'epp', t: 'mc', q: '¿Qué tienen los botines de seguridad para proteger los dedos?', o: ['Una puntera de acero o material compuesto', 'Cordones dobles', 'Una suela de tela', 'Ventilación'], a: 0, e: 'La puntera protege de impactos y aplastamientos. Además, la suela antideslizante evita resbalones.' },
  { u: 'epp', t: 'mc', q: '¿Qué material de guante es el más común en carpintería?', o: ['Nitrilo', 'Cuero', 'Látex', 'Lana'], a: 1, e: 'El cuero, sobre todo en palma y dedos, resiste cortes y abrasiones y da buen agarre.' },
  { u: 'epp', t: 'mc', q: '¿De qué material son las gafas de seguridad?', o: ['Vidrio común', 'Policarbonato', 'Acrílico de colores', 'Cartón plastificado'], a: 1, e: 'El policarbonato es un plástico altamente resistente a partículas y golpes.' },
  { u: 'epp', t: 'mc', q: '¿Qué tiene de especial el visor de una careta de soldadura moderna?', o: ['Es transparente siempre', 'Se oscurece automáticamente con la luz del arco', 'Tiene aumento como una lupa', 'Es de tela'], a: 1, e: 'Así protege la cara y los ojos de la radiación UV e infrarroja del arco de soldadura.' },
  { u: 'epp', t: 'mc', q: '¿A partir de qué altura se considera trabajo en altura?', o: ['Más de 50 cm', 'Más de 1 m', 'Más de 2 m', 'Más de 10 m'], a: 2, e: 'Desde los 2 m, o donde haya peligro de caída libre, se usan protecciones para altura.' },
  { u: 'epp', t: 'mc', q: '¿Cuál es la función del arnés de seguridad?', o: ['Abrigar al trabajador', 'Distribuir la fuerza del impacto si el trabajador cae', 'Sostener herramientas', 'Medir la altura'], a: 1, e: 'Sus cintas rodean torso, piernas y a veces hombros para repartir la fuerza de la caída.' },
  { u: 'epp', t: 'mc', q: 'El sistema de anclaje que permite desplazarse en altura enganchado al arnés se llama…', o: ['Línea de vida', 'Hilo guía', 'Plomada', 'Eslinga de carga'], a: 0, e: 'La línea de vida se conecta al arnés con un mosquetón y permite moverse de forma segura.' },
  { u: 'epp', t: 'tf', q: 'Al manipular cemento o cal también hay que usar EPP.', a: true, e: 'Son materiales irritantes para piel, ojos y vías respiratorias. El manual lo marca en las consideraciones de uso.' },
  { u: 'epp', t: 'mc', q: 'Para cortar un ladrillo con cortafrío y maza, ¿qué EPP es imprescindible además de los guantes?', o: ['Gafas de seguridad', 'Arnés', 'Careta de soldar', 'Ninguno'], a: 0, e: 'Al golpear saltan partículas que pueden lastimar los ojos.' },

  /* ---------- 2. HERRAMIENTAS MANUALES ---------- */
  { u: 'her', t: 'mc', q: 'La herramienta de hoja metálica triangular para colocar mezcla en los ladrillos y revocar es…', o: ['La llana lisa', 'La cuchara de albañilería', 'El fratacho', 'La pala ancha'], a: 1, e: 'La cuchara también puede cortar con el borde de su hoja.' },
  { u: 'her', t: 'mc', q: '¿Para qué se usa la tenaza de carpintero en obra?', o: ['Para alisar revoques', 'Para atar alambre en el encofrado y sacar clavos al desencofrar', 'Para compactar el suelo', 'Para medir'], a: 1, e: 'Sus mangos largos dan gran fuerza de palanca con poco esfuerzo.' },
  { u: 'her', t: 'mc', q: '¿Qué herramienta se usa para cargar y mover materiales sueltos como arena o escombros?', o: ['Pala ancha', 'Pala de punta', 'Pisón', 'Sierra'], a: 0, e: 'Su hoja rectangular abarca más material. Tiene empuñadura en "D".' },
  { u: 'her', t: 'mc', q: 'La pala de punta se usa principalmente para…', o: ['Cavar y penetrar terrenos blandos o semiduros', 'Revocar', 'Mezclar hormigón', 'Cortar madera'], a: 0, e: 'Su punta biselada permite penetrar en el terreno.' },
  { u: 'her', t: 'mc', q: '¿Qué herramienta corta ladrillos a la mitad o hace canaletas para la instalación eléctrica?', o: ['Serrucho', 'Cortafrío', 'Llana dentada', 'Tenaza'], a: 1, e: 'El cortafrío tiene filo, cuerpo y cabeza de impacto, donde se golpea con la maza.' },
  { u: 'her', t: 'mc', q: '¿En qué se diferencia la maza del martillo?', o: ['La maza tiene la cabeza más pesada para golpes de gran intensidad', 'La maza es de plástico', 'El martillo es más pesado', 'No hay diferencia'], a: 0, e: 'La maza se usa sobre herramientas auxiliares como el cortafrío, el cincel o el punzón.' },
  { u: 'her', t: 'mc', q: '¿Qué serrucho conviene para un corte de mayor precisión?', o: ['El de dentado fino', 'El de dentado grueso', 'Cualquiera da igual', 'Ninguno: se usa la pala'], a: 0, e: 'El dentado grueso corta más rápido; el fino, con más precisión.' },
  { u: 'her', t: 'mc', q: 'En la sierra manual, ¿para qué sirve el tornillo mariposa?', o: ['Para regular el ángulo y la tensión de la hoja', 'Para colgarla', 'Para medir', 'Para afilar los dientes'], a: 0, e: 'Las hojas son intercambiables para cortar metal, madera o plástico.' },
  { u: 'her', t: 'mc', q: 'Para colocar revestimientos cerámicos se peina el mortero con…', o: ['La llana lisa', 'La llana dentada', 'El fratacho de madera', 'La cuchara'], a: 1, e: 'Las ranuras de la llana dentada dan mayor adherencia al cerámico.' },
  { u: 'her', t: 'mc', q: '¿Qué fratacho se usa en los revoques gruesos?', o: ['De madera', 'De plástico con esponja', 'Metálico', 'De vidrio'], a: 0, e: 'El de plástico con esponja da acabados finos y el metálico se usa con hormigón.' },
  { u: 'her', t: 'mc', q: '¿Para qué sirve el pisón?', o: ['Para compactar y nivelar suelos, contrapisos y rellenos', 'Para cortar ladrillos', 'Para medir la vertical', 'Para transportar cemento'], a: 0, e: 'Su base pesada aumenta la densidad del suelo y quita el aire antes de los cimientos o pisos.' },
  { u: 'her', t: 'mc', q: 'Hay que llevar 3 bolsas de cemento de 25 kg a 50 m de distancia. ¿Qué herramienta corresponde?', o: ['Balde', 'Carretilla', 'Pala ancha', 'Llevarlas al hombro de a una'], a: 1, e: 'La carretilla está pensada para trasladar elementos pesados y cuida la espalda del trabajador.' },
  { u: 'her', t: 'mc', q: '¿Cuáles son las partes de la carretilla?', o: ['Cubo, chasis y rueda', 'Hoja, mango y filo', 'Arco, hoja y mango', 'Base y mango'], a: 0, e: 'El cubo es troncocónico y suele tener entre 40 y 90 litros de capacidad.' },

  /* ---------- 3. HERRAMIENTAS DE NIVELACIÓN ---------- */
  { u: 'niv', t: 'mc', q: '¿Qué verifica la plomada de albañil?', o: ['La verticalidad', 'La horizontalidad', 'El peso del muro', 'La temperatura de la mezcla'], a: 0, e: 'Funciona por gravedad: el hilo con peso se alinea con la vertical.' },
  { u: 'niv', t: 'mc', q: '¿Cuáles son las partes de la plomada?', o: ['Cuerpo cónico, hilo y soporte', 'Ampollas y regla', 'Manguera y agua', 'Hoja y mango'], a: 0, e: 'El cuerpo suele ser de plomo, de 100 a 500 g. El soporte es una chapita que se apoya en el borde del muro.' },
  { u: 'niv', t: 'mc', d: 'plomVuela', q: 'La plomada se separa del muro. ¿Cómo se dice?', o: ['La plomada vuela', 'La plomada duerme', 'Está a plomo', 'Está desnivelada'], a: 0, e: 'Si se separa de la superficie, "vuela" y hay que rectificar antes de seguir.' },
  { u: 'niv', t: 'mc', d: 'plomDuerme', q: 'La plomada se apoya contra el muro. ¿Cómo se dice?', o: ['La plomada vuela', 'La plomada duerme', 'Está a plomo', 'Está en escuadra'], a: 1, e: 'Si se apoya, "duerme": el muro tiene una inclinación que hay que corregir.' },
  { u: 'niv', t: 'mc', d: 'plomOk', q: '¿Cuándo el muro está "a plomo"?', o: ['Cuando el cuerpo cónico apenas roza el muro y cuelga perfectamente vertical', 'Cuando la plomada se balancea', 'Cuando la plomada toca el piso', 'Cuando el hilo está flojo'], a: 0, e: 'Antes de leer el resultado hay que esperar a que la plomada deje de moverse.' },
  { u: 'niv', t: 'mc', q: 'Para hacer un desplome programado con la plomada se coloca…', o: ['Un separador entre el muro y la plomada, de la medida del desplome', 'Más peso en la plomada', 'Agua en el hilo', 'El nivel de burbuja encima'], a: 0, e: 'El desplome se define como X cm por cada metro de muro.' },
  { u: 'niv', t: 'mc', q: '¿Qué verifica el nivel de burbuja?', o: ['Solo la vertical', 'Horizontalidad, verticalidad e inclinación', 'Solo distancias', 'La humedad del muro'], a: 1, e: 'Por eso suele tener 3 ampollas: horizontal, vertical y a 45°.' },
  { u: 'niv', t: 'mc', d: 'burbuja', q: '¿Cuándo una superficie está a nivel según el nivel de burbuja?', o: ['Cuando la burbuja queda exactamente entre las líneas de referencia', 'Cuando la burbuja desaparece', 'Cuando la burbuja toca un extremo', 'Cuando hay dos burbujas'], a: 0, e: 'Si no está centrada, se rectifica teniendo en cuenta hacia dónde está la inclinación.' },
  { u: 'niv', t: 'mc', q: 'Hay que colocar dos estacas a la misma altura separadas 40 m, en un terreno desnivelado. ¿Qué herramienta se usa?', o: ['Nivel de manguera', 'Plomada', 'Nivel de burbuja', 'Cinta métrica'], a: 0, e: 'El nivel de manguera traslada una misma altura entre puntos alejados.' },
  { u: 'niv', t: 'mc', q: '¿En qué principio físico se basa el nivel de manguera?', o: ['Principio fundamental de la hidrostática', 'Ley de gravitación', 'Principio de la palanca', 'Magnetismo'], a: 0, e: 'Un fluido en equilibrio tiene la misma presión a una misma altura, así que el agua marca el mismo nivel en ambos extremos.' },
  { u: 'niv', t: 'tf', q: 'Al usar el nivel de manguera pueden quedar burbujas de aire adentro, no pasa nada.', a: false, e: 'No deben quedar burbujas ni dobleces: alteran la lectura.' },
  { u: 'niv', t: 'ord', q: 'Ordená el procedimiento del nivel de manguera:', o: ['Marcar la altura inicial', 'Llenar la manguera sin burbujas', 'Tapar los extremos y llevarla a la marca', 'Hacer coincidir el pelo de agua con la marca', 'Llevar el otro extremo y destapar', 'Esperar que el agua se estabilice y marcar'], e: 'Cuando el agua deja de "bailotear", los dos extremos están a la misma altura.' },
  { u: 'niv', t: 'ord', q: 'Ordená cómo se usa la plomada:', o: ['Fijar el soporte en el punto de referencia', 'Dejar caer el cuerpo cónico', 'Esperar a que se estabilice', 'Observar si vuela, duerme o está a plomo'], e: 'Recién con la plomada quieta se puede evaluar si hay que corregir.' },

  /* ---------- 4. MATERIALES Y MEZCLAS ---------- */
  { u: 'mez', t: 'mc', q: '¿Qué es una mezcla?', o: ['Una masa homogénea, de consistencia y color parejo, formada por varios materiales', 'Un solo material puro', 'Cualquier líquido de obra', 'El agua con cemento solamente'], a: 0, e: 'Así la define el manual. Hay distintos tipos según el trabajo a realizar.' },
  { u: 'mez', t: 'mc', q: '¿Cuáles son los tres grandes componentes de una mezcla?', o: ['Áridos, aglomerantes y agua', 'Ladrillos, arena y cal', 'Acero, madera y cemento', 'Piedra, yeso y pintura'], a: 0, e: 'Los áridos dan volumen y resistencia, los aglomerantes unen y el agua activa el fraguado.' },
  { u: 'mez', t: 'mc', q: '¿Qué son los áridos?', o: ['Materiales granulares inertes que forman parte de la mezcla', 'Los materiales que fraguan', 'Los aditivos químicos', 'El agua de la mezcla'], a: 0, e: 'Se dividen en agregado fino y agregado grueso.' },
  { u: 'mez', t: 'mc', q: 'Un árido es "fino" cuando sus granos miden…', o: ['Menos de 2 mm', 'Entre 6 y 30 mm', 'Más de 5 cm', 'Exactamente 1 cm'], a: 0, e: 'La arena fina (< 2 mm) se usa en morteros y revoques; la gruesa (2 a 5 mm) en hormigón.' },
  { u: 'mez', t: 'mc', q: '¿Por qué se evita la arena de mar?', o: ['Su sal corroe el acero del hormigón armado', 'Es muy cara', 'Es demasiado gruesa', 'No se puede mojar'], a: 0, e: 'Se recomienda arena de río, con bajo contenido de sales y arcillas.' },
  { u: 'mez', t: 'mc', q: '¿Cuál es la función principal del agregado grueso?', o: ['Dar resistencia a la compresión', 'Dar color', 'Acelerar el fraguado', 'Reemplazar al agua'], a: 0, e: 'También aporta volumen, resiste impactos y evita la retracción del hormigón.' },
  { u: 'mez', t: 'mc', q: '¿Qué agregado grueso tiene forma redondeada por el desgaste de los ríos?', o: ['Piedra partida', 'Canto rodado', 'Cascote', 'Arena'], a: 1, e: 'El canto rodado es más económico que la piedra partida.' },
  { u: 'mez', t: 'mc', q: 'El cascote es un árido…', o: ['Reciclado de ladrillos y demoliciones, usado como relleno', 'De cantera, para estructuras', 'Muy resistente para columnas', 'Fino para revoques'], a: 0, e: 'Tiene poca resistencia: se usa en rellenos y mezclas no resistentes.' },
  { u: 'mez', t: 'mc', q: '¿Qué hacen los aglomerantes?', o: ['Unen todos los áridos y forman la pasta', 'Dan volumen', 'Reemplazan al acero', 'Enfrían la mezcla'], a: 0, e: 'También se llaman aglutinantes o adhesivos. Su propiedad clave es el fraguado.' },
  { u: 'mez', t: 'mc', q: '¿Por qué el cemento es un aglomerante hidráulico?', o: ['Porque fragua y endurece al reaccionar con el agua', 'Porque viene en bolsas', 'Porque se usa bajo tierra', 'Porque endurece con el aire'], a: 0, e: 'Al reaccionar con agua fragua y gana gran resistencia mecánica.' },
  { u: 'mez', t: 'ord', q: 'Ordená la fabricación del cemento:', o: ['Extraer y triturar piedra caliza', 'Combinarla con arcillas (crudo)', 'Cocinar el crudo a 1450 °C', 'Obtener el clinker', 'Molerlo finamente'], e: 'El clinker molido es lo que le da el poder aglomerante.' },
  { u: 'mez', t: 'mc', q: '¿En qué bolsas se vende hoy el cemento?', o: ['25 kg', '50 kg', '5 kg', '100 kg'], a: 0, e: 'Antes eran de 50 kg; se redujeron por la seguridad de los trabajadores (Resolución 54/2018).' },
  { u: 'mez', t: 'mc', q: 'La cal aérea endurece al reaccionar con…', o: ['El aire', 'El agua', 'El yeso', 'El acero'], a: 0, e: 'La cal hidráulica, en cambio, fragua con el agua como el cemento.' },
  { u: 'mez', t: 'mc', q: '¿Para qué se usa la cal aérea?', o: ['Revoques finos y pinturas a la cal', 'Columnas y vigas', 'Cimientos', 'Pavimentos'], a: 0, e: 'No da gran resistencia pero es más flexible y evita fisuras.' },
  { u: 'mez', t: 'mc', q: '¿Qué aglomerante es de fraguado rápido y se usa en terminaciones interiores?', o: ['Yeso', 'Cemento', 'Cal hidráulica', 'Canto rodado'], a: 0, e: 'Por eso se aplica inmediatamente y nunca sobre superficies húmedas.' },
  { u: 'mez', t: 'mc', q: '¿Qué pasa si se pone demasiada agua en la mezcla?', o: ['Es más trabajable pero queda más débil', 'Es más resistente', 'Fragua más rápido y mejor', 'No cambia nada'], a: 0, e: 'Con poca agua pasa lo contrario: es densa, poco trabajable y puede fisurarse.' },
  { u: 'mez', t: 'mc', q: 'Para unir los ladrillos de un tabique, ¿qué mezcla se usa?', o: ['Mortero', 'Hormigón armado', 'Hormigón pobre', 'Yeso fino'], a: 0, e: 'El mortero une ladrillos y se usa en revoques. La mezcla entre hiladas se llama junta.' },
  { u: 'mez', t: 'mc', q: 'Un mortero de cal y cemento combina…', o: ['La flexibilidad de la cal con la resistencia e impermeabilidad del cemento', 'Solo el color de ambos', 'La rapidez del yeso', 'Nada: no se pueden mezclar'], a: 0, e: 'La cal evita fisuras y el cemento aporta resistencia e impermeabilidad.' },
  { u: 'mez', t: 'mc', q: '¿Por qué el mortero de cemento sirve para revoques exteriores?', o: ['Es mucho más impermeable y evita la humedad', 'Es más barato', 'Es más flexible', 'Seca en minutos'], a: 0, e: 'El de cal, en cambio, deja transpirar el muro y se usa más en interiores.' },

  /* ---------- 5. HORMIGÓN ---------- */
  { u: 'hor', t: 'mc', q: '¿Qué compone al hormigón?', o: ['Cemento portland, arena, piedra partida y agua', 'Cal, yeso y agua', 'Arena y agua solamente', 'Cemento y cascotes solamente'], a: 0, e: 'Es una pasta cementicia con agregados finos y gruesos.' },
  { u: 'hor', t: 'mc', q: '¿Por qué se le dice hormigón "armado"?', o: ['Porque se combina con una armadura de acero', 'Porque se arma con ladrillos', 'Porque viene armado de fábrica', 'Porque lleva más cemento'], a: 0, e: 'Primero se arma la malla de acero y después se vierte el hormigón.' },
  { u: 'hor', t: 'mc', q: '¿Por qué las barras de acero son corrugadas?', o: ['Sus nervaduras dan más adherencia con el hormigón', 'Para que pesen menos', 'Por estética', 'Para que no se oxiden nunca'], a: 0, e: 'Se venden por kilo o metro lineal, en diámetros como Ø6, Ø8, Ø12 y Ø16.' },
  { u: 'hor', t: 'mc', q: '¿Qué diferencia al hormigón pobre del armado?', o: ['No lleva armadura, tiene menos cemento y usa cascotes', 'Lleva más acero', 'No lleva agua', 'Es más resistente'], a: 0, e: 'Se usa en contrapisos, nivelaciones de terreno y rellenos.' },
  { u: 'hor', t: 'mc', q: '¿Qué es el encofrado?', o: ['Una estructura provisoria que moldea y contiene el hormigón', 'La armadura de acero', 'Un tipo de ladrillo', 'El revoque final'], a: 0, e: 'Cuando el hormigón endurece lo suficiente, se desencofra.' },
  { u: 'hor', t: 'mc', q: '¿Qué madera se usa generalmente para encofrar?', o: ['Pino', 'Roble', 'Quebracho', 'Cedro'], a: 0, e: 'Tiene que ser flexible, resistente al peso del hormigón y no adherirse a él.' },
  { u: 'hor', t: 'mc', q: '¿Cuánto tarda aproximadamente el fraguado del hormigón?', o: ['Entre 4 y 10 horas', 'Entre 10 y 20 minutos', 'Entre 28 y 40 días', 'Un año'], a: 0, e: 'Después del fraguado sigue el endurecimiento, que es más lento y progresivo.' },
  { u: 'hor', t: 'mc', q: '¿Qué es el curado del hormigón?', o: ['Mantenerlo húmedo para que endurezca bien y alcance su resistencia', 'Pintarlo', 'Calentarlo con fuego', 'Quitarle el agua lo antes posible'], a: 0, e: 'Se hace con riego, membranas o protecciones. Evita fisuras por pérdida rápida de agua.' },
  { u: 'hor', t: 'mc', q: '¿Cuál es la diferencia entre fraguado y curado?', o: ['El fraguado es la reacción química; el curado es el cuidado de mantener la humedad', 'Son lo mismo', 'El curado es antes de mezclar', 'El fraguado lo hace el obrero'], a: 0, e: 'El fraguado ocurre solo; el curado lo hacemos nosotros para que salga bien.' },
  { u: 'hor', t: 'mc', q: '¿Cuántos días como mínimo hay que curar el hormigón?', o: ['7 días', '1 día', '2 horas', 'No hace falta'], a: 0, e: 'El proceso total ronda los 28 días.' },
  { u: 'hor', t: 'mc', q: '¿Qué resistencia alcanza el hormigón a los 28 días?', o: ['Alrededor del 95 %', 'El 10 %', 'El 50 %', 'El 200 %'], a: 0, e: 'Al día 3 ronda el 70 % y al día 7 ya soporta su propio peso. Sigue endureciendo por meses.' },
  { u: 'hor', t: 'mc', q: 'El ensayo del cono de Abrams mide…', o: ['El asentamiento, para saber la consistencia', 'La temperatura', 'El peso del camión', 'La cantidad de acero'], a: 0, e: 'Se hace en obra con un molde metálico troncocónico.' },
  { u: 'hor', t: 'ord', q: 'Ordená el ensayo del cono de Abrams:', o: ['Llenar un tercio y dar 25 golpes', 'Llenar el segundo tercio y dar 25 golpes', 'Llenar hasta el borde, golpear y enrasar', 'Retirar el cono y dejarlo al lado', 'Apoyar la regla horizontal y medir el asentamiento'], e: 'Con la medida se busca la consistencia en la tabla.' },
  { u: 'hor', t: 'mc', q: 'Un hormigón dio 0,7 cm de asentamiento. ¿Qué consistencia tiene?', o: ['Seca', 'Media', 'Húmeda', 'Fluida'], a: 0, e: 'Seca va de 0 a 1 cm: necesita fuerte compactación o vibrado para colocarlo.' },
  { u: 'hor', t: 'mc', q: 'Un asentamiento de 12 cm corresponde a una consistencia…', o: ['Seca', 'Semiseca', 'Húmeda', 'Fluida'], a: 2, e: 'Húmeda: de 10 a 15 cm, fácilmente colocable.' },
  { u: 'hor', t: 'mc', q: '¿Para qué se vibra el hormigón?', o: ['Para sacar las burbujas de aire y que quede bien asentado', 'Para enfriarlo', 'Para que fragüe más lento', 'Para mezclar el color'], a: 0, e: 'Se usa cuando la consistencia no permite colocarlo fácilmente.' },
  { u: 'hor', t: 'mc', q: '¿Por qué gira el tambor del camión hormigonero?', o: ['Para que el hormigón no endurezca antes de llegar a la obra', 'Para enfriarlo', 'Para secarlo', 'Por diseño'], a: 0, e: 'Mantiene la mezcla trabajable hasta que se coloca.' },
  { u: 'hor', t: 'num', q: 'Una columna mide 0,20 m × 0,20 m × 3 m. ¿Cuántos m³ de hormigón lleva?', a: 0.12, tol: 0.001, un: 'm³', e: '0,20 × 0,20 × 3 = 0,12 m³.' },
  { u: 'hor', t: 'num', q: '¿Y cuántos m³ hacen falta para 5 columnas iguales de 0,20 × 0,20 × 3 m?', a: 0.6, tol: 0.001, un: 'm³', e: '0,12 × 5 = 0,6 m³.' },
  { u: 'hor', t: 'mc', q: 'Una probeta tiene 1 cemento : 3 arena : 3 piedra : 3 agua. ¿Qué esperás en el ensayo?', o: ['Que sea débil y se rompa fácil por exceso de agua', 'Que sea la más resistente', 'Que no fragüe nunca', 'Que quede perfecta'], a: 0, e: 'Demasiada agua deja una mezcla fluida pero muy debilitada.' },

  /* ---------- 6. ESTRUCTURAS ---------- */
  { u: 'est', t: 'mc', q: '¿Qué es una estructura?', o: ['Un conjunto de elementos estables dispuestos a soportar cargas y esfuerzos', 'Solo las paredes de una casa', 'El plano de una obra', 'Un tipo de mezcla'], a: 0, e: 'Todo lo que tiene peso es una carga que se transmite por sus elementos.' },
  { u: 'est', t: 'mc', q: 'El viento y los sismos generan cargas…', o: ['Dinámicas', 'Estáticas permanentes', 'Estáticas transitorias', 'Nulas'], a: 0, e: 'No son constantes y mueven al edificio, afectando su estabilidad.' },
  { u: 'est', t: 'mc', q: 'Los muros, tabiques y el peso propio de la estructura son cargas…', o: ['Permanentes', 'Transitorias', 'Dinámicas', 'Sísmicas'], a: 0, e: 'Están fijas en la construcción.' },
  { u: 'est', t: 'mc', q: 'Las personas, los muebles y los autos son cargas…', o: ['Transitorias', 'Permanentes', 'Dinámicas', 'Estructurales'], a: 0, e: 'No están siempre: varían con el tiempo. Las cargas por uso también se llaman sobrecarga.' },
  { u: 'est', t: 'mc', q: '¿Qué sobrecarga se considera en un balcón?', o: ['500 kg/m²', '200 kg/m²', '50 kg/m²', '5000 kg/m²'], a: 0, e: 'En cocina y baños se toman 200 kg/m². Cada destino tiene su sobrecarga.' },
  { u: 'est', t: 'mc', q: '¿Qué es un esfuerzo?', o: ['La tensión interna que sufre un material por la carga, que lo deforma', 'El trabajo del obrero', 'El peso del edificio', 'La fuerza del viento'], a: 0, e: 'Una estructura se diseña para soportar esos esfuerzos sin colapsar.' },
  { u: 'est', t: 'mc', d: 'compresion', q: '¿Qué esfuerzo muestra el dibujo?', o: ['Compresión', 'Tracción', 'Flexión', 'Torsión'], a: 0, e: 'Fuerzas en la misma dirección y sentidos opuestos hacia adentro: el material se acorta.' },
  { u: 'est', t: 'mc', d: 'traccion', q: '¿Qué esfuerzo muestra el dibujo?', o: ['Compresión', 'Tracción', 'Corte', 'Flexión'], a: 1, e: 'Fuerzas hacia afuera: el material se alarga.' },
  { u: 'est', t: 'mc', d: 'flexion', q: '¿Qué esfuerzo muestra el dibujo?', o: ['Torsión', 'Corte', 'Flexión', 'Tracción'], a: 2, e: 'Una fuerza perpendicular y dos que reaccionan doblan el elemento: abajo se alarga y arriba se acorta.' },
  { u: 'est', t: 'mc', d: 'corte', q: '¿Qué esfuerzo muestra el dibujo?', o: ['Corte o cizallamiento', 'Compresión', 'Torsión', 'Flexión'], a: 0, e: 'Dos fuerzas opuestas en distintas superficies hacen que una parte deslice respecto de la otra.' },
  { u: 'est', t: 'mc', d: 'torsion', q: '¿Qué esfuerzo muestra el dibujo?', o: ['Tracción', 'Torsión', 'Corte', 'Compresión'], a: 1, e: 'La fuerza hace girar al material sobre su propio eje.' },
  { u: 'est', t: 'mc', q: '¿Por qué el acero va en la parte inferior de una viga?', o: ['Porque con la flexión la parte de abajo se tracciona y el hormigón solo no lo resiste', 'Porque es más fácil de colocar', 'Para que no se vea', 'Porque arriba se oxida'], a: 0, e: 'El hormigón resiste muy bien la compresión, pero a flexión se fisura.' },
  { u: 'est', t: 'ord', q: 'Ordená el recorrido de las cargas, de arriba hacia el suelo:', o: ['Losa', 'Viga', 'Columna', 'Base', 'Suelo'], e: 'Cada elemento recibe la carga del anterior y la pasa al que tiene debajo.' },
  { u: 'est', t: 'mc', q: 'La columna está sometida principalmente a…', o: ['Compresión', 'Flexión', 'Torsión', 'Tracción'], a: 0, e: 'Los elementos horizontales (losa, viga) trabajan a flexión; la columna, vertical, a compresión.' },
  { u: 'est', t: 'mc', q: '¿Cómo se llaman los anillos de acero dentro de vigas y columnas?', o: ['Estribos', 'Separadores', 'Juntas', 'Cotas'], a: 0, e: 'Rodean las barras longitudinales y evitan que se desplacen.' },
  { u: 'est', t: 'num', q: 'Una viga tiene 5 m de largo. Si su altura es el 10 % de la longitud, ¿cuántos cm de alto tiene?', a: 50, tol: 0, un: 'cm', e: '10 % de 500 cm = 50 cm. Además se recomienda no superar 6 m de largo y un ancho mínimo de 20 cm.' },
  { u: 'est', t: 'mc', q: '¿Qué capas forman el paquete estructural sobre la losa, de abajo hacia arriba?', o: ['Contrapiso, carpeta niveladora y solado', 'Solado, carpeta y contrapiso', 'Revoque grueso y fino', 'Base, columna y viga'], a: 0, e: 'Contrapiso de hormigón pobre (~8 cm), carpeta de mortero (~2 cm) y solado (0,5 a 1,2 cm).' },
  { u: 'est', t: 'mc', q: '¿Cuál es la función de la base o cimiento?', o: ['Soportar todas las cargas del edificio y transmitirlas al suelo', 'Dividir ambientes', 'Nivelar el piso', 'Sostener el techo solamente'], a: 0, e: 'Las bases aisladas son troncocónicas y llevan armadura cruzada en ambas direcciones.' },
  { u: 'est', t: 'mc', q: '¿Qué ensayo de suelo en obra consiste en golpear y medir cuánto penetra un perfil?', o: ['SPT (Standard Penetration Test)', 'Cono de Abrams', 'Ensayo de probeta', 'Nivel de manguera'], a: 0, e: 'Además se llevan muestras al laboratorio para saber a qué profundidad fundar.' },
  { u: 'est', t: 'mc', q: '¿Qué es dimensionar una estructura?', o: ['Definir sus dimensiones, forma y armadura según la carga que recibe', 'Medir el terreno', 'Pintar la estructura', 'Elegir los ladrillos'], a: 0, e: 'Por eso una columna de un shopping es mucho más grande que la de una casa.' },
  { u: 'est', t: 'mc', q: 'Un hormigón H20 tiene una resistencia de…', o: ['200 kg/cm²', '20 kg/cm²', '2000 kg/cm²', '20 toneladas'], a: 0, e: 'El número indica la resistencia: H13, H17, H20, H25…' },

  /* ---------- 7. LADRILLOS Y MUROS ---------- */
  { u: 'mur', t: 'mc', q: '¿Qué ladrillo es una pieza de arcilla cocida sin perforaciones?', o: ['Ladrillo común macizo', 'Ladrillo hueco', 'Bloque cerámico portante', 'Bloque de hormigón'], a: 0, e: 'Tiene gran resistencia a la compresión y absorbe agua, lo que ayuda a la adherencia del mortero.' },
  { u: 'mur', t: 'mc', q: '¿Para qué se usa el ladrillo común macizo?', o: ['Muros portantes, cimientos, canteros o pilares', 'Solo tabiques livianos', 'Revestimientos de baño', 'Techos'], a: 0, e: 'Se cocina a 850-1000 °C.' },
  { u: 'mur', t: 'mc', q: 'Medidas típicas del ladrillo común para un muro de 15:', o: ['25 × 12 × 5 cm', '8 × 18 × 33 cm', '19 × 18 × 40 cm', '50 × 50 × 10 cm'], a: 0, e: 'Para muro de 20 es de 25 × 18 × 5 cm, y el muro de 30 se hace con 2 ladrillos de 15.' },
  { u: 'mur', t: 'mc', q: '¿Para qué se usa el ladrillo hueco?', o: ['Muros de cerramiento no portantes y tabiques', 'Muros portantes', 'Cimientos', 'Columnas'], a: 0, e: 'Sus huecos lo hacen más liviano y mejoran la aislación térmica y acústica.' },
  { u: 'mur', t: 'mc', q: 'Entre un hueco de 6 y uno de 9 huecos, ¿cuál aísla más?', o: ['El de 9 huecos', 'El de 6 huecos', 'Aíslan igual', 'Ninguno aísla'], a: 0, e: 'Más huecos significan más volumen de aire, y por lo tanto más aislación.' },
  { u: 'mur', t: 'mc', q: 'Medidas del ladrillo hueco para un muro de 15:', o: ['12 × 18 × 33 cm', '8 × 18 × 33 cm', '18 × 18 × 33 cm', '25 × 12 × 5 cm'], a: 0, e: 'Muro de 10: 8 × 18 × 33. Muro de 20: 18 × 18 × 33.' },
  { u: 'mur', t: 'mc', q: '¿Qué ladrillo está diseñado para muros de carga, más robusto que el hueco?', o: ['Bloque cerámico portante', 'Ladrillo hueco de 6', 'Ladrillo de vidrio', 'Panderete'], a: 0, e: 'Tiene más arcilla y compactación, y se cocina a 950-1100 °C.' },
  { u: 'mur', t: 'mc', q: 'El valor K o coeficiente de transmitancia indica la aislación. ¿Qué conviene?', o: ['Un K menor: más aislación', 'Un K mayor: más aislación', 'K igual a cero siempre', 'El K no importa'], a: 0, e: 'Cuanto menor es el K, menos calor pasa a través del muro.' },
  { u: 'mur', t: 'mc', q: 'El revoque grueso también se llama…', o: ['Jaharro', 'Enlucido', 'Carpeta', 'Solado'], a: 0, e: 'Nivela el muro y le da resistencia. Tiene entre 1 y 2 cm.' },
  { u: 'mur', t: 'mc', q: '¿Qué espesor tiene el revoque fino o enlucido?', o: ['2 a 5 mm', '1 a 2 cm', '5 a 10 cm', '20 cm'], a: 0, e: 'Alisa la superficie para poder pintar o revestir. Se hace con cal o yeso.' },
  { u: 'mur', t: 'mc', q: '¿Por qué un muro "de 20" se hace con un ladrillo de 15?', o: ['Porque los revoques suman el espesor que falta', 'Porque el ladrillo se hincha', 'Por un error de medida', 'Porque la mezcla ocupa 5 cm entre hiladas'], a: 0, e: 'El muro terminado es más grueso que el ladrillo solo.' },
  { u: 'mur', t: 'mc', q: '¿Qué es un aparejo?', o: ['La forma en que se disponen los ladrillos en un muro', 'Un tipo de mezcla', 'Una herramienta de nivelación', 'Un plano'], a: 0, e: 'No es casualidad: garantiza estabilidad, resistencia y buena distribución de cargas.' },
  { u: 'mur', t: 'mc', d: 'soga', q: '¿Qué aparejo es?', o: ['Soga', 'Tizón', 'Inglés', 'Panderete'], a: 0, e: 'Se ve el lado más largo del ladrillo. Se usa en muros de cerramiento exterior.' },
  { u: 'mur', t: 'mc', d: 'tizon', q: '¿Qué aparejo es?', o: ['Soga', 'Tizón', 'Inglés', 'Panderete'], a: 1, e: 'Se ve el lado más corto: el muro es más grueso y resistente, apto para muros portantes.' },
  { u: 'mur', t: 'mc', d: 'ingles', q: '¿Qué aparejo es?', o: ['Soga', 'Tizón', 'Inglés', 'Panderete'], a: 2, e: 'Alterna una hilada de soga y una de tizón. Es resistente, rígido y queda lindo en fachada.' },
  { u: 'mur', t: 'mc', q: 'Ladrillos colocados de canto, en una sola hilera, para tabiques interiores: ¿qué aparejo es?', o: ['Panderete', 'Tizón', 'Inglés', 'Soga'], a: 0, e: 'Por su poco espesor no sirve para función estructural.' },
  { u: 'mur', t: 'mc', q: 'En el sistema de estructura independiente, los muros…', o: ['No cumplen función estructural', 'Soportan toda la carga', 'No existen', 'Son de hormigón armado'], a: 0, e: 'Las cargas las llevan losas, vigas, columnas y bases. Es el sistema de los edificios en altura.' },
  { u: 'mur', t: 'mc', q: '¿Qué sistema constructivo no usa vigas ni columnas?', o: ['Muros portantes', 'Estructura independiente', 'Sistema mixto', 'Construcción en altura'], a: 0, e: 'Se usa en casas de baja y mediana altura, con ladrillo macizo o bloque portante.' },
  { u: 'mur', t: 'mc', q: 'Local comercial con H°A° en planta baja y viviendas con muros portantes arriba. ¿Qué sistema es?', o: ['Mixto', 'Independiente', 'Muros portantes', 'En seco'], a: 0, e: 'Combina ambos: todos los elementos cumplen función estructural.' },
  { u: 'mur', t: 'mc', q: '¿Qué herramienta es correcta para cortar ladrillos al hacer un aparejo?', o: ['Cortafrío y maza', 'Serrucho', 'Llana dentada', 'Pala de punta'], a: 0, e: 'Y siempre con gafas y guantes, porque saltan partículas.' },

  /* ---------- 8. DOCUMENTACIÓN TÉCNICA ---------- */
  { u: 'doc', t: 'mc', q: '¿Qué es un plano?', o: ['Un dibujo a escala que muestra dimensiones, formas y ubicaciones exactas', 'Un dibujo artístico libre', 'Una foto de la obra', 'Una lista de precios'], a: 0, e: 'No es arte: es una herramienta de trabajo regida por normas IRAM e ISO.' },
  { u: 'doc', t: 'mc', q: '¿Por qué se dice que el dibujo técnico es un lenguaje universal?', o: ['Por sus normas y convenciones, se entiende en cualquier lugar e idioma', 'Porque se escribe en inglés', 'Porque no tiene reglas', 'Porque lo hace una computadora'], a: 0, e: 'Cualquier técnico puede interpretar y ejecutar el proyecto.' },
  { u: 'doc', t: 'mc', q: 'En un plano, una línea punteada indica…', o: ['Algo que está oculto y no se ve directamente', 'Un error de dibujo', 'Un muro de ladrillo', 'La línea municipal'], a: 0, e: 'Las líneas gruesas indican importancia o cercanía; las finas, lejanía.' },
  { u: 'doc', t: 'mc', q: 'La planta es un corte horizontal visto desde arriba, generalmente a…', o: ['1,20 m de altura', '10 cm de altura', '3 m de altura', 'Nivel del techo'], a: 0, e: 'Permite ver anchos y largos de los locales y el espesor de los muros.' },
  { u: 'doc', t: 'mc', q: 'La vista frontal de un edificio también se llama…', o: ['Fachada', 'Planta', 'Corte longitudinal', 'Replanteo'], a: 0, e: 'Las vistas o elevaciones muestran el exterior y sus alturas.' },
  { u: 'doc', t: 'mc', q: '¿Qué representación muestra espesores de losas, escaleras y alturas de cada nivel?', o: ['Corte', 'Vista', 'Planta', 'Perspectiva'], a: 0, e: 'Si corta a lo largo es longitudinal; a lo ancho, transversal.' },
  { u: 'doc', t: 'mc', q: 'En un plano de arquitectura, los muros de mampostería se rellenan de color…', o: ['Rojo', 'Verde', 'Azul', 'Amarillo'], a: 0, e: 'También se dibuja el equipamiento y se acotan los espacios.' },
  { u: 'doc', t: 'mc', q: '¿Qué es una cota?', o: ['Una anotación numérica que indica la distancia entre dos puntos', 'Un tipo de línea punteada', 'El nombre del plano', 'Un símbolo de puerta'], a: 0, e: 'Un plano acotado tiene las medidas de ancho y largo de todos sus espacios.' },
  { u: 'doc', t: 'mc', q: 'En un plano de estructura, ¿qué significa V512?', o: ['Viga número 12 del quinto nivel', 'Ventana de 5,12 m', 'Viga de 512 cm', 'Columna 5 del nivel 12'], a: 0, e: 'El primer número es el nivel: L105 es la losa 5 del primer nivel y C303 la columna 3 del tercero.' },
  { u: 'doc', t: 'mc', q: '¿Qué tipo de cotas usa el plano de replanteo?', o: ['Cotas acumuladas desde ejes de referencia', 'Cotas parciales comunes', 'No lleva cotas', 'Solo alturas'], a: 0, e: 'Los ejes del plano se trasladan a la obra con hilos guía, y cada muro se ubica respecto de ellos.' },
  { u: 'doc', t: 'mc', q: '¿Cómo se llama la carpeta con todos los planos, planillas y detalles de un proyecto?', o: ['Legajo de obra', 'Código de edificación', 'Plano de replanteo', 'Presupuesto'], a: 0, e: 'Es lo que se entrega a quien tiene que construir.' },
  { u: 'doc', t: 'num', q: 'Un plano está a escala 1:50. Una pared mide 8 cm en el papel. ¿Cuántos metros mide en la realidad?', a: 4, tol: 0, un: 'm', e: '8 cm × 50 = 400 cm = 4 m.' },
  { u: 'doc', t: 'num', q: 'En escala 1:100 medís 6,5 cm en el plano. ¿Cuántos metros son en la realidad?', a: 6.5, tol: 0, un: 'm', e: '6,5 cm × 100 = 650 cm = 6,5 m.' },
  { u: 'doc', t: 'num', q: 'Un dormitorio mide 3 m de ancho. ¿Cuántos cm mide dibujado a escala 1:50?', a: 6, tol: 0, un: 'cm', e: '300 cm ÷ 50 = 6 cm.' },
  { u: 'doc', t: 'mc', q: '¿Qué escala se usa en la mayoría de las plantas?', o: ['1:100', '1:1', '1:5000', '10:1'], a: 0, e: 'La 1:50 da más detalle y la 1:1000 se usa para barrios o ciudades.' },
  { u: 'doc', t: 'mc', q: 'Dibujar un chip electrónico más grande que en la realidad es usar una escala de…', o: ['Ampliación', 'Reducción', 'Natural', 'Urbanística'], a: 0, e: 'La escala natural es 1:1: medidas reales.' },
  { u: 'doc', t: 'mc', q: '¿Qué separa el espacio público del terreno privado?', o: ['La línea municipal', 'El eje medianero', 'La cota', 'El hilo guía'], a: 0, e: 'Construir más allá de la línea municipal invade el espacio público y es ilegal.' },
  { u: 'doc', t: 'mc', q: 'El muro construido sobre el eje que separa dos terrenos vecinos se llama…', o: ['Medianera', 'Tabique', 'Fachada', 'Línea municipal'], a: 0, e: 'Es compartido por ambos propietarios.' },
  { u: 'doc', t: 'mc', q: 'Las alturas máximas, los retiros y las medidas mínimas de los locales las define…', o: ['El código de edificación', 'El corralón', 'El capataz', 'El plano de estructura'], a: 0, e: 'Cada ciudad o municipio tiene el suyo y todo proyecto debe cumplirlo.' },
  { u: 'doc', t: 'num', q: 'Para verificar la escuadra del replanteo medís 3 m sobre un hilo y 4 m sobre el otro. ¿Cuántos metros tiene que dar la diagonal?', a: 5, tol: 0, un: 'm', e: 'Por Pitágoras: √(3² + 4²) = √25 = 5 m. Si da 5, el ángulo es recto.' }
];

window.MATERIAS = window.MATERIAS || [];
window.MATERIAS.push(Object.assign(MATERIA, { units: UNITS, q: PREGUNTAS, labs: LABS, biblio: BIBLIO }));
})();
