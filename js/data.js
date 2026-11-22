var PEOPLE = [
  {
    n: "Ada Lovelace",
    y: 1843,
    bg: ["#3b2a1a", "#8a6a3a"],
    intro: [
      "¡Cielos! Esta caja luminosa… ¿es una Máquina Analítica? Soy Ada, y mi época está a 183 años.",
      "Tu reactor Chronos se rompió por un bug. Si demuestro lógica, liberará un fragmento de código.",
      "Mi trabajo fue ver que una máquina podía calcular más que números. ¡Probemos!"
    ],
    bye: "Fragmentos reunidos. Dile al mundo que las máquinas algún día compondrán música. ¡Adiós!",
    ch: [
      {
        t: "input",
        q: "Las tarjetas perforadas usan binario. Convierte 1011 a decimal.",
        a: ["11"],
        h: "8 + 0 + 2 + 1"
      },
      {
        t: "choice",
        q: "¿Por qué se considera a Ada la autora del primer programa?",
        o: [
          "Inventó el lenguaje C",
          "Escribió un algoritmo de números de Bernoulli para la Máquina Analítica",
          "Construyó el primer chip"
        ],
        c: 1,
        h: "Trabajó con Charles Babbage."
      },
      {
        t: "input",
        q: "Completa la secuencia: 1, 1, 2, 3, 5, 8, ?",
        a: ["13"],
        h: "Suma los dos anteriores."
      }
    ]
  },
  {
    n: "Alan Turing",
    y: 1950,
    bg: ["#0a1f2a", "#1d5a6e"],
    intro: [
      "Fascinante. Un aparato que cabe en la mano y piensa. Soy Alan Turing.",
      "Pregunto desde 1950: ¿pueden pensar las máquinas? Aquí parece que sí… y también fallan.",
      "Resuelve mis enigmas y el reactor me devolverá a casa."
    ],
    bye: "Eficiente. Volveré a mi laboratorio a escribir sobre máquinas que aprenden. ¡Hasta luego!",
    ch: [
      {
        t: "input",
        q: "Descifra con César (3 posiciones hacia atrás): FRGLJR",
        a: ["codigo", "código"],
        h: "F→C, R→O…"
      },
      {
        t: "choice",
        q: "¿Qué es una máquina de Turing?",
        o: [
          "Un modelo teórico de computación",
          "Un procesador Intel",
          "Un robot industrial"
        ],
        c: 0,
        h: "Es un concepto matemático."
      },
      {
        t: "input",
        q: "for i in range(2,7): print(«hola»)  ¿Cuántas veces imprime?",
        a: ["5"],
        h: "range(2,7) va de 2 a 6."
      }
    ]
  },
  {
    n: "Grace Hopper",
    y: 1947,
    bg: ["#101a3a", "#2c4a9a"],
    intro: [
      "¡Atención! Soy la contraalmirante Grace Hopper. Nadie me dijo que habría wifi en el futuro.",
      "En 1947 encontramos una polilla dentro del Mark II. Así nació la palabra bug.",
      "¡Depuremos este reactor, marinero!"
    ],
    bye: "Misión cumplida. Más vale pedir perdón que pedir permiso. ¡A sus puestos!",
    ch: [
      {
        t: "choice",
        q: "¿Qué creó Grace Hopper en 1952?",
        o: [
          "El primer compilador (A-0)",
          "El primer videojuego",
          "Internet"
        ],
        c: 0,
        h: "Traduce código humano a máquina."
      },
      {
        t: "choice",
        q: "¿De dónde viene popularmente el término bug?",
        o: [
          "Una polilla en el Harvard Mark II",
          "Un virus biológico",
          "Un cable roto"
        ],
        c: 0,
        h: "Ocurrió en 1947."
      },
      {
        t: "input",
        q: "x = 5; x = x*2 + 1   ¿Cuánto vale x?",
        a: ["11"],
        h: "Primero multiplica."
      }
    ]
  },
  {
    n: "Margaret Hamilton",
    y: 1969,
    bg: ["#091326", "#243b6b"],
    intro: [
      "Houston, tenemos una anomalía temporal. Soy Margaret Hamilton, directora de software del Apolo 11.",
      "En 1969 nuestro sistema evitó abortar el alunizaje priorizando tareas críticas.",
      "Apliquemos ingeniería de software confiable para estabilizar Chronos."
    ],
    bye: "Telemetría nominal. El software nunca es un detalle secundario. ¡Buen viaje, Nova!",
    ch: [
      {
        t: "choice",
        q: "¿Cómo salvó el software de Hamilton el alunizaje del Apolo 11?",
        o: [
          "Apagando el motor",
          "Priorizando tareas críticas ante sobrecarga",
          "Reiniciando la nave a mano"
        ],
        c: 1,
        h: "Ejecución asíncrona con prioridades."
      },
      {
        t: "input",
        q: "if alarma == 1202: prio = 1 else: prio = 0. Con alarma = 1202, ¿qué vale prio?",
        a: ["1"],
        h: "La condición del if se cumple."
      },
      {
        t: "choice",
        q: "¿Qué disciplina ayudó a consolidar Margaret Hamilton?",
        o: [
          "Ingeniería de Software",
          "Realidad Virtual",
          "Computación Cuántica"
        ],
        c: 0,
        h: "Desarrollo formal de sistemas críticos."
      }
    ]
  },
  {
    n: "Linus Torvalds",
    y: 1991,
    bg: ["#102118", "#26543d"],
    intro: [
      "¡Hola! Estaba compilando un kernel libre en 1991 y aparecí en tu laboratorio. Soy Linus Torvalds.",
      "Un reactor cerrado sin control de versiones es una receta para el desastre.",
      "Hagamos un commit limpio y arreglemos este desastre."
    ],
    bye: "Código fusionado sin conflictos. Hablar es barato, enséñame el código. ¡Nos vemos!",
    ch: [
      {
        t: "choice",
        q: "¿Qué dos proyectos fundamentales creó Linus Torvalds?",
        o: [
          "Windows y Excel",
          "El kernel Linux y el sistema Git",
          "Python y Django"
        ],
        c: 1,
        h: "Un sistema operativo libre y un control de versiones."
      },
      {
        t: "input",
        q: "Evalúa en lógica booleana: (False AND True) OR True  (responde true o false)",
        a: ["true", "verdadero"],
        h: "False OR True siempre es verdadero."
      },
      {
        t: "choice",
        q: "¿Qué comando de Git guarda una instantánea de los cambios preparados?",
        o: [
          "git commit",
          "git clone",
          "git reset"
        ],
        c: 0,
        h: "Confirma los cambios en el historial."
      }
    ]
  }
];

var BOSS = {
  n: "EL BUG TEMPORAL",
  intro: [
    "¡SOY EL BUG QUE ROMPIÓ CHRONOS! Un bucle infinito me alimenta.",
    "Los cinco pioneros se fueron… pero tú aún debes derrotarme. ¡Parchea mi código!"
  ],
  ch: [
    {
      t: "choice",
      q: "while x < 3: print(x)   (x nunca cambia). ¿Qué falla?",
      o: [
        "Es un bucle infinito",
        "Error de sintaxis",
        "Imprime 3 veces"
      ],
      c: 0,
      h: "La condición siempre se cumple."
    },
    {
      t: "input",
      q: "len(«chronos») + 3 = ?",
      a: ["10"],
      h: "«chronos» tiene 7 letras."
    },
    {
      t: "choice",
      q: "¿Cómo evitamos que este bug regrese a producción?",
      o: [
        "No volver a programar",
        "Pruebas unitarias y validación de bordes",
        "Borrar el repositorio"
      ],
      c: 1,
      h: "Verificar condiciones de parada."
    }
  ]
};

var TOTAL = 18;