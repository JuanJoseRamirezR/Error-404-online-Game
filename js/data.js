const HUM = [
  "...OOOOOO...",
  "..OHHHHHHO..",
  ".OHHHHhHHHO.",
  ".OHSSSSSSHO.",
  ".OSSSSSSSSO.",
  ".OSsSSSSsSO.",
  "..OSSMMSSO..",
  "...OOssOO...",
  "..OCCCCCCO..",
  ".OCCCccCCCO.",
  "OSCCCccCCCSO",
  "OSCCCccCCCSO",
  ".OCCCCCCCCO.",
  ".OCcCCCCcCO.",
  "..ODD..DDO..",
  ".OODD..DDOO."
];

const BUGS = [
  "D..D....D..D",
  "...D....D...",
  "..GGGGGGGG..",
  ".GGGGGGGGGG.",
  ".GGRRGGRRGG.",
  "GGGGGGGGGGGG",
  "GGWWWWWWWWGG",
  ".GGGGGGGGGG.",
  "..GGGGGGGG.."
];

const PORTRAIT_HUM = [
  "....OOOOOOOO....",
  "..OOHHHHHHHHOO..",
  ".OHHHHHHHHHHHHO.",
  ".OHHHhHHHHhHHHO.",
  ".OHHSSSSSSSSHH0.",
  ".OHSSSSSSSSSSHO.",
  ".OSSSSSSSSSSSSO.",
  ".OSSsSSSSSSsSSO.",
  ".OSSSSSSSSSSSSO.",
  "..OSSSSSSSSSSO..",
  "...OOSSSSSSOO...",
  "....OOssssOO....",
  "..OOCCCCCCCCOO..",
  ".OCCCCccccCCCCO.",
  "OOCCCCccccCCCCOO",
  "OCCCCCCccCCCCCCO"
];

const PORTRAIT_BUG = [
  ".DD..........DD.",
  "..DD........DD..",
  "...GGGGGGGGGG...",
  "..GGGGGGGGGGGG..",
  ".GGRRRGGGGRRRGG.",
  ".GGRWRGGGGRWRGG.",
  "GGGGGGGGGGGGGGGG",
  "GGWWWWWWWWWWWWGG",
  "GGWDDWDDWDDWDDWG",
  "GGWWWWWWWWWWWWGG",
  ".GGGGGGGGGGGGGG.",
  "..GGGGGGGGGGGG..",
  "...D..D..D..D...",
  "..D...D..D...D.."
];

const BP = { G: "#3ddc84", R: "#ff3b3b", D: "#0f4a2a", W: "#fff" };

function mkPal(H, h, S, s, C, c) {
  return { O: "#120c1f", H, h, S, s, C, c, D: "#2a2036", M: "#b5524a", "0": "#120c1f" };
}

const NOVA_DATA = {
  n: "Nova",
  pal: mkPal("#2b1c40", "#190f26", "#f4cfb0", "#d9a984", "#3df0ff", "#1a9cb0"),
  acc: [[4, 1, "#ffd34d"], [7, 1, "#ffd34d"], [5, 10, "#7b5cff"], [6, 10, "#7b5cff"]],
  pAcc: [[5, 2, "#ffd34d"], [6, 2, "#ffd34d"], [9, 2, "#ffd34d"], [10, 2, "#ffd34d"], [7, 13, "#7b5cff"], [8, 13, "#7b5cff"]]
};

const PROLOGUE = [
  "Laboratorio Chronos, año 2026. Eres Nova, becaria de sistemas temporales.",
  "Para ahorrar tiempo, subiste un parche rápido al reactor temporal sin ejecutar pruebas unitarias.",
  "¡BOOM! El núcleo estalla en 5 «Llaves de Código» que salen disparadas hacia 5 épocas clave.",
  "Tu Brazalete Chronos aún tiene carga para viajar en orden cronológico y recuperarlas. ¡Repara tu error!"
];

const ERAS = [
  {
    id: 0,
    n: "Ada Lovelace",
    y: 1843,
    keyName: "Llave de la Lógica",
    trait: "Perfeccionismo matemático extremo",
    bg: ["#2a1b0e", "#7a582b"],
    ac: "#e0a84a",
    pal: mkPal("#5a3418", "#3b2010", "#f4cfa8", "#dba884", "#8a46c8", "#6a2fa0"),
    acc: [[9, 1, "#ff6fa5"], [10, 1, "#ff6fa5"], [10, 2, "#ff6fa5"]],
    pAcc: [[11, 2, "#ff6fa5"], [12, 2, "#ff6fa5"], [12, 3, "#ff6fa5"], [7, 13, "#ffd34d"], [8, 13, "#ffd34d"]],
    propName: "Telar de Tarjetas",
    propNote: "Notas de Babbage: «La Máquina Analítica teje patrones algebraicos igual que el telar de Jacquard teje flores».",
    logTitle: "Fragmento de Telemetría #01",
    logText: "REGISTRO CHRONOS: El pulso inicial no vino del exterior. Se originó en la terminal local de la becaria Nova.",
    intro: [
      "¡Alto ahí, intrusa! Esta llave dorada cayó sobre mi Máquina Analítica y me muestra cálculos infinitos.",
      "Soy Ada Lovelace. Si no dominas el lenguaje binario de mis tarjetas perforadas, ¡jamás te daré la Llave de la Lógica!"
    ],
    bye: "Tu razonamiento es impecable. Toma la Llave de la Lógica; lleva este conocimiento más allá de los simples números.",
    challenges: [
      {
        t: "switches",
        stage: "MISIÓN DE ÉPOCA · Tarjetas Perforadas",
        q: "La Máquina Analítica necesita el valor decimal 21 en binario de 5 bits para calibrar sus engranajes. Activa los interruptores:",
        labels: ["16", "8", "4", "2", "1"],
        target: 21,
        h: "Enciende los bits que suman 21: 16 + 4 + 1 (10101)."
      },
      {
        t: "order",
        stage: "MISIÓN DE ÉPOCA · Primer Algoritmo",
        q: "Ordena los pasos del algoritmo de Ada para calcular una serie antes de imprimirla:",
        items: [
          "Imprimir el resultado final en tarjeta",
          "Inicializar variables de trabajo (V1, V2)",
          "Repetir ciclo actualizando valores",
          "Definir condición de parada del ciclo"
        ],
        answer: [1, 3, 2, 0],
        h: "Primero se preparan las variables, luego el límite del ciclo, después se ejecuta y al final se imprime."
      },
      {
        t: "choice",
        stage: "DUELO DE LÓGICA · Guardiana de 1843",
        q: "¿Qué visión revolucionaria distinguió a Ada Lovelace de Charles Babbage?",
        o: [
          "Comprendió que una máquina podía manipular símbolos (música, lógica) y no solo números",
          "Inventó los transistores de silicio en Londres",
          "Creó el primer sistema operativo multitarea"
        ],
        c: 0,
        h: "En sus Notas de 1843 anticipó la computación moderna más allá de la aritmética."
      }
    ]
  },
  {
    id: 1,
    n: "Grace Hopper",
    y: 1947,
    keyName: "Llave del Compilador",
    trait: "Rigor militar y obsesión por depurar",
    bg: ["#0c1530", "#25428a"],
    ac: "#6f9bff",
    pal: mkPal("#c4c4d2", "#9a9ab0", "#f4d2b2", "#dcae8a", "#24367a", "#16224f"),
    acc: [[3, 1, "#f4f4f4"], [4, 1, "#f4f4f4"], [5, 1, "#f4f4f4"], [6, 1, "#f4f4f4"], [7, 1, "#f4f4f4"], [8, 1, "#f4f4f4"], [3, 11, "#ffd34d"], [8, 11, "#ffd34d"]],
    pAcc: [[4, 1, "#f4f4f4"], [5, 1, "#f4f4f4"], [6, 1, "#f4f4f4"], [7, 1, "#f4f4f4"], [8, 1, "#f4f4f4"], [9, 1, "#f4f4f4"], [10, 1, "#f4f4f4"], [11, 1, "#f4f4f4"], [4, 14, "#ffd34d"], [11, 14, "#ffd34d"]],
    propName: "Bitácora del Mark II",
    propNote: "Bitácora 9/Sep/1947: «Relé #70 panel F: polilla retirada. Primer caso real de un bug encontrado».",
    logTitle: "Fragmento de Telemetría #02",
    logText: "TRAZA DE COMPILACIÓN: Advertencia ignorada -> 'Parche v0.9 subido con bandera --sin-pruebas'.",
    intro: [
      "¡Firmes! Soy la contraalmirante Grace Hopper. Un artefacto temporal cayó en el Harvard Mark II y atrajo fallos por todas partes.",
      "Demuestra que sabes depurar errores reales antes de reclamar la Llave del Compilador."
    ],
    bye: "Buen trabajo, marinero. Recuerda: es más fácil pedir perdón que pedir permiso, ¡pero nunca sin depurar!",
    challenges: [
      {
        t: "bugfix",
        stage: "MISIÓN DE ÉPOCA · Caza del Bug en el Mark II",
        q: "Esta subrutina del Mark II quedó atrapada leyendo el mismo relé para siempre. Haz clic en la línea con el error:",
        lines: [
          "1: puntero = 0",
          "2: MIENTRAS puntero < 4 HACER:",
          "3:    leer_rele(puntero)",
          "4:    puntero = 0"
        ],
        badLine: 3,
        fixNote: "¡Exacto! Reiniciar puntero = 0 dentro del ciclo impide llegar a 4 (bucle infinito).",
        h: "Observa qué ocurre con la variable 'puntero' al final de cada vuelta."
      },
      {
        t: "order",
        stage: "MISIÓN DE ÉPOCA · Compilador A-0",
        q: "Ordena el proceso mediante el cual un compilador transforma código humano en ejecutable:",
        items: [
          "Generar instrucciones binarias para la máquina",
          "Escribir código fuente en lenguaje legible",
          "Analizar sintaxis y detectar errores de escritura",
          "Ejecutar el programa en el procesador"
        ],
        answer: [1, 2, 0, 3],
        h: "El humano escribe, el compilador revisa y traduce a binario, y finalmente la máquina ejecuta."
      },
      {
        t: "choice",
        stage: "DUELO DE LÓGICA · Guardiana de 1947",
        q: "¿Por qué la comunidad informática se resistía inicialmente al primer compilador de Hopper?",
        o: [
          "Creían que las computadoras solo debían hacer aritmética y no traducir lenguajes",
          "Porque no existía la electricidad en 1952",
          "Porque requería conexión satelital"
        ],
        c: 0,
        h: "Ella misma dijo que nadie creía que una máquina pudiera escribir programas."
      }
    ]
  },
  {
    id: 2,
    n: "Alan Turing",
    y: 1950,
    keyName: "Llave del Algoritmo",
    trait: "Paranoia analítica: duda si Nova es humana",
    bg: ["#081922", "#184e60"],
    ac: "#3dffb0",
    pal: mkPal("#6a4426", "#47291a", "#f2cfae", "#d9ab86", "#56708c", "#3a5068"),
    acc: [[5, 9, "#c0392b"], [6, 9, "#c0392b"], [5, 10, "#c0392b"], [6, 10, "#c0392b"], [5, 11, "#c0392b"], [6, 11, "#c0392b"]],
    pAcc: [[7, 12, "#c0392b"], [8, 12, "#c0392b"], [7, 13, "#c0392b"], [8, 13, "#c0392b"], [7, 14, "#c0392b"], [8, 14, "#c0392b"]],
    propName: "Rotores Bombe",
    propNote: "Nota de Bletchley Park: «Una clave simétrica XOR se revierte aplicando exactamente la misma clave».",
    logTitle: "Fragmento de Telemetría #03",
    logText: "ANÁLISIS DE ENTORNO: La anomalía contiene un bucle infinito idéntico a un borrador guardado en tu PC.",
    intro: [
      "Un momento… apareces de la nada con una llave energética. ¿Cómo sé que no eres una máquina imitando a una persona?",
      "Soy Alan Turing. Supera mi prueba de descifrado y lógica formal si quieres la Llave del Algoritmo."
    ],
    bye: "Tu intuición supera la fuerza bruta. Toma la llave; el futuro de las máquinas pensantes está en tus manos.",
    challenges: [
      {
        t: "switches",
        stage: "MISIÓN DE ÉPOCA · Cifrado XOR de Bletchley",
        q: "Para descifrar una señal, aplica XOR bit a bit entre la clave 1010 y el mensaje 0110 (1 si son distintos, 0 si son iguales):",
        labels: ["Bit 4", "Bit 3", "Bit 2", "Bit 1"],
        target: 12,
        h: "Compara columna por columna: (1^0)=1, (0^1)=1, (1^1)=0, (0^0)=0 -> 1100 (12)."
      },
      {
        t: "order",
        stage: "MISIÓN DE ÉPOCA · Máquina de Turing",
        q: "Ordena el ciclo fundamental de ejecución de una Máquina de Turing:",
        items: [
          "Mover el cabezal a la izquierda o derecha",
          "Leer el símbolo actual en la cinta infinita",
          "Escribir el nuevo símbolo según la regla",
          "Consultar la tabla de transición de estados"
        ],
        answer: [1, 3, 2, 0],
        h: "Primero lee la cinta, decide según su estado, escribe y al final desplaza el cabezal."
      },
      {
        t: "choice",
        stage: "DUELO DE LÓGICA · Guardián de 1950",
        q: "En su célebre artículo de 1950, ¿cómo propuso Turing evaluar si una máquina puede «pensar»?",
        o: [
          "Mediante el Juego de la Imitación: si un interrogador no distingue sus respuestas de las de un humano",
          "Midiendo cuánto calor disipan sus tubos de vacío",
          "Contando cuántos números primos calcula por segundo"
        ],
        c: 0,
        h: "Hoy se conoce universalmente como el Test de Turing."
      }
    ]
  },
  {
    id: 3,
    n: "Margaret Hamilton",
    y: 1969,
    keyName: "Llave de la Fiabilidad",
    trait: "Control absoluto bajo presión crítica",
    bg: ["#070f20", "#1e335e"],
    ac: "#74c69d",
    pal: mkPal("#3b2314", "#24140a", "#f5d0b0", "#deb08c", "#2d6a4f", "#1b4332"),
    acc: [[2, 4, "#111"], [3, 4, "#111"], [8, 4, "#111"], [9, 4, "#111"], [5, 9, "#f4f4f4"], [6, 9, "#f4f4f4"]],
    pAcc: [[3, 6, "#111"], [4, 6, "#111"], [5, 6, "#111"], [10, 6, "#111"], [11, 6, "#111"], [12, 6, "#111"], [7, 12, "#f4f4f4"], [8, 12, "#f4f4f4"]],
    propName: "Consola DSKY Apolo",
    propNote: "Manual MIT Instrumentation Lab: «Si la cola de procesos se llena, el Ejecutivo descarta pantallas y protege el motor».",
    logTitle: "Fragmento de Telemetría #04",
    logText: "DIAGNÓSTICO DE FALLO: El reactor colapsó porque no tenía aislamiento entre tareas críticas y pruebas.",
    intro: [
      "¡Alarma 1202 en curso! Soy Margaret Hamilton. Esa llave sobrecargó la computadora de guiado del Apolo 11.",
      "En un sistema de tiempo real, un error de prioridad cuesta vidas. Demuestra disciplina de ingeniería."
    ],
    bye: "Sistemas nominales. Nunca subestimes el software: es lo que mantiene a la misión con vida.",
    challenges: [
      {
        t: "order",
        stage: "MISIÓN DE ÉPOCA · Alarma 1202 del Apolo 11",
        q: "La computadora está saturada durante el descenso lunar. Ordena las tareas de MAYOR a MENOR prioridad:",
        items: [
          "Actualizar luces decorativas del panel",
          "Control de descenso y encendido del motor",
          "Enviar telemetría secundaria a Houston",
          "Calcular altitud y velocidad con el radar"
        ],
        answer: [1, 3, 2, 0],
        h: "Primero evitar estrellarse (motor y radar), luego comunicar y al final lo visual."
      },
      {
        t: "bugfix",
        stage: "MISIÓN DE ÉPOCA · Sistema Tolerante a Fallos",
        q: "El módulo de aterrizaje se congela porque espera una tarea no crítica. Marca la línea culpable:",
        lines: [
          "1: ejecutar_guiado_motor()",
          "2: leer_radar_altitud()",
          "3: ESPERAR_BLOQUEANTE(pantalla_auxiliar)",
          "4: verificar_combustible()"
        ],
        badLine: 2,
        fixNote: "¡Correcto! Una espera bloqueante por una pantalla secundaria detiene el control de vuelo.",
        h: "Busca la instrucción que detiene todo el flujo esperando algo secundario."
      },
      {
        t: "choice",
        stage: "DUELO DE LÓGICA · Guardiana de 1969",
        q: "¿Por qué el software del Apolo 11 NO abortó el alunizaje cuando saltó la alarma 1202?",
        o: [
          "Porque usaba ejecución asíncrona por prioridades, descartando tareas bajas para salvar las críticas",
          "Porque los astronautas apagaron la computadora y aterrizaron a ojo",
          "Porque la alarma 1202 significaba que ya habían aterrizado"
        ],
        c: 0,
        h: "El sistema ejecutivo diseñado por el equipo de Hamilton limpió la cola de baja prioridad."
      }
    ]
  },
  {
    id: 4,
    n: "Linus Torvalds",
    y: 1991,
    keyName: "Llave del Código Abierto",
    trait: "Sarcasmo directo y cero tolerancia al código sucio",
    bg: ["#0d1b14", "#214a36"],
    ac: "#4cf08a",
    pal: mkPal("#5c4028", "#3d2918", "#f2c9a0", "#d9a77c", "#d97724", "#a65614"),
    acc: [[5, 10, "#ffd34d"], [6, 10, "#ffd34d"], [4, 11, "#222"], [7, 11, "#222"]],
    pAcc: [[7, 13, "#ffd34d"], [8, 13, "#ffd34d"], [6, 14, "#222"], [9, 14, "#222"]],
    propName: "Terminal Linux 0.01",
    propNote: "Regla de repositorio: «Nunca hagas push directo a main sin revisar diffs ni correr pruebas».",
    logTitle: "Fragmento de Telemetría #05",
    logText: "HISTORIAL GIT REVELADO: Commit '404bad' por Nova -> 'Subiendo directo a main sin revisar'.",
    intro: [
      "Genial, otra persona tocando producción sin leer la documentación. Soy Linus Torvalds.",
      "Esta llave está llena de código espagueti. Si quieres llevártela, demuestra que sabes trabajar con control de versiones."
    ],
    bye: "Nada mal. Hablar es barato, pero acabas de demostrarlo con hechos. Tienes las 5 llaves; ve a arreglar tu desastre.",
    challenges: [
      {
        t: "bugfix",
        stage: "MISIÓN DE ÉPOCA · Revisión de Parche en el Kernel",
        q: "Un colaborador envió este parche de seguridad, pero deja pasar a cualquiera. Haz clic en la línea con el bug:",
        lines: [
          "1: funcion verificar_acceso(usuario):",
          "2:    si (usuario.es_admin = verdadero):",
          "3:       permitir_nucleo()",
          "4:    retornar falso"
        ],
        badLine: 1,
        fixNote: "¡Bien visto! Usó asignación (=) en vez de comparación (==), volviendo admin a todos.",
        h: "Fíjate en el operador dentro del condicional 'si (...)'."
      },
      {
        t: "order",
        stage: "MISIÓN DE ÉPOCA · Flujo Profesional en Git",
        q: "Ordena el flujo correcto para corregir un error sin dañar la rama principal (main):",
        items: [
          "Fusionar (merge) a main tras aprobar pruebas",
          "Crear una rama aislada (git checkout -b fix)",
          "Confirmar cambios con mensaje claro (git commit)",
          "Ejecutar pruebas automatizadas en la rama"
        ],
        answer: [1, 2, 3, 0],
        h: "Aísla en una rama, guarda el commit, prueba el código y solo al final fusiona."
      },
      {
        t: "choice",
        stage: "DUELO DE LÓGICA · Guardián de 1991",
        q: "¿Qué resume la llamada «Ley de Linus» en el desarrollo de software libre?",
        o: [
          "«Dados suficientes ojos, todos los bugs son superficiales»: la revisión abierta detecta fallos rápido",
          "«Todo software debe compilarse en menos de 10 segundos»",
          "«Nunca se debe usar más de una rama en un repositorio»"
        ],
        c: 0,
        h: "Trata sobre el poder de la auditoría comunitaria frente al código cerrado."
      }
    ]
  }
];

const BOSS = {
  n: "EL BUG TEMPORAL (Parche v0.9-hotfix)",
  intro: [
    "¡GRRR-ERROR! ¡Al unir las 5 llaves me has dado forma completa!",
    "¿No me reconoces, Nova? ¡SOY TU PARCHE SIN PROBAR! El bucle infinito que subiste a Chronos sin revisar.",
    "Cada llave que trajiste ahora alimenta mi núcleo. ¡Intenta depurarme si puedes!"
  ],
  challenges: [
    {
      t: "bugfix",
      stage: "ACTO 3 · Núcleo Corrupto de Chronos",
      q: "Este es tu código original que rompió el reactor. Identifica la línea que desata el caos temporal:",
      lines: [
        "1: energia_reactor = 100",
        "2: mientras energia_reactor > 0:",
        "3:    abrir_portal(epoca_aleatoria)",
        "4:    // falta reducir energia_reactor"
      ],
      badLine: 1,
      fixNote: "El bucle 'mientras energia_reactor > 0' nunca termina porque la energía jamás disminuye.",
      h: "La condición del bucle siempre permanece verdadera."
    },
    {
      t: "order",
      stage: "ACTO 3 · Protocolo de Estabilización",
      q: "Aplica todo lo aprendido de los 5 Guardianes para contener el núcleo en orden:",
      items: [
        "Ejecutar batería de pruebas antes de activar (Hopper/Torvalds)",
        "Aislar el bucle en un entorno controlado (Hamilton)",
        "Verificar la lógica binaria de los sellos (Ada/Turing)",
        "Estabilizar el reactor Chronos"
      ],
      answer: [1, 2, 0, 3],
      h: "Primero contén el fallo, verifica la lógica, prueba el parche y finalmente estabiliza."
    }
  ]
};