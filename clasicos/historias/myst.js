const GUION=`
intro Tocaste un dibujo en un libro... y la biblioteca desapareció.|Ahora hay una isla en silencio, máquinas dormidas y un libro con páginas arrancadas.
heroe yo muelle #808080:#404040: "Tú"
fin Pones la última página. Una voz cansada dice: gracias.|El dibujo del libro muestra tu casa. Lo tocas.
sala muelle alba mar tablas isla@75 "Muelle"
cosa engranaje 30 rueda "Engranaje de piedra" : Gira, pero no mueve nada todavía.
cosa nota 55 papel "Nota mojada" : Cuenta las torres, luego las estrellas, luego las olas.
salida 92 colina "Colina"
sala colina dia nubes montes:#507080 pasto torre@20 torre:#8090a0@40 torre@60 "Colina de las tres torres"
cosa torres 40 joya:#ffffff "Las torres" : Hay tres torres.
salida 5 muelle "Muelle"
salida 78 biblioteca casa "Biblioteca"
salida 95 domo "Observatorio"
sala biblioteca madera:#604830 alfombra:#304870 estante@15 estante@32 "Biblioteca"
cosa libroA 55 libro:#3050a0 "Libro azul" : Le faltan páginas. Alguien habla muy bajo.
cosa cuadro 70 cuadro "Cuadro de olas" : Un mar con cinco olas.
cosa chimenea 88 chimenea "Chimenea" : Detrás se oye un hueco.
salida 5 colina "Colina"
sala domo espacio estrellas losas:#405070 columna@10 columna@90 "Observatorio"
cosa telescopio 35 maquina:#a08040 "Telescopio" : Enfoca una constelación de siete estrellas.
cosa puerta 65 porton "Puerta redonda" [!puerta] : Un teclado con tres números.
salida 5 colina "Colina"
salida 82 maquinas abertura "Sala de máquinas" [puerta] : Está cerrada con clave.
sala maquinas metal:#486060 piso tubo@15 "Sala de máquinas"
cosa valvula 35 palanca "Palanca del agua" [!agua] : Baja y pesada.
cosa organo 62 maquina:#806050 "Órgano de vapor" : Tiene cuatro teclas de colores.
cosa pagina1 85 papel "Página azul" [organo] : ¡Una de las páginas perdidas!
salida 5 domo "Observatorio"
tengo pagina1 "Página azul" : Tiene letras que se mueven.
tengo pagina2 "Página quemada" : Olía a humo. Estaba en la chimenea.
regla nota > *nota : Torres, estrellas, olas. En ese orden.
regla torres > *torres : Una, dos, tres torres.
regla telescopio > *estrellas : Siete estrellas en forma de barco.
regla cuadro > *olas : Cinco olas pintadas.
regla puerta [torres,estrellas,olas] > ?375 *puerta : La puerta rueda con un suspiro.
regla puerta : Pide tres números. Una nota en el muelle hablaba de contar.
regla valvula > *agua : El agua corre por los tubos. En el muelle, el engranaje empieza a girar.
regla engranaje [agua] > *melodia : Al girar canta: izquierda, derecha, arriba, abajo. (1 4 3 2)
regla engranaje : Le falta fuerza de agua.
regla organo [melodia] > ~1432 *organo : El órgano resopla y suelta una página azul.
regla organo : Podrías tocar algo, pero ¿qué melodía?
regla pagina1 > +pagina1 : La guardas con cuidado.
regla chimenea [agua] > +pagina2 : El agua apagó el fuego. Atrás había una página.
regla chimenea : El fuego no deja ver el fondo. Si hubiera agua...
regla libroA + pagina1 > *p1 -pagina1 : El libro se aclara. Falta una más.
regla libroA + pagina2 > *p2 -pagina2 : La voz del libro se oye mejor.
regla libroA [p1,p2] > *fin fin : El libro está completo.
regla libroA : Voz: Me faltan dos páginas... búscalas...
`;
