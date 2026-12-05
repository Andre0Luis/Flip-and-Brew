import type { Content } from './types';

// Las frases son traducciones libres hechas para la app. Consulta la obra original para citar.
export const es: Content = {
  "help": [
    {
      "id": "cup",
      "title": "La taza",
      "body": [
        "Elige la cafetera en Inicio y toca Empezar, o pon el móvil boca abajo.",
        "La taza se llena mientras estás lejos. Cuenta por el reloj, así que sigue bien con la pantalla apagada.",
        "Coger el móvil termina la taza. ¿Paraste antes? Te llevas lo que se llenó. Menos de 30 segundos no cuenta.",
        "Si al voltear no empieza la taza, calibra el sensor en Ajustes."
      ]
    },
    {
      "id": "offline",
      "title": "El móvil guardado también cuenta",
      "body": [
        "Con el acceso de uso (en iPhone, Tiempo en pantalla), el tiempo con la pantalla bloqueada se vuelve tiempo offline solo. No hace falta abrir la app ni empezar una taza.",
        "Mirar la hora o una notificación en la pantalla de bloqueo no lo rompe: solo cuenta como uso el tiempo desbloqueado.",
        "Solo queda fuera tu sueño mínimo (6 h por defecto; cámbialo en Ajustes, de 4 a 9 h). El tiempo de las tazas no cuenta dos veces.",
        "Ese tiempo aparece en Inicio, en el registro de Bienestar y en el ranking semanal. La meta, la racha y el equilibrio siguen contando solo las tazas."
      ],
      "ios": ["En iPhone el tiempo de pantalla es una estimación de 15 en 15 minutos y no hay conteo de desbloqueos."]
    },
    {
      "id": "coins",
      "title": "Monedas y tienda",
      "body": [
        "En la taza, cada minuto es 1 moneda. Cafetera, taza y paquete de café pueden subir la ganancia.",
        "Por el móvil guardado: 1 moneda cada 10 minutos después del sueño mínimo, sin tope diario. Cada día se paga al día siguiente.",
        "Las misiones, la práctica del día y los artículos también dan monedas. Compran cafeteras, tazas y cafés en la Guía.",
        "Los check-ins en días seguidos y el tiempo offline dan descuento en las cafeteras."
      ]
    },
    {
      "id": "notices",
      "title": "Avisos",
      "body": [
        "En Ajustes activas la frase de la mañana, el recordatorio del check-in y el resumen del día a las 20 h.",
        "Los me gusta y comentarios llegan sin decir quién fue.",
        "Con la app cerrada, el sistema decide cuándo actualizar, así que un aviso puede retrasarse."
      ],
      "android": ["Hay además un aviso a los 100 desbloqueos y una taza fija que muestra cómo se llena."],
      "ios": ["En iPhone el retraso puede llegar a unas horas. Abrir la app actualiza al momento."]
    },
    {
      "id": "community",
      "title": "Comunidad y ranking",
      "body": [
        "Elige un apodo, busca amigos por apodo y acepta las solicitudes.",
        "Publicaciones, fotos, me gusta y comentarios solo los ven tú y tus amigos.",
        "El ranking suma el tiempo offline desde el lunes y se envía solo. Entre amigos aparece siempre; en el general solo si lo activas.",
        "En el ranking el descuento de sueño nunca baja de 6 h. Puedes desactivar el tiempo automático en Ajustes."
      ]
    },
    {
      "id": "wellbeing",
      "title": "Bienestar",
      "body": [
        "Resumen trae las misiones, la meta, el registro offline y el uso del móvil.",
        "El equilibrio va de 0 a 100: la mitad es la meta diaria, 30% tazas terminadas y 20% la racha.",
        "Un día entra en la racha con al menos 10 minutos en tazas.",
        "En Patrones ves tus mejores horas, qué interrumpe tus tazas, ánimo y energía."
      ]
    },
    {
      "id": "pomodoro",
      "title": "Pomodoro",
      "body": [
        "En Inicio, cambia al modo Pomodoro: 25 minutos de foco y 5 de pausa, con una pausa larga cada 4 focos.",
        "Los tiempos se ajustan en Ajustes."
      ]
    },
    {
      "id": "latte",
      "title": "Latte art",
      "body": [
        "En Aprender lees los pasos de la leche, el vertido y cada diseño.",
        "En el simulador el dedo es el pico de la jarra: quieto, el charco crece; rápido, el trazo se afina.",
        "Cada taza admite un solo vertido. Termina con un tirón rápido que cruce el diseño.",
        "El sonido se puede apagar en el propio simulador."
      ]
    },
    {
      "id": "widgets",
      "title": "Widgets",
      "body": [
        "Hay cinco widgets: frase del día, taza en curso, racha y monedas, meta de hoy y misiones."
      ],
      "android": ["Para añadirlo, mantén pulsado un hueco de la pantalla de inicio y elige Widgets."],
      "ios": ["Para añadirlo, mantén pulsada la pantalla de inicio, toca Editar y luego Añadir widget."]
    },
    {
      "id": "tips",
      "title": "Consejos",
      "body": [
        "Empieza con una taza corta a una hora fija, como justo después de comer.",
        "Deja el móvil en otra habitación: boca abajo ayuda, lejos ayuda más.",
        "¿Lo cogiste antes de tiempo? Anota por qué. Los patrones muestran lo que más te arrastra.",
        "La primera hora del día sin pantalla vale oro, y ahora cuenta sola."
      ]
    },
    {
      "id": "privacy",
      "title": "Tus datos",
      "body": [
        "Pantalla, desbloqueos y horarios se quedan en el aparato. La app no sabe qué apps usas.",
        "A la comunidad solo va el total semanal de tiempo offline y de tazas.",
        "La política completa y el borrado de la cuenta están en Ajustes."
      ]
    }
  ],
  creator: {
    title: 'Por qué existe esta app',
    byline: 'André Luis Teixeira, quien construyó Flip & Brew',
    motto: 'Every second counts.',
    blocks: [
      { heading: 'Quién la hace', text: 'Soy André Luis, ingeniero de plataforma. Mi trabajo es construir la base que nadie ve, para que todo lo demás funcione sin fricción. Fuera del trabajo hago trekkings cortos y largos, de todo tipo. En el sendero solo existe el siguiente paso, y nunca sé cuál será: es imprevisible. Eso es lo que me da tranquilidad: salir de mi zona de confort.' },
      { heading: 'La frase en el brazo', text: 'Tengo esta frase tatuada. No es un cartel de motivación. Es una cuenta simple: el tiempo es el único recurso que no vuelve. La duda, el ruido y la ilusión gastan el mismo reloj que todo lo demás.' },
      { heading: 'El giro', text: 'El fin de un ciclo me mostró cuánto tiempo y energía le venía dando a algo sin futuro. Estoy agradecido por eso. Fue lo que me quitó la venda y me devolvió el control de mi propio reloj.' },
      { heading: 'Qué es esta app', text: 'Flip & Brew no quiere tu atención. No tiene trucos para retenerte. Los avisos nacen en tu propio móvil, sin sonido ni vibración, y puedes desactivar cada uno en Ajustes. Hay un banner discreto al final de algunas pantallas, que quitas para siempre con una compra única. La app existe para lo contrario: dejas el móvil, el café se hace y el tiempo va a lo que importa fuera de la pantalla.' }
    ],
    closing: 'Buena travesía.',
    signature: 'André Luis'
  },
  latte: {
    "milk": {
      "title": "La leche: la base de todo",
      "summary": "Sin una microespuma bien hecha, ningún dibujo aparece.",
      "steps": [
        "Usa leche entera bien fría y una jarra limpia, llena solo hasta la mitad.",
        "Vaporiza con la punta justo bajo la superficie durante 2 a 3 segundos, solo para que entre un poco de aire (un siseo suave, sin ruido de burbujas).",
        "Hunde la punta y deja que la leche gire en remolino hasta que la jarra esté caliente en la mano, cerca de 60 °C.",
        "Golpea la base de la jarra en la encimera para romper burbujas y gira la leche hasta que quede brillante, como pintura."
      ],
      "tips": [
        "La leche hervida pierde dulzor y no dibuja. Para cuando la jarra esté demasiado caliente para sostenerla.",
        "Si tiene burbujas grandes, deséchala y empieza de nuevo: no tiene arreglo."
      ]
    },
    "pour": {
      "title": "El vertido: altura y flujo",
      "summary": "La misma leche hace dibujos distintos solo cambiando cómo viertes.",
      "steps": [
        "Inclina la taza unos 20 grados y empieza con la jarra alta y un hilo fino, en medio del café. La leche se hunde y forma la base marrón.",
        "Cuando la taza esté por la mitad, enderézala despacio y acerca el pico a la superficie.",
        "Aumenta un poco el flujo: la leche empieza a flotar y aparece el blanco.",
        "Termina con un trazo recto y rápido, que arrastra el dibujo y le da la forma final."
      ],
      "tips": [
        "Demasiado cerca al principio muestra el blanco antes de tiempo y estropea la base.",
        "En el simulador, mantener el dedo quieto hace crecer la mancha; moverlo rápido afina el trazo."
      ]
    },
    "heart": {
      "title": "Corazón",
      "summary": "El primer dibujo: una mancha redonda con la punta arrastrada.",
      "steps": [
        "Mantén el dedo en medio de la taza, un poco encima del centro, y deja crecer la mancha unos 2 segundos.",
        "Cuando tenga el tamaño de una moneda grande, saca el dedo de la mancha hacia abajo, en línea recta y rápido.",
        "Llega cerca del borde de la taza, pasando por el medio de la mancha."
      ],
      "tips": [
        "Una mancha muy pequeña queda como un punto; muy grande ocupa toda la taza.",
        "El arrastre debe ser recto y rápido. Si es lento, el blanco se esparce en vez de afinarse."
      ]
    },
    "tulip": {
      "title": "Tulipán",
      "summary": "Varias capas de leche apiladas, unidas por un trazo en el medio.",
      "steps": [
        "Haz una mancha pequeña y pausa un instante.",
        "Avanza un poco el dedo y haz otra mancha sobre la anterior, y luego una tercera, siempre en el mismo eje.",
        "Termina con un trazo recto que atraviese todas las capas."
      ],
      "tips": [
        "Cada capa es menor que la anterior. La pausa entre ellas es lo que crea los pétalos.",
        "Si las capas salen torcidas, vuelve el dedo al eje central antes de cada mancha."
      ]
    },
    "rosetta": {
      "title": "Rosetta",
      "summary": "Hojas formadas por un vaivén de lado a lado mientras retrocedes.",
      "steps": [
        "Empieza con una mancha pequeña al fondo de la taza.",
        "Mueve el dedo a derecha e izquierda en movimientos cortos y rápidos, mientras retrocedes despacio hacia el medio de la taza.",
        "Haz de seis a diez vaivenes, manteniendo el mismo ancho.",
        "Termina con un trazo recto y rápido de vuelta por el medio para cerrar las hojas."
      ],
      "tips": [
        "El vaivén sale de la muñeca, no del brazo. Un movimiento muy grande difumina las hojas.",
        "Retrocede despacio: si vas rápido, las hojas quedan separadas y finas."
      ]
    }
  },
  quotes: {
    'sq-13': {
      text: 'Sufrimos más en la imaginación que en la realidad.',
      author: 'Séneca',
      source: 'Cartas a Lucilio, 13',
      context:
        'Séneca escribe a Lucilio sobre el miedo a cosas que aún no han ocurrido. La mayor parte del sufrimiento viene de escenas que la mente ensaya, no de lo que de verdad llega. Alejarse del móvil quita el combustible más fácil de esas escenas: el desplazamiento sin fin por malas noticias.',
      tryToday: ['Anota una preocupación y escribe al lado lo que realmente ha ocurrido hasta ahora.', 'Pasa diez minutos sin pantalla y observa qué ensaya tu mente.'],
    },
    'ma-520': {
      text: 'Lo que está en el camino se convierte en el camino.',
      author: 'Marco Aurelio',
      source: 'Meditaciones, 5.20',
      context:
        'El emperador se entrena para ver el obstáculo como materia prima de la acción. Es la misma idea que Taleb llama antifragilidad: la fricción no es un desvío, es el entrenamiento. Una taza interrumpida también enseña algo sobre lo que te atrajo.',
      tryToday: ['Elige un obstáculo de hoy y pregúntate qué puede entrenar en ti.', 'Cuando interrumpas una taza, anota el motivo sin juzgarte.'],
    },
    'ep-5': {
      text: 'No son las cosas las que perturban a las personas, sino los juicios que hacen de ellas.',
      author: 'Epicteto',
      source: 'Manual, 5',
      context:
        'Para Epicteto, lo que nos altera es la interpretación que damos a los hechos. Una notificación es solo un aviso. La urgencia viene de lo que nos contamos sobre ella.',
      tryToday: ['Cuando sientas prisa por un mensaje, pregúntate: ¿qué estoy suponiendo?', 'Responde solo después de terminar la taza.'],
    },
    'ep-1': {
      text: 'Algunas cosas dependen de nosotros y otras no.',
      author: 'Epicteto',
      source: 'Manual, 1',
      context:
        'La primera línea del Manual separa lo que controlamos (opiniones, deseos, acciones) de lo que no (el cuerpo, la reputación, lo que hacen los demás). Tú controlas dejar el móvil a un lado. No controlas lo que llega a él.',
      tryToday: ['Haz una lista de tres cosas que te molestan hoy y marca las que dependen de ti.', 'Desactiva las notificaciones de una app que no pide respuesta.'],
    },
    'sq-1': {
      text: 'Mientras aplazamos, la vida pasa.',
      author: 'Séneca',
      source: 'Cartas a Lucilio, 1',
      context:
        'En la primera carta, Séneca pide a Lucilio que reclame su propio tiempo. Lo que se escapa sin notarse es la mayor pérdida. Cada taza que terminas es una hora que elegiste.',
      tryToday: ['Elige una tarea aplazada y trabaja en ella durante una taza entera.', 'Mira cuánto tiempo sin conexión juntaste esta semana.'],
    },
    'sq-brev': {
      text: 'No tenemos poco tiempo. Desperdiciamos mucho.',
      author: 'Séneca',
      source: 'Sobre la brevedad de la vida, 1',
      context:
        'El ensayo empieza contradiciendo la queja más común. La vida es lo bastante larga para quien la usa bien. La atención es la forma moderna de ese tiempo, y es lo primero que se disputan las pantallas.',
      tryToday: ['Anota en qué se fue tu tiempo ayer. Sin corregir, solo ver.', 'Reserva una hora del día que nadie pueda pedirte.'],
    },
    'ma-847': {
      text: 'Si algo externo te aflige, no es la cosa la que te perturba, sino tu juicio sobre ella. Y está en tu poder borrarlo.',
      author: 'Marco Aurelio',
      source: 'Meditaciones, 8.47',
      context:
        'Marco Aurelio devuelve el poder a la persona: si la molestia viene del juicio, el juicio puede cambiar. Es un ejercicio diario, no un estado permanente de calma.',
      tryToday: ['Reescribe una molestia de hoy como un hecho neutro, sin adjetivos.', 'Respira hondo tres veces antes de abrir el móvil.'],
    },
    'ep-8': {
      text: 'No pidas que los acontecimientos ocurran como quieres. Quiere que ocurran como ocurren y vivirás bien.',
      author: 'Epicteto',
      source: 'Manual, 8',
      context:
        'Aceptar no es rendirse. Es dejar de gastar energía contra lo que ya ocurrió y dirigirla a lo que todavía se puede hacer. Cuando una taza se interrumpe, la siguiente aún se puede preparar.',
      tryToday: ['Cuando algo se salga del plan, di en voz alta: así es. ¿Y qué puedo hacer ahora?'],
    },
    'nt-vento': {
      text: 'El viento apaga la vela y aviva el fuego.',
      author: 'Nassim Nicholas Taleb',
      source: 'Antifrágil',
      context:
        'Taleb usa la imagen para separar lo frágil, que se rompe con el golpe, de lo antifrágil, que mejora con él. Un hábito puede ser del segundo tipo: el mal día no lo destruye, muestra dónde reforzar.',
      tryToday: ['Elige una incomodidad pequeña y voluntaria: diez minutos sin móvil.', 'Después de un tropiezo, anota lo que te enseñó antes de empezar de nuevo.'],
    },
  },
  articles: {
    antifragil: {
      title: 'Antifrágil, en 3 minutos',
      summary: 'Lo que gana con el desorden y por qué vale para tu rutina.',
      oneLine: 'Algunas cosas solo resisten el golpe. Otras mejoran con él. Tu hábito puede ser del segundo tipo.',
      inApp: 'Un mal día no borra tu progreso. El estante se queda, la racha solo se pausa y la pantalla de Bienestar muestra lo que enseñó el día.',
      body: [
        'Nassim Taleb propone tres tipos de cosas. Lo frágil se rompe con el golpe, como una copa de cristal. Lo robusto aguanta y sigue igual, como una piedra. Lo antifrágil mejora, como los músculos después del entrenamiento o el sistema inmunológico después del contacto con un virus.',
        'Para una rutina de bienestar, la pregunta es en cuál de los tres está. Un hábito que depende de no fallar nunca es frágil: al primer tropiezo, la persona lo abandona todo. Un hábito antifrágil cuenta con el fallo y usa lo que este muestra.',
        'En Flip & Brew esto aparece en decisiones pequeñas. Una taza interrumpida da monedas proporcionales en vez de cero. Un día perdido pausa la racha en vez de borrar el estante. Y, al parar una taza, anotas lo que te sacó de ahí. Con el tiempo, esos registros muestran dónde reforzar.',
      ],
      tryToday: ['Elige una incomodidad pequeña y voluntaria: diez minutos sin móvil.', 'Al final, anota en una frase lo que sentiste.', 'Repite mañana, un poco más largo.'],
    },
    controle: {
      title: 'Lo que está bajo tu control',
      summary: 'La distinción que cambia cómo manejas las notificaciones.',
      oneLine: 'Controlas si miras el móvil. No controlas lo que llega a él.',
      inApp: 'Al interrumpir una taza, la pantalla de resultado pregunta el motivo. Notar el patrón es el primer paso para quitar el detonante del camino.',
      body: [
        'La primera página del Manual de Epicteto separa lo que depende de nosotros (nuestros juicios, deseos y acciones) de lo que no (lo que hacen los demás, su opinión, el resultado final). La tesis es simple: gasta energía solo en el primer grupo.',
        'Aplicado al móvil, la cuenta cambia. No controlas cuándo alguien te va a escribir. Controlas si las notificaciones están activadas, si el aparato está en tu bolsillo o en otra habitación, y cuándo respondes.',
        'Eso quita un peso. Si la respuesta puede esperar una taza, la urgencia estaba en tu cabeza. Si no puede, la atiendes sin culpa. En ambos casos, la decisión vuelve a ser tuya.',
      ],
      tryToday: ['Haz una lista de tres molestias de hoy y marca cuáles dependen de ti.', 'Elige una app y desactiva sus notificaciones.'],
    },
    notificacoes: {
      title: 'Desactiva lo que no pide respuesta',
      summary: 'Un ajuste de cinco minutos que corta decenas de interrupciones.',
      oneLine: 'Una notificación que no te necesita en los próximos minutos es solo ruido.',
      inApp: 'Cada taza que terminas es una ventana sin interrupciones. Menos notificaciones dejan que esas ventanas duren más.',
      body: [
        'Abre los ajustes de notificaciones de tu móvil y mira la lista de apps. Para cada una, pregúntate si te necesita ahora. Mensajes de personas, sí. Me gusta, promociones, destacados del día y contadores, casi nunca.',
        'Empieza por las que más te interrumpen. Quita el sonido y el aviso, deja solo el número en el icono de la app. Así la información existe cuando vayas a buscarla, pero no viene detrás de ti.',
        'Después de una semana, revisa. Lo que echaste en falta, vuelve a activarlo. Lo demás no hace falta, y es lo que ocupaba tus horas.',
      ],
      tryToday: ['Desactiva las notificaciones de tres apps.', 'Activa un modo de concentración con horario fijo para la primera taza del día.'],
    },
    sono: {
      title: 'Una hora menos de pantalla antes de dormir',
      summary: 'Qué puede cambiar en tu sueño y cómo empezar sin sufrir.',
      oneLine: 'Dejar el móvil lejos de la cama en la última hora del día ayuda al cuerpo a desacelerar.',
      inApp: 'Una taza de última hora de la noche cuenta como cualquier otra. El móvil boca abajo, lejos de la almohada, es el hábito.',
      body: [
        'La luz intensa y el contenido que atrapa la atención pueden retrasar el sueño. No hay un número mágico y el efecto varía de persona a persona, pero la regla práctica es la misma: la última hora del día pide menos estímulo.',
        'Empieza poco a poco. Carga el móvil fuera del dormitorio, o al menos fuera del alcance de la mano. Si usas el aparato como despertador, compra un reloj sencillo. Cambiar el último hábito del día (mirar la pantalla) por otro (leer, estirarse, conversar) es lo que sostiene el cambio.',
        'Si algo se te viene a la cabeza a la hora de dormir, anótalo en un papel junto a la cama. El objetivo es sacar el asunto de la cabeza sin encender una pantalla.',
      ],
      tryToday: ['Fija una hora para poner el móvil a cargar lejos de la cama.', 'Haz una taza de 30 minutos antes de acostarte.'],
    },
    'via-negativa': {
      title: 'Restar antes de sumar',
      summary: 'Quitar lo que estorba suele rendir más que añadir algo nuevo.',
      oneLine: 'Antes de buscar una app nueva que lo resuelva, mira qué puedes quitar.',
      inApp: 'La app tiene pocas pantallas a propósito. La idea es que el móvil se deje a un lado, no que pases más tiempo en él.',
      body: [
        'Taleb llama vía negativa a la idea de mejorar por sustracción. Cortar lo que hace daño tiende a ser más fiable que añadir lo que quizá haga bien, porque el daño de un exceso es más seguro que el beneficio de una novedad.',
        'Para el móvil, eso significa borrar antes de instalar. Una app de productividad más es una cosa más que pide atención. Quitar de la pantalla de inicio la app que más te atrae es un ajuste pequeño que la gente suele notar el mismo día.',
        'También vale para tareas y compromisos. Pregúntate qué puedes dejar de hacer, y no solo qué necesitas incluir.',
      ],
      tryToday: ['Quita de la pantalla de inicio la app que más te atrae.', 'Cancela un compromiso que no volverías a elegir.'],
    },
    desconforto: {
      title: 'Entrenar la incomodidad a propósito',
      summary: 'Pequeñas abstenciones voluntarias preparan la calma para cuando el día aprieta.',
      oneLine: 'Pasar por una incomodidad elegida le quita al miedo su poder.',
      inApp: 'Una taza es un entrenamiento corto de incomodidad: aparece el impulso de mirar la pantalla, lo observas y pasa.',
      body: [
        'En la carta 18, Séneca sugiere reservar unos días para vivir con poco: comida sencilla, ropa modesta, sin lujos. La pregunta que hace es si de verdad es tan malo como se temía. Casi siempre, no lo es.',
        'La abstención voluntaria funciona igual con la pantalla. El impulso de coger el móvil sube, se mantiene fuerte unos minutos y luego cede. Quien ya pasó por eso una vez sabe que puede pasar de nuevo.',
        'El truco es elegir tú mismo el tamaño de la incomodidad. Cuando viene de fuera, es estrés. Cuando tú la eliges y la conduces, es entrenamiento.',
      ],
      tryToday: ['Pasa diez minutos sin pantalla, sentado, sin hacer nada más.', 'Observa cuándo aparece el impulso y cuándo pasa.'],
    },
    atencao: {
      title: 'La atención es lo que pagas',
      summary: 'A dónde va tu atención es la decisión más importante del día.',
      oneLine: 'Nada es gratis. En las apps gratuitas, lo que se paga es tu tiempo.',
      inApp: 'Las monedas cuentan el tiempo que recuperaste. Gastarlas en la tienda es una forma de ver ese tiempo convertirse en algo en el estante.',
      body: [
        'Muchas apps son gratuitas porque el producto es tu atención. Están diseñadas para que vuelvas, no para que termines lo que fuiste a hacer. Saberlo ayuda a notar cuándo una pausa se convirtió en media hora.',
        'No hace falta abandonar nada. Puedes decidir de antemano qué merece tu tiempo: esta app veinte minutos, después otra cosa. Acordar el final antes de empezar evita la espiral.',
        'Séneca diría que el tiempo es la única posesión que de verdad tenemos. Tratar la atención como dinero, y observar adónde va al final del día, es un buen comienzo.',
      ],
      tryToday: ['Antes de abrir una app, dite cuánto tiempo vas a quedarte.', 'Al final del día, anota adónde fue la atención.'],
    },
    recaida: {
      title: 'Una recaída no reinicia nada',
      summary: 'Cómo usar un mal día para fortalecer el hábito.',
      oneLine: 'Fallar es parte del proceso. Lo que decide el hábito es el día siguiente.',
      inApp: 'La pantalla Bienestar compara el día después de un tropiezo con tu media, para que veas si el tropiezo te hizo más fuerte.',
      body: [
        'La mayoría de los hábitos terminan en el primer fallo, no por falta de voluntad, sino por una regla interna de todo o nada. Si la racha lo es todo, perderla parece borrar el esfuerzo.',
        'Un diseño antifrágil separa las dos cosas. La racha puede pausarse, pero lo que acumulaste (el tiempo, el estante, el aprendizaje) continúa. Y el mal día se vuelve dato: qué pasó, a qué hora, qué había alrededor.',
        'Después de un fallo, la pregunta útil no es por qué fallé, sino qué hago distinto en la próxima taza. Un ajuste pequeño, y volver a empezar cuanto antes.',
      ],
      tryToday: ['Si hoy no salió, anota el motivo en una frase.', 'Programa una taza corta para mañana, a la hora más fácil.'],
    },
    manha: {
      title: 'La primera hora sin móvil',
      summary: 'Cómo empezar el día con la atención todavía tuya.',
      oneLine: 'Lo que miras primero suele marcar el ánimo del resto de la mañana.',
      inApp: 'Empieza el día con una taza. La mañana tiene la menor cantidad de interrupciones que tú mismo produces.',
      body: [
        'Abrir el móvil antes de levantarte entrega el comienzo del día a la agenda de los demás. Noticias, mensajes y comparaciones llegan antes de que decidas lo que importa.',
        'Una alternativa es dejar el aparato fuera del dormitorio y reservar la primera media hora para cosas tuyas: agua, estirarse, café, mirar por la ventana. Nada especial, solo recuperar el comienzo del día.',
        'Si la idea parece grande, empieza con diez minutos. Una taza de V60 ya es una mañana distinta.',
      ],
      tryToday: ['Prepara la primera taza del día antes de mirar los mensajes.', 'Deja el cargador fuera del dormitorio esta noche.'],
    },
    // gen:articles:start
    'cafe-historia': {
      title: 'De Kaldi a tu taza',
      summary: 'Una leyenda etíope, siglos de comercio y cómo llegó el café a Brasil.',
      oneLine: 'El café viaja desde hace más de quinientos años. Cada taza es el último tramo de un camino largo.',
      inApp: 'Cada taza de la app dura lo que una extracción de verdad. Esperar es parte de la historia del café.',
      body: [
        'Cuenta la leyenda que un pastor etíope llamado Kaldi vio a sus cabras inquietas tras comer los frutos de un arbusto. Es una historia bonita y sin pruebas, pero el café sí es originario de Etiopía. En el siglo XV ya se bebía en Yemen, en reuniones de oración y conversación que duraban toda la noche.',
        'De allí, el grano pasó por La Meca, El Cairo y Estambul y llegó a Europa en el siglo XVII, donde las primeras cafeterías se volvieron lugares de debate y de negocios. Holandeses y franceses llevaron plantas a sus colonias, y el café se convirtió en una de las mercancías más valiosas del mundo.',
        'En Brasil, las primeras plantas llegaron a Pará en 1727, traídas por Francisco de Melo Palheta. El cultivo subió por el Valle del Paraíba, luego por el oeste de São Paulo y Minas Gerais. Desde el siglo XIX, Brasil es el mayor productor del mundo.',
      ],
      tryToday: ['Bebe tu próximo café sin pantalla, solo prestando atención.', 'Piensa en cuántas manos pasó hasta llegar a ti.', 'Anota un sabor que notaste.'],
    },
    'cafe-graos': {
      title: 'Arábica y robusta',
      summary: 'Las dos especies que dominan el mercado y qué cambia en sabor y cafeína.',
      oneLine: 'Casi todo el café viene de dos especies. Saber la diferencia ayuda a leer el paquete.',
      inApp: 'En Perfil puedes marcar el cuerpo y la acidez que prefieres. Eso ya apunta a un grano u otro.',
      body: [
        'La arábica representa cerca del 60% del café del mundo. Crece en altura, pide clima más suave y da una bebida más dulce, aromática y con acidez agradable. La robusta (o conilon) crece bien en lugares cálidos y bajos, resiste mejor las plagas y tiene cuerpo fuerte, amargor marcado y cerca del doble de cafeína.',
        'Dentro de cada especie hay variedades, como bourbon, típica, catuaí y geisha, cada una con su perfil de dulzor y acidez. El procesamiento tras la cosecha también pesa: el café natural, secado con el fruto, tiende a ser más dulce y frutal. El lavado, sin la pulpa, es más limpio y brillante.',
        'Los blends mezclan granos para buscar equilibrio o menor costo. Los cafés de origen único muestran el carácter de un lugar y una cosecha. Ninguno es mejor en sí: depende de lo que quieras en la taza.',
      ],
      tryToday: ['Lee la etiqueta de tu café: especie, variedad y proceso.', 'Prueba un café 100% arábica y uno con robusta, lado a lado.', 'Anota cuál tiene más cuerpo y cuál más dulzor.'],
    },
    'cafe-regioes': {
      title: 'Regiones de cultivo',
      summary: 'Altura, clima y suelo: por qué un café del Cerrado no sabe como uno de Etiopía.',
      oneLine: 'El café lleva el lugar donde nació. Altura, lluvia y suelo dibujan el sabor antes que cualquier método.',
      inApp: 'Tu colección de cafeteras es un viaje: cada una realza un tipo de grano y de región.',
      body: [
        'El café crece en el llamado cinturón del café, entre los trópicos de Cáncer y de Capricornio. Cuanto más alto el cultivo, más lento madura el fruto y más compleja y ácida suele ser la bebida. Los cafés de altura suelen ser más densos y brillantes.',
        'En Etiopía, cuna del café, son comunes las notas florales, de té y de cítricos. En Colombia, equilibrio, caramelo y acidez suave. En Kenia, acidez intensa que recuerda a frutos rojos. En Centroamérica, como Costa Rica y Guatemala, cuerpo medio y dulzor limpio. Vietnam es un gran productor de robusta.',
        'Brasil tiene regiones muy distintas: el Cerrado Mineiro, el Sul de Minas y la Mogiana suelen dar cafés dulces, con chocolate, frutos secos y cuerpo medio a lleno, ideales para filtrado y espresso. Cada región tiene además su cosecha, entre mayo y septiembre.',
      ],
      tryToday: ['Mira de qué región es el café que tienes en casa.', 'Busca el país y la altura en la etiqueta.', 'Compáralo con un café de otra región, si puedes.'],
    },
    'cafe-torra': {
      title: 'Tueste claro, medio y oscuro',
      summary: 'Qué hace el tueste con el grano y cómo cambia lo que sientes en la taza.',
      oneLine: 'El tueste no es un nivel de calidad. Es una elección de sabor: más origen en el claro, más tostado en el oscuro.',
      inApp: 'En Perfil, marca el tueste que prefieres. Puedes cambiarlo cuando quieras.',
      body: [
        'El grano verde casi no tiene aroma. Es el calor el que desarrolla azúcares, ácidos y aromas. En el tueste claro el grano conserva más del origen: acidez viva, notas florales y de fruta, cuerpo más ligero. El medio equilibra dulzor, acidez y notas de caramelo y chocolate.',
        'En el tueste oscuro, el azúcar se caramelizó y empezó a quemarse. La acidez baja, el cuerpo parece mayor y dominan el amargor y las notas tostadas. Los tuestes muy oscuros esconden las diferencias entre granos, por eso los cafés de especialidad suelen ser más claros.',
        'Tras el tueste, el café libera gas durante unos días. Esperar de unos días a dos semanas suele dejar la bebida más estable. Para el mejor sabor, úsalo en un mes, guardado en un frasco cerrado, lejos de luz, calor y humedad.',
      ],
      tryToday: ['Mira la fecha de tueste de tu paquete.', 'Prueba el mismo café en dos días distintos de la semana.', 'Anota si prefieres más acidez o más amargor.'],
    },
    'cafe-moagem': {
      title: 'Molienda: el tamaño manda',
      summary: 'De la extrafina de la cezve a la gruesa de la prensa francesa, y por qué moler al momento importa.',
      oneLine: 'Cuanto más fino el polvo, más rápido extrae el agua. La molienda correcta es la que combina con el tiempo de tu método.',
      inApp: 'Cada cafetera de la Guía tiene su tiempo. La molienda es lo que hace que ese tiempo funcione.',
      body: [
        'La molienda controla la velocidad de la extracción. El polvo fino tiene mucha superficie y entrega sus sabores rápido; el grueso los entrega despacio. Por eso los métodos rápidos piden polvo fino y los lentos, grueso.',
        'Una referencia: extrafina, casi polvo de talco, para la cezve turca. Fina para el espresso y la moka. Media para filtro de tela o papel, como Melitta y V60, y para la AeroPress, que acepta de fina a media. Gruesa, como sal gruesa, para la prensa francesa y el café frío.',
        'El café molido pierde aroma rápido, en minutos. Un molinillo de discos da un polvo más uniforme que uno de cuchillas. Si el café sale ácido o aguado, afina la molienda. Si sale amargo y seco, hazla más gruesa.',
      ],
      tryToday: ['Busca la molienda indicada para tu cafetera.', 'Si tienes molinillo, ajusta un poco y prueba la diferencia.', 'Anota el ajuste que dio el mejor resultado.'],
    },
    'cafe-proporcao': {
      title: 'Proporción, agua y temperatura',
      summary: 'Cuántos gramos de café para cuánta agua, y qué tan caliente debe estar.',
      oneLine: 'Un buen café empieza con una cuenta simple: unos 60 gramos de café por cada litro de agua.',
      inApp: 'El tiempo de la taza es el mismo que esperas en la vida real. Úsalo para preparar sin prisa.',
      body: [
        'La proporción más usada está entre 1:15 y 1:17: un gramo de café por 15 a 17 gramos de agua. En un filtro de 300 ml son de 18 a 20 gramos de café. Más café y menos agua da una bebida más fuerte; lo contrario, más ligera. Usa una balanza: medir con cucharas varía mucho.',
        'El agua ideal para la mayoría de los métodos está entre 90 y 96 °C, justo después de hervir. Los tuestes claros prefieren la temperatura más alta; los oscuros, una más baja, para no amargar. El agua del grifo con mucho cloro o cal estorba: prefiere agua filtrada.',
        'El tiempo de contacto también cuenta: de 2 a 4 minutos en métodos de filtro, cerca de 4 en la prensa francesa, 25 a 30 segundos en el espresso. Enjuaga antes el filtro de papel, para quitar el sabor a papel y calentar la jarra.',
      ],
      tryToday: ['Pesa el café y el agua en tu próxima preparación.', 'Prueba 1:16 y luego 1:14.', 'Anota qué proporción preferiste.'],
    },
    'cafe-corpo': {
      title: 'Cuerpo, acidez y amargor',
      summary: 'El vocabulario para describir lo que sientes en la boca y cómo ajustar la preparación.',
      oneLine: 'El cuerpo es el peso del café en la boca. La acidez es brillo, no agrio. Demasiado amargor es señal de sobreextracción.',
      inApp: 'En Perfil marcas el cuerpo, la acidez y los sabores que te gustan. Así es fácil recordar el café que acertó.',
      body: [
        'El cuerpo es la sensación de peso y textura. Un café ligero parece té; uno con cuerpo parece cremoso, casi almibarado. Los aceites del café pasan a la taza en métodos con filtro de metal o de tela, como la prensa, la cezve y el filtro de tela. El filtro de papel retiene esos aceites, y por eso la bebida sale más limpia y ligera.',
        'La acidez, en el café, es frescura, como la de un cítrico o una manzana. Eso es bueno. El agrio desagradable aparece cuando el café quedó subextraído: poca agua, poco tiempo o molienda muy gruesa. El amargor excesivo y el sabor seco indican lo contrario, sobreextracción.',
        'Un buen equilibrio mezcla dulzor, acidez y amargor suave. Si está agrio, afina la molienda o sube la temperatura o el tiempo. Si está amargo, engruesa la molienda o baja la temperatura o el tiempo. Cambia una cosa a la vez.',
      ],
      tryToday: ['Prueba un café y describe el cuerpo con una palabra.', 'Luego describe la acidez: brillante, suave o ausente.', 'Si está agrio o amargo, ajusta solo una variable.'],
    },
    'cafe-metodos': {
      title: 'Cada método, un carácter',
      summary: 'Del filtro de tela al sifón: qué entrega cada cafetera en la taza.',
      oneLine: 'El mismo grano cambia de carácter según el método. Elegir la cafetera es elegir el café que quieres hoy.',
      inApp: 'La Guía tiene nueve cafeteras. No cambian cuántas monedas ganas, solo el tiempo y el ánimo de la taza.',
      body: [
        'Los métodos de filtrado (V60, Melitta, Chemex y filtro de tela) hacen pasar el agua por el café por gravedad. El papel da una taza limpia y brillante; la tela, más cuerpo y dulzor, como el café de la casa de la abuela. La Chemex usa un papel más grueso y da la bebida más limpia de todas.',
        'La prensa francesa deja café y agua en contacto y luego los separa con un émbolo: cuerpo lleno, sedoso. La AeroPress mezcla inmersión y presión, rápida y versátil. La moka usa el vapor del agua hirviendo para subir el café: fuerte, intenso, parecido al espresso. La cezve hierve el polvo muy fino con el agua: denso, espeso, servido sin colar.',
        'El sifón es el más espectacular: el vapor sube el agua a la cámara de arriba, se mezcla con el café y, al enfriarse, el café baja filtrado. Da una taza limpia, aromática y un buen espectáculo.',
      ],
      tryToday: ['Elige la cafetera que va con tu ánimo.', 'Prepara el mismo grano con dos métodos, si puedes.', 'Anota cuál dejó el café más a tu manera.'],
    },
    'cafe-dicas': {
      title: 'Consejos para un mejor café',
      summary: 'Pequeños hábitos que mejoran la taza sin comprar nada.',
      oneLine: 'Un buen café viene de grano fresco, buena agua, la medida justa y equipo limpio. Lo demás es práctica.',
      inApp: 'La taza de la app recuerda que preparar café es un ritual. Deja el móvil a un lado mientras la taza se llena.',
      body: [
        'Compra en poca cantidad, de tueste reciente, y muele al momento. Guarda el café en un frasco opaco y cerrado, lejos de la estufa y la luz. El refrigerador y el congelador pueden traer humedad y olores, así que evítalos. Usa balanza y anota: lo que no se mide no se repite.',
        'Limpia los equipos. Los aceites viejos se ponen rancios y estropean el café, en especial en la prensa, la moka y el molinillo. Enjuaga todo justo después de usarlo y lava con jabón neutro de vez en cuando.',
        'Prueba con atención. Huele el polvo antes y después del agua. Toma un sorbo caliente y otro tibio, porque el sabor cambia con la temperatura. Si no te gusta, no culpes al café: ajusta molienda, proporción y tiempo, una cosa a la vez.',
      ],
      tryToday: ['Cambia el café viejo por uno más fresco.', 'Lava el equipo que más usas.', 'Toma un sorbo con atención total, sin pantalla.'],
    },
    'cafe-etiopia': {
      title: 'Etiopía, la cuna del café',
      summary: 'Dónde nació la arábica, por qué hay tantas variedades y qué es la ceremonia del café.',
      oneLine: 'En Etiopía el café no es solo una bebida. Es una pausa de convivencia que puede durar una hora.',
      inApp: 'Cuando tu taza se llene, recuerda: en muchas casas etíopes el café también se prepara sin prisa.',
      body: [
        'La arábica es originaria de los bosques del suroeste de Etiopía, donde aún crecen miles de variedades silvestres y locales. Ese tesoro genético es la razón de que los cafés etíopes sean tan distintos entre sí: florales, de té, cítricos y de frutos rojos.',
        'Regiones como Yirgacheffe, Sidamo, Guji y Harrar son conocidas por sus perfiles. Los cafés lavados suelen ser más claros y delicados; los naturales, secados con el fruto, más dulces y frutales.',
        'La ceremonia del café es un ritual de convivencia. Los granos se tuestan en el momento, se muelen y se hierven en una jarra de barro, la jebena, y se sirven en tres rondas. Rechazar la primera taza está mal visto: la bebida es una invitación a quedarse.',
      ],
      tryToday: ['Prepara un café sin móvil, con la calma de una ceremonia.', 'Sirve a alguien, si puedes, y conversa mientras bebes.', 'Busca un café etíope y anota las notas que encontraste.'],
    },
    'cafe-iemen': {
      title: 'Yemen y el puerto de Moca',
      summary: 'El país que convirtió el grano en bebida y dio nombre a un sabor.',
      oneLine: 'Fue en Yemen donde el café salió de la planta y entró en la rutina de un pueblo.',
      inApp: 'Cada cafetera de tu estante desciende, de algún modo, de las ollas y jarras que empezaron aquí.',
      body: [
        'Desde el siglo XV, Yemen cultivó café en terrazas de montaña y empezó a tostar y hervir los granos. Los sufíes lo usaban para mantenerse despiertos en las oraciones nocturnas, y la bebida pronto llegó a las casas y las plazas.',
        'El puerto de Moca (Mokha), en el Mar Rojo, exportaba casi todo el café del mundo. El nombre quedó: moca pasó a ser sinónimo de café y, más tarde, de mezclas con chocolate. Los cafés yemeníes actuales aún se cultivan en pequeñas fincas de altura, con notas de fruta seca, especias y vino.',
        'Yemen guardaba los granos y prohibía sacar plantas. Solo en el siglo XVII las primeras plantas lograron salir del país y extenderse por el mundo, dando origen a plantaciones en la India, Indonesia y América.',
      ],
      tryToday: ['Presta atención al aroma de tu café antes del primer sorbo.', 'Prueba una bebida con un toque de especia, como la canela.', 'Anota la diferencia entre aroma y sabor.'],
    },
    'cafe-casas': {
      title: 'Las cafeterías y la conversación',
      summary: 'Cómo los cafés antiguos se volvieron escuelas, redacciones y bolsas de valores.',
      oneLine: 'Antes de las apps, existía un lugar para conversar, discrepar y aprender: la cafetería.',
      inApp: 'Puedes convertir tu taza de 45 minutos en una pequeña cafetería: sin pantalla, solo pensamiento y conversación.',
      body: [
        'Las primeras cafeterías surgieron en Constantinopla en el siglo XVI y pronto se extendieron por el mundo islámico. Eran lugares de música, juegos y charla, y los gobernantes a veces intentaban cerrarlas por miedo a los debates que nacían allí.',
        'En Europa, la moda llegó en el siglo XVII. En Inglaterra se conocieron como \'universidades de un penique\': con una moneda, la persona tomaba un café y escuchaba a científicos, comerciantes y poetas. Lloyd\'s, la famosa aseguradora de Londres, empezó en una de esas casas.',
        'El modelo se repitió en París, Viena, Venecia y luego en América. La idea sigue vigente: un lugar sin prisa, donde la bebida es la excusa para estar con gente y con las propias ideas.',
      ],
      tryToday: ['Invita a alguien a un café sin móviles en la mesa.', 'Haz una pregunta que nunca le hayas hecho a esa persona.', 'Anota una idea que surgió de la conversación.'],
    },
    'cafe-brasil-ciclo': {
      title: 'El ciclo del café en Brasil',
      summary: 'Del trabajo esclavizado a la helada que cambió el mapa: una historia que no es solo dulce.',
      oneLine: 'El café construyó parte de Brasil y costó caro a mucha gente. Saberlo es beber con más conciencia.',
      inApp: 'Cada moneda ganada en la app viene de tiempo, no de explotación. Vale recordar el contraste al mirar la historia.',
      body: [
        'En el siglo XIX, el café subió por el Valle del Paraíba y se convirtió en el principal producto de exportación del país. Esa riqueza se apoyó en el trabajo de personas esclavizadas, hasta la abolición en 1888. Después, inmigrantes europeos y asiáticos, a menudo en condiciones duras, pasaron a trabajar en las fincas.',
        'El cultivo avanzó hacia el oeste de São Paulo, el norte de Paraná y Minas Gerais. En 1975, una helada intensa, la \'helada negra\', destruyó cafetales en Paraná y aceleró la migración a regiones más cálidas, como el Cerrado Mineiro, donde hoy es común la mecanización.',
        'Hoy Brasil produce cafés comunes a gran escala y también cafés de especialidad premiados. El debate actual pasa por las condiciones de trabajo, la trazabilidad y la sostenibilidad, y el consumidor puede participar eligiendo con más información.',
      ],
      tryToday: ['Busca en la etiqueta la finca o la región de tu café.', 'Averigua si tiene algún sello de origen o de buenas prácticas.', 'Conversa con alguien sobre la historia del café en tu familia o ciudad.'],
    },
    'cafe-colombia': {
      title: 'Colombia: montaña, familia y lavado',
      summary: 'Por qué el café colombiano se asocia con equilibrio y pequeños productores.',
      oneLine: 'Casi todo en Colombia ocurre en la montaña, a pequeña escala y a mano.',
      inApp: 'Cuando tu taza se llene, piensa en cuántas manos cuidan cada grano hasta llegar a ti.',
      body: [
        'Colombia es conocida por un café equilibrado: acidez media, dulzor de caramelo y frutas, cuerpo medio. La mayor parte viene de pequeñas fincas familiares en laderas de montaña, donde la cosecha se hace grano a grano, a mano.',
        'La región del Eje Cafetero, formada por Caldas, Risaralda y Quindío, está reconocida por la UNESCO como paisaje cultural. El proceso más común es el lavado: el fruto se despulpa y se fermenta en agua, dando tazas limpias y brillantes.',
        'La Federación Nacional de Cafeteros, creada en 1927, organiza compra, investigación y mercadeo de los pequeños productores. La cosecha ocurre dos veces al año, lo que mantiene el café fresco todo el año.',
      ],
      tryToday: ['Prueba un café colombiano y describe el cuerpo con una palabra.', 'Anota las notas de dulzor que sentiste.', 'Compáralo con un café brasileño, si tienes.'],
    },
    'cafe-quenia': {
      title: 'Kenia: acidez de frutos rojos',
      summary: 'Variedades propias, doble lavado y subasta: qué hace inconfundible al café keniano.',
      oneLine: 'El café de Kenia es famoso por una acidez intensa y frutal, casi de grosella negra.',
      inApp: 'En Bienestar puedes comparar días intensos y días tranquilos. Un café keniano es un día intenso en la taza.',
      body: [
        'Kenia produce arábica en suelo volcánico y a altura, con variedades desarrolladas localmente, como la SL28 y la SL34. Dan una taza vibrante, con acidez marcada y notas de frutos rojos, tomate maduro y grosella.',
        'El procesamiento suele ser lavado con doble fermentación y secado en camas elevadas. Eso ayuda a limpiar la bebida y realzar las notas ácidas y dulces.',
        'Buena parte del café se vende en subastas en Nairobi, lo que valora los lotes de mayor calidad. Si nunca lo probaste, prepáralo con agua un poco más caliente y filtro de papel, para destacar el brillo.',
      ],
      tryToday: ['Prueba un café keniano en un método de papel.', 'Describe la acidez como si fuera una fruta.', 'Anota si te gustó la intensidad.'],
    },
    'cafe-centroamerica': {
      title: 'Centroamérica: volcanes y dulzor limpio',
      summary: 'Guatemala, Costa Rica, Honduras y El Salvador en un mapa de sabores.',
      oneLine: 'Suelo volcánico, altura y cuidado en el proceso dan cafés dulces y limpios.',
      inApp: 'Tu colección de tazas tiene una serie Montaña. Centroamérica tiene volcanes: todo empieza en la altura.',
      body: [
        'Guatemala tiene regiones como Antigua y Huehuetenango, de suelo volcánico y gran altura, con cafés de cuerpo medio a lleno, chocolate y especias. Costa Rica es famosa por los microbeneficios y el método \'honey\', que conserva parte del mucílago durante el secado.',
        'Honduras y Nicaragua tienen perfiles dulces y frutales en crecimiento. El Salvador es conocido por la variedad pacamara, de granos grandes y acidez elegante.',
        'En general, la región favorece cafés lavados, limpios y de acidez media, buenos para filtros de papel. Es un gran punto de partida para explorar orígenes.',
      ],
      tryToday: ['Prueba un café guatemalteco y uno costarricense en secuencia.', 'Nota cuál tiene más dulzor.', 'Anota el cuerpo de cada uno.'],
    },
    'cafe-vietna': {
      title: 'Vietnam: la potencia de la robusta',
      summary: 'El segundo mayor productor del mundo, el filtro phin y el café con leche condensada.',
      oneLine: 'En Vietnam el café es fuerte, dulce y lento: gotea en el vaso, gota a gota.',
      inApp: 'La taza de la app también es lenta. Ver el café llenarse es parte del placer, en Hanói o en tu mesa.',
      body: [
        'Vietnam es el segundo mayor productor de café del mundo y el primero en robusta, cultivada en las tierras altas centrales. El café vietnamita es fuerte, de cuerpo pesado y amargor marcado, con cerca del doble de cafeína que la arábica.',
        'La forma clásica de beberlo es con el phin, un pequeño filtro de metal que descansa sobre el vaso. El agua caliente cae despacio y el café gotea durante unos minutos, normalmente sobre leche condensada: el cà phê sữa đá, servido con hielo.',
        'Otra creación famosa es el café de huevo, de Hanói: yema batida con azúcar y leche condensada, sobre el café. Es denso, dulce y casi un postre.',
      ],
      tryToday: ['Prepara un café en un filtro lento y observa las gotas.', 'Prueba una pequeña cantidad de robusta y anota la diferencia.', 'Si te gusta lo dulce, pruébalo con un poco de leche condensada.'],
    },
    'cafe-indonesia': {
      title: 'Indonesia: cuerpo, tierra y especias',
      summary: 'Sumatra, Java y Sulawesi, y el proceso \'giling basah\' que cambia el grano.',
      oneLine: 'Los cafés indonesios tienen cuerpo pesado y notas de tierra, hierbas y especias.',
      inApp: 'Si te gusta el cuerpo, marca \'Con cuerpo\' en tu Perfil: ahí brillan los cafés indonesios.',
      body: [
        'Indonesia tiene islas con cafés muy distintos. Sumatra es conocida por cuerpo pesado, baja acidez y notas de tierra, hierbas y tabaco. Java tiene una tradición antigua y cafés más suaves. Sulawesi (Toraja) suele ser más dulce y compleja.',
        'Parte del café de Sumatra usa el método \'giling basah\' (descascarado húmedo): el pergamino se retira con el grano aún húmedo y el secado termina sin él. Eso da al café un color azul verdoso y ese carácter terroso.',
        'Por ser pesados y de baja acidez, los cafés indonesios funcionan muy bien en la prensa francesa y en bebidas con leche. Ignora la fama del \'kopi luwak\': el café recogido de animales en cautiverio implica maltrato y no es sinónimo de calidad.',
      ],
      tryToday: ['Prepara un café indonesio en la prensa francesa.', 'Describe el cuerpo y el aroma a tierra.', 'Anota si prefieres este perfil a un café ácido.'],
    },
    'cafe-processos': {
      title: 'Natural, lavado y honey',
      summary: 'Los tres procesos más conocidos tras la cosecha y qué cambia cada uno en la taza.',
      oneLine: 'Lo que pasa con el fruto después de la cosecha cambia el sabor tanto como el origen.',
      inApp: 'En tu Perfil anota los sabores que prefieres. Muchos vienen del proceso, no solo del grano.',
      body: [
        'El fruto del café es una cereza con pulpa, mucílago y el grano dentro. En el proceso natural, la cereza entera se seca al sol: el azúcar de la pulpa pasa al grano y la taza queda dulce, frutal y de mayor cuerpo. En el lavado, se retira la pulpa y el mucílago se fermenta y se lava: el resultado es más limpio, brillante y ácido.',
        'El honey queda en el medio. Se retira la pulpa, pero parte del mucílago (la \'miel\') permanece en el grano durante el secado. Cuanto más mucílago, más dulce y con cuerpo suele ser la bebida, con mayor riesgo de defectos si el secado no se controla bien.',
        'Hoy también hay procesos experimentales, con fermentaciones controladas, que crean sabores muy intensos. Como en todo, la gracia está en probar: el mismo grano, en procesos distintos, puede parecer otro café.',
      ],
      tryToday: ['Compara dos cafés de la misma región con procesos distintos.', 'Describe el dulzor de cada uno.', 'Anota qué proceso te gustó más.'],
    },
    'cafe-sustentavel': {
      title: 'Café, clima y sostenibilidad',
      summary: 'Qué cambia el calentamiento global para la planta y qué tiene que ver la sombra.',
      oneLine: 'El café es una planta delicada: pequeños cambios de temperatura y lluvia ya afectan la cosecha.',
      inApp: 'La app incentiva el tiempo lejos de la pantalla, y eso gasta menos energía. Las pequeñas decisiones cuentan también en el café.',
      body: [
        'La arábica prefiere temperaturas suaves y lluvias bien distribuidas. Con el calentamiento global, los estudios indican que las áreas aptas para el cultivo deben reducirse, y las heladas y sequías tienden a ser más impredecibles. Plagas como la roya del cafeto también ganan fuerza en climas más cálidos.',
        'Una respuesta es plantar café a la sombra de otros árboles, en sistemas agroforestales. La sombra regula la temperatura, protege el suelo, cuida el agua y abriga aves e insectos. Por lo general el grano madura más despacio, lo que puede mejorar el sabor.',
        'El consumidor ayuda comprando a productores transparentes, evitando el desperdicio (moliendo solo lo que va a usar) y reutilizando la borra, que sirve de abono para plantas y compostadores.',
      ],
      tryToday: ['Guarda la borra del café en un frasco y úsala en una planta.', 'Muele solo la cantidad que usarás hoy.', 'Anota una compra que puedes hacer con más conciencia.'],
    },
    'cafe-selos': {
      title: 'Sellos y certificaciones: qué significan',
      summary: 'Orgánico, comercio justo, indicación geográfica y la nota de café de especialidad.',
      oneLine: 'Un sello en el envase dice algo, pero no todo. Saber qué garantiza cada uno ayuda a elegir.',
      inApp: 'La app no vende café. Usa el Perfil para anotar lo que te gusta y búscalo en las etiquetas.',
      body: [
        'Orgánico indica producción sin agrotóxicos ni fertilizantes químicos sintéticos, siguiendo reglas de certificadoras. Comercio justo (como Fairtrade) garantiza un precio mínimo y una prima para las comunidades productoras. Los sellos de prácticas sostenibles evalúan el impacto ambiental y las condiciones de trabajo.',
        'La indicación geográfica reconoce cafés de una región con características propias, como el Cerrado Mineiro, en Brasil. \'Café de especialidad\' es una clasificación de calidad: por lo general, notas de 80 sobre 100 o más en una evaluación sensorial estandarizada, hecha por catadores entrenados.',
        'Ningún sello sustituye mirar la fecha de tueste, el origen y el productor. Las etiquetas que cuentan la finca, la variedad y el proceso suelen ser señal de transparencia.',
      ],
      tryToday: ['Elige un paquete de café e identifica qué garantiza su sello.', 'Busca la fecha de tueste y el origen.', 'Anota qué valoras más al comprar café.'],
    },
    'cafe-tipos': {
      title: 'Extrafuerte, tradicional, superior, gourmet y de especialidad',
      summary: 'Las categorías de café que aparecen en el paquete y qué significa cada una.',
      oneLine: 'Los nombres del paquete ayudan a comparar, pero cada uno mide algo distinto.',
      inApp: 'Los cinco paquetes de la app siguen estas categorías: cuanto mejor el café, más monedas rinde cada taza.',
      body: [
        'En Brasil, el mercado suele agrupar el café en categorías. El tradicional es el más común: mezcla granos de calidades variadas y da una bebida simple, de uso diario. El superior usa granos más seleccionados, con menos defectos, y suele ser más dulce y limpio. El gourmet reúne solo granos de buena calidad, con tueste cuidadoso y nota sensorial más alta.',
        'El extrafuerte es distinto: en general el nombre indica un tueste muy oscuro y un sabor marcado, de cuerpo y amargor fuertes, y no necesariamente un grado mayor de calidad. Es el gusto de quien quiere un café intenso y rápido, a menudo con leche o azúcar.',
        'El café de especialidad queda por encima: en general obtiene 80 puntos o más, de 100, en una evaluación sensorial estandarizada, y viene de un lote rastreado, de origen, variedad y proceso conocidos. Los criterios exactos de cada sello varían, así que conviene leer la etiqueta y preferir a quien informa el origen y la fecha de tueste.',
      ],
      tryToday: ['Mira en qué categoría está el café que tienes en casa.', 'Prueba uno tradicional y uno de especialidad, uno tras otro.', 'Anota qué cambió: dulzor, acidez y cuerpo.'],
    },
    'brew-espresso': {
      title: 'Espresso: presión, tiempo y proporción',
      summary: 'Los números detrás de una dosis corta y densa.',
      oneLine: 'Un espresso es una cuenta corta: poco café, mucha presión y menos de medio minuto.',
      inApp: 'La máquina de espresso de la Guía rinde el mayor bono, porque pide el mayor cuidado.',
      body: [
        'El espresso es café extraído bajo presión, normalmente cerca de 9 bar, con agua entre 90 y 96 °C. El polvo es fino y bien prensado en el portafiltro, para que el agua encuentre una resistencia uniforme. La dosis clásica usa unos 18 g de café para 36 g de bebida, es decir, proporción de 1 a 2.',
        'El tiempo normal está entre 25 y 30 segundos. Si la bebida sale muy rápida y aguada, el polvo está grueso o poco prensado. Si gotea despacio y amarga, el polvo está demasiado fino. Ajusta la molienda antes de cambiar lo demás.',
        'La crema, la espuma dorada de arriba, indica café fresco y buena extracción, pero no garantiza sabor. Prueba siempre. Y limpia el portafiltro y la máquina todos los días: los aceites viejos vuelven rancio el café.',
      ],
      tryToday: ['Pesa 18 g de café y 36 g de bebida, si tienes balanza.', 'Mide el tiempo de extracción y prueba.', 'Ajusta solo la molienda y compara.'],
    },
    'brew-moka': {
      title: 'Moka: cómo no quemar el café',
      summary: 'La cafetera italiana de estufa, paso a paso.',
      oneLine: 'La moka hace un café fuerte y simple, pero perdona poco el fuego alto.',
      inApp: 'La moka de la app es la cafetera de 30 minutos: fuerte y rápida, como en la estufa.',
      body: [
        'La moka tiene tres partes: la base con agua, el embudo con el café y el recipiente de arriba. El agua se calienta, el vapor la empuja por el café y el café sube. La presión es mucho menor que la del espresso, por eso el resultado es fuerte, pero distinto.',
        'Usa una molienda media-fina, más gruesa que la del espresso, y no prenses. Llena la base con agua caliente hasta justo debajo de la válvula, para que caliente más rápido y el café no se cueza. Fuego bajo, tapa abierta, y observa.',
        'Cuando el café empiece a salir claro y haga ruido, retira del fuego y enfría la base con un paño húmedo. Así detienes la extracción antes del amargor. Lava solo con agua, sin jabón fuerte, y seca bien.',
      ],
      tryToday: ['Usa agua caliente en la base y fuego bajo.', 'Retira del fuego cuando empiece a chisporrotear.', 'Enfría la base con un paño húmedo y prueba.'],
    },
    'brew-v60': {
      title: 'V60: la técnica del cono',
      summary: 'Verter el agua en espiral y el tiempo correcto.',
      oneLine: 'El V60 es simple, pero premia a quien vierte con calma y constancia.',
      inApp: 'El V60 está en tu estante como compra: llena la taza en 45 minutos, al ritmo de quien no tiene prisa.',
      body: [
        'El V60 es un cono con surcos en espiral y un agujero grande en el fondo. El papel va dentro y el agua pasa por el café por gravedad. Como el agujero es grande, el tiempo de contacto lo controlan la molienda y la forma de verter el agua.',
        'Una receta simple: 15 g de café en molienda media-fina, 250 g de agua a unos 93 °C. Primero moja el café con un poco de agua y espera de 30 a 45 segundos, el bloom. Luego vierte en espiral, del centro hacia afuera, en dos o tres tiempos, sin echar agua directo al papel.',
        'El tiempo total ideal está entre 2:30 y 3:30. Si fue muy rápido y aguado, afina la molienda. Si se atascó y amargó, hazla más gruesa. Enjuaga el papel antes con agua caliente para quitar el sabor a papel.',
      ],
      tryToday: ['Enjuaga el filtro con agua caliente antes de preparar.', 'Vierte en espiral y mide el tiempo.', 'Ajusta la molienda la próxima vez y compara.'],
    },
    'brew-chemex': {
      title: 'Chemex: el café más limpio',
      summary: 'El vidrio en reloj de arena y el papel grueso que filtra casi todo.',
      oneLine: 'La Chemex pide paciencia y entrega una taza muy limpia y brillante.',
      inApp: 'La Chemex se abre con 30 días de racha: es la más lenta de la app, 75 minutos por taza.',
      body: [
        'La Chemex es un vidrio en forma de reloj de arena, con un filtro de papel más grueso que los comunes. Ese papel retiene más aceites y partículas, y por eso la bebida sale muy limpia, de acidez clara y cuerpo ligero. También luce bien en la encimera.',
        'Usa molienda media-gruesa, para que el agua pase sin atascar el papel grueso. La proporción de 1 a 16 funciona bien, con agua cerca de 93 °C. Enjuaga el filtro antes, descarta el agua y vierte por etapas, empezando por el bloom. El tiempo total está entre 4 y 5 minutos.',
        'Al filtrar tanto, la Chemex realza orígenes frutales y florales. Si prefieres más cuerpo, el filtro de tela o la prensa quedan mejor. Lava el vidrio solo con agua tibia y una esponja suave, para no rayarlo.',
      ],
      tryToday: ['Enjuaga el papel y descarta el agua antes de empezar.', 'Usa un café frutal y nota la claridad.', 'Compara con la misma receta en la prensa.'],
    },
    'brew-prensa': {
      title: 'Prensa francesa: inmersión y cuerpo',
      summary: 'Por qué da un café con cuerpo y cómo evitar el poso del fondo.',
      oneLine: 'En la prensa, el café queda en el agua y tú decides cuándo parar.',
      inApp: 'La prensa francesa es una de las primeras compras de la app: cuerpo lleno, 60 minutos por taza.',
      body: [
        'En la prensa francesa el café queda en contacto directo con el agua, en inmersión, y luego un émbolo con malla de metal separa el café. La malla deja pasar aceites y partículas finas, por eso la bebida es con cuerpo y sedosa.',
        'Usa molienda gruesa, parecida a la sal gruesa, proporción de 1 a 15 y agua cerca de 94 °C. Vierte toda el agua, mezcla despacio una vez y tapa sin presionar. Espera unos 4 minutos. Si el polvo es demasiado fino, el café amarga y el émbolo se traba.',
        'Presiona despacio y sirve enseguida. Dejar el café en la prensa después de listo sigue extrayendo y amarga. Si sobra, pásalo a un termo. Para un café más limpio, espera 1 minuto después de presionar antes de servir.',
      ],
      tryToday: ['Usa molienda gruesa y mide 4 minutos.', 'Presiona despacio y sirve enseguida.', 'Siente el cuerpo y compara con un café de papel.'],
    },
    'brew-aeropress': {
      title: 'AeroPress: rápida y versátil',
      summary: 'Inmersión con presión, recetas para todos los gustos y fácil de llevar.',
      oneLine: 'La AeroPress cabe en la mochila y acepta casi cualquier receta.',
      inApp: 'La AeroPress de la app da un buen bono de monedas: 35 minutos por taza.',
      body: [
        'La AeroPress es un cilindro de plástico con un émbolo. El café queda en contacto con el agua uno o dos minutos y luego el émbolo empuja la bebida por un pequeño filtro de papel. El resultado es limpio e intenso, entre un espresso y un filtrado.',
        'Hay decenas de recetas. Un punto de partida: 15 g de café en molienda media-fina, 225 g de agua a 90 °C, mezcla por 10 segundos, espera hasta un minuto y medio y presiona despacio, unos 30 segundos. Puedes usar el método invertido, con el cilindro boca abajo, para que el agua no gotee antes.',
        'Al ser de plástico resistente y ligero, va bien de viaje y de campamento. Para un café más fuerte, usa menos agua y diluye después. Para más claridad, usa dos filtros de papel.',
      ],
      tryToday: ['Prueba una receta simple y mide el tiempo.', 'Cambia solo el tiempo de contacto y compara.', 'Prueba diluir el concentrado con agua caliente.'],
    },
    'brew-turca': {
      title: 'Café turco: espuma, fuego bajo y paciencia',
      summary: 'La cezve, el polvo extrafino y cómo no dejar que hierva.',
      oneLine: 'En el café turco, el polvo va en el agua fría, y el fuego bajo marca la diferencia.',
      inApp: 'La cafetera turca es la más rápida de la app después de la cápsula: 20 minutos por taza.',
      body: [
        'El café turco usa la cezve, una pequeña jarra de cobre o latón con mango largo, y café molido extrafino, casi polvo de talco. Pon agua fría y el polvo juntos, mezcla una vez y llévalo a fuego muy bajo. La espuma que sube arriba es parte del placer.',
        'El truco es no dejar que hierva. Cuando la espuma empiece a subir, retira del fuego, repite dos veces si quieres más cuerpo y sirve enseguida. La ebullición fuerte quema el café y deshace la espuma. El azúcar, si se usa, va desde el principio.',
        'No se cuela. Espera cerca de un minuto para que el polvo se asiente en el fondo de la taza y bebe despacio, sin llegar al final. El café es denso y fuerte: es para una pausa pequeña, no para una botella.',
      ],
      tryToday: ['Usa agua fría y fuego bajo.', 'Retira del fuego cuando suba la espuma.', 'Espera a que el polvo se asiente antes de beber.'],
    },
    'brew-sifao': {
      title: 'Sifón: vapor, vacío y espectáculo',
      summary: 'Cómo funciona la cafetera de dos cámaras y por qué es tan limpia.',
      oneLine: 'El sifón mezcla ciencia y teatro: el agua sube, el café baja.',
      inApp: 'El sifón es una de las cafeteras más caras de la app, y la que más monedas rinde junto con el espresso.',
      body: [
        'El sifón tiene dos cámaras de vidrio unidas por un tubo: la de abajo con agua y la de arriba con el café. Al calentar, el vapor aumenta la presión y empuja el agua a la cámara de arriba, donde se mezcla con el café. Por eso el contacto es una inmersión con temperatura bien controlada.',
        'Cuando retiras el calor, la cámara de abajo se enfría, la presión baja y crea un vacío que jala el café de vuelta por un filtro de tela o de papel. En general el contacto dura cerca de un minuto, con una mezcla suave al inicio y otra antes de retirar el fuego.',
        'El resultado es limpio, aromático y dulce. Exige cuidado con el fuego y el vidrio caliente, y es más demorado de armar y de lavar. Es una gran opción para una ocasión especial, con tiempo y sin móvil.',
      ],
      tryToday: ['Mira con atención, sin pantalla, cómo el agua sube y baja.', 'Mezcla suavemente y mide un minuto.', 'Pruébalo aún tibio y describe el aroma.'],
    },
    'brew-pano': {
      title: 'Colador de tela: el cuidado que nadie ve',
      summary: 'La tradición brasileña del paño y cómo mantenerlo limpio.',
      oneLine: 'La tela da cuerpo y dulzor, pero pide cuidado antes y después de cada uso.',
      inApp: 'El colador de tela es una de las primeras compras de la app, y la más barata de las cafeteras.',
      body: [
        'El colador de tela es una tradición brasileña. El tejido deja pasar parte de los aceites del café, por eso la taza sale con más cuerpo y más dulce que la de papel. Además es reutilizable, lo que es bueno para el bolsillo y para la basura.',
        'Para usarlo, escalda la tela con agua caliente para quitar residuos y calentarla. Pon el café, vierte el agua poco a poco, sin ebullición fuerte, y deja que cuele. Usa agua entre 92 y 94 °C. Hervir el café con el polvo dentro deja un gusto quemado y amargo.',
        'El cuidado es lo que más importa: después de usar, lava solo con agua corriente, sin jabón, y guarda la tela sumergida en agua limpia en el refrigerador, cambiando el agua todos los días. Cambia la tela cada pocos meses, cuando se oscurezca o huela.',
      ],
      tryToday: ['Escalda la tela antes de usarla.', 'Lava solo con agua y guárdala en el refrigerador en agua limpia.', 'Compara el cuerpo con un café de papel.'],
    },
    'brew-phin': {
      title: 'Filtro phin: el goteo vietnamita',
      summary: 'Cómo usar el pequeño filtro de metal y por qué es tan lento.',
      oneLine: 'El phin enseña a esperar: el café cae gota a gota, sin prisa.',
      inApp: 'El filtro phin de la app es lento a propósito: 50 minutos por taza, al ritmo del goteo.',
      body: [
        'El phin es un filtro de metal compuesto por una cámara con agujeritos, un prensador y una tapa. Descansa sobre el vaso y el agua caliente pasa por el café muy despacio, porque el prensador lo mantiene compactado. El café que sale es fuerte, de cuerpo pesado y poco ácido.',
        'Uso básico: pon 2 cucharadas de café molido medio-fino en la cámara, aprieta ligeramente con el prensador, moja con un poco de agua caliente y espera 20 segundos. Luego llena con agua a unos 92 °C, tapa y espera de 4 a 6 minutos el goteo.',
        'La forma tradicional es con leche condensada en el fondo del vaso, y hielo en un día caluroso. El phin va bien con robusta y con tuestes oscuros. Para un café sin azúcar, usa menos polvo para que no amargue.',
      ],
      tryToday: ['Moja el café antes y espera 20 segundos.', 'Observa el goteo sin tocar el móvil.', 'Pruébalo con leche condensada y hielo.'],
    },
    'brew-capsula': {
      title: 'Máquina de cápsulas: practicidad con atención',
      summary: 'Qué entrega la cápsula, cuánto cuesta y cómo sacarle más.',
      oneLine: 'La cápsula es la forma más rápida de hacer un café. La rapidez también pide atención.',
      inApp: 'La máquina de cápsulas es la más rápida de la app, 15 minutos por taza, y un pequeño atajo con bono de monedas.',
      body: [
        'La máquina de cápsulas hace una dosis a la vez: el agua caliente pasa bajo presión por el café molido y dosificado dentro de la cápsula. Es rápida, limpia y repetible, y por eso es muy popular en oficinas y hogares con poco tiempo.',
        'Para un café mejor, usa agua fresca y filtrada, calienta la máquina antes y no dejes agua parada en el depósito por días. Elige la dosis correcta: la dosis corta da un café más denso, la larga lo diluye y pierde sabor.',
        'El costo por taza es mayor que el del café molido, y las cápsulas generan residuos. Hay cápsulas reciclables y programas de recolección; vale la pena consultarlo. Aunque sea rápido, disfruta el café sin pantalla: son dos minutos de pausa real.',
      ],
      tryToday: ['Haz tu próximo café con agua fresca y filtrada.', 'Prueba la dosis corta y la larga y compara.', 'Bebe sin mirar el móvil.'],
    },
    'brew-coldbrew': {
      title: 'Cold brew: café hecho en frío',
      summary: 'Por qué la extracción larga y fría da un café dulce y poco ácido.',
      oneLine: 'En el cold brew, el tiempo hace el trabajo que el calor hace en otros métodos.',
      inApp: 'El cold brew es la cafetera más lenta de la app, 90 minutos por taza, y la más paciente.',
      body: [
        'En el cold brew, el café molido queda en infusión en agua fría o a temperatura ambiente durante 12 a 18 horas, en el refrigerador o fuera. La extracción lenta saca menos ácidos y amargor, y la bebida sale dulce, suave y de cuerpo redondo.',
        'Una receta simple: 1 parte de café en molienda gruesa por 8 de agua, en un frasco con tapa. Mezcla, deja reposar unas 14 horas y cuela con un filtro de papel o de tela. El concentrado se conserva unos días en el refrigerador en un recipiente cerrado.',
        'Sirve con hielo y diluye al gusto, por lo general mitad y mitad con agua o leche. Al tener menos acidez, combina con tuestes medios y oscuros y con cafés de notas de chocolate. Para quien tiene el estómago sensible, puede ser una buena alternativa.',
      ],
      tryToday: ['Deja un frasco de cold brew preparado para mañana.', 'Diluye mitad y mitad con agua y hielo.', 'Compara el dulzor con el del mismo café caliente.'],
    },
    'brew-agua': {
      title: 'El agua del café: el 98% de la taza',
      summary: 'Cómo la calidad, la dureza y la temperatura del agua cambian el sabor.',
      oneLine: 'El café es casi solo agua. Un agua mala estropea un buen grano.',
      inApp: 'Prepara el café con agua fresca mientras se llena la taza de la app. El cuidado vale más que el equipo.',
      body: [
        'Una taza de café es cerca del 98% agua, por eso lo que hay en ella importa mucho. El agua con mucho cloro da un sabor químico. El agua muy dura, rica en calcio y magnesio, puede dejar el café opaco y amargo y formar sarro en la cafetera. El agua muy blanda, sin minerales, extrae mal y deja el sabor vacío.',
        'Una buena regla: agua filtrada, sin olor y con algo de minerales. El agua mineral de baja mineralización suele funcionar bien. No uses agua destilada pura ni agua que se ha hervido muchas veces, porque pierde oxígeno y el café queda plano.',
        'La temperatura también cuenta: de 90 a 96 °C para la mayoría de los métodos. Si el agua acaba de hervir, espera de 30 a 60 segundos. Para tuestes oscuros, un poco más baja, cerca de 90 °C, evita el amargor.',
      ],
      tryToday: ['Cambia el agua del hervidor por agua fresca y filtrada.', 'Espera 30 segundos después de hervir.', 'Compara el mismo café con agua del grifo y filtrada.'],
    },
    'brew-bloom': {
      title: 'Bloom: el primer minuto que lo cambia todo',
      summary: 'Por qué mojar el café antes de verter toda el agua mejora la taza.',
      oneLine: 'El café fresco suelta gas. El bloom deja salir el gas antes de empezar de verdad.',
      inApp: 'La taza de la app también empieza despacio: el primer tiempo es de preparar, no de correr.',
      body: [
        'El café recién tostado guarda dióxido de carbono dentro de los granos. Cuando el agua caliente toca el polvo, el gas sale en burbujas y el polvo se hincha, como una pequeña nube. Eso es el bloom. Si viertes todo de una vez, el gas estorba el contacto del agua con el café y la extracción queda irregular.',
        'La práctica es simple: moja todo el café con el doble de su peso en agua, cerca de 93 °C, y espera de 30 a 45 segundos. Luego sigue con el resto del agua. Cuanto más fresco el café, más se infla. Si casi no se infla, el café probablemente está viejo.',
        'El bloom sirve también como termómetro de frescura. En cafés con más de un mes desde el tueste casi no hay espuma. Y en el ritual, es un buen momento para respirar y sentir el aroma, que es más fuerte en ese momento.',
      ],
      tryToday: ['Haz el bloom de 30 segundos en tu próximo filtrado.', 'Observa si el café se infla mucho.', 'Respira hondo y siente el aroma en ese momento.'],
    },
    'brew-extracao': {
      title: 'Extracción: qué sale del grano y cuándo',
      summary: 'Los compuestos que el agua saca primero y por qué el punto correcto es un término medio.',
      oneLine: 'Ajustar un café es ajustar la extracción. Ni poca, ni demasiada.',
      inApp: 'El tiempo de la taza en la app es el de una extracción de verdad: se siente la diferencia cuando se espera.',
      body: [
        'Cuando el agua pasa por el café, saca compuestos en un orden: primero los ácidos y los aromas más ligeros, luego los azúcares y el dulzor, y por último los amargos y los que dan cuerpo seco. Por eso la extracción corta es ácida y salada, y la larga es amarga y seca.',
        'El punto ideal suele estar entre el 18% y el 22% del peso del café disuelto en la bebida, pero eso se mide con instrumentos. En casa, el sentido es la guía: agrio, poco dulce, sabor corto y ralo significa subextraído. Amargo, seco, con gusto a quemado significa sobreextraído.',
        'Cuatro perillas controlan la extracción: molienda, temperatura, tiempo y proporción de agua. Cambia una por vez. Para extraer más, afina la molienda, sube la temperatura o aumenta el tiempo. Para extraer menos, haz lo contrario. Anotar lo que hiciste es lo que convierte el intento en aprendizaje.',
      ],
      tryToday: ['Prepara el mismo café dos veces, cambiando solo la molienda.', 'Describe en una frase la diferencia de sabor.', 'Anota qué molienda te gustó más.'],
    },
    'brew-moedor': {
      title: 'El molinillo: el equipo que más cambia el café',
      summary: 'Discos, cuchillas y manual: qué importa al elegir.',
      oneLine: 'Si vas a gastar en un equipo, gasta en el molinillo.',
      inApp: 'Cada cafetera de la app pide una molienda. El molinillo es lo que te deja elegir.',
      body: [
        'El molinillo decide la uniformidad del polvo. Un molinillo de cuchillas, parecido a una licuadora pequeña, corta el grano de forma irregular: sale polvo fino y trozos grandes a la vez, y la extracción queda despareja. Un molinillo de discos, o de muelas, aplasta el grano entre dos piezas y entrega partículas mucho más parecidas.',
        'Los de disco existen en versión manual y eléctrica. Los manuales son baratos y portátiles, y dan un gran resultado, pero piden brazo. Los eléctricos son más rápidos y fáciles de ajustar. Busca uno con ajuste de molienda en pasos pequeños y fácil de limpiar.',
        'Para cuidarlo bien: muele solo lo que vas a usar, limpia los restos y los aceites con un cepillo de vez en cuando y evita moler en exceso granos aceitosos de tueste muy oscuro, que se pegan. Un buen molinillo dura mucho y mejora incluso un café común.',
      ],
      tryToday: ['Muele solo la dosis de café que vas a tomar ahora.', 'Limpia el molinillo con un cepillo.', 'Anota el ajuste que más usas.'],
    },
    'brew-leite': {
      title: 'Café con leche: proporción, textura y temperatura',
      summary: 'Del cortado al capuchino: qué cambia y cómo acertar con la leche.',
      oneLine: 'La leche cambia el café. Saber la proporción y la temperatura deja la taza en su lugar.',
      inApp: 'Tu café del día puede ser solo o con leche. La elección de paquete y de cafetera decide la base.',
      body: [
        'Hay muchos cafés con leche, y la diferencia está en la proporción. El cortado es un poco de leche en un café. El café con leche brasileño suele ser mitad y mitad. El latte lleva mucha leche y poca espuma. El capuchino se divide en tercios de espresso, leche caliente y espuma. El macchiato es un espresso con un toque de espuma.',
        'La leche calentada debe quedar entre 60 y 65 °C. Por encima de 70 °C pierde dulzor y sabe a cocida. Si la vaporizas, mantén la punta del pitón justo bajo la superficie al inicio, para que entre aire y haga espuma, y luego húndela para crear un remolino y una textura cremosa.',
        'Para que el café aguante la leche, debe ser fuerte: espresso, moka, prensa o un filtrado más concentrado. Los tuestes medios a oscuros y el café tradicional o extrafuerte funcionan bien. Para leches vegetales, prefiere las hechas para café, que se cortan menos.',
      ],
      tryToday: ['Prepara un café con leche mitad y mitad y otro con un tercio.', 'Calienta la leche sin pasar de 65 °C.', 'Anota la proporción que preferiste.'],
    },
    'taste-roda': {
      title: 'La rueda de sabores del café',
      summary: 'Un mapa para dar nombre a lo que sientes en la taza.',
      oneLine: 'Decir lo que sientes es el primer paso para disfrutar más lo que bebes.',
      inApp: 'En el Perfil marcas los sabores que te gustan. La rueda ayuda a encontrar las palabras.',
      body: [
        'La rueda de sabores del café es un mapa creado por profesionales para describir lo que se siente en la taza. Parte de grandes grupos en el centro, como frutal, floral, dulce, tostado y especias, y se va abriendo hacia afuera en nombres más específicos, como cítrico, jazmín, caramelo o canela.',
        'Para usarla, empieza por el centro: ¿el café recuerda algo dulce, ácido, tostado? Luego elige la familia más cercana y ve hacia afuera, pregunta por pregunta. No hay respuesta incorrecta: el objetivo es entrenar la atención, no acertar lo que dice la etiqueta.',
        'Con la práctica notas que un mismo café cambia al enfriarse: al principio más aroma y acidez, luego más dulzor y cuerpo. Prueba a catarlo caliente, tibio y frío, y anota lo que aparece en cada fase.',
      ],
      tryToday: ['Elige una familia de la rueda: frutal, dulce o tostado.', 'Prueba e intenta encontrar un nombre más específico.', 'Anota en el Perfil un sabor que va contigo.'],
    },
    'taste-acidez': {
      title: 'Acidez: el brillo bueno del café',
      summary: 'Qué es la acidez en el café y en qué se diferencia de lo agrio.',
      oneLine: 'La buena acidez es frescura. Lo agrio es un defecto. Los dos se confunden.',
      inApp: 'En el Perfil marcas acidez baja, media o alta. Es una de las preferencias que más ayudan a elegir un café.',
      body: [
        'En el café, la acidez no es lo mismo que lo agrio. Es el brillo que da vida a la bebida, como el de una manzana, un cítrico o frutos rojos. En cafés de altura, como los de Kenia o Etiopía, es más marcada. En cafés de tueste oscuro, es más baja.',
        'El agrio desagradable, con sabor a vinagre o a limón sin azúcar, aparece cuando el café estuvo subextraído o está viejo y fermentado. Una buena prueba: la buena acidez viene con dulzor y se va rápido. El agrio seco se queda en la boca y da ganas de parar.',
        'Si prefieres acidez baja, elige tuestes medios a oscuros, cafés de Brasil y de Sumatra y métodos como prensa o cold brew. Para realzar la acidez, elige tuestes claros, métodos de papel y agua un poco más caliente.',
      ],
      tryToday: ['Prueba un café de Kenia o Etiopía y uno brasileño.', 'Describe la acidez como una fruta.', 'Marca en el Perfil si prefieres baja, media o alta.'],
    },
    'taste-amargor': {
      title: 'Amargor: cuándo es bueno y cuándo es un error',
      summary: 'Por qué el café amarga y cómo hacer que el amargor sea agradable.',
      oneLine: 'Un poco de amargor es parte del café. Demasiado es señal de que algo se pasó.',
      inApp: 'Si tu taza de la app fue larga y el café está amargo, es hora de ajustar la molienda o el tiempo.',
      body: [
        'El amargor es una parte natural del café, viene de la cafeína, de compuestos del tueste y de ácidos clorogénicos. En pequeña dosis da estructura y equilibrio, como el chocolate amargo. Mucha gente aprende a disfrutarlo, y combina bien con leche y dulces.',
        'El amargor excesivo, áspero y seco, aparece por tres motivos principales: demasiada extracción (molienda fina, agua muy caliente o tiempo largo), tueste muy oscuro o quemado, y equipo sucio, con aceites viejos. Una cafetera que rara vez se lava vuelve amargo el café incluso con un buen grano.',
        'Para reducir el amargor, engruesa la molienda, baja la temperatura del agua, acorta el tiempo y usa un tueste más claro. Si aun así el café sigue amargo, revisa el equipo y la frescura del grano. Y recuerda: el azúcar disimula, pero no corrige la extracción.',
      ],
      tryToday: ['Engruesa la molienda y compara el amargor.', 'Lava bien la cafetera y prueba de nuevo.', 'Anota si el amargor bajó.'],
    },
    'taste-docura': {
      title: 'Dulzor: lo que hace sabroso a un café',
      summary: 'De dónde viene el dulzor del café, incluso sin azúcar.',
      oneLine: 'Un buen café es dulce sin azúcar. Ese dulzor es la pista de que algo se hizo bien.',
      inApp: 'Cuando marcas caramelo o chocolate en el Perfil, estás diciendo que te gusta el dulzor natural.',
      body: [
        'El café tiene azúcares naturales que el tueste convierte en caramelo, miel, chocolate y fruta cocida. El dulzor aparece cuando la extracción está en su punto: después de los ácidos y antes de los amargos. Por eso un café bien extraído parece dulce incluso sin azúcar.',
        'Para realzar el dulzor: usa granos frescos y de buena calidad, molienda uniforme y agua a la temperatura correcta. Evita extraer demás. Los cafés procesados por el método natural y honey suelen ser más dulces, igual que los de tueste medio.',
        'Si pones mucha azúcar, intenta reducirla poco a poco, por ejemplo media cucharada por semana. El paladar se adapta y, con el tiempo, el café empieza a mostrar su propio dulzor. Y si el café solo es dulce con azúcar, vale cambiar el grano por uno más fresco.',
      ],
      tryToday: ['Prueba el café sin azúcar y busca el dulzor.', 'Reduce el azúcar a la mitad esta semana.', 'Compara dos cafés y elige el más dulce.'],
    },
    'taste-aroma': {
      title: 'Aroma: lo que la nariz sabe antes que la boca',
      summary: 'Por qué oler el café es parte de probarlo.',
      oneLine: 'Buena parte de lo que llamamos sabor es, en realidad, olor.',
      inApp: 'Huele el café molido antes de empezar la taza de la app. Es una pausa de diez segundos que cambia el resto.',
      body: [
        'Los receptores de la lengua solo sienten lo dulce, lo salado, lo ácido, lo amargo y el umami. Todo lo demás que llamamos sabor, como el de frutas, flores y chocolate, viene del olfato. Parte del olor llega por delante, por la nariz, y otra parte sube por detrás, de la boca a la nariz, mientras bebes.',
        'Por eso un resfriado deja el café sin gracia. Para entrenar, huele el polvo seco, luego el polvo mojado (el bloom) y por último la bebida. Cada fase revela notas distintas: el polvo seco es más dulce y tostado, el mojado más intenso, la bebida más compleja.',
        'Bebe en sorbos pequeños, con un poco de aire, para que el aroma suba por el fondo de la nariz. Y busca tazas de boca más ancha, que concentran el olor. El tiempo que tardas en sentir es el tiempo que el café vale la pena.',
      ],
      tryToday: ['Huele el polvo seco, el mojado y la bebida.', 'Describe cada fase con una palabra.', 'Bebe en sorbos pequeños, con un poco de aire.'],
    },
    'taste-cupping': {
      title: 'Cupping: la cata de los profesionales',
      summary: 'Cómo se hace la cata estandarizada que le da nota al café.',
      oneLine: 'En el cupping, todos los cafés reciben el mismo trato, y la diferencia está solo en el grano.',
      inApp: 'Puedes hacer un cupping simple en casa, con tazas iguales y tres cafés. Es un gran plan para una tarde.',
      body: [
        'El cupping es el método que usan los catadores para evaluar cafés. Se pesa la misma dosis de cada café, molida al mismo tamaño, en tazas iguales. Se vierte agua caliente sobre el café, se deja de 3 a 5 minutos, se rompe la costra con una cuchara, se huele el aroma y se retira la espuma.',
        'Después de unos 10 minutos, cuando el café se enfría un poco, se prueba con una cuchara, sorbiendo con fuerza para esparcir el líquido por la boca. Se evalúan el aroma, el dulzor, la acidez, el cuerpo, el equilibrio y el final, lo que queda después de tragar. Los cafés reciben notas, y los de 80 puntos o más se consideran de especialidad.',
        'En casa puedes hacer algo parecido: tres cafés distintos, 12 g en cada taza con 200 ml de agua, mismo tiempo. Prueba en silencio, anota lo que sentiste antes de leer la etiqueta y solo entonces descubre cuál es cuál. Se puede aprender mucho sobre el propio gusto.',
      ],
      tryToday: ['Prepara tres cafés en tazas iguales, con la misma receta.', 'Prueba sin mirar la etiqueta y anota impresiones.', 'Descubre cuál es cuál y compara con lo que escribiste.'],
    },
    'taste-defeitos': {
      title: 'Defectos del café: qué sale mal',
      summary: 'Los gustos extraños que aparecen en el café y qué significan.',
      oneLine: 'No todo mal café es culpa de quien lo prepara. Algunos defectos ya vienen en el grano.',
      inApp: 'Si la taza de la app salió mal, no fue culpa tuya: vale aprender a leer lo que el café dice.',
      body: [
        'Los defectos son granos que perjudican el sabor. Los más comunes son los granos negros, agrios, verdes y quebrados, además de granos mohosos y fermentados. Aparecen por cosecha fuera de punto, secado mal hecho o almacenamiento húmedo. Un lote con muchos defectos sabe a tierra, moho, medicina o vinagre.',
        'Algunos sabores extraños aparecen en la taza: un sabor a goma o fenol puede venir de fermentación; un gusto a papel, a café viejo o a filtro mal lavado; un gusto a quemado, de un tueste muy fuerte; un sabor a té viejo y rancio, de café guardado por meses.',
        'Para evitarlos, compra a quien informa el tueste y el origen, prefiere envases cerrados con válvula, guarda bien y usa en un mes. Y recuerda: si el café siempre está malo, intenta cambiar de marca antes de cambiar la preparación.',
      ],
      tryToday: ['Busca la fecha de tueste en el paquete de tu café.', 'Señala el gusto que más te molesta.', 'Prueba otra marca, manteniendo la preparación.'],
    },
    'taste-harmoniza': {
      title: 'Café y comida: combinaciones que funcionan',
      summary: 'Qué combina con el café y por qué.',
      oneLine: 'Un café combina con lo que contrasta o con lo que repite.',
      inApp: 'Una pausa con café y algo pequeño para comer es un ritual completo, sin pantalla y sin prisa.',
      body: [
        'Hay dos lógicas de combinación. La primera es la del contraste: un café amargo y fuerte con algo dulce, como bizcocho o dulce de leche, equilibra a los dos. La segunda es la de la semejanza: un café con notas de chocolate con un brownie, o un café frutal con una tarta de frutas, refuerza los mismos sabores.',
        'Los cafés ácidos y brillantes combinan con frutas, quesos frescos y pan con mantequilla. Los cafés con cuerpo y achocolatados combinan con chocolate, almendras, bizcocho de zanahoria y pan de queso. Y un espresso corto va bien después de una comida, para cerrarla.',
        'Evita comidas muy picantes o muy ácidas junto a un café delicado, porque cubren los sabores. Y prueba en orden: primero el café solo, luego con la comida, luego el café de nuevo. Es la forma de notar qué cambió.',
      ],
      tryToday: ['Elige un café y una comida que contrasten.', 'Prueba el café solo, con la comida y otra vez solo.', 'Anota la combinación que mejor funcionó.'],
    },
    'taste-fresco': {
      title: 'Café fresco: cuánto dura y cómo guardarlo',
      summary: 'Cuándo el café está en su mejor momento y cómo no estropearlo.',
      oneLine: 'El café pierde el aroma en semanas. Guardarlo bien es la mitad del sabor.',
      inApp: 'El paquete que equipas en la app es tu café del día. En la vida real, la frescura es lo que más cuenta.',
      body: [
        'Después del tueste, el café pasa por tres fases. En los primeros días suelta mucho gas y aún sabe algo verde. Entre una y tres semanas llega a su mejor punto: aromático, dulce y equilibrado. Después de más o menos un mes empieza a perder aroma y a quedar sin gracia. Molido, esto ocurre en minutos, y por eso moler al momento es lo ideal.',
        'Cuatro enemigos del café: aire, luz, calor y humedad. Guárdalo en un frasco opaco y bien cerrado, o en su propio paquete con válvula, lejos de la estufa y de la ventana. El refrigerador y el congelador traen humedad y olores de otros alimentos, y no sirven para el día a día. Si congelas, divide en porciones y usa sin recongelar.',
        'Compra en pequeñas cantidades, que duren de dos a cuatro semanas, y busca la fecha de tueste, no solo la de vencimiento. Una buena señal: el café molido suelta mucho aroma y hace bloom al mojarse. Café sin olor y sin espuma es café viejo.',
      ],
      tryToday: ['Busca la fecha de tueste de tu paquete.', 'Cambia el recipiente por uno opaco y bien cerrado.', 'Compra una cantidad menor, para usar en tres semanas.'],
    },
    'taste-descritores': {
      title: 'Palabras para describir tu café',
      summary: 'Vocabulario simple para hablar de lo que sientes.',
      oneLine: 'No hace falta ser experto: tres palabras ya dicen mucho.',
      inApp: 'En el Perfil, marcar cuerpo, acidez y sabor es armar tu vocabulario de café.',
      body: [
        'Quien describe el café suele usar cuatro ejes. El primero es el aroma: floral, frutal, tostado, achocolatado. El segundo es la acidez: baja, media o alta, brillante o suave. El tercero es el cuerpo: ligero como té, medio o lleno como leche. Y el cuarto es el final, lo que queda en la boca: corto y limpio, o largo y dulce.',
        'Una forma práctica de empezar es usar tres palabras: una de sabor, una de cuerpo y una de sensación. Por ejemplo: \'chocolate, con cuerpo, suave\'. O: \'cítrico, ligero, brillante\'. Con el tiempo, las palabras se vuelven más específicas y empiezas a reconocer patrones.',
        'Escribir ayuda. Mantén una pequeña nota con el nombre del café, la receta y tus tres palabras. En dos semanas notarás lo que te gusta y lo que no, y sabrás qué comprar la próxima vez.',
      ],
      tryToday: ['Describe el café de hoy en tres palabras.', 'Anota el nombre del café y la receta.', 'Compara con el café de ayer.'],
    },
    'health-cafeina': {
      title: 'Cafeína: ¿cuánto es demasiado?',
      summary: 'Cuánta cafeína hay en cada café y el límite considerado seguro.',
      oneLine: 'La dosis hace el efecto. Saber cuánto tomas ya resuelve la mitad de las dudas.',
      inApp: 'Tu paquete de café y la cafetera cambian el ritmo, pero la cafeína es la misma cuenta: suma lo que bebiste en el día.',
      body: [
        'La cafeína es una sustancia estimulante. Una taza de café filtrado de 150 ml tiene por lo general entre 80 y 120 mg. Un espresso corto de 30 ml, cerca de 60 a 80 mg. El café robusta tiene cerca del doble que la arábica. El cold brew concentrado y algunas bebidas energéticas pueden tener mucho más, así que vale leer las etiquetas.',
        'Las autoridades de salud suelen considerar seguro, para adultos sanos, hasta unos 400 mg de cafeína al día, lo que equivale a tres o cuatro tazas de café filtrado, y dosis únicas de hasta 200 mg. Esos límites son promedios: las personas difieren mucho, y algunas sienten efectos con bastante menos.',
        'Las señales de exceso incluyen nerviosismo, corazón acelerado, temblor, insomnio y malestar en el estómago. Este texto es informativo y no sustituye la orientación médica: si tienes una condición de salud, tomas medicamentos o tienes dudas, habla con un profesional.',
      ],
      tryToday: ['Suma la cafeína aproximada de lo que bebiste hoy.', 'Observa cómo te sientes después de cada taza.', 'Anota tu límite cómodo.'],
    },
    'health-meia-vida': {
      title: 'Vida media de la cafeína: por qué el café de la tarde estorba',
      summary: 'Cuánto tarda la cafeína en salir del cuerpo y qué cambia eso en el sueño.',
      oneLine: 'La cafeína no desaparece cuando pasa el efecto. Sigue en el cuerpo durante horas.',
      inApp: 'El check-in de energía y el sueño van juntos: observa cómo cambia tu día según la hora del último café.',
      body: [
        'La vida media de la cafeína es el tiempo que el cuerpo tarda en eliminar la mitad de ella. En promedio ronda las 5 horas, pero varía de unas 3 a 7 horas entre las personas. Las embarazadas, quienes usan ciertos medicamentos y quienes tienen problemas de hígado suelen eliminarla más despacio. Los fumadores, más rápido.',
        'Eso significa que un café a las 16 horas todavía deja la mitad de la cafeína en el cuerpo a las 21 horas. Aunque te duermas, el sueño puede volverse más ligero y corto sin que lo notes. Mucha gente cree que el café de la tarde no afecta, pero las mediciones muestran que puede reducir el sueño profundo.',
        'Una regla práctica es dejar de tomar café de 6 a 8 horas antes de dormir. Si te despiertas cansado y lo compensas con más café, el ciclo se repite. Prueba durante dos semanas dejar el último café antes de las 14 horas y observa el sueño y la energía.',
      ],
      tryToday: ['Anota la hora de tu último café durante tres días.', 'Observa cómo fue el sueño en esas noches.', 'Prueba dejar el café después de las 14 horas.'],
    },
    'health-ansiedade': {
      title: 'Café y ansiedad: qué sugiere la ciencia',
      summary: 'Por qué el café puede acelerar la mente y cómo ajustar.',
      oneLine: 'La cafeína imita el estado de alerta del cuerpo. Para quien ya es ansioso, puede pesar.',
      inApp: 'El check-in de energía ayuda a ver la relación entre café, sueño y ánimo a lo largo de la semana.',
      body: [
        'La cafeína bloquea la adenosina, una sustancia que da sensación de cansancio, y hace que el cuerpo libere adrenalina. El resultado es más alerta y energía, pero también corazón más rápido, manos sudorosas y pensamientos acelerados en personas sensibles. Para quien tiene un trastorno de ansiedad, las dosis altas pueden empeorar los síntomas.',
        'Eso no significa que todos deban dejar el café. Mucha gente tolera bien una o dos tazas. Vale observar cómo reacciona el cuerpo: si aumenta la ansiedad, si empeora el sueño, si los síntomas aparecen justo después del café. Reducir la dosis, tomarlo después de comer y evitar el estómago vacío ayudan.',
        'Si sospechas que el café empeora tu ansiedad, prueba a reducirlo poco a poco durante dos semanas, cambiando por un descafeinado o un té, y anota cómo te sientes. Este texto no sustituye la orientación profesional. Si la ansiedad estorba tu día a día, consulta a un profesional de salud.',
      ],
      tryToday: ['Observa si la ansiedad sube después del café.', 'Prueba a reducir una taza al día.', 'Anota el efecto en el check-in de energía.'],
    },
    'health-gestacao': {
      title: 'Café en el embarazo y la lactancia',
      summary: 'Qué suelen decir las recomendaciones y por qué hablar con el médico.',
      oneLine: 'En el embarazo y la lactancia, la cuenta de la cafeína cambia.',
      inApp: 'Si usas la app durante el embarazo, ajusta tu paquete y tu dosis del día con tu médico.',
      body: [
        'Durante el embarazo el cuerpo elimina la cafeína más despacio, y ésta atraviesa la placenta. Por eso muchas autoridades de salud recomiendan limitar el consumo a unos 200 mg al día, lo que equivale a una o dos tazas pequeñas de café filtrado, sumando todas las fuentes: café, tés, refrescos y chocolate.',
        'En la lactancia, una pequeña parte de la cafeína pasa a la leche. Las dosis moderadas suelen aceptarse, pero los bebés muy pequeños pueden ponerse más inquietos. Observar la reacción del bebé y evitar el café cerca de las tomas puede ayudar.',
        'Son orientaciones generales y varían de un país y de un profesional a otro. Este texto es informativo y no sustituye el seguimiento médico: habla con tu obstetra o pediatra sobre la cantidad adecuada para ti.',
      ],
      tryToday: ['Suma la cafeína de todas las fuentes del día.', 'Cambia una taza por un descafeinado.', 'Habla con tu médico sobre la dosis ideal.'],
    },
    'health-hidratacao': {
      title: 'Café e hidratación: el mito del deshidratante',
      summary: '¿El café cuenta como líquido? Lo que muestran los estudios.',
      oneLine: 'El café no deshidrata. Pero el agua sigue siendo la base.',
      inApp: 'Bebe un vaso de agua mientras se llena la taza de la app. Es un hábito pequeño que cuida el resto.',
      body: [
        'La cafeína tiene un leve efecto diurético, y por eso mucha gente cree que el café deshidrata. Los estudios con consumo moderado muestran que el café contribuye a la ingesta de líquidos de modo parecido al agua, incluso en quien lo bebe todos los días. El efecto diurético es mayor en quien rara vez toma café o con dosis altas.',
        'Eso no quiere decir que el café sustituya al agua. El agua pura no tiene cafeína, azúcar ni calorías, y es la mejor forma de saciar la sed. Un buen hábito es acompañar cada taza con un vaso de agua, sobre todo en días calurosos o de ejercicio.',
        'Presta atención a las señales: orina oscura, boca seca, dolor de cabeza y cansancio pueden indicar poca agua. Si tomas mucho café y lo sientes, aumenta el agua del día. Las personas con condiciones de salud específicas deben seguir la orientación de su médico.',
      ],
      tryToday: ['Bebe un vaso de agua con cada café.', 'Observa el color de la orina durante el día.', 'Lleva una botella de agua cuando salgas.'],
    },
    'health-descafeinado': {
      title: 'Descafeinado: cómo se hace y qué queda',
      summary: 'Los métodos que quitan la cafeína y si el sabor se pierde.',
      oneLine: 'El descafeinado no está libre de cafeína, pero tiene mucho menos.',
      inApp: 'Por la noche, un descafeinado mantiene el ritual del café sin quitar el sueño.',
      body: [
        'El café descafeinado pasa por un proceso que retira la mayor parte de la cafeína de los granos aún verdes, por lo general cerca del 97% o más. Los métodos más comunes usan agua, un solvente aprobado o dióxido de carbono. El proceso con agua, a veces llamado Swiss Water, no usa solventes químicos.',
        'Aun así queda un poco de cafeína: por lo general de 2 a 15 mg por taza, contra 80 a 120 mg de un café común. Quien tiene restricciones estrictas debe tenerlo en cuenta. Para el sabor, los métodos modernos conservan bien el aroma, y la diferencia con el café común ha disminuido mucho.',
        'Para un buen descafeinado, busca granos frescos y un tueste reciente, como con cualquier café. Puede ser una alternativa para la noche, para quien es sensible a la cafeína, en el embarazo o cuando quieres reducir sin renunciar al ritual.',
      ],
      tryToday: ['Prueba un descafeinado fresco y bien preparado.', 'Compáralo con el café común en una cata a ciegas.', 'Usa un descafeinado en el café de la noche.'],
    },
    'health-treino': {
      title: 'Café y entrenamiento: ¿ayuda o estorba?',
      summary: 'Lo que se sabe de la cafeína antes del ejercicio.',
      oneLine: 'Para mucha gente, un café antes de entrenar ayuda. Para otros, solo estorba.',
      inApp: 'Combina el café con tu día: el check-in de energía muestra si ayuda en tu entrenamiento.',
      body: [
        'La cafeína es una de las sustancias más estudiadas en el deporte. En dosis de unos 3 a 6 mg por kg de peso, tomadas de 30 a 60 minutos antes del ejercicio, puede mejorar la resistencia, reducir la sensación de esfuerzo y aumentar el rendimiento, sobre todo en actividades largas.',
        'Pero las respuestas varían mucho. Algunas personas sienten temblor, corazón acelerado o malestar en el estómago, y para ellas puede empeorar el entrenamiento. Prueba la dosis en sesiones suaves, nunca el día de una carrera o competencia, y evita tomarla tarde, para no perjudicar el sueño, que es la base de la recuperación.',
        'El café en sí, con agua, también es una forma simple de obtener cafeína. Si entrenas temprano, una taza pequeña antes suele bastar. Este texto es informativo: las personas con problemas cardíacos, hipertensión u otras condiciones deben hablar con el médico antes.',
      ],
      tryToday: ['Prueba una taza pequeña antes de un entrenamiento suave.', 'Compara con un entrenamiento sin café.', 'Anota cómo reaccionaron tu estómago y tu corazón.'],
    },
    'health-estomago': {
      title: 'Café y estómago sensible',
      summary: 'Por qué el café molesta a algunas personas y qué puede ayudar.',
      oneLine: 'El café puede estimular el estómago. Quien lo siente debe escuchar al cuerpo.',
      inApp: 'El cold brew de la app es la cafetera de la paciencia, y suele ser más suave para el estómago.',
      body: [
        'El café estimula la producción de ácido en el estómago y puede relajar la válvula entre el esófago y el estómago, lo que contribuye a la acidez y al reflujo en algunas personas. También estimula el intestino, y mucha gente nota urgencia después del primer café de la mañana.',
        'Algunas estrategias que ayudan: tomarlo después de comer en vez de en ayunas, elegir tuestes medios a oscuros y cafés de acidez baja, preferir cold brew o prensa, reducir el tamaño de la taza y tomar despacio. Algunas personas toleran mejor el café con leche.',
        'Si la molestia es frecuente, fuerte o viene con dolor, vómito o pérdida de peso, consulta a un profesional de salud. Este texto es informativo y no sustituye el diagnóstico: el café puede ser solo un desencadenante de una condición que necesita tratamiento.',
      ],
      tryToday: ['Toma el café después de comer, no en ayunas.', 'Prueba un cold brew o un café de tueste oscuro.', 'Si la molestia continúa, habla con un médico.'],
    },
    'health-tolerancia': {
      title: 'Tolerancia y abstinencia de cafeína',
      summary: 'Por qué el cuerpo se acostumbra y cómo reducir sin dolor de cabeza.',
      oneLine: 'Quien toma café todos los días necesita más para sentir lo mismo. Parar de golpe cobra.',
      inApp: 'Reducir la cafeína es un buen desafío para la app: el ritual se queda, la dosis baja.',
      body: [
        'Con el uso diario, el cuerpo se adapta a la cafeína: crea más receptores de adenosina y necesita una dosis mayor para sentir el mismo efecto. Es la tolerancia. Por eso el café que daba energía al principio se vuelve, con el tiempo, solo lo que te devuelve a lo normal.',
        'Parar de repente puede causar abstinencia: dolor de cabeza, cansancio, irritabilidad y dificultad para concentrarse, que suelen aparecer de 12 a 24 horas después de la última dosis y durar de dos a nueve días. No es peligroso para la mayoría, pero incomoda y hace que mucha gente desista.',
        'Para reducir con menos síntomas, recorta poco a poco: de 10% a 25% cada semana, o cambia una de las tazas por descafeinado. Mantén el ritual, con agua caliente, té o un descafeinado. Bebe agua, duerme bien y ten paciencia con los primeros días.',
      ],
      tryToday: ['Cambia una taza del día por descafeinado.', 'Anota cómo es tu día sin esa taza.', 'Reduce poco a poco, una semana a la vez.'],
    },
    'health-quando': {
      title: '¿Cuál es la mejor hora para el café?',
      summary: 'Lo que se dice del café al despertar y lo que pesa de verdad.',
      oneLine: 'No existe una hora mágica. Existe la hora que no estorba tu sueño.',
      inApp: 'El check-in diario muestra cómo va tu día: úsalo para encontrar tu mejor horario.',
      body: [
        'Circula la idea de que lo mejor es esperar de una a dos horas después de despertar para tomar el café, por el cortisol, que sube por la mañana. La evidencia es limitada, y la diferencia, si existe, es pequeña. Si el café al despertar te funciona y no causa malestar, no hay motivo fuerte para cambiar.',
        'Lo que pesa de verdad es la hora del último café, por la vida media de la cafeína, y lo que sientes. Tómalo cuando el cuerpo lo agradece: después de una comida ligera, a media mañana, o antes de una actividad que exige foco. Y evita tomarlo por costumbre, sin notarlo.',
        'Un buen plan son dos o tres cafés bien elegidos, en horarios espaciados, con el último antes de media tarde. Prestar atención a cada uno hace el ritual mejor que tomar sin darte cuenta a lo largo del día.',
      ],
      tryToday: ['Prueba tomar el primer café después del desayuno.', 'Define la hora de tu último café.', 'Observa tu energía en el check-in durante una semana.'],
    },
    'ritual-sem-celular': {
      title: 'Un café sin móvil',
      summary: 'Qué cambia cuando la taza tiene toda tu atención.',
      oneLine: 'El café es uno de los pocos momentos en que se puede no hacer nada más que beber.',
      inApp: 'Es exactamente lo que propone Flip & Brew: dar vuelta al móvil y dejar que el café se haga.',
      body: [
        'Beber café mirando una pantalla es una forma de no estar ni en el café ni en la pantalla. La atención se divide, el sabor pasa sin notarse y la pausa no descansa. Un café sin móvil dura poco y devuelve mucho más que un café acompañado de desplazamiento.',
        'Para intentarlo, deja el móvil boca abajo, lejos de la mano, o en otra mesa. Prepara el café con calma, huélelo, mira el color y bebe en sorbos pequeños. Si aparece la gana de agarrar el móvil, nótala y déjala pasar: suele durar menos de un minuto.',
        'Un café sin móvil no tiene que ser largo. Cinco minutos de atención entera valen más que media hora dividida. Y al terminar, vuelves a lo que tienes que hacer con la cabeza un poco más ordenada.',
      ],
      tryToday: ['Toma tu próximo café con el móvil boca abajo.', 'Fíjate en tres cosas: aroma, color y primer sorbo.', 'Nota la gana de agarrar el móvil y déjala pasar.'],
    },
    'ritual-pausa': {
      title: 'La pausa que recarga',
      summary: 'Por qué las pausas cortas y bien hechas mejoran el foco.',
      oneLine: 'Descansar no es perder tiempo. Es lo que mantiene bueno el tiempo.',
      inApp: 'Cada taza en la app es una pausa de verdad. Los 5 a 10 minutos de un café también cuentan.',
      body: [
        'Trabajar sin parar parece productivo, pero la atención cae con el tiempo. Las pausas cortas y regulares ayudan al cerebro a recuperarse, y quien hace pausas suele rendir mejor después. Lo que importa es que la pausa realmente descanse, y mirar otra pantalla no descansa.',
        'Una buena pausa tiene tres ingredientes: salir de la tarea, mover un poco el cuerpo y dejar la mente suelta. Levantarse, mirar por la ventana, preparar un café y beberlo con calma reúne los tres. Diez minutos cada una o dos horas ya marcan la diferencia.',
        'Planea la pausa antes de necesitarla. Un horario fijo para el café, lejos del escritorio, se vuelve un punto de referencia en el día. Y no la compenses con trabajo después: la pausa es parte del trabajo, no un desvío de él.',
      ],
      tryToday: ['Marca dos pausas de café en tu día.', 'Haz cada una lejos del escritorio y sin pantalla.', 'Observa la diferencia en el foco después.'],
    },
    'ritual-conversa': {
      title: 'Conversar de verdad, con un café',
      summary: 'Por qué la mesa con café invita a escuchar.',
      oneLine: 'Una taza en la mano y el móvil lejos hacen más fácil una conversación.',
      inApp: 'La comunidad de la app nacerá de esto: gente que prepara café y conversa de verdad.',
      body: [
        'Los estudios sobre conversaciones muestran que la simple presencia de un móvil en la mesa, incluso apagado, reduce la sensación de conexión y la calidad de lo que se dice. Un café funciona al revés: da a las manos algo que hacer, un ritmo calmo y una razón para quedarse.',
        'Para una buena conversación de café, deja los móviles fuera de la mesa, pregunta y escucha sin preparar la respuesta, y acepta los silencios. Un café corto y de verdad vale más que una cena con todos mirando la pantalla.',
        'Invita a alguien que aprecias y que no ves hace tiempo. Fija un horario corto, media hora, y un lugar tranquilo. El simple gesto de llamar, sin pretexto, suele ser lo que la persona más agradece.',
      ],
      tryToday: ['Invita a alguien a un café esta semana.', 'Dejen los móviles fuera de la mesa.', 'Haz una pregunta y escucha hasta el final.'],
    },
    'ritual-manha': {
      title: 'La mañana del café: un ritual para empezar',
      summary: 'Cómo los primeros minutos del día cambian el resto.',
      oneLine: 'Cómo empiezas la mañana suele decir cómo será.',
      inApp: 'Si lo primero de la mañana es el café, y no el móvil, el día ya empieza de tu lado.',
      body: [
        'Los primeros minutos del día tienen un peso especial. Agarrar el móvil nada más despertar llena la cabeza de noticias, mensajes y comparaciones antes de que despiertes de verdad. Un ritual simple de mañana, como preparar el café, da al día un comienzo elegido por ti.',
        'Un buen ritual tiene pocos pasos y es fácil de repetir: despertar, beber un vaso de agua, abrir la ventana, moler el café, esperar el agua, preparar y beber sin pantalla. En diez a quince minutos empiezas el día con calma y ya hiciste algo por ti.',
        'Si el móvil suele ser lo primero que agarras, déjalo cargando fuera del cuarto. Y si el día empieza apurado, reduce el ritual a dos minutos, pero mantenlo. Lo que importa es la repetición, no la duración.',
      ],
      tryToday: ['Deja el móvil lejos de la cama esta noche.', 'Haz el café de la mañana sin pantalla.', 'Anota cómo empezó el día.'],
    },
    'ritual-trabalho': {
      title: 'El café como inicio del foco',
      summary: 'Usar la preparación del café como la señal de que empieza el trabajo profundo.',
      oneLine: 'Un gesto repetido le avisa a la mente que es hora de concentrarse.',
      inApp: 'Prepara el café, da vuelta al móvil y empieza: es el mismo gesto que propone la app.',
      body: [
        'Los rituales cortos ayudan al cerebro a cambiar de modo. El mismo gesto, repetido antes de una tarea, se vuelve una señal. Moler el café, esperar el agua y preparar una taza antes de empezar a trabajar crea un paso entre lo que vino antes y lo que viene ahora.',
        'Un ritual de foco puede ser simple: elegir la tarea más importante del día, preparar el café, cerrar pestañas y avisos, dar vuelta al móvil y empezar. Cuantas menos decisiones después del café, mejor: el objetivo es que lo primero que hacer ya esté listo.',
        'Define también el final: cuando el café se acabe, haz una pausa corta. El ritmo de una taza por bloque de trabajo, de 40 a 50 minutos, da una estructura natural. Y usa la taza de la app para marcar el tiempo sin mirar el reloj.',
      ],
      tryToday: ['Elige la tarea más importante antes de preparar el café.', 'Da vuelta al móvil y trabaja hasta terminar la taza.', 'Haz una pausa corta y vuelve a empezar.'],
    },
    'ritual-atencao': {
      title: 'Atención plena en una taza',
      summary: 'Un ejercicio de cinco minutos usando el café como ancla.',
      oneLine: 'Prestar atención a una sola cosa ya es una forma de descansar.',
      inApp: 'La taza de la app se llena mientras practicas: es el ancla, y el móvil es solo un reloj.',
      body: [
        'La atención plena es notar lo que está pasando ahora, sin juzgar. Un café es una buena ancla, porque tiene olor, calor, color y sabor, y dura pocos minutos. No necesita incienso ni silencio perfecto: solo cinco minutos y la intención de estar ahí.',
        'El ejercicio: sostén la taza con las dos manos y siente el calor. Huele despacio. Mira el color y el vapor. Da el primer sorbo y deja que el café se quede un instante en la boca antes de tragar. Nota cómo cambia el gusto y lo que queda después. Cuando la mente se escape, y se escapará, vuelve al café sin reprocharte.',
        'Practicar esto una vez al día ayuda a percibir la tensión del cuerpo y los pensamientos que giran. No lo resuelve todo, pero es un entrenamiento de volver al presente, que sirve para el resto del día. Si aparecen pensamientos difíciles, es normal; si son frecuentes, habla con un profesional.',
      ],
      tryToday: ['Haz el ejercicio con el café de hoy.', 'Vuelve al café cada vez que la mente se escape.', 'Anota lo que notaste.'],
    },
    'ritual-solitude': {
      title: 'Café a solas: buena soledad',
      summary: 'La diferencia entre estar solo y sentirse solo, y cómo ayuda el café.',
      oneLine: 'Estar contigo mismo es una habilidad que se entrena.',
      inApp: 'La taza de la app es un café a solas: tú, la taza y el tiempo.',
      body: [
        'Soledad y aislamiento no son lo mismo. El aislamiento es estar solo sin querer, y pesa. La soledad elegida es optar por estar a solas, y puede ser un descanso. Quien aprende a estar bien consigo mismo suele relacionarse mejor, porque no busca compañía para escapar del silencio.',
        'El café es un buen pretexto para la soledad elegida. Una mesa en un rincón, una taza y nada más. Sin móvil, sin lectura obligatoria, sin plan. Deja que los pensamientos aparezcan y pasen. A veces traen una buena idea, a veces solo cansancio, y ambas cosas sirven.',
        'Empieza con diez minutos, una vez por semana. Si es incómodo, es normal: la incomodidad suele disminuir con la práctica. Si la soledad es pesada y constante, no la enfrentes solo: busca personas de confianza o un profesional.',
      ],
      tryToday: ['Toma un café a solas, sin móvil, durante diez minutos.', 'Deja que los pensamientos aparezcan sin ir tras ellos.', 'Anota cómo te sentiste al final.'],
    },
    'ritual-presente': {
      title: 'Estar en el presente: una taza a la vez',
      summary: 'Por qué el tiempo solo existe ahora y qué enseña el café sobre eso.',
      oneLine: 'La taza que tienes en la mano es la única que existe ahora.',
      inApp: 'La taza de la app solo avanza en el presente: cada minuto sin conexión vale un minuto.',
      body: [
        'La mayor parte del sufrimiento cotidiano viene del pasado, que ya fue, o del futuro, que aún no llegó. El presente, el instante en que respiras, es el único en que puedes actuar. La tradición estoica y muchas otras repiten esta idea: lo que está en tus manos es este momento.',
        'El café lo enseña de forma simple. Una taza se hace, se bebe y se acaba. No se puede beber la de ayer ni la de mañana. Cuando bebemos con atención, el tiempo parece estirarse: cinco minutos se vuelven un pequeño intervalo entero.',
        'Para practicar, elige una actividad al día y haz solo esa: beber el café, caminar, escuchar a alguien. Si la cabeza se va a otro lado, vuelve, sin culpa. Es un músculo que se fortalece poco a poco, y que mejora lo que sientes de tu propio tiempo.',
      ],
      tryToday: ['Elige una actividad del día para hacer por completo.', 'Vuelve a ella siempre que la mente se vaya.', 'Anota cuándo el tiempo pareció estirarse.'],
    },
    'ritual-lento': {
      title: 'Café lento: el placer de esperar',
      summary: 'Por qué los métodos demorados son parte del gusto.',
      oneLine: 'Algunas cosas buenas solo existen cuando no hay prisa.',
      inApp: 'La taza de la app tarda a propósito. La espera es parte del café.',
      body: [
        'Existe un movimiento de comida lenta, de moda lenta, y también de café lento. La idea es simple: elegir métodos que piden tiempo, como el goteo del phin, el colador de tela o el cold brew, y disfrutar la espera en vez de intentar acortarla. El resultado suele ser mejor, y la preparación también hace bien.',
        'La prisa entrena la impaciencia. Esperar a que el agua se enfríe un poco, ver gotear el café, no tocar el móvil entre un paso y otro, todo eso enseña a tolerar el intervalo. Es un pequeño entrenamiento de una habilidad que sirve en filas, tráfico y conversaciones difíciles.',
        'No tienes que ser lento todo el día. Elige un café al día para ser lento: el de la mañana, el de la tarde, el del fin de semana. Y usa el tiempo de espera para mirar por la ventana, respirar o solo quedarte quieto, sin una tarea.',
      ],
      tryToday: ['Elige un método lento para el café de hoy.', 'Usa la espera sin agarrar el móvil.', 'Fíjate en cómo pasa el tiempo.'],
    },
    'est-amor-fati': {
      title: 'Amor fati: querer lo que sucede',
      summary: 'Aceptar lo que pasó no es conformarse, es dejar de pelear con el hecho.',
      oneLine: 'No eliges lo que sucede. Eliges lo que haces después.',
      inApp: 'Una taza interrumpida no es un fracaso: es lo que pasó, y la app lo registra para que aprendas.',
      body: [
        'Amor fati, o amor al destino, es una expresión que Nietzsche popularizó, pero la idea está en el corazón del estoicismo. Epicteto dice que no pidas que los acontecimientos sean como quieres, sino que quieras que sean como son. No es resignación pasiva: es dejar de gastar energía en lo que ya pasó para usarla en lo que viene.',
        'En la práctica, cuando algo sale mal, la pregunta cambia. En vez de \'¿por qué a mí?\', se pregunta \'¿qué puedo hacer con esto?\'. El obstáculo se vuelve el camino, como dice Marco Aurelio. Esto vale para un café quemado, un día perdido y problemas mucho mayores.',
        'Una forma de entrenar es, al final del día, elegir un contratiempo y escribir lo que permitió: una pausa, un aprendizaje, una conversación. No todo tiene un lado bueno, y no hace falta. El objetivo es solo reducir cuánto sufrimos por algo que no podemos cambiar.',
      ],
      tryToday: ['Elige un contratiempo de hoy.', 'Escribe lo que permitió o enseñó.', 'Decide el próximo paso en una frase.'],
    },
    'est-memento': {
      title: 'Memento mori: recordar que el tiempo se acaba',
      summary: 'Por qué pensar en la finitud hace la vida más ligera y más clara.',
      oneLine: 'Recordar que el tiempo es finito ayuda a elegir mejor qué hacer con él.',
      inApp: 'Cada minuto sin conexión que se vuelve moneda es tiempo elegido, no perdido.',
      body: [
        'Memento mori, \'recuerda que vas a morir\', era una práctica de los estoicos. No es para entristecer, sino para aclarar. Séneca decía que no tenemos poco tiempo, sino que desperdiciamos mucho. Marco Aurelio se recordaba que la vida es corta para no gastarla en mezquindades.',
        'La finitud funciona como filtro. Ante un plazo, las pequeñas preocupaciones pierden peso y las cosas importantes se aclaran: personas, trabajo con sentido, tiempo libre. Mucha gente cuenta que, tras un susto de salud o una pérdida, empezó a vivir con más atención.',
        'Se puede practicar sin dramatismo. Una vez por semana, pregunta: si este año fuera el último, ¿qué conservaría y qué soltaría? No es para decidir todo de una vez, solo para notar lo que ya no merece tu tiempo. Y luego, toma un café con calma.',
      ],
      tryToday: ['Pregúntate qué conservarías y qué soltarías.', 'Elige una cosa pequeña para soltar esta semana.', 'Haz algo que valga tu tiempo hoy.'],
    },
    'est-premeditatio': {
      title: 'Premeditatio malorum: ensayar lo que puede salir mal',
      summary: 'Imaginar lo peor de antemano ayuda a actuar con más calma.',
      oneLine: 'Sufrimos más en la imaginación. Por eso vale usar la imaginación a nuestro favor.',
      inApp: 'Antes de empezar una taza, piensa qué puede llevarte al móvil, y decide qué hacer.',
      body: [
        'Premeditatio malorum, la premeditación de los males, es un ejercicio estoico: antes de empezar algo, imaginar lo que puede salir mal. No es pesimismo ni obsesión con lo peor. Es una preparación. Séneca decía que lo previsto duele menos, porque pierde el poder de la sorpresa.',
        'El ejercicio tiene tres pasos. Imagina lo que puede fallar en un plan, por ejemplo, una reunión difícil, un viaje, un día sin móvil. Piensa en lo que está a tu alcance hacer si ocurre. Y luego sigue adelante, sin darle vueltas. El ensayo quita la ansiedad de la incertidumbre.',
        'En la app, puedes usarlo antes de cada taza: \'¿qué puede sacarme de aquí?\'. Notificación, aburrimiento, hábito. Deja lista una respuesta: respirar, tomar un sorbo, mirar por la ventana. Cuando llegue el impulso, ya habrás ensayado qué hacer.',
      ],
      tryToday: ['Elige un plan de mañana e imagina qué puede fallar.', 'Define una respuesta para cada riesgo.', 'Sigue adelante sin darle vueltas.'],
    },
    'est-visao-alto': {
      title: 'La vista desde arriba',
      summary: 'Mirar tu vida desde lejos para ver las cosas en su tamaño justo.',
      oneLine: 'Desde arriba, casi todo problema se encoge y casi toda persona se acerca.',
      inApp: 'En Bienestar, el resumen de la semana es una vista desde arriba de tu tiempo.',
      body: [
        'La vista desde arriba es un ejercicio que aparece en Marco Aurelio: imaginarse subiendo y mirando desde allí el mundo, las ciudades, las personas, las épocas. Visto desde arriba, el problema que parecía inmenso se vuelve un punto diminuto, y la persona que irritaba se vuelve una más, con sus miedos.',
        'Para practicar, cierra los ojos por un minuto. Imagina tu cuerpo en la silla, luego la habitación, el edificio, la calle, la ciudad, el país, el planeta. Luego trae de vuelta la cuestión que te preocupa y pregunta: desde aquí, a mayor escala, ¿cuánto pesa? Muchas veces, menos de lo que parecía.',
        'Esto no disminuye lo que importa: lo importante sigue siéndolo, y el ejercicio ayuda a distinguir. Una versión simple es mirar una semana entera de una vez, en lugar de cada día. La app lo hace por ti en Bienestar.',
      ],
      tryToday: ['Haz la vista desde arriba por un minuto.', 'Trae una preocupación y mira su tamaño desde allí.', 'Mira tu semana entera en Bienestar.'],
    },
    'est-diario': {
      title: 'Diario estoico: mañana y noche',
      summary: 'Un registro corto de mañana y de noche, al estilo de Séneca y Marco Aurelio.',
      oneLine: 'Escribir tres líneas al día hace que el día quede menos suelto.',
      inApp: 'El check-in de energía es un mini diario: una respuesta al día, con historial en Bienestar.',
      body: [
        'Los estoicos escribían. Marco Aurelio dejó las \'Meditaciones\', notas para sí mismo. Séneca describía un hábito: por la noche, revisar el día sin castigarse, preguntando qué hizo bien, en qué se equivocó y qué puede mejorar. Escribir da forma a lo que anda suelto en la cabeza, y ver las cosas en papel quita la niebla.',
        'Un diario simple tiene dos partes. Por la mañana: ¿cuál es mi intención hoy y qué puede sacarme del rumbo? Por la noche: ¿qué hice bien, en qué me equivoqué y qué haré distinto mañana? Tres líneas bastan. La constancia vale más que la cantidad.',
        'A lo largo de las semanas, el diario muestra patrones: lo que se repite, lo que mejora, lo que cansa. Combínalo con el café: una taza, un cuaderno y cinco minutos. Y relee de vez en cuando lo que escribiste hace un mes: suele ser instructivo.',
      ],
      tryToday: ['Escribe una intención para mañana por la mañana.', 'Por la noche, revisa el día en tres líneas.', 'Relee las notas de la semana.'],
    },
    'est-raiva': {
      title: 'Ira: el intervalo antes de responder',
      summary: 'Lo que Séneca enseñó sobre esperar antes de reaccionar.',
      oneLine: 'La ira crece en el impulso. El intervalo la desarma.',
      inApp: 'Un café es un intervalo natural: prepáralo antes de contestar ese mensaje.',
      body: [
        'Séneca escribió un tratado entero sobre la ira. Para él, la ira no es un rayo que cae desde fuera: nace de un juicio, de pensar que nos ofendieron y que debemos reaccionar ya. El primer movimiento, el calor en el pecho, es involuntario. Lo que viene después, aceptar o no la ira, sigue siendo una elección.',
        'El mejor remedio, decía, es el aplazamiento. Dar tiempo al tiempo. Respirar, beber agua, salir de la sala, contar hasta diez. Casi siempre la ira disminuye con los minutos, y la respuesta que sale después es más clara y más justa. Los mensajes escritos con ira y no enviados ahorran muchos dolores de cabeza.',
        'Prepara un café cuando sientas que sube la ira. El gesto de moler, esperar el agua y servir ocupa las manos y da a la cabeza los minutos que necesita. Luego pregunta: ¿qué quiero de verdad con esta respuesta? Y responde a eso.',
      ],
      tryToday: ['Cuando suba la ira, haz un café antes de responder.', 'Escribe la respuesta, pero envíala solo después de media hora.', 'Pregunta qué quieres de verdad.'],
    },
    'est-virtudes': {
      title: 'Las cuatro virtudes y la taza de cada día',
      summary: 'Sabiduría, valentía, justicia y moderación en pequeños gestos.',
      oneLine: 'La virtud no es algo grande. Es lo que se hace con las cosas pequeñas.',
      inApp: 'Cada taza es una oportunidad para entrenar la moderación: no necesita más, solo atención.',
      body: [
        'Para los estoicos, la vida buena es la vida de virtud, y las virtudes principales son cuatro: sabiduría, saber qué es bueno y qué no; valentía, actuar bien incluso con miedo; justicia, tratar a los demás como merecen; y moderación, no dejarse llevar por los excesos. Se entrenan en el día a día, no en grandes gestos.',
        'En lo cotidiano con el café, la moderación aparece en saber cuándo parar. La sabiduría, en notar lo que pide el cuerpo. La valentía, en elegir un café sin móvil y sentir la incomodidad de quedarse quieto. La justicia, en servir primero al otro, o en pagar un precio justo por el grano y por quien lo cultiva.',
        'Elige una virtud por semana y busca una pequeña práctica de ella cada día. Al caer la noche, pregunta: ¿dónde actué con esta virtud hoy? ¿Dónde no? No es reproche, es atención. Con el tiempo, el carácter se forma así, una taza a la vez.',
      ],
      tryToday: ['Elige una virtud para esta semana.', 'Busca un gesto pequeño que la practique.', 'Por la noche, anota dónde la viviste.'],
    },
    'est-impressoes': {
      title: 'Impresiones: el espacio entre el hecho y la reacción',
      summary: 'Epicteto y la pausa que cambia lo que sentimos.',
      oneLine: 'Entre lo que pasa y lo que hacemos hay un intervalo. Ahí vive la libertad.',
      inApp: 'El impulso de agarrar el móvil es una reacción. La taza de la app es el intervalo.',
      body: [
        'Epicteto enseñaba que no son las cosas las que nos perturban, sino los juicios que hacemos de ellas. Cuando algo pasa, recibimos una impresión: \'esto es terrible\', \'esto es una ofensa\'. La impresión llega sola. Lo que podemos hacer es examinarla antes de aceptarla.',
        'La práctica es una pausa corta, con una pregunta: \'esto es una impresión, no necesariamente la realidad. ¿Qué pasó de hecho? ¿Qué es solo mi interpretación?\' Separar el hecho del juicio suele reducir la intensidad de la reacción y abre espacio para elegir una respuesta.',
        'Entrena en cosas pequeñas: un atasco, un mensaje seco, una notificación. Siente el impulso y nómbralo: \'tengo la impresión de que...\'. Luego decide. Cuanto más lo haces, más crece el intervalo, y la vida queda menos dirigida por los gatillos.',
      ],
      tryToday: ['Nombra una impresión de hoy: \'tengo la impresión de que...\'.', 'Separa el hecho de la interpretación.', 'Decide la respuesta después de la pausa.'],
    },
    'est-tempo': {
      title: 'Tu tiempo es tu único bien',
      summary: 'Séneca y el inventario de las horas.',
      oneLine: 'Nadie puede devolverte tu tiempo. Por eso es lo primero que debes proteger.',
      inApp: 'Cada minuto sin conexión es un minuto reclamado. La app solo cuenta el tiempo que elegiste.',
      body: [
        'En la primera de sus cartas, Séneca le pide a Lucilio que reclame su tiempo para sí. Nota que la gente guarda con cuidado el dinero y las posesiones, pero reparte el tiempo sin contarlo, a quien pida y para lo que sea. El tiempo, decía, es lo único que de verdad nos pertenece, y lo único que no se devuelve.',
        'Un ejercicio es hacer un inventario: al final del día, anotar dónde fue el tiempo. Trabajo, descanso, personas, pantallas. Sin culpa, solo observación. Muchos descubren, con sorpresa, horas que no eligieron, desplazamiento sin fin, reuniones sin agenda, urgencias ajenas.',
        'Después, protege lo tuyo: un bloque de tiempo al día sin pantallas, una negativa amable a algo que no importa, un café sin prisa. Lo que das al tiempo, él lo devuelve en atención, y eso es lo que mide la app: minutos elegidos, uno a uno.',
      ],
      tryToday: ['Haz un inventario de tu día, sin culpa.', 'Elige un bloque de tiempo para proteger.', 'Di un no amable a algo que no importa.'],
    },
    'anti-hormese': {
      title: 'Hormesis: el estrés en su dosis justa',
      summary: 'Por qué un poco de incomodidad fortalece y demasiada rompe.',
      oneLine: 'Una dosis pequeña de estrés hace más fuertes al cuerpo y a la mente.',
      inApp: 'Las tazas largas de la app son una incomodidad pequeña y voluntaria: quedarse sin el móvil y crecer con eso.',
      body: [
        'La hormesis es el fenómeno en que una dosis pequeña de algo que sería dañino en exceso trae beneficio. El ejercicio es el ejemplo más claro: levantar peso estresa el músculo, que se recupera más fuerte. El ayuno corto, el frío breve y el esfuerzo intelectual siguen la misma lógica: un estrés puntual provoca una respuesta que deja al sistema mejor.',
        'El punto central es la dosis. Muy poco no estimula, demasiado lastima. La zona útil queda un poco por encima de la comodidad y bastante por debajo del límite. Y el descanso es parte: la fuerza aparece en la recuperación, no durante el esfuerzo. Quien entrena todos los días sin descansar no mejora, solo se desgasta.',
        'Para una rutina de bienestar, la idea es aplicar pequeños estreses voluntarios: diez minutos sin móvil, una taza entera sin abrir la app, una caminata con llovizna. Aumenta poco a poco y descansa. La antifragilidad se construye en dosis.',
      ],
      tryToday: ['Elige una incomodidad pequeña y voluntaria para hoy.', 'Aumenta un poco la próxima semana.', 'Asegura un descanso después del esfuerzo.'],
    },
    'anti-halteres': {
      title: 'La estrategia de las pesas',
      summary: 'Seguridad de un lado, riesgo pequeño del otro, nada en el medio.',
      oneLine: 'Protege lo esencial y arriesga poco en cosas de gran ganancia.',
      inApp: 'La app protege tu tiempo básico y deja espacio para probar cafeteras y rutinas nuevas.',
      body: [
        'La estrategia de las pesas, de Taleb, divide los recursos en dos extremos: la mayor parte en algo muy seguro y una parte pequeña en apuestas de riesgo alto y gran ganancia. Se evita el medio, donde se arriesga bastante por un retorno modesto. Lo peor que puede pasar es perder la parte pequeña, y lo mejor no tiene techo.',
        'Aplicada al tiempo y a la rutina, puede ser así: un núcleo estable, como el horario de sueño, una caminata y un café sin pantalla, que no negocias; y una porción de experimentación, como un curso extraño, un método nuevo, una conversación con alguien que no conoces. La mayoría fracasa, y está bien. Una o dos cambian algo.',
        'Para el café, el equivalente es mantener tu café de todos los días y, una vez por semana, probar algo muy distinto. El riesgo es perder una taza. La ganancia posible es descubrir un nuevo favorito. Pocas apuestas, baratas, y mucha curiosidad.',
      ],
      tryToday: ['Define tu núcleo estable de la semana.', 'Reserva una pequeña porción para experimentar.', 'Prueba un café muy distinto del habitual.'],
    },
    'anti-opcoes': {
      title: 'Opcionalidad: el derecho a elegir después',
      summary: 'Mantener puertas abiertas cuesta poco y vale mucho.',
      oneLine: 'Una opción es la libertad de actuar sin la obligación de actuar.',
      inApp: 'Tener varias cafeteras y tazas es una forma de opcionalidad: eliges según lo que pida el día.',
      body: [
        'Una opción da el derecho, pero no la obligación, de hacer algo en el futuro. En finanzas es un contrato; en la vida es cualquier situación en que puedes aprovechar una ganancia si aparece e ignorarla si no. Taleb considera la opcionalidad una de las fuentes de la antifragilidad: quien tiene opciones gana con la variación y la incertidumbre.',
        'En la práctica, las opciones son cosas como tener dinero de reserva, aprender una habilidad extra, mantener contactos, tener más de una forma de resolver el mismo problema. El costo es pequeño y regular, y el beneficio aparece cuando las cosas cambian. Por eso quien diversifica sus habilidades suele arreglárselas mejor en tiempos inciertos.',
        'En lo cotidiano, mantén puertas abiertas cuando el costo sea bajo: un curso corto, una conversación más, un método nuevo. Evita compromisos largos e irreversibles con poca información. Y cuando una opción valga la pena, ejércela sin remordimiento.',
      ],
      tryToday: ['Enumera dos opciones baratas que puedes abrir.', 'Aplaza un compromiso irreversible por una semana.', 'Aprende algo pequeño fuera de tu área.'],
    },
    'anti-redundancia': {
      title: 'Redundancia: la holgura que salva',
      summary: 'Por qué tener un poco de sobra hace todo más resistente.',
      oneLine: 'La eficiencia total es frágil. Un poco de holgura es seguro.',
      inApp: 'El descuento de las cafeteras premia la constancia, y la holgura en el día deja espacio para ella.',
      body: [
        'La redundancia es tener más de lo estrictamente necesario: dos riñones, una rueda de repuesto, una reserva de dinero. Desde el punto de vista de la eficiencia, parece desperdicio. Pero es lo que permite seguir cuando algo falla. Los sistemas sin holgura, optimizados al límite, se rompen con el primer imprevisto.',
        'En la rutina, la redundancia es dejar margen. Salir con más tiempo del que pide el trayecto, tener una comida simple lista, dos horarios posibles para la misma tarea, un plan B para el día malo. Una agenda 100% llena no puede absorber un retraso, y se vuelve estrés.',
        'Para el hábito del café sin conexión vale lo mismo: ten un horario alternativo si el primero falla y acepta la taza corta como victoria en un día apurado. La holgura no es debilidad, es lo que mantiene el hábito en pie cuando la vida aprieta.',
      ],
      tryToday: ['Deja un 20% de holgura en la agenda de mañana.', 'Ten un horario alternativo para tu café sin conexión.', 'Prepara un plan B para el día malo.'],
    },
    'anti-erros': {
      title: 'Equivocarse barato y aprender rápido',
      summary: 'Pequeños errores como información, no como derrota.',
      oneLine: 'Los errores pequeños y frecuentes enseñan más que un acierto por suerte.',
      inApp: 'La taza interrumpida rinde lo proporcional y se vuelve dato: es equivocarse barato.',
      body: [
        'En los sistemas antifrágiles, los errores pequeños son combustible. Quien prueba muchas cosas pequeñas y aprende de cada fallo avanza más rápido que quien espera acertar a la primera. Es la lógica del ensayo y error: cada error barato elimina un camino y muestra el siguiente.',
        'La condición es que el error sea pequeño y reversible. Equivocarse en un café es barato. Equivocarse en una decisión enorme e irreversible no lo es. Por eso el truco es convertir las decisiones grandes en una serie de pasos pequeños, que dan retroalimentación antes de que te hayas comprometido demasiado.',
        'Cambia la relación con el error: en vez de \'fallé\', pregunta \'¿qué me enseñó esto?\'. Anota qué intentaste y qué viste. Con el tiempo acumulas un conjunto de errores útiles que nadie más tiene, y eso es lo que se vuelve experiencia.',
      ],
      tryToday: ['Prueba una cosa nueva y pequeña esta semana.', 'Anota qué salió mal y qué enseñó.', 'Cambia \'fallé\' por \'qué aprendí\'.'],
    },
    'anti-treino': {
      title: 'Sobrecarga progresiva: crecer poco a poco',
      summary: 'Cómo aumentar el desafío sin romperse.',
      oneLine: 'Quien sube un poco cada vez llega más lejos que quien intenta todo de una vez.',
      inApp: 'Las metas de la app crecen contigo: de media hora a cuatro horas sin conexión, a tu ritmo.',
      body: [
        'La sobrecarga progresiva es el principio del entrenamiento: aumentar la carga un poco más allá de lo que el cuerpo ya hace, esperar la adaptación y repetir. Vale para músculos, para correr, para el estudio y para los hábitos. Lo que mantiene el proceso seguro es el paso pequeño y el descanso entre escalones.',
        'Aplicado al tiempo sin conexión: si hoy te quedas media hora lejos del móvil, no saltes a cuatro horas. Sube a cuarenta minutos, luego a una hora, y solo entonces avanza. Si una semana sale mal, vuelve un escalón sin culpa. El objetivo es construir una base que aguante la vida real.',
        'Usa la meta diaria de la app como escalón: elige una meta un poco incómoda, no imposible. Cuando se vuelva fácil durante dos semanas, súbela. Así un hábito frágil se vuelve robusto y, con suerte, antifrágil.',
      ],
      tryToday: ['Define una meta sin conexión un poco por encima de la actual.', 'Mantenla dos semanas antes de subir.', 'Si fallas, vuelve un escalón, sin culpa.'],
    },
    'dig-tela': {
      title: 'Tiempo de pantalla: ¿cuánto es demasiado?',
      summary: 'Lo que importa más que el número de horas.',
      oneLine: 'Menos importante que cuánto tiempo es lo que haces con él y lo que dejas de hacer.',
      inApp: 'Bienestar muestra tu tiempo de pantalla, para que mires el número sin juicio.',
      body: [
        'No existe un número mágico de horas de pantalla que sirva para todos. Lo que señalan las investigaciones es que lo que más pesa es el tipo de uso y lo que sustituye. Usar la pantalla para hablar con alguien querido o aprender algo es distinto de desplazarse sin fin. Y el problema mayor suele ser lo que la pantalla quita: sueño, movimiento y conversaciones.',
        'Señales de que el uso se pasó: agarrar el móvil sin decidirlo, sentir ansiedad cuando está lejos, perder la hora, dormir peor, dejar de hacer cosas que te gustan. Señales de uso saludable: tú decides cuándo y para qué usarlo, y puedes parar sin esfuerzo.',
        'Empieza observando, sin reprocharte. Mira en Bienestar cuántas veces desbloqueas al día y a qué horas. Luego elige un pequeño cambio, como dejar el móvil fuera del cuarto por la noche, y sigue el efecto. Los cambios pequeños y sostenidos valen más que las grandes promesas.',
      ],
      tryToday: ['Mira tu tiempo de pantalla y los desbloqueos, sin juzgar.', 'Elige un cambio pequeño para esta semana.', 'Compara el número dentro de siete días.'],
    },
    'dig-rolagem': {
      title: 'Desplazamiento infinito: por qué cuesta tanto parar',
      summary: 'Cómo se diseñaron los feeds para no tener fin.',
      oneLine: 'Un feed sin fin no da la señal de parar. Hay que crear la tuya.',
      inApp: 'La taza de la app tiene un final visible: cuando se llena, terminó. Lo opuesto de un feed.',
      body: [
        'Muchas aplicaciones están hechas para durar. No hay final de página, el contenido nuevo aparece solo y las recompensas, como los me gusta y las novedades, llegan en intervalos impredecibles. Este tipo de recompensa variable es conocido por atrapar la atención, y por eso cuesta parar incluso cuando quieres.',
        'Parar no es cuestión de debilidad. Es resistir algo diseñado para ser resistente. La salida es crear fricción y finales artificiales: definir un tiempo antes de abrir, usar un temporizador, sacar la app de la pantalla de inicio, apagar la reproducción automática y cerrar sesión al terminar.',
        'Otra estrategia es sustituir: cuando aparezca la gana de desplazarte, ten una alternativa lista, como tomar un café, mirar por la ventana o leer dos páginas. La gana pasa en pocos minutos si no la alimentas. Con la práctica, el intervalo entre el impulso y la acción crece.',
      ],
      tryToday: ['Saca de la pantalla de inicio la app que más usas para desplazarte.', 'Define un temporizador antes de abrir.', 'Ten una alternativa lista para la gana.'],
    },
    'dig-multitarefa': {
      title: 'Multitarea: el mito del cerebro que hace todo',
      summary: 'Por qué alternar entre tareas tiene un precio.',
      oneLine: 'El cerebro no hace dos cosas exigentes a la vez. Alterna, y cada cambio cuesta.',
      inApp: 'La taza de la app es una sola tarea: quedarse sin conexión. Una cosa a la vez.',
      body: [
        'Cuando creemos que hacemos dos cosas a la vez, casi siempre estamos alternando rápidamente entre ellas. Cada cambio gasta tiempo y energía, y deja un residuo de atención en la tarea anterior. Los estudios muestran que la multitarea en actividades exigentes aumenta los errores y tarda más que hacer una por vez.',
        'Las interrupciones lo agravan. Después de una notificación, puede tardar varios minutos volver al nivel de concentración anterior. Un día de trabajo con decenas de interrupciones deja poco tiempo de foco real, y la sensación de cansancio sin haber hecho lo importante.',
        'Para cambiar, agrupa las tareas parecidas, deja bloques sin interrupción, apaga las notificaciones y cierra lo que no vas a usar. Combínalo con café: un bloque de 40 minutos, una tarea, móvil boca abajo. Y usa la pausa para lo urgente en vez de dejar que las cosas invadan el bloque.',
      ],
      tryToday: ['Elige una sola tarea para el próximo bloque de 40 minutos.', 'Cierra pestañas y apaga las notificaciones.', 'Resuelve los mensajes solo en la pausa.'],
    },
    'dig-fronteiras': {
      title: 'Fronteras digitales: dónde no entra el móvil',
      summary: 'Crear lugares y horas sin pantalla, sin depender de la fuerza de voluntad.',
      oneLine: 'Es más fácil cambiar el entorno que a uno mismo.',
      inApp: 'La app se hizo para crear un horario sin móvil. Combínalo con un lugar.',
      body: [
        'La fuerza de voluntad se cansa. Lo que funciona mejor es cambiar el entorno para que la conducta correcta sea más fácil. Las fronteras digitales son reglas simples de lugar y de hora: el móvil no va a la mesa de la cena, a la cama, al baño, a la primera hora de la mañana.',
        'Empieza con una sola. La más común y eficaz es cargar el móvil fuera del cuarto y usar un despertador común. Otras: una cesta en la entrada de la casa para guardar el móvil al llegar, un horario fijo para las redes sociales, notificaciones solo de personas.',
        'Combina la regla con tu café: el café de la mañana y el de la tarde sin móvil. Cuéntaselo a las personas con quienes convives, para que el acuerdo sea de todos, no solo tuyo. Las fronteras duran más cuando los demás también las respetan.',
      ],
      tryToday: ['Elige un lugar de la casa sin móvil.', 'Carga el móvil fuera del cuarto esta noche.', 'Acuerda la regla con quien vive contigo.'],
    },
    'dig-fome': {
      title: 'Hambre de novedad: el hábito de revisar',
      summary: 'Por qué miramos el móvil sin querer nada.',
      oneLine: 'Revisar el móvil suele ser un pequeño alivio del aburrimiento, y el aburrimiento es el gatillo.',
      inApp: 'El registro de lo que interrumpe la taza, en Resultado, muestra cuánto tira el aburrimiento.',
      body: [
        'Mucha gente agarra el móvil sin tener un motivo. Es un gesto automático para llenar un instante vacío. Al cerebro le gusta la novedad, y cada revisión tiene la posibilidad de traer algo nuevo. Con el tiempo se vuelve un hábito: un gatillo (aburrimiento, espera, incomodidad), una acción (agarrar el móvil) y una pequeña recompensa.',
        'Para cambiar, el primer paso es notar el gatillo. Cuando la mano vaya al móvil, pregunta: ¿qué estoy sintiendo ahora? ¿Cansancio, aburrimiento, ansiedad, soledad? Nombrar ayuda a elegir. El segundo paso es tener una respuesta alternativa, como respirar hondo, estirar el cuerpo o beber agua.',
        'El aburrimiento, por cierto, es útil: es el espacio donde la mente se ordena y donde surgen ideas. Aprender a quedarte en el aburrimiento un minuto, sin llenarlo, es un entrenamiento valioso. Un café sin pantalla es un buen lugar para eso. En el Resultado de la app, anota qué interrumpió la taza: es la pista de tu gatillo.',
      ],
      tryToday: ['Nota lo que sientes antes de agarrar el móvil.', 'Ten una alternativa: respirar, estirar o beber agua.', 'Quédate un minuto en el aburrimiento, sin llenarlo.'],
    },
    'sleep-rotina': {
      title: 'Rutina de sueño: lo que más ayuda',
      summary: 'Horario fijo, ambiente y hábitos simples que mejoran la noche.',
      oneLine: 'El sueño responde a la regularidad más que a cualquier truco.',
      inApp: 'Bienestar muestra tu tiempo sin conexión por la noche. Una buena noche empieza con la pantalla lejos.',
      body: [
        'El cuerpo funciona por ritmos. Dormir y despertar a horas parecidas todos los días, incluidos los fines de semana, es una de las medidas que más ayudan al sueño. El reloj interno aprende la hora de tener sueño y la de despertar, y el sueño se vuelve más profundo y continuo.',
        'Pequeños ajustes ayudan: cuarto oscuro, silencioso y fresco; la cama solo para dormir; luz más tenue en la última hora; evitar comidas pesadas, alcohol y cafeína tarde; y dejar el móvil fuera de alcance. Una rutina corta antes de acostarte, como una ducha, una lectura ligera y una respiración lenta, avisa al cuerpo de que va a desacelerar.',
        'Si no te duermes en unos 20 minutos, levántate, haz algo calmado con poca luz y vuelve cuando llegue el sueño. El insomnio frecuente, el ronquido fuerte o el cansancio constante pueden tener causas que necesitan evaluación médica. Este texto es informativo y no sustituye el cuidado profesional.',
      ],
      tryToday: ['Define una hora de dormir y de despertar para la semana.', 'Deja el móvil lejos de la cama esta noche.', 'Crea una rutina corta de diez minutos antes de acostarte.'],
    },
    'sleep-luz': {
      title: 'Luz: el reloj del cuerpo',
      summary: 'Cómo la luz del día y la de la noche regulan el sueño.',
      oneLine: 'La luz es la principal señal que el cuerpo usa para saber qué hora es.',
      inApp: 'Cada hora sin conexión por la noche protege tu sueño de la luz azul de la pantalla.',
      body: [
        'El cuerpo usa la luz para ajustar el reloj interno. La luz fuerte de la mañana avisa que el día empezó, y ayuda a dar sueño a la hora correcta por la noche. Por eso, de cinco a quince minutos al aire libre cerca de despertar son una de las medidas más simples para mejorar el sueño. Incluso en un día nublado, la luz de afuera es mucho más fuerte que la de adentro.',
        'Por la noche ocurre lo contrario: la luz fuerte y azulada, como la de las pantallas y de algunas bombillas, puede retrasar la liberación de melatonina y la sensación de sueño. Reducir la luz en la última hora y usar luz cálida y tenue en el cuarto ayuda. Las pantallas con filtro ayudan un poco, pero el contenido también mantiene activa la mente.',
        'Un plan simple: salir a la luz natural por la mañana, y por la noche apagar las luces fuertes, dejar el móvil de lado una hora antes y dormir a oscuras. Para quien trabaja de noche, el ajuste es más difícil, y vale hablar con un profesional sobre la mejor forma.',
      ],
      tryToday: ['Pasa 10 minutos al aire libre esta mañana.', 'Baja las luces de la casa en la última hora.', 'Deja el móvil de lado una hora antes de dormir.'],
    },
    'sleep-cochilo': {
      title: 'Siesta y café: la siesta con cafeína',
      summary: 'Cuándo ayuda una siesta corta y el truco de tomar café antes.',
      oneLine: 'Una siesta corta, a la hora correcta, recarga sin estropear la noche.',
      inApp: 'Si la tarde pesa, una siesta y un café corto pueden salvar el día, sin pasar de las 15 h.',
      body: [
        'Una siesta de 10 a 20 minutos a comienzos de la tarde, por lo general entre las 13 y las 15 horas, suele mejorar el estado de alerta sin dejar esa sensación pesada de haber dormido demasiado. Las siestas largas, de más de 30 minutos, pueden causar inercia del sueño: somnolencia y confusión al despertar. Las siestas demasiado tarde estorban el sueño de la noche.',
        'Existe un truco conocido como siesta con cafeína: tomar un café corto justo antes de acostarte para una siesta de unos 20 minutos. La cafeína tarda de 20 a 30 minutos en hacer efecto, así que empieza a actuar cuando despiertas, sumándose al descanso. Funciona para algunas personas, y para otras no.',
        'Para dormir bien la siesta: lugar oscuro y silencioso, alarma sonando a los 20 minutos, móvil fuera de la vista. Si necesitas siestas largas todos los días, o sientes demasiado sueño aun durmiendo bien, vale hablar con un profesional de salud. Este texto es informativo y no sustituye la orientación médica.',
      ],
      tryToday: ['Prueba una siesta de 20 minutos, con alarma.', 'Prueba tomar un café corto antes.', 'Evita la siesta después de las 15 horas.'],
    },
    // gen:articles:end
  },
  practices: {
    tedio: { title: 'Acepta el aburrimiento durante diez minutos, sin pantalla.', text: 'Las pequeñas incomodidades elegidas entrenan la calma que necesitas cuando el día aprieta.' },
    janela: { title: 'Mira por la ventana durante cinco minutos.', text: 'Sin móvil, sin música. Solo ver lo que hay fuera y observar qué hace la mente.' },
    caminhada: { title: 'Camina quince minutos sin auriculares.', text: 'Escucha lo que hay alrededor. Caminar sin estímulo es uno de los entrenamientos de atención más simples.' },
    carta: { title: 'Escribe a mano tres líneas sobre tu día.', text: 'Séneca escribía cartas para pensar. Tres líneas ya separan lo que pasó de lo que te contaste.' },
    refeicao: { title: 'Haz una comida sin pantalla.', text: 'Mastica despacio y fíjate en el sabor. La comida deja de ser un intervalo entre vídeos.' },
    agua: { title: 'Bebe un vaso de agua antes de coger el móvil.', text: 'El gesto crea una pausa entre el impulso y la acción.' },
    controle: { title: 'Haz una lista de lo que depende y no depende de ti.', text: 'Dos columnas en un papel. Gasta la energía solo en la primera.' },
    respirar: { title: 'Respira hondo diez veces antes de responder un mensaje.', text: 'Si aún parece urgente, responde. Muchas veces la urgencia disminuye.' },
  },
  items: {
    v60: { name: 'Goteo V60', blurb: 'Limpio y ligero. Llena la taza en 45 minutos.' },
    press: { name: 'Prensa francesa', blurb: 'Cuerpo lleno. Pide una hora entera.' },
    moka: { name: 'Cafetera moka', blurb: 'Fuerte y rápida. 30 minutos.' },
    chemex: { name: 'Chemex', blurb: 'Para quien aguanta 75 minutos.' },
    cloth: { name: 'Filtro de tela', blurb: 'El clásico de la cocina de la abuela. 55 minutos.' },
    melitta: { name: 'Cafetera Melitta', blurb: 'Simple y certera. 40 minutos.' },
    aeropress: { name: 'AeroPress', blurb: 'Presión y poca espera. 35 minutos.' },
    turkish: { name: 'Cezve turca', blurb: 'Café corto y denso, a fuego lento. 20 minutos.' },
    siphon: { name: 'Sifón', blurb: 'Vidrio, vapor y paciencia. 50 minutos.' },
    mugg: { name: 'Taza verde musgo', blurb: 'Esmaltada, color de sendero.' },
    mugr: { name: 'Taza terracota', blurb: 'Barro cocido, cálida en la mano.' },
    mugk: { name: 'Taza negra mate', blurb: 'Discreta, para el café de madrugada.' },
    cupb: { name: 'Taza cobalto', blurb: 'Porcelana con franja azul.' },
    cupg: { name: 'Taza oliva', blurb: 'Porcelana con franja verde oliva.' },
    cupo: { name: 'Taza ocre', blurb: 'Porcelana con franja dorada mate.' },
    camp: { name: 'Taza de campamento', blurb: 'Serie Montaña. Esmalte blanco, borde azul, marcas de uso.' },
    peak: { name: 'Taza Pico', blurb: 'Serie Montaña. Una cresta en el horizonte de la taza.' },
    summit: { name: 'Taza Cumbre', blurb: 'Serie Montaña. Oscura como la noche antes de la subida.' },
    phin: { name: 'Filtro phin', blurb: 'Vietnamita, gota a gota. 50 minutos.' },
    drip: { name: 'Cafetera eléctrica', blurb: 'Pulsa y listo. 40 minutos.' },
    coldbrew: { name: 'Cold brew', blurb: 'Frío y paciente. 90 minutos.' },
    capsule: { name: 'Máquina de cápsulas', blurb: 'Práctica y rápida, sin ceremonia. 15 minutos.' },
    espresso: { name: 'Máquina de espresso', blurb: 'Presión de barra. 25 minutos.' },
    paper: { name: 'Vaso de papel', blurb: 'Para llevar. Simple y honesto.' },
    americano: { name: 'Vaso americano', blurb: 'El vaso transparente de mostrador, clásico del cafecito.' },
    bowl: { name: 'Tazón de café con leche', blurb: 'Para sostener con las dos manos.' },
    irish: { name: 'Taza de vidrio', blurb: 'Con asa, para ver el café por dentro.' },
    double: { name: 'Vaso de doble pared', blurb: 'Calienta poco la mano y muestra el café.' },
    travel: { name: 'Vaso térmico', blurb: 'Lo mantiene caliente en la ruta.' },
    "night-moon": { name: 'Taza Luna', blurb: 'Serie Nocturna. Para el café después de medianoche.' },
    "night-star": { name: 'Taza Estrella', blurb: 'Serie Nocturna. Oscura, con una sola estrella.' },
    "night-comet": { name: 'Vaso Cometa', blurb: 'Serie Nocturna. Vidrio con una franja de cielo.' },
    "bot-americano": { name: 'Vaso americano del bar', blurb: 'Serie Bar de la esquina. Franja roja, mostrador de esquina.' },
    "bot-xicara": { name: 'Tacita del bar', blurb: 'Serie Bar de la esquina. La taza del cafecito de mostrador.' },
    "bot-esmaltada": { name: 'Taza esmaltada del bar', blurb: 'Serie Bar de la esquina. Esmalte blanco, borde rojo.' },
    "gold-cup": { name: 'Taza Oro', blurb: 'Serie Oro. Una franja dorada de verdad.' },
    "gold-mug": { name: 'Taza Oro', blurb: 'Serie Oro. Brillo de día de fiesta.' },
    "gold-glass": { name: 'Vaso Oro', blurb: 'Serie Oro. Vidrio con borde dorado.' },
    "pack-extraforte": { name: 'Café extrafuerte', blurb: 'Tueste muy oscuro y sabor marcado. Rinde pocas monedas.' },
    "pack-tradicional": { name: 'Café tradicional', blurb: 'El paquete de todos los días. Rinde un poco más.' },
    "pack-superior": { name: 'Café superior', blurb: 'Granos más seleccionados, más dulce y limpio.' },
    "pack-gourmet": { name: 'Café gourmet', blurb: 'Solo granos de calidad y tueste cuidadoso. Rinde mucho más.' },
    "pack-especial": { name: 'Café de especialidad', blurb: 'Lo mejor que existe: nota alta y origen rastreable. Rinde mucho más.' },
    "club-cor": { name: 'Taza blanca y negra', blurb: 'Colores de la hinchada. Negra, con franjas blancas.' },
    "club-spfc": { name: 'Taza roja, blanca y negra', blurb: 'Colores de la hinchada. Tres colores en franjas.' },
    "club-pal": { name: 'Taza verde y blanca', blurb: 'Colores de la hinchada. Verde, con un hilo blanco.' },
    "club-san": { name: 'Taza blanca y negra con franja', blurb: 'Colores de la hinchada. Blanca, con la franja negra.' },
    "club-fla": { name: 'Taza rojinegra', blurb: 'Colores de la hinchada. Rayas rojas y negras.' },
    "club-xv": { name: 'Taza rayada blanca y negra', blurb: 'Colores de la hinchada. Rayas verticales.' },
    "uni-galaxy": { name: 'Taza Galaxia', blurb: 'Serie Universo. Un remolino de estrellas.' },
    "uni-saturn": { name: 'Taza Saturno', blurb: 'Serie Universo. Con anillo y todo.' },
    "uni-eclipse": { name: 'Taza Eclipse', blurb: 'Serie Universo. La sombra y la corona de luz.' },
    "uni-nebula": { name: 'Taza Nebulosa', blurb: 'Serie Universo. Rosa y azul, donde nacen las estrellas.' },
    cup: { name: 'Taza de porcelana', blurb: 'La primera del estante.' },
    tiny: { name: 'Taza de espresso', blurb: 'Pequeña, para el café corto.' },
    mug: { name: 'Taza ámbar', blurb: 'Esmaltada, color caramelo.' },
    mugb: { name: 'Taza petróleo', blurb: 'Azul verdoso, bien fresca en la mano.' },
    glass: { name: 'Vaso de latte', blurb: 'Vidrio con capas de leche.' },
    'stoic-ep': { name: 'Taza Epicteto', blurb: 'Verde musgo, para recordar: algunas cosas dependen de nosotros.' },
    'stoic-sq': { name: 'Taza Séneca', blurb: 'Burdeos, para recordar: mientras aplazamos, la vida pasa.' },
    'stoic-ma': { name: 'Taza Marco Aurelio', blurb: 'Azul marino, para recordar: lo que está en el camino se convierte en el camino.' },
  },
};
