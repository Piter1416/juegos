const GUION=`
intro Gaspar Tornillo tiene barco, barba y una historia que ya nadie quiere oír.|Busca un tesoro partido en cuatro: el mapa del Gran Quizás. Pero el Capitán Pálido volvió... con cuerpo.
heroe gaspar pueblo #3050a0:#e0c070:barba+largo "Gaspar"
fin Dentro del cofre hay un boleto: Vale por otra aventura.|Gaspar suspira, y se ríe. Eso era el Gran Quizás.
sala pueblo noche luna@20 agua puente@50 casa@85 "Pueblo flotante"
cosa matón 45 persona:#803020:#201008:barba "Matón Bruno" [!bruno] : Cobra por cruzar, por mirar y por respirar.
cosa cubo 25 olla:#806040 "Balde de barro" : Barro de pantano, del bueno.
salida 5 vudu abertura "Casa de vudú"
salida 80 biblioteca puerta "Biblioteca" [bruno] : Bruno no te deja pasar.
salida 95 fiesta "Isla de la fiesta" [libro] : Sin saber dónde buscar, mejor no zarpar.
sala vudu papel:#304830 tablas estante@15 antorcha@85 "Casa de vudú"
cosa dama 55 persona:#602080:#101010:tunica+largo:#805030 "Dama del humo" : Sabe lo que vas a preguntar.
cosa munieco 32 mascara "Muñeco en blanco" : Sirve para una sola persona.
salida 95 pueblo "Pueblo"
sala biblioteca madera:#705038 alfombra:#305080 estante@12 estante@30 estante@88 "Biblioteca"
cosa señora 60 persona:#507050:#c0c0c0:lentes+falda "Bibliotecaria" : Shhh.
cosa ficha 75 mesa "Fichero" : Mapas, naufragios, recetas, quizás...
salida 5 pueblo puerta "Pueblo"
sala fiesta tarde mar arena palma@15 antorcha@40 "Isla de la fiesta"
cosa gobernadora 60 persona:#e06080:#d08040:falda+largo "Gobernadora Lía" : Organiza la fiesta. Tiene un cuadro raro.
cosa perro 30 perro "Perro guardián" [!perro] : Cuida la puerta trasera.
cosa hueso 85 rama "Hueso de goma" : Suena al pisarlo.
cosa mapa 45 mapa "Cuadro con mapa" [perro] : ¡Es el mapa entero, pintado al revés!
salida 5 pueblo bote "Pueblo"
salida 94 tunel "Isla del Gran Quizás" [mapa] : Necesitas el mapa.
sala tunel cueva roca "Túneles"
cosa palido 60 esqueleto:#304060:#101010 "Capitán Pálido" [!palido] : Ahora tiene cuerpo, y mal humor.
cosa cofre 82 cofre "Gran Quizás" [palido] : El cofre más buscado del mar.
cosa huella 40 papel "Sombrero caído" [golpe] : Es del capitán.
salida 5 fiesta "Salir"
tengo barro "Balde de barro" : Pesado y frío.
tengo muneco "Muñeco en blanco" : Le falta algo del enemigo.
tengo libro "Libro de naufragios" : El mapa cuelga en casa de la gobernadora.
tengo hueso "Hueso de goma" : Ñic, ñic.
tengo mapa "Mapa" : Al revés se lee mejor.
tengo pelo "Sombrero del capitán" : Tiene un pelo pegado.
tengo hechizo "Muñeco del capitán" : Se parece bastante.
regla cubo > +barro : Lo cargas con esfuerzo.
regla matón + barro > *bruno -barro : El balde sobre la puerta... ¡plof! Bruno se va a bañar por primera vez.
regla matón : Bruno: Cruzar cuesta todo lo que tienes.
regla dama > +muneco : Dama: Llévalo. Cuando tengas algo suyo, únelo y verás.
regla munieco : Pregúntale a ella primero.
regla señora : Bibliotecaria: Silencio. El fichero está allí.
regla ficha > +libro : Buscas en la letra Q: Quizás, Gran. ¡Aquí está!
regla hueso > +hueso : Ñic.
regla perro + hueso > *perro -hueso : El perro olvida su trabajo.
regla perro : Gruñe. Es muy profesional.
regla gobernadora : Lía: Baila, come, pero no toques mis cuadros. Bueno, uno.
regla mapa > +mapa : Lo descuelgas con mucho respeto.
regla palido > =left,down,right *golpe : Esquivas tres mandobles y le vuelas el sombrero.
regla huella > +pelo : Hay un pelo dentro. Perfecto.
regla muneco + pelo > +hechizo -muneco -pelo : Ahora el muñeco cojea como él.
regla palido + hechizo > *palido -hechizo : Le haces cosquillas al muñeco. El capitán huye riendo.
regla cofre > *tesoro fin : Levantas la tapa muy despacio...
`;
