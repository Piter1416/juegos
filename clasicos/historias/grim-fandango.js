const GUION=`
intro En la Tierra de los Huesos, Severino Huesos vende boletos para el largo viaje final.|Los buenos merecen el tren rápido. Pero alguien se está robando esos boletos.
heroe severino oficina #283048:#f0f0e0::#f0f0e0 "Severino"
fin El tren sale puntual. Amparo saluda por la ventana.|Severino se quita el sombrero. Esta vez hay un asiento para él.
sala oficina papel:#604838 alfombra:#803828 ventana:#e09040@25 estante@88 "Agencia de Viajes"
cosa jefe 60 esqueleto:#a03030 "Jefe Ceniza" : Fuma sin pulmones.
cosa tubo 40 radio "Tubo de mensajes" [!tubo] : Los clientes buenos nunca te tocan a ti.
cosa globo 75 planta:#ff6080 "Globo del festival" : Con forma de paloma.
salida 5 calle puerta "Calle"
sala calle noche luna@70 ciudad:#402848 losas:#806070 flor:#ff9020@15 flor:#ff9020@22 "Calle del Festival"
cosa payaso 50 esqueleto:#40a0a0:#ff8020 "Payaso globero" : Infla globos y rencores.
cosa pan 80 mesa "Puesto de pan" : Pan de fiesta, recién horneado.
salida 94 oficina puerta "Agencia"
salida 5 garaje puerta "Garaje"
sala garaje ladrillo:#584040 tablas "Garaje"
cosa carburo 45 dragon:#e07030 "Demonio mecánico" : Se llama Carburo. Vive para los motores.
cosa coche 75 auto:#d0a020 "Carroza" [coche] : Bajo, largo y ruidoso.
salida 95 calle "Calle"
salida 5 bosque "Bosque petrificado" [coche] : A pie, ni muerto.
sala bosque niebla bosque:#504858 roca:#605868 "Bosque petrificado"
cosa amparo 60 esqueleto:#f0f0f0:#c04060 "Amparo" [!amparo] : Merecía el tren rápido y la mandaron a pie.
cosa castor 30 perro:#ff6020 "Castor de fuego" [!castor] : Hecho de huesos y mal genio.
salida 95 garaje auto:#d0a020 "Garaje"
salida 5 puerto auto:#d0a020 "Puerto" [castor,amparo] : Aún queda algo por hacer aquí.
sala puerto noche mar tablas farola@20 barco@80 "Puerto Perla"
cosa rival 50 esqueleto:#707078:#303030 "Fermín Gris" : El vendedor estrella. Su maletín pesa demasiado.
cosa maletin 62 caja:#604030 "Maletín" [distraido] : Hay algo dorado adentro.
salida 95 bosque auto:#d0a020 "Bosque"
salida 5 estacion tren "Estación" [boletos] : Sin boletos no abren.
sala estacion alba montes losas:#a09080 tren:#d0a030@60 "Estación Final"
cosa guarda 35 esqueleto:#205030:#205030 "Guardián de la puerta" : Pide boletos auténticos.
salida 95 puerto "Puerto"
tengo globo "Globo paloma" : Lleno de aire de fiesta.
tengo pan "Pan de fiesta" : Con azúcar.
tengo orden "Orden firmada" : Ceniza firma sin leer.
tengo extintor "Extintor" : Estaba bajo el asiento.
tengo boletos "Boletos dorados" : Vibran solos.
regla globo > +globo : Paloma de goma.
regla tubo + globo > *tubo -globo : Tapas el tubo. Los mensajes buenos saltan a tu escritorio: ¡Amparo, clienta ejemplar!
regla tubo : Todos los clientes santos van para Fermín. Sospechoso.
regla jefe [tubo] > +orden : Ceniza firma sin mirar: vale por un coche de la empresa.
regla jefe : Ceniza: ¡Vende o barre, Huesos!
regla payaso : Payaso: Los globos no crecen en los árboles, amigo.
regla pan > +pan : Todavía tibio.
regla carburo + orden [!coche] > *coche -orden +extintor : Carburo: ¡Por fin! Le puse motor de avión. Y un extintor, por si acaso.
regla carburo : Carburo: Necesito una orden firmada para tocar los coches.
regla coche : Ruge aunque esté apagado.
regla castor + extintor > *castor -extintor : ¡Fsssh! El castor queda en huesitos fríos.
regla castor : ¡Quema! Hay que apagarlo primero.
regla amparo + pan > *amparo -pan : Amparo: Qué amable. Vi a Fermín cambiar mi boleto. Está en el puerto.
regla amparo : Amparo: Llevo cuatro días caminando y sin comer.
regla rival > %labia *distraido : Fermín se ajusta la corbata y olvida el maletín.
regla maletin > +boletos : ¡Decenas de boletos robados!
regla guarda + boletos > -boletos *tren fin : Guardián: Auténticos. Y son muchos. Todos a bordo.
regla guarda : Guardián: Sin boleto no hay viaje.
duelo labia 2 : Fermín: Vuelve a tu escritorio, Huesos.
p Soy el mejor vendedor del más allá. = Y el único que nunca suda. ~ Yo soy mejor. ~ Vende menos.
p ¿Te gusta mi traje? = Se te ve muy... serio. ¿Y la mancha? ~ No. ~ Es gris.
p Nunca pierdo un cliente. = Solo sus boletos. ~ Yo sí. ~ Qué suerte.
`;
