const GUION=`
intro Isla Garrapata, de noche. Un joven flaco baja del bote con un sueño: ser pirata.|Se llama Gaspar Tornillo y no tiene barco, ni espada, ni idea.
heroe gaspar muelle #f0f0f0:#e0c070:largo "Gaspar"
fin El fantasma se deshace en burbujas de limonada.|Gaspar ya es pirata. Todavía no tiene idea, pero tiene barco.
sala muelle noche luna@75 estrellas mar tablas barril@88 "Muelle"
cosa vigia 35 persona:#604020:#c0c0c0:barba+sombrero "Vigía" : Ve poco y opina mucho.
cosa pez 72 bolsa:#6090c0 "Pescado" [!gaviota] : Una gaviota lo cuida.
salida 5 taberna puerta "Taberna"
salida 94 bosque "Sendero"
salida 55 barco barco "Barco prestado" [tripu] : Sin tripulación no se navega.
sala taberna madera:#604030 tablas lampara@30 lampara@70 "Taberna El Loro Mudo"
cosa jefes 60 persona:#a02030:#201010:barba+sombrero "Capitanes" : Tres capitanes y una jarra enorme.
cosa mesa 62 barra "Mesa" : Tiene marcas de cuchillo y de queso.
cosa jarra 85 copa:#a08050 "Jarra" : Vacía. Casi.
salida 5 muelle puerta "Muelle"
sala bosque noche bosque:#183828 pasto:#205030 arbol@15 "Claro de la maestra"
cosa maestra 55 persona:#3060a0:#301810:largo "Maestra de insultos" [!espada] : Pelea más con la lengua que con la espada.
cosa planta 82 flor:#ffe040 "Flor de limón" : Huele a limonada fuerte.
salida 5 muelle "Muelle"
sala barco noche mar tablas "Cubierta"
cosa mono 25 mono "Mono" : Señala una olla y se frota la panza.
cosa olla 50 olla "Olla del barco" : Todo lo que entra sale distinto.
salida 5 muelle "Muelle"
salida 94 isla "Isla del Mono Sordo" [viento] : No hay viento. Habrá que inventar algo.
sala isla noche selva arena palma@12 "Isla del Mono Sordo"
cosa fantasma 60 fantasma "Capitán Pálido" : Fantasma: ¡Tiembla, aprendiz de camarero!
salida 5 barco "Barco"
tengo pescado "Pescado" : Fresco no está.
tengo espada "Título de espada" : Certifica que insultas bien.
tengo limon "Flor de limón" : Muy ácida.
tengo jarra "Jarra" : Aguanta casi todo.
tengo elixir "Limonada bruja" : Burbujea y brilla.
regla vigia : Vigía: ¿Pirata tú? Habla con los capitanes.
regla jefes [espada,pescado] > *tripu -pescado : Capitanes: Sabe pelear y trae la cena. ¡Tienes tripulación!
regla jefes > *prueba : Capitanes: Dos pruebas: gana un duelo a la Maestra del bosque y tráenos la cena.
regla jarra > +jarra : Nadie mira. Ya es tuya.
regla maestra [prueba] > %insultos *duelo +espada : Maestra: ¡Me dejaste sin palabras! Te doy el título.
regla maestra : Maestra: No peleo con cualquiera. Que te manden los capitanes.
regla pez [duelo] > *gaviota +pescado : Le gritas un insulto nuevo a la gaviota. Se va ofendida.
regla pez : La gaviota te picotea la mano. Falta autoridad.
regla planta > +limon : La arrancas con cuidado.
regla mono > *viento : El mono sopla un cuerno viejo y el viento despierta.
regla olla + limon [jarra] > +elixir -limon -jarra : Hierve, salta y llena la jarra: limonada bruja.
regla olla + limon : Falta algo donde servirlo.
regla olla : Está vacía. Pide algo ácido.
regla fantasma + elixir > -elixir *gana fin : ¡Splash! Fantasma: ¡Está... muy... ácida...!
regla fantasma : Fantasma: ¡Nada de este mundo me toca!
duelo insultos 3 : Maestra: Flojo. Practica y vuelve.
p Peleas como un granjero dormido. = Y tú roncas mientras ganas. ~ ¡Tú más! ~ Me gustan las granjas.
p Mi espada es famosa en todo el mar. = Sí, por oxidada. ~ La mía es de madera. ~ ¿Cuál espada?
p Hueles peor que mi bota izquierda. = Por eso hueles con la derecha. ~ Gracias. ~ Hoy me bañé.
p He domado fieras más listas que tú. = Seguro te enseñaron a hablar. ~ ¿Qué fieras? ~ Miau.
p Nadie me ha visto perder. = Es que cierran los ojos de pena. ~ Qué bien. ~ Yo tampoco.
`;
