const GUION=`
intro Bruno Asfalto lidera a Los Coyotes. Las motos buenas ya casi no se fabrican.|Alguien saboteó la fábrica del viejo Don Torque y culpó a la banda. Bruno despierta en un basurero, sin moto.
heroe bruno basural #202028:#301810:barba "Bruno"
fin La fábrica sigue haciendo motos. Mara la dirige.|Bruno arranca, sonríe apenas y se pierde en la carretera.
sala basural tarde dunas:#805038 tierra barril@10 "Basurero"
cosa tapa 35 caja:#606068 "Contenedor" : Todavía te duele la cabeza.
cosa moto 65 moto "Tu moto" [!moto] : Le falta la horquilla y gasolina.
cosa perro 82 perro:#403028 "Perro del basurero" [!perro] : Cuida un montón de piezas.
cosa horquilla 90 herramienta "Horquilla" [perro] : Doblada, pero sirve.
salida 5 bar "Bar La Bujía"
salida 65 ruta moto "Subir a la moto" [moto] : Así no arranca.
sala bar madera:#583828 tablas neon:#ff6020@75 lampara@30 "Bar La Bujía"
cosa cantinero 60 persona:#a08060:#c0c0c0:barba "Cantinero" : Sabe quién te golpeó y no lo dice gratis.
cosa barra 62 barra "Barra" : Un pedazo de carne asada sin dueño.
cosa manguera 88 cuerda "Manguera" : Para pasar gasolina.
salida 5 basural puerta "Basurero"
salida 25 surtidor puerta "Patio trasero"
sala surtidor noche tierra farola@80 "Patio trasero"
cosa tanque 45 barril:#c03030 "Tanque de gasolina" : Lleno hasta arriba.
salida 5 bar puerta "Bar"
sala ruta tarde montes:#604048 asfalto sol@50 "Vieja carretera 9"
cosa rival 60 moto:#40a040 "Los Halcones" [!rival] : Una banda rival te cierra el paso con cadenas.
salida 5 basural moto "Basurero"
salida 94 fabrica moto "Fábrica" [rival] : Los Halcones no te dejan pasar.
sala fabrica metal:#605858 piso maquina@15 "Fábrica Torque"
cosa mara 45 persona:#a04030:#c06020:largo "Mara" : Mecánica. Sospecha del socio, Ricardo Peluca.
cosa foto 65 cuadro "Marco vacío" : Mara busca la foto que prueba todo.
cosa caja 85 caja "Caja fuerte" [!caja] : La fecha en que nació la fábrica es la clave.
salida 5 ruta moto "Carretera"
salida 94 junta puerta "Sala de accionistas" [foto] : Sin pruebas nadie te escuchará.
sala junta pared:#705848 alfombra:#304060 cuadro@20 cuadro@80 "Sala de accionistas"
cosa peluca 60 persona:#506070:#e0c060:lentes "Ricardo Peluca" : Peluca: ¡Desde hoy fabricaremos carritos de compras!
salida 5 fabrica puerta "Fábrica"
tengo carne "Carne asada" : Gigante.
tengo manguera "Manguera" : Dos metros.
tengo gasolina "Bidón de gasolina" : Olor a libertad.
tengo horquilla "Horquilla" : Enderezada a golpes.
tengo foto "Foto del sabotaje" : Se ve a Peluca con una llave inglesa.
regla tapa : Lo pateas. Sigue ahí.
regla barra > +carne : La envuelves en una servilleta.
regla cantinero > *pista : Cantinero: Fue la gente de Peluca. Mara te espera en la fábrica. Se fundó en 1947.
regla manguera > +manguera : Nadie la usaba.
regla perro + carne > *perro -carne : El perro se va con su cena.
regla perro : Grrr. Él llegó primero.
regla horquilla > +horquilla : Un par de golpes y queda recta.
regla tanque + manguera > +gasolina -manguera : Glu, glu, glu. Bidón lleno.
regla tanque : ¿Con qué la sacas?
regla moto + horquilla > *arreglada -horquilla : Encaja. Ahora falta gasolina.
regla moto + gasolina [arreglada] > *moto -gasolina : ¡Brrruuum! Música.
regla moto + gasolina : Primero la horquilla.
regla moto : Horquilla y gasolina. Nada más.
regla rival > =left,5,right,5,up *rival : Esquivas la cadena, dos empujones y salen de la ruta.
regla mara > *mara : Mara: La foto está en la caja fuerte. La clave es el año en que papá abrió la fábrica.
regla caja [mara,pista] > ?1947 *caja +foto : ¡Clac! La foto del sabotaje.
regla caja : Cuatro números. Alguien en el bar sabe la historia.
regla foto : Aquí iba una foto importante.
regla peluca + foto > -foto *preso fin : Proyectas la foto en la pared. Los accionistas se levantan... contra él.
regla peluca : Peluca: ¡Saquen a este motociclista!
`;
