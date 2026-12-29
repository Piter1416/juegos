const GUION=`
intro En la isla de los Tejedores, la música cambia las cosas.|El gran telar se deshizo y todos volaron como cisnes. Solo quedas tú, Noa, con una rueca.|Escucha las melodías, guárdalas en la bolsa y tócalas nota por nota.
heroe noa isla #6070a0:#c0c0d0:capucha+tunica "Noa"
fin Noa teje la última nota y el cielo se cierra.|Una bandada de cisnes blancos vuelve a casa.
sala isla alba luna@20 mar pasto:#507878 arbol:#c08040@80 "Isla de los Tejedores"
cosa nido 78 nido "Nido con huevos" [!abre] : Los huevos cantan muy bajito: una, tres, cuatro, dos.
cosa cisnes 40 joya:#ffffff "Pluma blanca" : Quedó de los tuyos.
salida 5 telar abertura "Carpa del telar"
salida 95 playa "Muelle"
sala telar papel:#404070 alfombra:#506098 "Carpa del telar"
cosa telar 60 maquina:#806050 "Gran telar" : Un hilo suelto dibuja: dos, dos, cuatro, uno.
cosa tinte 25 olla:#6060ff "Olla de tinte" : Tinte azul noche.
salida 5 isla "Isla"
sala playa dia mar arena palma@15 "Muelle"
cosa almeja 40 cofre:#c0b0a0 "Almeja gigante" [!almeja] : Está cerrada con fuerza.
cosa perla 40 joya:#ffffff "Perla" [almeja] : Redonda y tibia.
cosa bote 75 bote:#906030:#f0e8d0 "Barca" : La vela está rota.
salida 5 isla "Isla"
salida 92 cristal "Navegar" [vela] : Con la vela rota no llegas lejos.
sala cristal dia montes:#80c0b0 losas:#60b0a0 torre:#80d0c0@80 "Ciudad de cristal"
cosa maestra 45 persona:#40a090:#f0f0f0:tunica+corona "Maestra vidriera" : Guarda una esfera que muestra el futuro.
cosa esfera 65 cristal "Esfera" : Muestra un dragón dormido y una nota: cuatro, tres, dos, uno.
salida 5 playa bote "Barca"
salida 94 cueva "Montaña" [permiso] : La maestra aún no te da permiso.
sala cueva cueva roca "Cueva alta"
cosa dragon 55 dragon:#a04060 "Dragona" [!dormida] : No le gustan las visitas.
cosa rajo 60 portal "Grieta del cielo" [dormida] : Por aquí se escapa el mundo.
salida 5 cristal "Ciudad de cristal"
tengo abrir "Melodía de abrir" : Notas: 1 3 4 2. Izquierda, arriba, derecha, abajo.
tengo tejer "Melodía de tejer" : Notas: 2 2 4 1. Abajo, abajo, derecha, izquierda.
tengo dormir "Melodía de dormir" : Notas: 4 3 2 1. Derecha, arriba, abajo, izquierda.
tengo pluma "Pluma blanca" : Suave y ligera.
tengo perla "Perla" : La favorita de los vidrieros.
regla cisnes > +pluma : Te la guardas junto al corazón.
regla nido > +abrir : Aprendes la melodía de abrir: 1 3 4 2.
regla nido + abrir > ~1342 *abre : Los huevos se abren y salen cuatro cisnes pequeños.
regla telar > +tejer : Aprendes la melodía de tejer: 2 2 4 1.
regla tinte : El tinte te deja los dedos azules.
regla almeja + abrir > ~1342 *almeja : La almeja bosteza y se abre.
regla perla > +perla : Brilla en tu mano.
regla bote + tejer > ~2241 *vela : La vela se cose sola, hilo por hilo.
regla maestra + perla > *permiso -perla : Maestra: Una perla cantora. Sube, y mira la esfera antes.
regla maestra : Maestra: Nadie sube a la montaña sin un regalo del mar.
regla esfera > +dormir : Aprendes la melodía de dormir: 4 3 2 1.
regla dragon + dormir > ~4321 *dormida : La dragona cierra los ojos y ronca en do.
regla dragon : Te sopla tan fuerte que vuelves a la entrada.
regla rajo + tejer [pluma] > ~2241 *cielo fin : Con la pluma como aguja, coses el cielo.
regla rajo : Falta algo que sirva de aguja.
`;
