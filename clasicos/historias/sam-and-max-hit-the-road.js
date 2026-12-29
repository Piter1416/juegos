const GUION=`
intro Rufo, un sabueso con corbata, y Pip, un conejo sin modales, resuelven casos raros.|Hoy desapareció el Yeti cantante del Circo Pérez. La pista: pelo, purpurina y una carretera larguísima.
heroe rufo oficina #5060a0:#a07040:sombrero:#b08050 "Rufo y Pip"
fin El Yeti canta en el bosque para quien quiera oírlo.|Pip: ¿Y nuestro pago? Rufo: Un disco autografiado. Pip: Lo mastico.
sala oficina pared:#707850 tablas ventana@20 "Oficina"
cosa pip 38 gato:#f0f0f0 "Pip" : Conejo, blanco, peligroso.
cosa telefono 60 mesa "Teléfono" : Suena. Pip quiere contestar a mordidas.
cosa ratonera 80 agujero "Hueco de ratones" : Guardan el dinero de la oficina.
salida 95 circo puerta "Calle y auto" [caso] : Todavía no hay caso.
sala circo dia nubes pasto casa:#e04040:#ffe060@30 cartel@12 "Circo Pérez"
cosa dueño 55 persona:#c02040:#101010:sombrero+barba "Dueño del circo" : Llora con un ojo y cuenta billetes con el otro.
cosa jaula 80 reja "Jaula vacía" : Barrotes doblados desde adentro.
cosa pelo 88 bolsa:#c0a080 "Mechón de pelo" : Largo, castaño y con purpurina.
salida 5 oficina auto:#404048 "Oficina"
salida 95 ovillo auto:#404048 "Carretera" [pelo] : Sin una pista no sabrías a dónde manejar.
sala ovillo tarde dunas tierra cacto@10 "El Ovillo Más Grande"
cosa ovillo 60 roca:#e08050 "Ovillo gigante" : Mide como dos casas. Alguien tiró del hilo.
cosa guia 35 persona:#40a080:#d08030:gorra "Guía" : Recita datos que nadie pidió.
cosa iman 85 herramienta "Pinza larguísima" : Sirve para agarrar cosas lejanas.
salida 5 circo auto:#404048 "Circo"
salida 94 karaoke auto:#404048 "Seguir el hilo" [hilo] : ¿A dónde? Falta una dirección.
sala karaoke pared:#302058 losas neon@20 neon:#40ffe0@80 "Karaoke El Alce"
cosa cantinero 40 persona:#a06030:#201008:barba "Cantinero" : Dice que un cliente muy peludo salió por atrás.
cosa microfono 60 radio "Micrófono" : El premio es un gorro con estrellas.
salida 5 ovillo auto:#404048 "El Ovillo"
salida 94 bosque puerta "Puerta trasera" [gorro] : Solo pasan los ganadores del karaoke.
sala bosque noche luna@30 bosque pasto:#285038 fuego@30 "Bosque de los Yetis"
cosa yeti 62 persona:#a08060:#a08060:largo:#a08060 "Yeti cantante" : No lo robaron. Se fue a cantar con los suyos.
salida 5 karaoke "Karaoke"
tengo dinero "Billetes roídos" : Los ratones cobran interés.
tengo pelo "Mechón brillante" : Purpurina de escenario.
tengo iman "Pinza larguísima" : Tres metros de pinza.
tengo gorro "Gorro de estrella" : Talla Yeti.
regla telefono > *caso : Comisionado: ¡Robaron un Yeti! Vayan al Circo Pérez.
regla pip : Pip: ¿Puedo morder algo? Rufo: Todavía no.
regla ratonera > +dinero : Metes la mano. Los ratones dejan un recibo.
regla dueño : Dueño: ¡Mi estrella! ¡Mi negocio! En ese orden.
regla jaula : Doblada desde adentro. Nadie lo robó: ¡se fue!
regla pelo > +pelo : Pip lo huele: champú de coco.
regla guia + dinero > *hilo2 -dinero : Guía: ¿Propina? Bueno, un peludo ató algo arriba del ovillo.
regla guia : Guía: Este ovillo tiene mil millones de vueltas. Propinas, gracias.
regla iman > +iman : Rufo la prueba con el sombrero de Pip.
regla ovillo + iman [hilo2] > *hilo : La pinza baja una tarjeta: Karaoke El Alce, noches de estrella.
regla ovillo : Es enorme. Habría que alcanzar la punta y saber dónde mirar.
regla cantinero : Cantinero: Gana el karaoke y te abro la puerta de atrás.
regla microfono > =up,down,left,right,5 +gorro : Pip canta horrible, pero con ganas. ¡Primer premio!
regla yeti + gorro > *yeti : Yeti: ¡Mi gorro! Me fui porque nadie me escuchaba.
regla yeti [yeti] > %trato *paz fin : Yeti: Me quedo aquí. Digan que estoy feliz.
regla yeti : Yeti: Shhh, estoy componiendo.
duelo trato 2 : Yeti: No me entienden. Snif.
p ¿Debo volver a la jaula? = Una estrella no vive entre rejas. ~ Es una jaula linda. ~ Hay rebaja.
p ¿Y si nadie viene a oírme? = Vendrá quien de verdad quiera. ~ Entonces cobra más. ~ Pip aplaude mordiendo.
p ¿Qué les digo a mis fans? = Canta más fuerte y te encontrarán. ~ Nada, que sufran. ~ Que compren gorros.
`;
