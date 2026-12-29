const GUION=`
intro Un café de París, otoño. Julián Prado pide un té y un payaso deja un acordeón.|¡Bum! El café vuela por los aires. Julián está ileso, curioso y sin té.
heroe julian cafe #4070b0:#d0a050: "Julián"
fin La orden secreta pierde su espada y sus planes.|Clara publica la historia. Julián, por fin, termina su té.
sala cafe gris nubes casa:#d0b8a0:#506080@25 losas:#a09890 farola@85 "Café de la explosión"
cosa camarera 48 persona:#f0f0f0:#803020:falda "Camarera" : Tiembla, pero quiere hablar.
cosa inspector 68 persona:#706050:#403020:sombrero "Inspector" : Mastica un palillo y no escucha a nadie.
cosa nariz 35 joya:#ff3030 "Nariz roja" : La perdió el payaso al correr.
salida 5 callejon "Callejón"
salida 94 piso puerta "Casa de Clara" [clara]
sala callejon ladrillo:#685048 losas:#706868 barril@15 "Callejón"
cosa tapa 45 agujero "Alcantarilla" [!tapa] : La tapa pesa y está trabada.
cosa obrero 75 persona:#e08020:#302010:casco "Obrero" : Está en su descanso. Siempre.
cosa gancho 88 herramienta "Gancho" [permiso] : Levanta tapas.
salida 95 cafe "Café"
salida 45 cloaca agujero "Bajar" [tapa] : Está tapada.
sala cloaca cueva agua:#406050 piedra:#48584c antorcha@80 "Alcantarilla"
cosa manuscrito 55 papel "Papel mojado" : Una calle, un nombre y un sello con una espada.
salida 5 callejon escalera "Callejón"
sala piso papel:#a08870 alfombra:#604070 ventana@25 estante@85 "Departamento de Clara"
cosa clara 50 persona:#8040a0:#201010:falda+largo "Clara" : Periodista. Va tres pasos adelante.
cosa mapa 68 mapa "Mapa de Francia" : Clara marcó iglesias con hilo rojo.
salida 5 cafe puerta "Café"
salida 94 iglesia tren "Tren al pueblo" [ruta] : Aún no sabes a qué pueblo ir.
sala iglesia noche luna@80 bosque:#183030 pasto:#304838 castillo@80 tumba@15 "Capilla olvidada"
cosa cabra 35 vaca:#ffffff "Cabra" [!cabra] : La cabra más terca de Europa.
cosa rueda 58 rueda "Arado viejo" [!cabra] : Podría trabar una soga.
cosa sello 62 altar "Altar" [cabra] : Tres losas: espada, corona y cáliz.
salida 5 piso tren "Clara"
salida 90 cripta abertura "Cripta" [cripta] : La pared parece maciza.
sala cripta piedra:#585060 losas:#706878 antorcha@15 antorcha@85 columna@30 "Cripta"
cosa maestre 60 persona:#d0d0d8:#606060:capucha+tunica "Gran Maestre" : Maestre: Con esta espada gobernaremos en silencio.
salida 5 iglesia "Salir"
tengo nariz "Nariz roja" : Goma barata. Tiene una etiqueta.
tengo gancho "Gancho" : Para tapas pesadas.
tengo papel "Papel mojado" : Dice: 1 espada, 3 cáliz, 2 corona. En ese orden.
tengo cinta "Cuerda de la cabra" : Mordida, pero larga.
regla nariz > +nariz : La etiqueta dice: Disfraces Risueño, pedido 3.
regla camarera > *clara : Camarera: Una periodista, Clara, preguntó lo mismo. Vive aquí al lado.
regla inspector + nariz > *permiso2 : Inspector: Un payaso... Bien, puede mirar por ahí. Sin tocar.
regla inspector : Inspector: ¿Tiene pruebas? Entonces, circule.
regla obrero [permiso2] > *permiso : Obrero: Si lo dice la policía, use mi gancho.
regla obrero : Obrero: Sin permiso, nada.
regla gancho > +gancho : Pesa lo suyo.
regla tapa + gancho > *tapa -gancho : ¡Cloc! La tapa se corre.
regla tapa : Con los dedos, imposible.
regla manuscrito > +papel : Lo secas en la manga.
regla clara + papel > *ruta : Clara: ¡Ese sello! Es de una capilla en el campo. Toma el próximo tren.
regla clara : Clara: Tráeme algo escrito y te digo a dónde lleva.
regla mapa : Hilos rojos y un signo de pregunta.
regla cabra > =right,left,5 *cabra : La cabra embiste, saltas... ¡y se enreda en el arado!
regla rueda : Está entre la cabra y tú.
regla sello [papel] > ?132 *cripta : Aprietas espada, cáliz y corona. La pared se abre.
regla sello : Tres losas numeradas. Un papel podría decir el orden.
regla maestre > %orden *caido fin : El Maestre pierde la calma, la espada y el equilibrio.
duelo orden 2 : Maestre: Palabras vacías, turista.
p El mundo necesita dueños. = El mundo necesita testigos. Traje una. ~ Yo busco piso. ~ ¿Y el té?
p Nadie sabrá de nosotros. = Sale mañana en primera página. ~ Guardaré el secreto. ~ ¿De quiénes?
p La espada elige a los fuertes. = Por eso está rota. ~ Entonces elíjame. ~ Es muy bonita.
`;
