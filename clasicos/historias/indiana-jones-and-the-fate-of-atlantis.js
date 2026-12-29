const GUION=`
intro La profesora Inés Bravo encontró un disco de piedra con un mapa de una ciudad hundida.|Un coleccionista tramposo, Von Krato, también la busca. ¡Hay que llegar primero!
heroe ines museo #b08050:#402010:sombrero+largo "Inés"
fin La ciudad vuelve a dormir bajo el mar, con su máquina apagada.|Inés solo se lleva una foto. Sale movida.
sala museo piedra:#807060 losas estatua@15 columna@35 "Museo"
cosa colega 55 persona:#607090:#d0d0d0:lentes+barba "Doctor Paz" : Ordena huesos por tamaño.
cosa latigo 75 cuerda "Soga trenzada" : Buena para trepar.
cosa libro 88 libro "Diario perdido" : Páginas sueltas de un viajero.
salida 5 bazar puerta "Viajar al bazar" [libro] : Primero, una pista de a dónde ir.
sala bazar tarde sol@70 ciudad:#a06840 arena casa:#e0c090@20 "Bazar"
cosa vendedor 48 persona:#e0e0d0:#101010:barba+tunica:#a06840 "Mercader" : Dice que todo es antiguo. Hasta el pan.
cosa disco1 62 disco "Disco solar" [trato] : Encaja con otros dos.
salida 5 museo avion "Museo"
salida 94 ruinas globo "Globo aerostático" [disco1] : El mercader no presta el globo aún.
sala ruinas dia montes:#a08060 ruinas tierra "Ruinas de Creta Chica"
cosa pozo 40 agujero "Hoyo profundo" : Hay luz al fondo.
cosa krato 65 persona:#303038:#a0a0a0:lentes "Matón de Krato" [!maton] : Bloquea la escalera.
salida 5 bazar globo "Bazar"
salida 90 laberinto escalon "Laberinto" [maton] : El matón no te deja pasar.
sala laberinto piedra:#6a7868 roca antorcha@15 antorcha@85 "Laberinto"
cosa mural 40 mapa "Mural" : Un sol, dos lunas, tres olas: 1 2 3... pero el sol sale al final.
cosa puerta 65 maquina:#a08850 "Puerta de anillos" [!puerta] : Tres anillos con números.
salida 5 ruinas "Ruinas"
salida 88 ciudad portal "Pasadizo hundido" [puerta] : La puerta de anillos está cerrada.
sala ciudad fondo ruinas roca:#406878 cristal:#40e0c0@15 "Ciudad hundida"
cosa krato2 40 persona:#303038:#e0e0e0:capa "Von Krato" [!krato] : Von Krato: ¡La energía será mía!
cosa maquina 70 maquina:#c09030 "Máquina de los antiguos" : Tiembla. Tiene un hueco redondo.
salida 5 laberinto "Laberinto"
tengo libro "Diario perdido" : Dice: en el bazar venden soles de piedra.
tengo latigo "Soga trenzada" : Resistente.
tengo jarron "Jarrón del museo" : Es una copia, pero muy buena.
tengo disco1 "Disco solar" : Tiene un sol grabado.
tengo cuenta "Cuenta de metal" : Naranja y caliente. Da energía.
regla colega > +jarron : Doctor Paz: Lleva esta copia. Quizás sirva para negociar.
regla latigo > +latigo : Clásica y útil.
regla libro > +libro : Habla de un bazar y de soles de piedra.
regla vendedor + jarron > *trato -jarron : Mercader: ¡Qué belleza! Llévate el disco. Y usa mi globo.
regla vendedor : Mercader: Yo cambio, no regalo.
regla disco1 > +disco1 : El sol te guiña un ojo. O fue el calor.
regla krato > =left,5,right,5 *maton : Lo esquivas dos veces y se cae solo al hoyo.
regla pozo + latigo [maton] > +cuenta : Bajas con la soga y encuentras una cuenta de metal caliente.
regla pozo : Muy hondo. Haría falta una soga y nadie mirando.
regla mural > *mural : Sol 1, lunas 2, olas 3. El sol sale al final: lunas, olas, sol.
regla puerta [mural] > ?231 *puerta : Los anillos giran y el agua se aparta.
regla puerta : Tres anillos con números. Tiene que haber una pista cerca.
regla maquina + cuenta > *encendida -cuenta : La máquina despierta y tiembla todo.
regla krato2 [encendida] > %charla *krato : Von Krato se marea con sus propias dudas y sale corriendo.
regla krato2 : Von Krato: No me hables mientras la máquina esté dormida.
regla maquina + disco1 [krato] > -disco1 *apagada fin : El disco encaja al revés: la máquina se apaga para siempre.
regla maquina : Tiene dos ranuras: una pequeña y una redonda.
duelo charla 2 : Von Krato: ¡No me convences!
p ¡Seré el más poderoso! = ¿Y si la máquina no te elige? ~ ¡Felicidades! ~ Yo también.
p ¡Los antiguos me esperaban! = Entonces, ¿por qué cerraron la puerta? ~ Traje bocadillos. ~ Qué puntual.
p ¡Nadie entiende esto mejor que yo! = Lees el plano al revés. ~ Es verdad. ~ Yo menos.
`;
