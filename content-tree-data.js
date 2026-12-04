/* Estructura de contenido @benjaromerozl — datos iniciales (97 ángulos, 485 ideas) */
/* Se carga antes que studio.js. No modificar directamente: los cambios del usuario viven en userData.contentTree */
var CT_DEFAULT = (function(){
  var c=0;
  function pid(){return 'ct'+(++c)}
  function mk(text){return {id:pid(),text:text,status:'pendiente',sentToHooks:false}}
  return {pillars:[
    {id:'ia',name:'IA',featured:true,open:true,subpillars:[
      {id:'ia-ag',name:'Agentes IA',angles:[
        {id:'ia-ag-1',name:'Qué es un agente IA simple',reserved:false,ideas:[
          mk('Qué es exactamente un agente de IA y en qué se diferencia de un chatbot normal'),
          mk('Cómo procesa información y decide qué hacer un agente IA paso a paso'),
          mk('Las tres partes que tiene todo agente IA: percepción, razonamiento y acción'),
          mk('Por qué un agente IA puede sorprenderte con lo que hace aunque tú lo hayas construido'),
          mk('Cuándo tiene sentido usar un agente IA y cuándo es exagerar para el problema')
        ]},
        {id:'ia-ag-2',name:'Cómo construí uno en un día',reserved:false,ideas:[
          mk('Las decisiones que tomé antes de escribir la primera línea de código'),
          mk('Qué herramientas usé y por qué elegí esas y no otras'),
          mk('El primer error que cometí y qué me enseñó sobre cómo funciona realmente un agente'),
          mk('Cómo probé que funcionaba antes de dar el proceso por terminado'),
          mk('Qué haría diferente si lo construyera de nuevo hoy')
        ]},
        {id:'ia-ag-3',name:'Agente para WhatsApp',reserved:false,ideas:[
          mk('Por qué WhatsApp es el canal donde más sentido hace un agente para negocios locales'),
          mk('Qué puede responder solo un agente en WhatsApp y qué siempre va a necesitar a una persona'),
          mk('Los mensajes más comunes que recibe una veterinaria y cómo los resuelve un agente'),
          mk('Cómo configuro el flujo para que el agente no responda algo incorrecto'),
          mk('Qué pasa cuando el agente no sabe la respuesta y cómo lo manejo')
        ]},
        {id:'ia-ag-4',name:'Agente para Instagram',reserved:false,ideas:[
          mk('Qué tipo de mensajes directos en Instagram tiene sentido automatizar'),
          mk('Cómo conecté la API de Instagram con el agente para leer y responder mensajes'),
          mk('El límite más importante que aprendí sobre los mensajes automáticos en Instagram'),
          mk('Por qué el tono del agente en Instagram tiene que sonar diferente al de WhatsApp'),
          mk('Qué resultados esperaría ver después de implementar un agente en Instagram para una pyme')
        ]},
        {id:'ia-ag-5',name:'Error que me costó horas',reserved:false,ideas:[
          mk('El error de no validar las respuestas del agente antes de conectarlo a un canal real'),
          mk('Cuando el agente entró en un bucle porque no le puse un límite de pasos'),
          mk('Lo que aprendí de un agente que fallaba solo en ciertos tipos de preguntas'),
          mk('Por qué hardcodear datos en el prompt en vez de usar herramientas me costó tiempo'),
          mk('El momento en que me di cuenta de que el problema no era el modelo sino mi contexto')
        ]},
        {id:'ia-ag-6',name:'Lo que puede y no puede hacer',reserved:false,ideas:[
          mk('Qué tareas resuelve bien un agente IA y dónde necesita supervisión humana'),
          mk('Por qué un agente no puede tomar decisiones que impliquen responsabilidad real'),
          mk('Lo que el agente hace mejor que yo y lo que yo sigo haciendo mejor que él'),
          mk('Cuándo conviene un agente simple y cuándo uno con herramientas adicionales'),
          mk('Los límites que establezco siempre antes de conectar un agente a un cliente real')
        ]},
        {id:'ia-ag-7',name:'Caso real de uso',reserved:false,ideas:[
          mk('Cómo un agente para WhatsApp resuelve las preguntas repetidas de una peluquería canina'),
          mk('Lo que cambia en la atención de una clínica dental cuando tiene un agente para citas'),
          mk('Por qué el primer caso real siempre enseña más que cualquier tutorial'),
          mk('Qué información necesita el agente del negocio para dar respuestas útiles desde el primer día'),
          mk('Cómo documenté el caso para poder replicarlo en otro negocio similar')
        ]},
        {id:'ia-ag-8',name:'Futuro de los agentes de IA',reserved:false,ideas:[
          mk('Por qué los agentes van a ser más útiles para negocios pequeños que para grandes empresas'),
          mk('Qué cambiaría si los agentes pudieran aprender del historial de conversaciones del negocio'),
          mk('La diferencia entre el futuro que venden y el futuro que realmente se está construyendo'),
          mk('Qué parte del trabajo humano va a seguir siendo imposible de delegar a un agente'),
          mk('Lo que me hace pensar que esto es el inicio de algo más grande que un chatbot mejorado')
        ]},
        {id:'ia-ag-9',name:'Negocio que lo necesita',reserved:false,ideas:[
          mk('Cómo identifico si un negocio local tiene el problema que resuelve ConnAI'),
          mk('Las tres señales que me dicen que una veterinaria está perdiendo clientes por mensajes sin responder'),
          mk('Por qué las peluquerías caninas son uno de los nichos más viables para empezar'),
          mk('Qué pregunta hago primero para saber si un negocio necesita un agente o algo distinto'),
          mk('Cómo diferencio un negocio que necesita automatización de uno que necesita organización')
        ]},
        {id:'ia-ag-10',name:'Cómo explicárselo a un cliente',reserved:false,ideas:[
          mk('La analogía que uso para explicar qué es un agente IA sin usar términos técnicos'),
          mk('Por qué empiezo mostrando el problema del cliente y no la tecnología que lo resuelve'),
          mk('Las objeciones más comunes que aparecen cuando explico ConnAI y cómo las respondo'),
          mk('Qué demostración concreta convence más que cualquier explicación'),
          mk('Cómo sé que el cliente entendió lo que hace el agente y no solo lo que creía entender')
        ]}
      ]},
      {id:'ia-nov',name:'Novedades IA',angles:[
        {id:'ia-nov-1',name:'Esto cambia todo (o no)',reserved:false,ideas:[
          mk('Cómo diferencio una novedad de IA que importa de una que solo genera ruido'),
          mk('Por qué las noticias de IA siempre prometen más de lo que entregan a corto plazo'),
          mk('Qué me pregunto antes de decidir si vale la pena investigar un modelo o herramienta nueva'),
          mk('Cuándo una actualización de IA realmente cambia algo en mi trabajo y cuándo no'),
          mk('Lo que más me cuesta de seguir el ritmo de novedades sin perder el foco en lo que construyo')
        ]},
        {id:'ia-nov-2',name:'Herramienta que descubrí',reserved:false,ideas:[
          mk('Qué problema concreto me resolvió la herramienta que descubrí esta semana'),
          mk('Por qué encontré esta herramienta y cuál era la alternativa que usaba antes'),
          mk('Lo primero que probé con ella y qué me sorprendió positiva o negativamente'),
          mk('Qué limitación encontré que no aparecía en la descripción oficial'),
          mk('Si la seguiría usando y para qué tipo de tarea específicamente')
        ]},
        {id:'ia-nov-3',name:'IA en Chile vs el mundo',reserved:false,ideas:[
          mk('Por qué el contexto chileno hace que algunas herramientas de IA sean menos útiles de lo que parecen'),
          mk('Qué oportunidades concretas veo para usar IA en negocios pequeños en Chile hoy'),
          mk('La diferencia entre cómo adoptan IA las empresas grandes y cómo lo hacen las pymes locales'),
          mk('Qué obstáculos reales encuentran las veterinarias y clínicas cuando intentan adoptar tecnología'),
          mk('Por qué creo que el mercado local tiene más espacio para soluciones simples que para las más sofisticadas')
        ]},
        {id:'ia-nov-4',name:'Qué uso yo cada día',reserved:false,ideas:[
          mk('Las tres herramientas de IA que abro todos los días y para qué sirve cada una'),
          mk('Por qué dejé de usar algunas herramientas que antes parecían imprescindibles'),
          mk('Qué tarea de mi día cambió más desde que empecé a usar IA como parte del flujo'),
          mk('Lo que todavía hago sin IA aunque podría automatizarlo y por qué'),
          mk('Cómo ha cambiado mi relación con las herramientas de IA en los últimos meses')
        ]},
        {id:'ia-nov-5',name:'Automatización en 1 tarde',reserved:false,ideas:[
          mk('Qué proceso automaticé en una tarde y cuánto tiempo tardaba hacer eso manualmente'),
          mk('Las decisiones que tomé antes de automatizar para no crear más problemas de los que resolvía'),
          mk('Qué salió mal en el primer intento y cómo lo corregí sin perder el avance'),
          mk('Por qué empecé por ese proceso específico y no por otro que también me tomaba tiempo'),
          mk('Lo que aprendí sobre automatizar que no habría aprendido leyendo un tutorial')
        ]},
        {id:'ia-nov-6',name:'IA que me ahorró horas',reserved:false,ideas:[
          mk('La tarea específica para la que usé IA y cuánto tiempo me tomaba hacerla antes'),
          mk('Cómo construí el flujo que me permite hacer esa tarea mucho más rápido'),
          mk('Lo que el flujo hace bien y lo que igual tengo que revisar manualmente'),
          mk('Por qué no siempre se puede medir el ahorro de tiempo pero igual se siente'),
          mk('Qué haría con esas horas recuperadas y qué estoy haciendo realmente con ellas')
        ]},
        {id:'ia-nov-7',name:'Predicción a 1 año',reserved:false,ideas:[
          mk('Lo que creo que va a cambiar en la forma en que se usa IA para negocios locales en un año'),
          mk('Por qué predigo que los agentes van a volverse más baratos y más accesibles para pymes'),
          mk('Qué creo que no va a cambiar aunque todo el mundo diga que sí va a cambiar'),
          mk('Dónde me equivoqué en predicciones anteriores y qué me enseñó eso'),
          mk('Lo que espero que pase con ConnAI en ese mismo plazo si todo sale como lo estoy planeando')
        ]}
      ]},
      {id:'ia-tr',name:'IA + trabajo real',angles:[
        {id:'ia-tr-1',name:'Cómo uso IA en mi día',reserved:false,ideas:[
          mk('Mi flujo concreto del día con IA: qué abro primero y qué hago con cada herramienta'),
          mk('Qué parte de mi trabajo mejoró cuando empecé a usar IA de forma sistemática'),
          mk('Lo que cambié en mi flujo después de darme cuenta de que lo estaba usando mal'),
          mk('Dónde pongo los límites para que la IA me ayude a pensar y no me reemplace el criterio'),
          mk('Cómo sería mi día sin las herramientas de IA que uso y qué tanto importaría eso')
        ]},
        {id:'ia-tr-2',name:'Workflow que armé',reserved:false,ideas:[
          mk('El workflow que construí para hacer en menos tiempo algo que antes me tomaba mucho'),
          mk('Qué herramientas conecté y cómo decidí el orden de las partes del flujo'),
          mk('Lo que falló al principio y por qué no es tan fácil como parece en los tutoriales'),
          mk('Cómo sé que el workflow está funcionando bien y cuándo lo intervengo manualmente'),
          mk('Qué workflow quiero construir a continuación y qué problema me resolvería')
        ]},
        {id:'ia-tr-3',name:'IA para vender',reserved:false,ideas:[
          mk('Cómo uso IA para preparar mejor mis mensajes de prospección sin sonar automático'),
          mk('Por qué la IA puede ayudarte a vender mejor si tú ya sabes qué quieres decir'),
          mk('Lo que aprendí sobre los mensajes que generé con IA y qué ajusté para que funcionaran'),
          mk('El límite que me puse para no depender demasiado de la IA al momento de cerrar una venta'),
          mk('Por qué vender con IA de apoyo sigue requiriendo que tú entiendas al cliente')
        ]},
        {id:'ia-tr-4',name:'IA para prospectar',reserved:false,ideas:[
          mk('Cómo uso IA para analizar negocios locales antes de contactarlos'),
          mk('Qué información me ayuda a preparar mejor el primer mensaje cuando uso IA como apoyo'),
          mk('Lo que la IA no puede hacer por mí en la prospección y por qué eso no va a cambiar pronto'),
          mk('Cómo identifico que un negocio es el perfil ideal para ConnAI usando herramientas de IA'),
          mk('El error que cometí al confiar demasiado en lo que la IA me generó para contactar a alguien')
        ]},
        {id:'ia-tr-5',name:'Lo que IA no puede hacer',reserved:false,ideas:[
          mk('Qué cosas le pido a la IA que hace bien y cuáles definitivamente no puede hacer'),
          mk('Por qué la creatividad real sigue siendo algo que la IA no puede reemplazar en mi trabajo'),
          mk('Lo que la IA hace peor cuando no le das suficiente contexto específico'),
          mk('Por qué delegar decisiones a la IA sin revisarlas es el error más fácil de cometer'),
          mk('Qué haría si mañana desaparecieran todas las herramientas de IA que uso hoy')
        ]},
        {id:'ia-tr-6',name:'IA y estudiar a la vez',reserved:false,ideas:[
          mk('Cómo organizo el tiempo entre estudiar en la universidad y construir con IA al mismo tiempo'),
          mk('Qué habilidades estoy aprendiendo en la universidad que la IA no puede reemplazar'),
          mk('Por qué creo que aprender IA mientras estudias es una ventaja pero también un riesgo'),
          mk('Lo que cambió en mis hábitos de estudio desde que empecé a usar IA como apoyo'),
          mk('Qué conflicto hay entre aprender de verdad y usar IA para avanzar más rápido')
        ]},
        {id:'ia-tr-7',name:'Automaticé esto en N minutos',reserved:false,ideas:[
          mk('El proceso que automaticé recientemente y cuánto tiempo tardé en construir la automatización'),
          mk('Por qué ese proceso específico era el candidato ideal para ser automatizado'),
          mk('Qué pasos seguí para construir la automatización sin romper el proceso manual que ya funcionaba'),
          mk('Lo que salió bien desde el primer intento y lo que tuve que ajustar después'),
          mk('Cuánto tiempo ahorro por semana con esa automatización y qué hago con ese tiempo')
        ]},
        {id:'ia-tr-8',name:'IA que falló y aprendí',reserved:false,ideas:[
          mk('El caso concreto en que la IA me dio una respuesta incorrecta y yo la usé sin revisar'),
          mk('Por qué falló el modelo en ese caso y qué debí haber hecho diferente'),
          mk('Lo que aprendí sobre revisar siempre antes de confiar en una respuesta de IA'),
          mk('Cómo cambié mi flujo después de ese error para que no volviera a pasar'),
          mk('Lo que ese error me enseñó sobre la diferencia entre velocidad y precisión cuando usas IA')
        ]},
        {id:'ia-tr-9',name:'Stack de IA que uso',reserved:false,ideas:[
          mk('Las herramientas que tengo siempre abiertas y para qué tarea concreta sirve cada una'),
          mk('Por qué elegí este stack y qué herramientas probé antes de quedarme con estas'),
          mk('Lo que cambiaría de mi stack si tuviera que empezar de cero hoy'),
          mk('Cómo decido si vale la pena agregar una herramienta nueva al flujo que ya tengo'),
          mk('Qué parte del stack es completamente reemplazable y qué parte sería difícil de cambiar')
        ]}
      ]}
    ]},
    {id:'negocios',name:'Negocios',featured:true,open:true,subpillars:[
      {id:'neg-connai',name:'ConnAI',angles:[
        {id:'neg-co-1',name:'Qué es ConnAI',reserved:false,ideas:[
          mk('Qué problema concreto resuelve ConnAI y para qué tipo de negocio es'),
          mk('Por qué un agente de IA para WhatsApp e Instagram tiene sentido para una veterinaria'),
          mk('Cómo explico ConnAI en una sola oración sin usar términos técnicos'),
          mk('Qué diferencia hay entre ConnAI y un chatbot genérico de los que ya existen'),
          mk('Por qué el canal de comunicación importa tanto como el agente mismo')
        ]},
        {id:'neg-co-2',name:'Por qué lo construyo',reserved:false,ideas:[
          mk('El problema que vi en negocios locales antes de decidir construir ConnAI'),
          mk('Por qué decidí construir un producto en vez de seguir ofreciendo servicios'),
          mk('Lo que me hace creer que hay demanda real para lo que estoy construyendo'),
          mk('Qué sería diferente si ya existiera ConnAI cuando vi el problema por primera vez'),
          mk('La razón personal que hay detrás de construir esto antes de tener todos los recursos')
        ]},
        {id:'neg-co-3',name:'Estado real esta semana',reserved:false,ideas:[
          mk('En qué parte del proceso de construcción de ConnAI estoy esta semana y qué avancé'),
          mk('Qué tarea pequeña completé que parece poco pero era necesaria para seguir'),
          mk('Qué obstáculo apareció esta semana que no estaba en el plan'),
          mk('Qué decidí no hacer esta semana para proteger el tiempo de lo que sí importa'),
          mk('Cómo se siente el avance cuando estás solo en el proceso y no hay métricas para celebrar')
        ]},
        {id:'neg-co-4',name:'Primer cliente',reserved:true,ideas:[
          mk('Cómo conseguí el primer cliente de ConnAI y qué hice diferente en ese contacto'),
          mk('Lo que el primer cliente me dijo sobre el problema que yo creía entender pero no entendía del todo'),
          mk('Por qué el primer sí me enseñó más sobre ConnAI que todo lo que construí antes de tenerlo'),
          mk('Qué cambié en la oferta o en la forma de explicarla después del primer cliente'),
          mk('Cómo documenté ese caso para poder replicar lo que funcionó con otros negocios similares')
        ]},
        {id:'neg-co-5',name:'Cold email resultados',reserved:true,ideas:[
          mk('Cuántos emails mandé, cuántos abrieron y cuántos me respondieron en esta ronda'),
          mk('Qué línea de asunto funcionó mejor y por qué creo que fue esa'),
          mk('Lo que aprendí del silencio: qué tipo de negocio no respondió y qué podría significar eso'),
          mk('Qué cambié en el mensaje después de revisar los resultados de la primera ronda'),
          mk('Cómo organizo los siguientes pasos cuando alguien sí me responde')
        ]},
        {id:'neg-co-6',name:'Obstáculos reales',reserved:false,ideas:[
          mk('El obstáculo más grande que enfrento esta semana al construir ConnAI'),
          mk('Por qué algunos obstáculos que parecen técnicos son en realidad de marketing o de posicionamiento'),
          mk('Lo que hago cuando aparece un problema que no sé cómo resolver solo'),
          mk('Cómo diferencio un obstáculo real de un miedo disfrazado de obstáculo'),
          mk('Qué obstáculo resolví esta semana y cuál sigue pendiente para la siguiente')
        ]},
        {id:'neg-co-7',name:'Decisiones difíciles',reserved:false,ideas:[
          mk('La decisión más difícil que tomé en ConnAI esta semana y por qué fue difícil'),
          mk('Cómo tomo una decisión cuando no tengo suficiente información para estar seguro'),
          mk('Por qué algunas decisiones que parecen grandes al tomarlas se ven pequeñas después'),
          mk('Qué haría diferente en alguna decisión pasada ahora que tengo más contexto'),
          mk('La decisión que sigo posponiendo y lo que me impide tomarla')
        ]},
        {id:'neg-co-8',name:'Qué salió mal',reserved:false,ideas:[
          mk('Lo que salió mal esta semana en ConnAI y cómo lo manejaré'),
          mk('Por qué algo que pensé que iba a funcionar resultó ser más difícil de lo esperado'),
          mk('Lo que aprendí del error más reciente y cómo cambió algo en mi proceso'),
          mk('Cómo diferencio un error que vale la pena corregir de uno que solo me desvía'),
          mk('Por qué documentar lo que sale mal es parte del trabajo y no solo un ejercicio de reflexión')
        ]},
        {id:'neg-co-9',name:'Qué aprendí construyendo',reserved:false,ideas:[
          mk('El aprendizaje más grande que me dejó esta semana de trabajo en ConnAI'),
          mk('Por qué construir un producto solo te enseña cosas que no te enseña ningún libro o curso'),
          mk('Lo que nadie te dice sobre construir un SaaS antes de que estés en el medio del proceso'),
          mk('Qué creencia que tenía sobre los negocios tuve que cambiar después de construir ConnAI'),
          mk('Lo que me gustaría haberle dicho a mi versión de hace tres meses antes de empezar')
        ]}
      ]},
      {id:'neg-emp',name:'Emprendimiento',angles:[
        {id:'neg-em-1',name:'Estudiar y construir a la vez',reserved:false,ideas:[
          mk('Cómo organizo mi semana para poder estudiar en la universidad y trabajar en ConnAI al mismo tiempo'),
          mk('Por qué estudiar y construir a la vez es más difícil de lo que parece en teoría'),
          mk('Lo que sacrifiqué cuando decidí hacer las dos cosas y si lo volvería a hacer'),
          mk('Qué habilidades de la universidad estoy usando directamente en ConnAI'),
          mk('Cómo se siente la presión cuando las dos cosas exigen atención al mismo tiempo')
        ]},
        {id:'neg-em-2',name:'Errores de founder primerizo',reserved:false,ideas:[
          mk('El error más claro que cometí como founder en los primeros meses'),
          mk('Por qué optimicé la parte equivocada del negocio cuando recién empecé'),
          mk('Lo que aprendí sobre escuchar a un cliente que todos los cursos de negocios dicen pero que no entendí hasta vivirlo'),
          mk('El error que cometí por creerme más listo de lo que era en ese momento'),
          mk('Qué haría diferente en los primeros tres meses si pudiera volver a empezar')
        ]},
        {id:'neg-em-3',name:'Lo que nadie te dice',reserved:false,ideas:[
          mk('Lo que nadie te cuenta sobre construir un negocio cuando tienes 22 años'),
          mk('Por qué la parte más difícil no es técnica ni de producto sino de resistencia y claridad'),
          mk('Lo que descubrí sobre mí mismo que no habría descubierto si no hubiera empezado a construir'),
          mk('Lo que se ve fácil desde afuera del proceso y se siente muy distinto desde adentro'),
          mk('Por qué la narrativa del éxito rápido hace más daño que bien a quien recién empieza')
        ]},
        {id:'neg-em-4',name:'Gestión del tiempo real',reserved:false,ideas:[
          mk('Cómo organizo mis días cuando tengo universidad, ConnAI, deporte y vida al mismo tiempo'),
          mk('Por qué planificar me funciona mejor que tener un horario fijo y qué diferencia hay'),
          mk('Lo que cambié en mi gestión del tiempo después de darme cuenta de que estaba agotado'),
          mk('Qué tarea elimino primero cuando el día tiene menos tiempo del que pensaba'),
          mk('Cómo decido qué no voy a hacer esta semana para proteger lo que sí importa')
        ]},
        {id:'neg-em-5',name:'Presión de los 22',reserved:false,ideas:[
          mk('Por qué a los 22 sientes que deberías tener más logros de los que tienes'),
          mk('Cómo manejo la comparación con personas que parecen ir más rápido que yo'),
          mk('Lo que aprendí sobre la presión externa y cuánto realmente importa vs. cuánto me la imagino'),
          mk('Por qué creo que construir a esta edad tiene ventajas que no voy a tener dentro de diez años'),
          mk('Qué me digo cuando la presión de que el tiempo pasa aparece más fuerte que de costumbre')
        ]},
        {id:'neg-em-6',name:'Cuando todo falla',reserved:false,ideas:[
          mk('Cómo reaccioné cuando un plan que tenía para ConnAI se cayó completamente'),
          mk('Por qué todo sale mal a veces es una señal de que estás mirando el problema equivocado'),
          mk('Lo que hago cuando siento que no avanzo y no sé por qué'),
          mk('Qué me ayuda a recuperar claridad cuando estoy en uno de esos días difíciles'),
          mk('Cómo diferencio una semana mala de una señal de que algo necesita cambiar estructuralmente')
        ]},
        {id:'neg-em-7',name:'Decisión que cambió algo',reserved:false,ideas:[
          mk('La decisión que tomé en ConnAI que cambió la dirección de lo que estoy construyendo'),
          mk('Por qué algunas decisiones pequeñas tienen consecuencias mucho más grandes que las que parecen grandes'),
          mk('Cómo tomé la decisión de cerrar algo que no estaba funcionando para enfocarme en lo que sí importa'),
          mk('Lo que aprendí sobre decidir con información incompleta y seguir de todas formas'),
          mk('Qué decisión estoy postergando ahora y qué necesito para poder tomarla')
        ]},
        {id:'neg-em-8',name:'Dinero y negocio honesto',reserved:false,ideas:[
          mk('Qué relación tengo con el dinero cuando estoy construyendo algo que todavía no genera ingresos'),
          mk('Por qué prefiero ser honesto sobre la etapa del negocio que inflar resultados que no existen'),
          mk('Lo que creo que vale la pena sacrificar financieramente ahora para construir algo real después'),
          mk('Cómo manejo la presión de no tener ingresos estables mientras construyo ConnAI'),
          mk('Por qué me parece importante mostrar el proceso real antes de tener un negocio rentable')
        ]},
        {id:'neg-em-9',name:'Qué haría diferente',reserved:false,ideas:[
          mk('Las tres cosas que haría diferente si empezara ConnAI de nuevo con lo que sé hoy'),
          mk('Por qué haría menos y mejor en vez de intentar abarcar todo al principio'),
          mk('Cómo le hablaría a potenciales clientes antes de tener el producto listo si pudiera volver al inicio'),
          mk('Qué creencia tenía al empezar que resultó ser completamente equivocada'),
          mk('Lo que le diría a alguien que está exactamente donde yo estaba hace seis meses')
        ]}
      ]},
      {id:'neg-pv',name:'Prospección / ventas',angles:[
        {id:'neg-pv-1',name:'Resultado de N emails fríos',reserved:true,ideas:[
          mk('Cuántos emails mandé, cuántas respuestas tuve y qué porcentaje fue positivo'),
          mk('Qué tipo de negocio respondió más y qué tienen en común los que no respondieron'),
          mk('Lo que cambié en mi mensaje después de ver los primeros resultados'),
          mk('Por qué la cantidad de emails mandados importa menos que la calidad de cada mensaje'),
          mk('Qué aprendizaje concreto me llevé de esta ronda que voy a aplicar en la siguiente')
        ]},
        {id:'neg-pv-2',name:'Qué funciona para conseguir reuniones',reserved:false,ideas:[
          mk('Lo que descubrí que sí genera respuesta cuando contacto a un negocio local por primera vez'),
          mk('Por qué el primer mensaje no debería intentar vender sino conectar con el problema'),
          mk('La diferencia entre los mensajes que abren una conversación y los que la cierran antes de empezar'),
          mk('Qué rol juega la personalización y cuánto tiempo justifica invertir en cada contacto'),
          mk('Lo que haría diferente en mi estrategia de prospección si tuviera que empezar de cero')
        ]},
        {id:'neg-pv-3',name:'Script que uso',reserved:false,ideas:[
          mk('La estructura del mensaje que uso para contactar a un negocio local por primera vez'),
          mk('Por qué cada parte del mensaje tiene un rol específico y qué pasa si falta alguna'),
          mk('Lo que cambié en el script después de probarlo y ver qué respuesta generaba'),
          mk('Cómo personalizo el mensaje para cada tipo de negocio sin perder demasiado tiempo'),
          mk('Por qué prefiero un script sencillo a uno muy elaborado cuando estoy prospectando solo')
        ]},
        {id:'neg-pv-4',name:'Nichos que ataco',reserved:false,ideas:[
          mk('Por qué elegí veterinarias, peluquerías caninas y clínicas dentales como nichos iniciales'),
          mk('Qué tienen en común estos tres negocios que los hace buenos candidatos para ConnAI'),
          mk('Cómo evalúo si un nicho tiene el problema que ConnAI resuelve antes de invertir tiempo en él'),
          mk('Lo que aprendí sobre los nichos después de empezar a contactar negocios concretos'),
          mk('Por qué prefiero enfocarme en pocos nichos al principio en vez de intentar hablarle a todos')
        ]},
        {id:'neg-pv-5',name:'Google Maps como herramienta',reserved:false,ideas:[
          mk('Cómo uso Google Maps para encontrar negocios locales que podrían necesitar ConnAI'),
          mk('Qué información me da Google Maps que me ayuda a preparar un mejor primer contacto'),
          mk('Por qué Google Maps es una fuente de prospección más efectiva de lo que parece'),
          mk('Lo que busco en un perfil de negocio en Maps antes de decidir si vale la pena contactarlo'),
          mk('Cómo organizo los negocios que encuentro para no perder el hilo del seguimiento')
        ]},
        {id:'neg-pv-6',name:'Conversación real con cliente',reserved:true,ideas:[
          mk('Cómo fue la primera conversación real con un negocio interesado en ConnAI'),
          mk('Qué me preguntó el cliente que no me esperaba y cómo lo respondí en el momento'),
          mk('Lo que aprendí de esa conversación sobre cómo explicar la propuesta de valor'),
          mk('Qué parte del problema del cliente entendí mejor después de escucharlo hablar'),
          mk('Qué haría diferente en esa conversación si pudiera repetirla hoy')
        ]},
        {id:'neg-pv-7',name:'Objeciones que me dan',reserved:true,ideas:[
          mk('Las objeciones más comunes que aparecen cuando explico ConnAI a un negocio local'),
          mk('Por qué la objeción del precio casi siempre es una señal de que no entendieron el valor'),
          mk('Cómo respondo la objeción de que ya tenemos WhatsApp Business y funciona bien'),
          mk('Lo que aprendí sobre escuchar una objeción antes de intentar rebatirla'),
          mk('Por qué algunas objeciones son en realidad preguntas disfrazadas de resistencia')
        ]},
        {id:'neg-pv-8',name:'Mi proceso de venta',reserved:false,ideas:[
          mk('Cómo es mi proceso completo desde que identifico un negocio hasta que tengo una conversación'),
          mk('Por qué tener un proceso aunque sea simple es mejor que improvisar cada contacto'),
          mk('Lo que cambié en mi proceso después de ver qué pasos generaban más fricción'),
          mk('Cómo hago seguimiento sin ser pesado y sin perder el rastro de cada conversación'),
          mk('Qué herramientas uso para organizar el proceso de venta aunque sea básico')
        ]},
        {id:'neg-pv-9',name:'Primera reunión real',reserved:true,ideas:[
          mk('Cómo preparé la primera reunión con un prospecto y qué decidí mostrar y qué no'),
          mk('Qué preguntó el negocio que me hizo cambiar la forma en que explico ConnAI'),
          mk('Lo que salió mejor de lo esperado y lo que tendría que mejorar para la siguiente'),
          mk('Cómo manejo el momento en que el prospecto pregunta cuánto cuesta sin haber escuchado la propuesta completa'),
          mk('Qué aprendí de esa primera reunión que no podría haber aprendido de ninguna otra forma')
        ]}
      ]}
    ]},
    {id:'deporte',name:'Deporte',featured:false,open:true,subpillars:[
      {id:'dep-bjj',name:'Jiu-Jitsu',angles:[
        {id:'dep-bjj-1',name:'Lo que aprendí',reserved:false,ideas:[
          mk('Lo que el jiu-jitsu me enseñó sobre estar cómodo siendo principiante [deporte como tema]'),
          mk('Cómo aplicar al negocio lo que aprendes cuando un adversario más pequeño te domina en el tatami [deporte de fondo]'),
          mk('La lección del tatami que más se parece a lo que vivo construyendo ConnAI [deporte de fondo]'),
          mk('Por qué el jiu-jitsu me enseñó a no pelear contra lo que no puedo controlar [deporte como tema]'),
          mk('Lo que aprendí sobre el ego después de mi primera semana entrenando jiu-jitsu [deporte como tema]')
        ]},
        {id:'dep-bjj-2',name:'Mentalidad en el tatami',reserved:false,ideas:[
          mk('Cómo cambió mi manera de reaccionar ante los errores después de entrenar jiu-jitsu [deporte como tema]'),
          mk('Por qué perder en el tatami es una de las formas más honestas de aprender que conozco [deporte como tema]'),
          mk('Qué tiene en común la mentalidad que necesitas en el tatami con la que necesitas para construir un negocio [deporte de fondo]'),
          mk('Cómo mantengo la cabeza fría cuando algo sale mal, dentro y fuera del tatami [deporte de fondo]'),
          mk('Por qué el jiu-jitsu me hizo más cómodo con la incomodidad en todas las áreas de mi vida [deporte como tema]')
        ]},
        {id:'dep-bjj-3',name:'Por qué entreno',reserved:false,ideas:[
          mk('Por qué elegí jiu-jitsu y no otro deporte y qué me dio que lo demás no daba [deporte como tema]'),
          mk('Cómo el jiu-jitsu se convirtió en la parte de mi día que me desconecta de todo lo demás [deporte de fondo]'),
          mk('Por qué entreno jiu-jitsu aunque el día esté lleno y tenga mil cosas pendientes [deporte de fondo]'),
          mk('Lo que busco en el tatami que no puedo conseguir en ningún otro lugar de mi día [deporte como tema]'),
          mk('Qué cambia en mi semana cuando no entrenamos y por qué eso me confirma que lo necesito [deporte de fondo]')
        ]}
      ]},
      {id:'dep-gym',name:'Gimnasio',angles:[
        {id:'dep-gym-1',name:'Disciplina vs motivación',reserved:false,ideas:[
          mk('Por qué dejé de esperar tener motivación para entrenar y qué hago en su lugar [deporte como tema]'),
          mk('Cómo construí el hábito de ir al gym aunque no tuviera ganas y qué funcionó [deporte como tema]'),
          mk('La diferencia entre disciplina y motivación que entendí entrenando y que aplico a todo lo demás [deporte de fondo]'),
          mk('Por qué algunos días el gym es lo único que hago bien y eso también cuenta [deporte de fondo]'),
          mk('Qué pasa conmigo cuando llevo más de una semana sin entrenar y qué me dice eso [deporte como tema]')
        ]},
        {id:'dep-gym-2',name:'Cambio físico real',reserved:false,ideas:[
          mk('Cómo documenté mi progreso físico sin exagerar ni inventar resultados [deporte como tema]'),
          mk('Por qué los cambios físicos que más importan no son los que se ven en una foto de antes y después [deporte como tema]'),
          mk('Lo que cambié en mi entrenamiento cuando dejé de buscar solo verse bien y empecé a querer rendir mejor [deporte como tema]'),
          mk('Cómo se siente progresar despacio cuando estás en un proceso que nadie más ve todavía [deporte de fondo]'),
          mk('Por qué decidí documentar el proceso físico real en vez de esperar tener resultados para mostrar [deporte de fondo]')
        ]},
        {id:'dep-gym-3',name:'Gym + trabajo',reserved:false,ideas:[
          mk('Cómo combino el entrenamiento en el gym con una semana de universidad y trabajo en ConnAI [deporte de fondo]'),
          mk('Por qué el gym es parte de mi sistema y no algo que hago cuando tengo tiempo libre [deporte de fondo]'),
          mk('Lo que aprendí sobre gestionar energía después de entrenar mientras también construyo un negocio [deporte de fondo]'),
          mk('Qué hago cuando el día no tiene tiempo para entrenar y cómo lo reorganizo para igual ir [deporte de fondo]'),
          mk('Por qué creo que entrenar me hace más productivo aunque quita tiempo de otras cosas [deporte de fondo]')
        ]},
        {id:'dep-gym-4',name:'Gym y negocios',reserved:false,ideas:[
          mk('Lo que el entrenamiento en el gym me enseñó sobre la progresión en los negocios [deporte de fondo]'),
          mk('Por qué agregar peso de forma progresiva se parece más a construir un negocio de lo que parece [deporte de fondo]'),
          mk('La mentalidad que desarrollo en el gym y que trato de llevar a ConnAI cada semana [deporte de fondo]'),
          mk('Qué tiene en común empezar de cero en el gym con empezar de cero en un negocio [deporte de fondo]'),
          mk('Por qué la consistencia en el gym es el mejor modelo que tengo para la consistencia en el trabajo [deporte de fondo]')
        ]},
        {id:'dep-gym-5',name:'Mi progreso honesto',reserved:false,ideas:[
          mk('Dónde estoy en mi proceso físico ahora mismo y qué me falta para llegar donde quiero [deporte como tema]'),
          mk('Por qué decidí mostrar el progreso en proceso en vez de esperar tener un antes y después impresionante [deporte como tema]'),
          mk('Lo que aprendí sobre mis límites físicos en este periodo de entrenamiento [deporte como tema]'),
          mk('Cómo mido mi progreso cuando los cambios son lentos y no siempre visibles desde afuera [deporte como tema]'),
          mk('Qué ajusté en mi entrenamiento después de ver que algo no estaba dando los resultados esperados [deporte como tema]')
        ]}
      ]},
      {id:'dep-run',name:'Running',angles:[
        {id:'dep-run-1',name:'Preparándome para maratón',reserved:false,ideas:[
          mk('En qué parte de la preparación para la maratón estoy y cuánto me falta [deporte como tema]'),
          mk('Cómo organizo los entrenamientos de running en una semana que ya tiene gym y jiu-jitsu [deporte de fondo]'),
          mk('Por qué decidí prepararme para una maratón y qué significa eso para mí en este momento [deporte como tema]'),
          mk('Lo que aprendí sobre preparación de maratón que no sabía cuando decidí inscribirme [deporte como tema]'),
          mk('Qué ajusto semana a semana en el plan de entrenamiento para llegar bien al día de la carrera [deporte como tema]')
        ]},
        {id:'dep-run-2',name:'Qué me da el running',reserved:false,ideas:[
          mk('Por qué el running se convirtió en la actividad que más me despeja la cabeza [deporte como tema]'),
          mk('Qué pasa en mi mente cuando llevo 20 minutos corriendo que no pasa en ningún otro momento del día [deporte de fondo]'),
          mk('Por qué el running se parece a construir algo solo: sin público, sin aplausos, sin parar [deporte de fondo]'),
          mk('Lo que el running me dio que el gym y el jiu-jitsu no me daban igual [deporte como tema]'),
          mk('Cómo cambió mi relación con el esfuerzo después de empezar a correr de forma regular [deporte como tema]')
        ]},
        {id:'dep-run-3',name:'Running y claridad mental',reserved:false,ideas:[
          mk('Cómo uso el running para ordenar las ideas cuando tengo la cabeza llena de problemas [deporte de fondo]'),
          mk('Por qué las mejores decisiones sobre ConnAI las tomé después de una salida a correr [deporte de fondo]'),
          mk('Lo que pasa cuando combinas movimiento físico con una pregunta que no podías resolver sentado [deporte de fondo]'),
          mk('Qué tiene el running que hace que la mente procese de otra manera [deporte como tema]'),
          mk('Por qué volvería a salir a correr incluso si no sirviera de nada para mi cuerpo [deporte de fondo]')
        ]},
        {id:'dep-run-4',name:'Mis primeros kilómetros',reserved:false,ideas:[
          mk('Cómo fueron los primeros kilómetros cuando empecé a correr de forma regular y qué sentí [deporte como tema]'),
          mk('Por qué los primeros kilómetros son los más difíciles y también los más importantes [deporte como tema]'),
          mk('Lo que aprendí sobre ritmo y respiración en las primeras semanas corriendo [deporte como tema]'),
          mk('Qué me hizo seguir corriendo después de las primeras veces que quería parar [deporte como tema]'),
          mk('Cómo construí el hábito de salir a correr cuando al principio no tenía ganas de hacerlo [deporte como tema]')
        ]},
        {id:'dep-run-5',name:'Running en Santiago',reserved:false,ideas:[
          mk('Dónde corro en Santiago y por qué me gustan esas rutas específicas [deporte como tema]'),
          mk('Cómo cambió mi relación con la ciudad desde que empecé a explorarla corriendo [deporte como tema]'),
          mk('Lo mejor y lo peor de correr en Santiago según mi experiencia real [deporte como tema]'),
          mk('Qué lugares de Santiago descubrí corriendo que no habría conocido de otra manera [deporte como tema]'),
          mk('Cómo el running convirtió el trayecto en una parte del día que espero en vez de tolerar [deporte de fondo]')
        ]},
        {id:'dep-run-6',name:'Correr + construir',reserved:false,ideas:[
          mk('Cómo encaja el running en un día donde también tengo que construir un negocio y estudiar [deporte de fondo]'),
          mk('Por qué salir a correr no es una pérdida de tiempo sino parte de lo que hace funcionar todo lo demás [deporte de fondo]'),
          mk('Lo que aprendí sobre prioridades cuando tuve que decidir entre entrenar y trabajar en ConnAI [deporte de fondo]'),
          mk('Cómo el running me enseñó que progresar despacio es todavía progresar [deporte de fondo]'),
          mk('Por qué creo que las personas que construyen cosas deberían tener una actividad física como el running [deporte de fondo]')
        ]},
        {id:'dep-run-7',name:'Lo que aprendí corriendo',reserved:false,ideas:[
          mk('El aprendizaje más grande que me dejó el running en los últimos meses [deporte como tema]'),
          mk('Por qué correr me enseñó más sobre resistencia que cualquier contenido que haya consumido [deporte como tema]'),
          mk('Lo que aprendí sobre escuchar mi cuerpo desde que empecé a correr de forma regular [deporte como tema]'),
          mk('Qué tiene el running que hace que aprendas cosas de ti mismo que no aprenderías de otra manera [deporte como tema]'),
          mk('La lección del running que más directamente aplico a mi vida fuera de las zapatillas [deporte de fondo]')
        ]},
        {id:'dep-run-8',name:'Running como ritual',reserved:false,ideas:[
          mk('Por qué el running se convirtió en un ritual y no solo en un ejercicio [deporte como tema]'),
          mk('Lo que sucede cuando mantengo el ritual de correr aunque el día esté desorganizado [deporte de fondo]'),
          mk('Por qué los rituales importan más que la motivación para mantener un hábito a largo plazo [deporte de fondo]'),
          mk('Cómo construí el ritual del running de forma que funcione incluso en las semanas malas [deporte como tema]'),
          mk('Qué pierdo cuando no puedo mantener el ritual del running y cómo lo recupero [deporte como tema]')
        ]},
        {id:'dep-run-9',name:'Avance semana a semana',reserved:false,ideas:[
          mk('Cómo registro mi progreso semanal en running sin obsesionarme con los números [deporte como tema]'),
          mk('Qué métricas sigo en el running y cuáles decidí dejar de mirar porque me hacían mal [deporte como tema]'),
          mk('Por qué comparar mi semana actual con la anterior es más útil que compararme con otros corredores [deporte como tema]'),
          mk('Cómo manejo las semanas donde el avance es nulo o incluso retrocedo [deporte como tema]'),
          mk('Qué dice sobre mi proceso el hecho de que algunos meses avanzo mucho y otros casi nada [deporte de fondo]')
        ]}
      ]}
    ]},
    {id:'proceso',name:'Proceso / vida',featured:false,open:true,subpillars:[
      {id:'pro-ment',name:'Mentalidad',angles:[
        {id:'pro-mn-1',name:'Cómo manejo la presión',reserved:false,ideas:[
          mk('Lo que hago cuando la presión de no avanzar suficientemente rápido se vuelve muy fuerte'),
          mk('Por qué aprendí a separar la presión real de la presión que yo mismo me genero'),
          mk('Qué me ayuda a bajar la intensidad cuando siento que todo está encima al mismo tiempo'),
          mk('Cómo cambió mi relación con la presión desde que empecé a construir ConnAI'),
          mk('Por qué creo que saber manejar la presión es una habilidad más importante que saber codificar')
        ]},
        {id:'pro-mn-2',name:'Decisión difícil que tomé',reserved:false,ideas:[
          mk('La decisión más difícil que tomé en los últimos meses y qué me costó tomarla'),
          mk('Cómo tomé una decisión sabiendo que no tenía toda la información que habría querido tener'),
          mk('Por qué algunas decisiones que se sienten grandes al tomarlas se ven obvias en retrospectiva'),
          mk('Lo que hago cuando tengo que elegir entre dos opciones y no sé cuál es la correcta'),
          mk('Qué aprendí sobre decidir después de haber tomado decisiones que luego resultaron equivocadas')
        ]},
        {id:'pro-mn-3',name:'Qué pienso de X',reserved:false,ideas:[
          mk('Lo que pienso de la cultura del hustle y por qué creo que es una narrativa incompleta'),
          mk('Qué opino sobre los creadores de contenido que muestran resultados que todavía no tienen'),
          mk('Por qué creo que construir algo propio a los 22 es diferente a cómo lo pintan en internet'),
          mk('Lo que pienso sobre el fracaso y por qué me parece que se romantiza de una manera que no sirve'),
          mk('Mi opinión sobre la educación universitaria cuando al mismo tiempo estás construyendo un negocio')
        ]},
        {id:'pro-mn-4',name:'Error que cometí y qué aprendí',reserved:false,ideas:[
          mk('El error más claro que cometí en los últimos meses y lo que cambié después'),
          mk('Por qué cometí ese error y qué me impedía ver la solución más simple que tenía enfrente'),
          mk('Lo que aprendí sobre mis propios puntos ciegos a partir de ese error específico'),
          mk('Cómo cambié algo concreto en mi proceso después de darme cuenta de lo que había fallado'),
          mk('Por qué creo que los errores más valiosos son los que te obligan a cambiar algo que creías correcto')
        ]},
        {id:'pro-mn-5',name:'Lo que nadie dice a los 22',reserved:false,ideas:[
          mk('Lo que nadie me dijo sobre tener 22 años y querer construir algo antes de sentirte listo'),
          mk('Por qué a los 22 el miedo a equivocarse pesa más que el miedo a no intentarlo'),
          mk('Lo que nadie dice sobre el dinero y los negocios cuando estás empezando desde cero'),
          mk('Qué tiene de difícil esta edad que nadie reconoce porque todos están ocupados en sus propias cosas'),
          mk('Lo que me gustaría que me hubieran dicho cuando empecé a tomar estas decisiones')
        ]},
        {id:'pro-mn-6',name:'Hábito que cambió algo',reserved:false,ideas:[
          mk('El hábito que más impacto tuvo en mi energía y claridad mental en los últimos meses'),
          mk('Por qué este hábito específico cambió algo en mi día que no esperaba que cambiara'),
          mk('Cómo construí el hábito cuando al principio era lo último que quería hacer'),
          mk('Lo que aprendí sobre los hábitos: qué hace que algunos se mantengan y qué hace que otros se caigan'),
          mk('Qué hábito querría agregar a mi vida pero todavía no he podido sostener y por qué')
        ]},
        {id:'pro-mn-7',name:'Qué me motiva de verdad',reserved:false,ideas:[
          mk('Lo que realmente me motiva a seguir construyendo ConnAI en las semanas difíciles'),
          mk('Por qué la motivación que depende de resultados externos es la más peligrosa'),
          mk('Lo que aprendí sobre mis motivaciones reales cuando dejé de buscar validación de afuera'),
          mk('Qué me hace seguir en los días en que siento que no estoy avanzando lo suficientemente rápido'),
          mk('Por qué prefiero construir desde una motivación tranquila que desde una urgencia constante')
        ]},
        {id:'pro-mn-8',name:'Rutina real sin filtro',reserved:false,ideas:[
          mk('Cómo es mi rutina real de un día normal sin editar ni exagerar lo que hago'),
          mk('Por qué mi rutina no se parece a las rutinas perfectas que se muestran en internet'),
          mk('Lo que funciona en mi rutina y lo que sé que debería mejorar pero todavía no he cambiado'),
          mk('Cómo cambió mi rutina desde que empecé a construir ConnAI en serio'),
          mk('Por qué creo que una rutina real imperfecta es mejor que una rutina perfecta imaginada')
        ]}
      ]},
      {id:'pro-dia',name:'Día a día',angles:[
        {id:'pro-dd-1',name:'Mi día siendo founder',reserved:false,ideas:[
          mk('Cómo es un día real siendo founder de ConnAI mientras también estudio y entreno'),
          mk('Lo que nadie muestra de los días de un founder que no tiene empleados ni inversión'),
          mk('Por qué mis días no siempre se parecen entre sí y qué tan difícil es eso'),
          mk('Lo que hago en las primeras dos horas del día y por qué esas horas importan'),
          mk('Cómo termina un día típico y qué tan seguido termina como lo planifiqué')
        ]},
        {id:'pro-dd-2',name:'Universidad + negocio + deporte',reserved:false,ideas:[
          mk('Cómo organizo un día donde tengo que estar presente en la universidad, trabajar en ConnAI y entrenar'),
          mk('Lo que aprendí sobre prioridades cuando las tres áreas piden tiempo al mismo tiempo'),
          mk('Por qué decidí no sacrificar completamente ninguna de las tres aunque a veces sea tentador'),
          mk('Qué falla primero cuando el día tiene menos tiempo del que necesito y cómo lo manejo'),
          mk('Lo que gano y lo que pierdo por intentar hacer todo en esta etapa de mi vida')
        ]},
        {id:'pro-dd-3',name:'Mañana tipo un viernes',reserved:false,ideas:[
          mk('Cómo es mi mañana de un viernes y por qué los viernes se sienten diferentes al resto de la semana'),
          mk('Lo que hago los viernes para preparar la semana siguiente antes de desconectarme'),
          mk('Por qué los viernes son el mejor momento para revisar lo que hice vs. lo que quería hacer'),
          mk('Lo que me permite sostener el ritmo de la semana cuando el viernes llego agotado'),
          mk('Qué pasa en mi energía los viernes por la tarde y cómo lo manejo para no quemarme')
        ]},
        {id:'pro-dd-4',name:'Lo que nadie ve en las redes',reserved:false,ideas:[
          mk('Lo que pasa en mi día que no muestro en redes y por qué no lo muestro'),
          mk('Por qué las redes sociales tienen una versión editada de un proceso que por dentro es más caótico'),
          mk('Lo que nadie ve antes de que publique algo y cuánto tiempo lleva en realidad'),
          mk('Por qué creo que mostrar la parte invisible del proceso es más honesto y más útil'),
          mk('Qué parte de mi día querría mostrar más pero me cuesta porque todavía no sé cómo hacerlo bien')
        ]},
        {id:'pro-dd-5',name:'Semana difícil honesta',reserved:false,ideas:[
          mk('Cómo fue esta semana y por qué fue más difícil de lo que esperaba'),
          mk('Lo que salió mal en la semana y qué impacto tuvo en lo que quería avanzar'),
          mk('Cómo reaccioné cuando todo lo que planeé para la semana fue más complicado de lo esperado'),
          mk('Lo que rescato de una semana difícil aunque no haya salido como yo quería'),
          mk('Qué cambiaría para la semana que viene después de revisar qué falló en esta')
        ]},
        {id:'pro-dd-6',name:'Santiago como escenario',reserved:false,ideas:[
          mk('Qué lugares de Santiago me acompañan en el proceso de construir ConnAI'),
          mk('Por qué me gusta construir desde Santiago aunque no sea Silicon Valley ni Buenos Aires'),
          mk('Lo que tiene Santiago que hace que algunos días sea difícil avanzar y otros mucho más fácil'),
          mk('Cómo uso la ciudad como escenario de mi día sin necesitar salir del barrio'),
          mk('Qué tiene Santiago que me pertenece y me hace sentir que lo que construyo también le pertenece a este lugar')
        ]},
        {id:'pro-dd-7',name:'Descanso como parte del sistema',reserved:false,ideas:[
          mk('Por qué el descanso ya no es lo que hago cuando no tengo más energía sino lo que planifico'),
          mk('Lo que aprendí sobre descansar bien desde que empecé a ver los resultados cuando no lo hacía'),
          mk('Cómo cambié la forma en que tomo el tiempo libre para que realmente recargue y no solo sea tiempo muerto'),
          mk('Por qué creo que descansar bien es una habilidad que se aprende y no algo que ya sabes hacer'),
          mk('Lo que pasa conmigo cuando no descanso bien y cómo afecta todo lo demás')
        ]},
        {id:'pro-dd-8',name:'Fin de semana sin trabajo',reserved:false,ideas:[
          mk('Cómo son mis fines de semana cuando me permito desconectarme de ConnAI'),
          mk('Por qué decidí proteger algunos fines de semana sin trabajo aunque tenga cosas pendientes'),
          mk('Lo que gano cuando me permito no hacer nada productivo durante un día completo'),
          mk('Por qué creo que el fin de semana sin trabajo es parte de la estrategia a largo plazo'),
          mk('Cómo manejo la culpa cuando el fin de semana no estoy avanzando en nada')
        ]},
        {id:'pro-dd-9',name:'Lo que consumo para crecer',reserved:false,ideas:[
          mk('Qué libros, podcasts, videos o creadores estoy consumiendo actualmente y por qué'),
          mk('Por qué cambié mis hábitos de consumo de contenido para ser más intencional con lo que entra'),
          mk('Lo que decidí dejar de consumir porque me generaba más comparación que aprendizaje'),
          mk('Cómo filtro el contenido que consumo para que me sirva y no solo me entretenga'),
          mk('Qué recurso me aportó más en los últimos meses y por qué lo recomendaría')
        ]}
      ]},
      {id:'pro-mrc',name:'Marca personal',angles:[
        {id:'pro-mp-1',name:'Por qué creo contenido',reserved:false,ideas:[
          mk('Por qué empecé a crear contenido en Instagram y qué quiero construir con eso a largo plazo'),
          mk('La razón real detrás de crear contenido, más allá de los seguidores o las métricas'),
          mk('Por qué creo contenido aunque todavía no tenga los resultados que justificarían hacerlo'),
          mk('Lo que espero que el contenido haga por ConnAI en el futuro y qué tiene que pasar para que eso ocurra'),
          mk('Por qué decidí documentar el proceso en vez de esperar tener algo terminado que mostrar')
        ]},
        {id:'pro-mp-2',name:'Lo que me costó empezar',reserved:false,ideas:[
          mk('Lo que me costó publicar el primer video y qué tuve que decirme para hacerlo'),
          mk('Por qué tardé tanto en empezar a crear contenido aunque sabía que quería hacerlo'),
          mk('Lo que pensaba sobre crear contenido antes de empezar y qué resultó ser completamente distinto'),
          mk('Qué miedo tuve que enfrentar para publicar por primera vez y cómo lo manejé'),
          mk('Por qué creo que el primer video no importa tanto como el hecho de publicarlo')
        ]},
        {id:'pro-mp-3',name:'Qué quiero que digan de mí',reserved:false,ideas:[
          mk('Qué quiero que digan de mí dentro de un año las personas que siguen mi contenido'),
          mk('Por qué definir la narrativa que quiero construir importa más que acumular seguidores'),
          mk('Lo que quiero que ConnAI signifique en la mente de alguien que me sigue en Instagram'),
          mk('Por qué prefiero que me conozcan por el proceso real que por resultados exagerados'),
          mk('Qué tiene que ser verdad en mi vida para que lo que publico también sea verdad')
        ]},
        {id:'pro-mp-4',name:'Miedo a publicar',reserved:false,ideas:[
          mk('Lo que siento antes de publicar un video y cómo lo manejo para publicar de todas formas'),
          mk('Por qué el miedo a publicar no desaparece aunque lo hayas hecho cien veces'),
          mk('Lo que aprendí sobre el juicio de los demás después de publicar contenido personal'),
          mk('Cómo cambió mi relación con el miedo a publicar desde los primeros videos hasta ahora'),
          mk('Por qué publico aunque no esté seguro de que el video es lo suficientemente bueno')
        ]},
        {id:'pro-mp-5',name:'Qué aprendí de X creador',reserved:false,ideas:[
          mk('Lo que aprendí de un creador que sigo y cómo lo estoy intentando aplicar a mi propio contenido'),
          mk('Por qué estudiar a otros creadores me enseña más sobre mi marca que solo mirar mis propias métricas'),
          mk('Lo que un creador hace bien que yo todavía no hago y qué me impide hacerlo'),
          mk('Qué tiene ese creador que me hace seguirlo aunque no siempre publique contenido que me cambia la vida'),
          mk('Por qué creo que aprender de otros creadores es inevitable y necesario mientras desarrollas tu voz propia')
        ]},
        {id:'pro-mp-6',name:'Resultado honesto de N semanas',reserved:false,ideas:[
          mk('Qué pasó en mis primeras semanas publicando contenido y qué no fue como esperaba'),
          mk('Lo que aprendí sobre el algoritmo, el crecimiento y las métricas después de publicar durante semanas'),
          mk('Por qué los resultados del contenido no siempre reflejan la calidad del contenido'),
          mk('Qué cambiaría en mi estrategia de contenido después de revisar los resultados de estas semanas'),
          mk('Por qué seguiría publicando aunque los números siguieran siendo los mismos')
        ]},
        {id:'pro-mp-7',name:'Por qué el proceso es el contenido',reserved:false,ideas:[
          mk('Por qué decidí que el proceso de construir ConnAI es suficiente para publicar sin esperar resultados'),
          mk('Lo que tiene el proceso de un proyecto real que las explicaciones teóricas no pueden replicar'),
          mk('Por qué creo que documentar sin resultados es más honesto que esperar el momento perfecto'),
          mk('Qué tiene el proceso que lo hace interesante para alguien que no está en el mismo camino que yo'),
          mk('Por qué el proceso te da contenido infinito mientras que los resultados solo dan contenido episódico')
        ]},
        {id:'pro-mp-8',name:'Tu marca en 5 años',reserved:false,ideas:[
          mk('Qué quiero que sea mi marca personal dentro de cinco años y qué tiene que pasar para llegar ahí'),
          mk('Por qué pienso en mi marca a largo plazo aunque todavía esté en los primeros meses publicando'),
          mk('Lo que quiero que ConnAI y mi marca personal construyan juntas en ese plazo'),
          mk('Qué tendría que ser diferente en mi vida dentro de cinco años para saber que fui en la dirección correcta'),
          mk('Por qué la marca personal no es un fin en sí mismo sino un vehículo para algo más grande')
        ]},
        {id:'pro-mp-9',name:'Crear sin audiencia',reserved:false,ideas:[
          mk('Qué se siente crear contenido cuando todavía no tienes una audiencia que lo vea'),
          mk('Por qué decidí seguir publicando aunque los números sean pequeños y el crecimiento lento'),
          mk('Lo que cambia en la forma en que creas cuando no tienes la presión de una audiencia grande'),
          mk('Por qué creo que crear sin audiencia es en realidad el momento más honesto del proceso'),
          mk('Qué tiene crear sin audiencia que tiene valor aunque nunca crezca la comunidad')
        ]},
        {id:'pro-mp-10',name:'Video que más me costó subir',reserved:false,ideas:[
          mk('El video que más me costó publicar y qué había en él que me generaba más miedo'),
          mk('Por qué algunos videos cuestan más que otros aunque sean técnicamente similares'),
          mk('Lo que aprendí después de publicar el video que más me había costado subir'),
          mk('Por qué creo que el video que más te cuesta es generalmente el más auténtico'),
          mk('Qué pasó después de publicarlo y qué me enseñó sobre mis propios límites de lo que puedo mostrar')
        ]}
      ]}
    ]}
  ]};
})();
