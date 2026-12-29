const GUION=`
intro Tu abuela dejó un taller junto al río y un cuaderno: "Lo mejor está bajo tierra".|Según el cuaderno, la mina vieja guarda cuatro minerales raros.
heroe yo camino #808080:#404040: "Tú"
fin Los cuatro minerales brillan en la repisa. En el cuaderno queda una página en blanco.
sala camino "Taller del río" : Un taller de madera y un sendero que baja hacia el sur.
salida 10 casita "Entrar al taller"
salida 50 barranco "Sur: mina"
sala casita "Dentro del taller" : Mesas, lupas y frascos con etiquetas.
cosa llaves 20 llave "Llavero" : Tres llaves de mina.
cosa lampara 40 farol "Casco con luz" : Amarillo, con abolladuras.
cosa comida 60 bolsa "Merienda" : Pan con queso.
cosa deposito 80 cofre "Repisa de minerales" : Cuatro huecos vacíos.
salida 95 camino "Salir"
sala barranco "Boca de la mina" : Rieles oxidados que se meten en la ladera.
cosa reja 50 reja "Portón" [!reja] : Cerrado con candado.
salida 10 camino "Norte: taller"
salida 90 entrada "Entrar a la mina" [reja] : El portón está cerrado con candado.
sala entrada "Primer túnel" : Vagonetas volcadas. Al oeste todo es negro.
cosa jaula 40 reja "Caja con tapa" : De cartón, con agujeritos.
salida 10 barranco "Salir de la mina"
salida 90 pajaros "Oeste: pasillo" [luz] : Sin luz no se ve ni el piso.
sala pajaros "Galería de luciérnagas" : El techo parpadea. Una rampa baja.
cosa pajaro 40 loro "Luciérnaga grande" [!pajaro] : Da más luz que tu casco.
salida 10 entrada "Este: entrada"
salida 90 gran "Abajo: gran galería"
sala gran "Gran galería" : Un cruce enorme. Hay una zanja al oeste, un túnel al norte y ronquidos al sur.
cosa varita 30 rama "Manivela" : De bronce. Falta saber de qué.
cosa oro 45 joya:#ffd040 "Cuarzo dorado" : Uno de los cuatro.
salida 5 pajaros "Arriba: luciérnagas"
salida 30 serpiente "Norte: raíces"
salida 60 diamantes "Oeste: cruzar la zanja" [puente] : La zanja es demasiado ancha.
cosa grieta 60 agujero "Zanja" [!puente] : Hay un puente plegado del otro lado y un hueco para una manivela.
salida 90 oso "Sur: ronquidos"
sala serpiente "Túnel de raíces" : Raíces gruesas cruzan de pared a pared.
cosa serpiente 50 tentaculo:#40a050 "Raíz viva" [!serpiente] : Se mueve sola. No le gusta la luz.
salida 5 gran "Sur: galería"
salida 90 plata "Norte: cueva blanca" [serpiente] : La raíz cierra el paso.
sala plata "Cueva blanca" : Todo está cubierto de cristales.
cosa plata 50 joya:#e0e0f0 "Cristal de nieve" : Uno de los cuatro.
salida 5 serpiente "Sur: raíces"
sala diamantes "Otro lado de la zanja" : Una repisa de roca llena de puntitos.
cosa diamante 50 joya "Piedra estrella" : Una de las cuatro.
salida 5 gran "Este: galería"
sala oso "Cuarto del topo" : Un cuarto tibio. Alguien duerme sobre una piedra roja.
cosa oso 40 perro:#604020 "Topo gigante" [!oso] : Medio dormido y con hambre.
cosa cadena 60 cuerda "Granate" [oso] : Uno de los cuatro.
salida 5 gran "Norte: galería"
tengo llaves "Llavero" : Una abre un candado.
tengo lampara "Casco con luz" : Encendido.
tengo comida "Merienda" : Pan con queso.
tengo jaula "Caja con tapa" : Vacía.
tengo jaulap "Luciérnaga en su caja" : Brilla por los agujeritos.
tengo varita "Manivela" : De bronce.
tengo oro "Cuarzo dorado" : Mineral.
tengo plata "Cristal de nieve" : Mineral.
tengo diamante "Piedra estrella" : Mineral.
tengo cadena "Granate" : Mineral.
regla llaves > +llaves : Las tomas.
regla lampara > +lampara *luz : La tomas y la enciendes. Ahora ves en lo oscuro.
regla comida > +comida : Guardada.
regla reja + llaves > *reja : El candado cede. El portón se abre.
regla jaula > +jaula : La llevas.
regla pajaro + jaula [!varita] > *pajaro -jaula +jaulap : La luciérnaga entra sola en la caja.
regla pajaro + jaula > *pajaro -jaula +jaulap : La manivela la distrae, pero al final entra.
regla pajaro : Se te escapa. Haría falta una caja.
regla varita > +varita : Encaja bien en la mano.
regla oro > +oro : Uf. Pesa.
regla grieta + varita > *puente : Giras la manivela y el puente se despliega.
regla serpiente + jaulap > *serpiente -jaulap : Abres la caja. ¡La raíz se encoge ante tanta luz!
regla serpiente : No se deja apartar con las manos.
regla plata > +plata : La cargas.
regla diamante > +diamante : Brilla en tu mano.
regla oso + comida > *oso -comida : El topo come, se da vuelta y ronca.
regla oso : Gruñe. Tiene hambre.
regla cadena > +cadena : Lo sacas con cuidado.
regla deposito [oro,plata,diamante,cadena] > *todo fin : Pones los cuatro minerales en la repisa.
regla deposito : Faltan minerales. Son cuatro: dorado, blanco, estrella y granate.
`;
