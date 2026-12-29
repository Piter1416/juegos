const GUION=`
intro Gaspar Tornillo le regaló a Lía un anillo precioso. Y maldito.|Ahora Lía es una estatua de caramelo. Hay que hallar un anillo bueno antes de que llegue el calor.
heroe gaspar playa #3060c0:#f0d060:largo "Gaspar"
fin El caramelo se derrite y Lía estornuda.|Lía: ¿Me perdí algo? Gaspar: Casi nada.
sala playa dia sol@80 mar arena palma@10 "Playa Melaza"
cosa lia 35 estatua:#f0a040 "Lía de caramelo" : Dura, dorada y muy enojada.
cosa coco 85 huevo:#805030 "Coco" : Suena a hueco.
salida 5 pueblo "Pueblo"
sala pueblo dia montes casa@20 casa:#e0a0a0@75 pasto "Pueblo Almíbar"
cosa barbero 48 persona:#f0f0f0:#a04020:barba "Barberos piratas" : Cantan todo lo que dicen.
cosa tijera 62 herramienta "Tijeras" [canto] : Cortan pelo y también lianas.
salida 95 playa "Playa"
salida 20 teatro puerta "Teatro"
salida 5 pantano "Pantano" [tijera] : Las lianas cierran el paso.
sala teatro pared:#602030 tablas cortina@10 cortina@90 lampara@50 "Teatro"
cosa actor 55 persona:#803080:#f0e080:capa "Actor famoso" [!actor] : Repite la misma frase desde hace una hora.
cosa anillo0 75 copa:#ffd040 "Utilería" : Todo es de cartón pintado.
cosa mapa 60 mapa "Cartel viejo" [actor] : Detrás hay un mapa a Isla Sangría.
salida 5 pueblo puerta "Pueblo"
sala pantano niebla bosque:#304830 tierra:#506040 "Pantano"
cosa bruja 45 persona:#503080:#c0c0c0:tunica+largo "Adivina" : Sus cartas siempre dicen lo mismo: apúrate.
cosa bote 78 bote:#705030 "Bote hundido" [!bote] : Tiene un agujero redondo.
salida 95 pueblo "Pueblo"
salida 80 isla bote:#705030:#f0e0c0 "Isla Sangría" [bote,mapa] : Falta un mapa para saber a dónde remar.
sala isla noche luna@70 pasto:#304838 tumba@15 tumba@30 "Isla Sangría"
cosa abuela 50 fantasma:#f0c0e0 "Novia fantasma" [!abuela] : Espera a su novio desde hace cien años.
cosa anillo 65 joya "Anillo bueno" [abuela] : Este no trae maldición. Trae paz.
salida 5 pantano bote "Pantano"
tengo coco "Coco" : Del tamaño justo.
tengo tijera "Tijeras" : Filosas.
tengo mapa "Mapa" : Lleva a Isla Sangría.
tengo carta "Carta de amor" : De un novio que se perdió en el mar.
tengo anillo "Anillo bueno" : Tibio.
regla coco > +coco : Lo sacudes: chac, chac.
regla barbero > %rima *canto : Barberos: ¡Rima perfecta! Usa lo que quieras.
regla tijera > +tijera : Clic, clic.
regla actor > *actor : Le soplas la frase que olvidó. Actor: ¡Era esa! Se va feliz.
regla anillo0 : Cartón. Y además pica.
regla mapa > +mapa : Lo despegas sin romperlo.
regla bruja > +carta : Adivina: Esta carta llegó cien años tarde. Entrégala tú.
regla bote + coco > *bote -coco : El coco tapa el agujero como un corcho.
regla bote : Hace agua. Algo redondo lo taparía.
regla abuela + carta > *abuela -carta : Novia: Entonces sí me quería... Toma su anillo y sé feliz.
regla abuela : Novia: ¿Eres tú, Ernesto? No, eres más bajo.
regla anillo > +anillo : Brilla sin trampas.
regla lia + anillo > *final fin : Se lo pones con muchísimo cuidado...
regla lia : No te oye. Por suerte, porque pediste perdón fatal.
duelo rima 2 : Barberos: ¡Desafinas! Otra vez.
p En el mar no hay quien me gane... = porque remo aunque no haya pan. ~ porque tengo un gran refrán, Ane. ~ y me gusta la ventana.
p Con mi barba y mi canción... = hago temblar al tiburón. ~ me compro un sombrero. ~ salgo a pescar.
p Si la ola viene brava... = me la peino con la lava. ~ yo me voy corriendo. ~ uso un paraguas.
`;
