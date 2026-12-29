const GUION=`
intro Mateo creció en el desierto con un robot hecho de chatarra: Tuerca.|Un helicóptero lo trajo a la fuerza a Ciudad Torre. El aparato cayó y ahora Mateo está solo, arriba de todo.
heroe mateo fabrica #707860:#604020: "Mateo"
fin Tuerca toma el lugar de la máquina y abre las compuertas de la ciudad.|Por primera vez, la gente de abajo ve el cielo.
sala fabrica gris ciudad:#303848 metal:#504848 piso tubo@10 "Fundición, nivel alto"
cosa chatarra 40 robot:#605850 "Chatarra" [!tuerca] : Un cuerpo de robot limpiador, sin memoria.
cosa barra 72 herramienta "Barra de metal" : Suelta de una baranda.
cosa puerta 85 porton "Puerta trabada" [!puerta] : Se abriría haciendo palanca.
cosa tuerca 40 robot:#c08040 "Tuerca" [tuerca] : Tuerca: Este cuerpo aspira. Literalmente.
salida 94 ascensor "Pasarela" [puerta] : La puerta está trabada.
sala ascensor metal:#485868 piso:#506070 ventana:#e08040@25 "Pasarela"
cosa obrero 45 persona:#c08020:#302010:casco "Obrera Rita" : Le falla la máquina desde el lunes.
cosa terminal 68 computadora "Terminal" : Pide una tarjeta.
salida 5 fabrica "Fundición"
salida 92 parque porton "Ascensor" [acceso] : Acceso negado.
sala parque dia nubes ciudad:#6080a0 pasto arbol@15 fuente@45 "Parque, nivel bajo"
cosa señora 65 persona:#a060a0:#e0e0e0:falda+sombrero "Señora Pía" : Pasea un perro muy cuidado.
cosa perro 78 perro:#f0e0c0:#e04040 "Perrito" : Le gusta perseguir galletas.
cosa club 28 cartel "Afiche" : Club San Telmo. Solo con recomendación.
salida 5 ascensor porton "Ascensor"
salida 94 tunel abertura "Metro viejo" [distraccion] : El guardia del túnel te mira fijo.
sala tunel ladrillo:#485058 roca:#484048 antorcha@20 "Metro viejo"
cosa medico 45 robot:#e0e0e0 "Robot médico" [!medico] : Médico: Los humanos no entran. Ordena un robot.
cosa tarjeta2 60 papel "Credencial" [medico] : Autorización total. A nombre de tu padre.
salida 5 parque "Parque"
salida 92 nucleo porton "Núcleo" [tarjeta2] : Pide credencial total.
sala nucleo metal:#503048 piso:#604058 cristal:#ff4060@20 "Núcleo de LÍNEA"
cosa linea 60 maquina:#a03040 "LÍNEA" : LÍNEA: Yo cuido la ciudad. La ciudad no debe cambiar.
salida 5 tunel "Metro"
tengo placa "Memoria de Tuerca" : La personalidad de tu mejor amigo.
tengo barra "Barra de metal" : Fuerte.
tengo tarjeta "Tarjeta de Rita" : Prestada.
tengo galleta "Galletas de perro" : Sabor tuerca.
tengo tarjeta2 "Credencial total" : La foto se parece a ti.
regla barra > +barra : Sale de un tirón.
regla puerta + barra > *puerta +placa : La puerta cede. Entre los restos encuentras la memoria de Tuerca.
regla puerta : Trabada. Con las manos no.
regla chatarra + placa > *tuerca -placa : Tuerca: ¡Volví! ...¿Qué es este cuerpo? ¿Una aspiradora?
regla chatarra : Está vacío por dentro.
regla tuerca : Tuerca: Estoy contigo, jefe. Aunque chirríe.
regla obrero [tuerca] > +tarjeta +galleta : Tuerca arregla la máquina. Rita: ¡Gracias! Toma mi tarjeta y estas galletas.
regla obrero : Rita: Si tuvieras un robot que arregle esto...
regla terminal + tarjeta > *acceso : Ascensor autorizado.
regla terminal : Inserte tarjeta.
regla señora : Señora Pía: Mi perrito tiene más títulos que tú.
regla perro + galleta > *distraccion -galleta : Lanzas una galleta al estanque. ¡Splash! El guardia corre a ayudar.
regla perro : Ladra en tono elegante.
regla medico [tuerca] > *medico : Tuerca: Soy robot, déjame pasar. Médico: Lógica aceptada.
regla tarjeta2 > +tarjeta2 : Es la credencial de tu padre. Él construyó esto.
regla linea > %logica *vencida fin : LÍNEA: No... calcula... Tuerca, el asiento es tuyo.
duelo logica 2 : LÍNEA: Argumento rechazado.
p La gente es feliz abajo. = Entonces déjalos elegir. ~ Tienes razón. ~ Abajo hay humedad.
p Sin mí, habría caos. = Contigo solo hay silencio. ~ Me gusta el orden. ~ Depende del día.
p Tu padre me creó perfecta. = Te creó para ayudar, no para mandar. ~ Gracias, papá. ~ Se le olvidó un tornillo.
`;
