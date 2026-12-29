const GUION=`
intro Ciudad Baja, año 2049. Llueve desde siempre.|El detective Ray Mora busca a un androide escondido entre tres personas. Pero no todos los que huyen son culpables.
heroe ray calle #705840:#201810: "Ray"
fin Ray apaga la grabadora y borra la última cinta.|Nadia se aleja bajo la lluvia. Es la primera vez que elige a dónde ir.
sala calle noche lluvia ciudad:#181830 asfalto neon:#ff40a0@15 neon:#40e0ff@50 farola@78 "Calle 7"
cosa vendedor 62 persona:#a05030:#e0e0e0:barba "Vendedor de fideos" : Ve pasar a todos.
cosa auto 35 auto:#303848 "Tu patrulla" : Tiene la radio encendida.
salida 90 laboratorio puerta "Laboratorio" [caso] : Primero, el caso.
salida 5 hotel puerta "Hotel Marea" [fideos] : ¿Qué harías ahí?
sala laboratorio metal:#405060 piso tubo@10 ventana@30 "Laboratorio Kardel"
cosa genetista 50 persona:#e0e0e0:#806040:lentes "Doctora Sen" : Diseñaba ojos. Dejó de hacerlo.
cosa muestra 72 botella:#60e0a0 "Mechón" : Pelo artificial con número de serie.
salida 5 calle puerta "Calle"
sala hotel papel:#404038 alfombra:#403848 lampara@30 cama@80 "Hotel Marea"
cosa foto 55 cuadro "Fotografía" : Un cuarto, un espejo y alguien en el reflejo.
cosa recepcion 20 persona:#605048:#303030 "Encargado" : No vio nada. Lo dice antes de que preguntes.
salida 5 calle puerta "Calle"
salida 94 comisaria auto:#303848 "Comisaría"
sala comisaria pared:#384058 losas:#505868 estante@15 "Comisaría"
cosa maquina 45 maquina "Analizador de fotos" : Amplía hasta lo que no se debería ver.
cosa jefe 72 persona:#304058:#a0a0a0:barba "Capitán" : Quiere el caso cerrado para la cena.
salida 5 hotel auto:#303848 "Hotel"
salida 94 club auto:#303848 "Club Caracol" [cara] : Todavía no tienes un nombre.
sala club pared:#401838 losas:#603060 cortina@10 neon:#ffb040@85 "Club Caracol"
cosa nadia 55 persona:#d0a030:#401010:falda+largo "Nadia" : Baila con un zorro mecánico. Te esperaba.
salida 5 comisaria auto:#303848 "Comisaría"
tengo escama "Mechón" : Serie N-7. Hecha a mano.
tengo foto "Fotografía" : Hay alguien en el espejo.
regla auto > *caso : Radio: Robo en el laboratorio Kardel. Posible androide. Tenga cuidado.
regla genetista > *sen : Sen: Se llevaron solo recuerdos. Cintas de una infancia que no existió.
regla muestra > +escama : La guardas en una bolsa.
regla vendedor + escama > *fideos : Vendedor: Eso es de un zorro mecánico muy caro. Su dueña cena aquí. Vive en el Marea.
regla vendedor : Vendedor: Dos por uno. ¿Quiere cuatro?
regla foto > +foto : El espejo guarda un secreto.
regla recepcion : Encargado: Yo no vi a nadie salir a las tres con una maleta.
regla maquina + foto > =left,up,up,right,5 *cara : Mueve, amplía, gira... En el espejo: Nadia, del Club Caracol.
regla maquina : Inserte una fotografía.
regla jefe : Capitán: Haga la prueba de las preguntas. Y sea rápido.
regla nadia [decide] > *libre fin : Ray: Hoy no encontré a nadie.
regla nadia [sen] > %prueba *decide : Nadia: Entonces ya lo sabe. Robé esos recuerdos porque eran lo único mío.
regla nadia : Nadia: Primero pregunte en el laboratorio qué se perdió.
duelo prueba 2 : Nadia: Pregunta mal, detective. Empiece otra vez.
p Nadia: ¿Qué busca de verdad? = Saber por qué tomó los recuerdos. ~ Su zorro. ~ Una mesa.
p Nadia: ¿Y si recuerdo algo que no viví? = Si duele, es tuyo. ~ Es un error de fábrica. ~ Tome agua.
p Nadia: ¿Usted ha soñado con la lluvia? = Todas las noches. ~ No sueño. ~ Prefiero el sol.
`;
