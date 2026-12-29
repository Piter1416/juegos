const GUION=`
intro El faro lleva cien años apagado. Hoy bajó la marea y se ve la puerta.|Debajo del faro hay una ciudad que nadie recuerda. Su última luz se guardó en cuatro piezas.
heroe yo oeste #808080:#404040: "Tú"
fin La lente gira y el faro alumbra el mar entero.|Lejos, otra luz responde.
sala oeste "Playa del faro" : El faro cerrado, algas y silencio. La puerta tiene cadenas.
cosa buzon 40 caja:#4060a0 "Bote volcado" : Azul, con el fondo roto.
salida 10 atras "Rodear el faro"
salida 90 bosque "Subir al acantilado"
sala bosque "Acantilado" : Viento y gaviotas. Un pino solo se inclina sobre el mar.
cosa arbol 50 arbol "Pino torcido" : Algo brilla entre sus ramas.
salida 10 oeste "Volver a la playa"
sala atras "Detrás del faro" : Un ventanuco a la altura del pecho.
cosa ventana 50 ventana "Ventanuco" [!ventana] : Oxidado, pero cede un poco.
salida 10 oeste "Ir a la playa"
salida 90 cocina "Entrar por el ventanuco" [ventana] : No pasas por esa rendija.
sala cocina "Cuarto del farero" : Una hamaca, polvo y un calendario viejo.
cosa saco 30 bolsa "Bolsa de pescado" : Seco y muy salado.
cosa botella 60 botella:#80c0f0 "Bidón de agua" : Lleno de agua dulce.
salida 10 atras "Salir por el ventanuco"
salida 90 sala "Oeste: torre"
sala sala "Pie de la torre" : La escalera sube hasta la lente. En el piso hay redes amontonadas.
cosa farol 20 farol "Farol" : De pescador, con aceite.
cosa espada 40 herramienta "Remo" : De madera dura.
cosa alfombra 60 papel "Redes" [!alfombra] : Tapan algo redondo en el piso.
cosa vitrina 80 cofre "Lente del faro" : Le faltan cuatro piezas.
salida 10 cocina "Este: cuarto"
salida 90 sotano "Abajo: trampilla" [alfombra,luz] : Abajo no se ve nada. Falta una luz.
sala sotano "Muelle hundido" : Agua negra y casas talladas en la roca. Un paso al norte y otro al este.
cosa trol 50 persona:#507040:#304020:barba:#80a060 "Guardián de sal" [!trol] : Una estatua que se mueve.
salida 10 sala "Arriba: torre"
salida 50 represa "Norte: bombas" [trol] : El guardián no te deja.
salida 90 laberinto "Este: mercado" [trol] : El guardián no te deja.
sala laberinto "Mercado inundado" : Puestos de piedra, todos iguales. Alguien se quedó aquí.
cosa huesos 40 esqueleto "Buzo antiguo" : Solo queda el traje.
cosa monedas 60 joya:#ffd040 "Pieza ámbar" : Una pieza de la lente.
salida 10 sotano "Oeste: muelle"
salida 90 ciclope "Arriba: patio"
sala ciclope "Patio de la foca" : Un patio redondo con una escalera al fondo.
cosa ciclope 50 persona:#a06040:#402010::#c08050 "Foca gigante" [!ciclope] : Ocupa todo el paso. Tiene hambre.
salida 10 laberinto "Abajo: mercado"
salida 90 tesoro "Escalera: torre pequeña" [ciclope] : La foca tapa la escalera.
sala tesoro "Torre pequeña" : Un nido de cosas brillantes que trajo el mar.
cosa caliz 50 copa "Pieza de plata" : Una pieza de la lente.
salida 10 ciclope "Bajar"
sala represa "Sala de bombas" : Tubos enormes. Al norte todo está bajo el agua.
cosa tablero 40 maquina "Bomba de agua" [!agua] : Su rueda está trabada.
cosa llavei 60 herramienta "Palanca" : De hierro. Encaja en una rueda.
salida 10 sotano "Sur: muelle"
salida 90 embalse "Norte: plaza" [agua] : El agua lo cubre todo.
sala embalse "Plaza seca" : Barro, estrellas de mar y un arcón.
cosa baul 50 cofre "Arcón" : Trae una pieza de la lente.
salida 10 represa "Sur: bombas"
tengo folleto "Nota del farero" : Dice: cuatro piezas, una sola luz.
tengo huevo "Pieza verde" : Estaba en un nido de gaviota.
tengo saco "Pescado seco" : A una foca le encantaría.
tengo botella "Bidón de agua" : Fresca.
tengo farol "Farol" : Encendido.
tengo espada "Remo" : Sirve para apartar cosas.
tengo monedas "Pieza ámbar" : De la lente.
tengo caliz "Pieza de plata" : De la lente.
tengo llavei "Palanca" : Pesa bastante.
tengo baul "Pieza azul" : De la lente.
regla buzon > +folleto : Debajo hay una nota del farero. Habla de cuatro piezas de vidrio.
regla arbol > +huevo : Trepas. En un nido de gaviota hay un vidrio verde.
regla ventana > *ventana : Empujas con fuerza y el ventanuco se abre.
regla saco > +saco : Huele a mar, y mucho.
regla botella > +botella : Tomada.
regla farol > +farol *luz : El farol se enciende.
regla espada > +espada : Todavía aguanta un golpe.
regla alfombra > *alfombra : Corres las redes: ¡una trampilla!
regla trol + espada > =left,5,right,5 *trol : Le das con el remo y se deshace en granos de sal.
regla trol : Con las manos vacías no lo mueves.
regla huesos : Mejor dejarlo tranquilo.
regla monedas > +monedas : Un vidrio color miel.
regla ciclope + saco > *come -saco : La foca se come el pescado salado. ¡Ahora tiene sed!
regla ciclope + botella [come] > *ciclope -botella : Bebe, bosteza y se echa a un lado.
regla ciclope + botella : Primero quiere comer.
regla ciclope : Te mira y no se mueve.
regla caliz > +caliz : Refleja hasta la luz más débil.
regla llavei > +llavei : Tomada.
regla tablero + llavei > *agua : La rueda gira. La bomba tose y el agua empieza a bajar.
regla tablero : Con la mano no se mueve.
regla baul > +baul : Lo abres: un vidrio azul, intacto.
regla vitrina [huevo,monedas,caliz,baul] > *todo fin : Encajas las cuatro piezas en la lente.
regla vitrina : Faltan piezas. Son cuatro: verde, ámbar, plata y azul.
`;
