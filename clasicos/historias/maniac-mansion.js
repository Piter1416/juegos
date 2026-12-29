const GUION=`
intro El profesor Fosco robó el telescopio del colegio y se encerró en su mansión.|Berta, Nilo y Pola entran de noche a recuperarlo. Cada uno sabe hacer algo distinto.
heroe berta jardin #d04040:#603010:largo "Berta"
heroe nilo jardin #40a060:#201810:lentes "Nilo"
heroe pola jardin #e0a030:#e8d070:falda "Pola"
fin El meteorito parlante se va a hacer su propio programa de radio.|El telescopio vuelve al colegio. Y nadie llegó tarde a clase.
sala jardin noche luna@80 bosque:#102838 pasto:#285838 mansion@50 "Jardín"
cosa felpudo 40 papel "Felpudo" : Dice: No somos amables.
cosa arbusto 85 planta "Arbusto" : Alguien tiró aquí una linterna.
cosa linterna 78 farol "Linterna" : Sin pilas, pero sirve.
salida 52 hall "Puerta principal" [abierto] : Está cerrada con llave.
sala hall papel:#503858 losas:#907898 reloj@15 cuadro@38 "Vestíbulo"
cosa verde 62 tentaculo:#50a060 "Tentáculo verde" [!verde] : Bloquea la escalera. Le ruge la panza.
salida 5 jardin puerta "Jardín"
salida 30 cocina puerta "Cocina"
salida 90 taller escalon "Piso de arriba" [verde] : El tentáculo no te deja subir.
salida 78 sotano abertura "Sótano" [luz] : Está oscurísimo. Hace falta una luz.
sala cocina pared:#90a080 losas:#d0d0c0 horno@20 "Cocina"
cosa nevera 45 nevera "Refrigerador" : Huele a siglos.
cosa pilas 72 radio "Radio" : Todavía tiene pilas buenas.
salida 95 hall puerta "Vestíbulo"
sala taller madera:#605048 tablas estante@15 ventana@40 "Taller"
cosa piano 60 maquina:#805030 "Piano roto" : Solo un músico lo haría sonar.
cosa cinta 80 disco "Cinta grabada" [musica] : Salió del piano como un premio.
cosa tablero 32 maquina "Tablero eléctrico" : Un lío de cables. Hay que saber del tema.
salida 5 hall "Vestíbulo"
sala sotano piedra:#485058 roca tubo@20 "Sótano secreto"
cosa barrera 62 porton "Barrera eléctrica" [!sincorriente] : Zumba. Mejor no tocarla.
cosa meteoro 78 roca:#c060ff "Meteorito" [sincorriente] : Meteorito: Yo solo quería ser famoso.
salida 5 hall escalera "Vestíbulo"
tengo llave "Llave" : Estaba bajo el felpudo, como siempre.
tengo linterna "Linterna" : Necesita pilas.
tengo pilas "Pilas" : Dos pilas gordas.
tengo queso "Queso antiguo" : Camina solo.
tengo cinta "Cinta grabada" : Una canción pegadiza.
regla felpudo > +llave *abierto : Hay una llave debajo. La puerta se abre.
regla linterna > +linterna : La guardas.
regla nevera > +queso : Encuentras un queso con historia.
regla pilas > +pilas : Sacas las pilas. La radio calla.
regla linterna + pilas > *luz -pilas : ¡Hágase la luz!
regla verde + queso > *verde -queso : Tentáculo: ¡Mi favorito! Pasa, pasa.
regla verde : Tentáculo: Tengo hambre. De aquí no me muevo.
regla piano [&pola] > *musica : Pola toca una canción. Del piano sale una cinta.
regla piano : No sabes tocar. Pola tomó clases.
regla cinta > +cinta : La cinta dice: Éxito seguro.
regla tablero [&nilo] > *sincorriente : Nilo corta el cable correcto. Abajo se apaga la barrera.
regla tablero : Demasiados cables. Nilo arregla televisores.
regla barrera : ¡Chispazo! Hay que cortar la corriente en otro lado.
regla meteoro + cinta [&berta] > -cinta *final fin : Berta: Con esta canción serás una estrella. Meteorito: ¡Hecho! Libero al profesor.
regla meteoro + cinta : Meteorito: Solo negocio con representantes. Trae a Berta.
regla meteoro : Meteorito: ¿Qué me ofreces? Quiero fama.
`;
