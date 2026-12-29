const GUION=`
intro Un tentáculo morado bebió agua del laboratorio y ahora quiere mandar en el mundo.|El doctor Fosco envía a tres amigos por el tiempo, pero la máquina falla: Berta cae en el pasado y Pola en el futuro.|Los tres comparten la bolsa: lo que uno guarda, los otros lo reciben por el inodoro del tiempo.
heroe nilo hoy #40a060:#201810:lentes "Nilo"
heroe berta ayer #d04040:#603010:largo "Berta"
heroe pola futuro #e0a030:#e8d070:falda "Pola"
fin Los tres vuelven a la misma hora del mismo día.|El tentáculo morado aprende a tejer y se le pasa el enojo.
sala hoy papel:#806088 alfombra:#406888 reloj@15 ventana@38 "Mansión, hoy"
cosa fosco 55 persona:#f0f0f0:#c0c0c0:lentes "Doctor Fosco" : Necesita un diamante para la máquina.
cosa vino 80 botella:#802040 "Botella de vinagre" : Hoy está pasado. Hace siglos estaba bueno.
cosa caja 68 caja "Caja fuerte" [!cajaA] : Tiene una clave. Pola, en el futuro, la vería abierta.
salida 94 cochera puerta "Cochera"
sala cochera ladrillo:#705048 tablas auto:#c04040@35 "Cochera"
cosa martillo 70 herramienta "Martillo zurdo" : Para manos izquierdas.
cosa sueter 88 bolsa:#e06060 "Suéter gigante" : Talla edificio.
salida 5 hoy puerta "Mansión"
sala ayer madera:#80603c tablas chimenea@85 ventana@20 "Mansión, hace 200 años"
cosa inventor 50 persona:#705030:#e0e0e0:largo "Inventor Benito" : Quiere volar una cometa, pero hace buen tiempo.
cosa cuadro 34 cuadro "Plano de la casa" [!plano] : Aquí deciden cómo será la mansión.
cosa arbol0 68 planta:#a03040 "Arbolito" : Será enorme en el futuro.
sala futuro metal:#604080 piso:#705890 neon:#c050ff@20 "Mansión, en 200 años"
cosa guardia 50 tentaculo:#a050c0 "Guardia tentáculo" [!guardia] : Tiene frío. En el futuro no hay calefacción.
cosa momia 32 persona:#e0d8b0:#e0d8b0::#e0d8b0 "Momia elegante" : Lleva siglos sin moverse. Todos la admiran.
cosa panel 75 maquina "Panel de energía" [guardia] : Le falta corriente.
cosa caja2 88 caja "Caja fuerte vieja" [guardia,!vista] : El tiempo le oxidó la puerta.
tengo vinagre "Vinagre" : Muy fuerte.
tengo martillo "Martillo zurdo" : Solo trabaja del otro lado.
tengo sueter "Suéter gigante" : Abriga hasta a un tentáculo.
tengo cometa "Cometa con llave" : Atrapa rayos.
tengo clave "Papel con la clave" : Dice 507.
tengo diamante "Diamante" : ¡Auténtico!
tengo bateria "Pila de rayo" : Cargada con una tormenta entera.
regla vino > +vinagre : A la bolsa del tiempo.
regla martillo > +martillo : Es zurdo. Se nota.
regla sueter > +sueter : Pesa más que tú.
regla guardia + sueter [&pola] > *guardia -sueter : Guardia: ¡Qué calentito! Se queda dormido.
regla guardia : Guardia: Brrr. Nadie pasa. Brrr.
regla momia : Momia: ... Qué buena conversación.
regla caja2 [&pola] > *vista +clave : La puerta se deshace. Adentro queda un papel: 507.
regla caja + clave [&nilo] > *cajaA +diamante -clave : 5, 0, 7... ¡clic! Un diamante.
regla caja : No sabes la clave. ¿Quién podría verla abierta?
regla cuadro + martillo [&berta] > *plano -martillo : Clavas otro plano encima: la máquina tendrá un enchufe extra.
regla cuadro : Es el plano de la casa. Está mal clavado.
regla inventor + vinagre [&berta] > *lluvia +cometa -vinagre : Benito limpia sus lentes con vinagre y ve nubes. ¡A volar la cometa! Te da otra.
regla inventor : Benito: Con estos lentes sucios no veo ni una nube.
regla arbol0 + cometa [&berta] > +bateria -cometa : ¡Crac! Un rayo carga la llave de la cometa.
regla arbol0 : Un arbolito joven y muy alto para su edad.
regla panel + bateria [&pola,plano] > *futuroOK -bateria : El enchufe extra existe gracias a Berta. ¡Hay energía!
regla panel : No hay dónde conectar. Si alguien cambiara los planos de la casa...
regla fosco + diamante [futuroOK,&nilo] > -diamante *listo fin : Doctor: ¡Diamante, energía y plano! ¡Los traigo a todos!
regla fosco + diamante : Doctor: ¡Bien! Pero falta que Pola tenga energía en el futuro.
regla fosco : Doctor: Tráeme un diamante de verdad y consigue energía para Pola.
`;
