const GUION=`
intro El reino de Alborada perdió sus tres reliquias: la copa, el espejo y la corona.|El viejo rey te pide a ti, Teo, que las encuentres.
heroe teo salon #3060c0:#d0a040:capa "Teo"
fin Las tres reliquias brillan otra vez en Alborada.|El rey te entrega su asiento: ¡larga vida a Teo!
sala salon piedra:#706878 alfombra:#a02840 columna@8 columna@92 ventana@30 "Sala del trono"
cosa rey 62 persona:#8030a0:#e0e0e0:corona+barba+tunica "El rey" : Está cansado, pero todavía sonríe.
cosa trono 78 trono "Trono" : Quien traiga las reliquias se sentará aquí.
salida 5 pradera puerta "Pradera"
sala pradera dia nubes montes castillo@85 pasto flor:#ff80a0@35 "Pradera"
cosa zanahoria 25 planta:#ff9030 "Zanahoria" : Una zanahoria enorme y naranja.
cosa pozo 55 pozo "Pozo" : Hay algo que brilla muy abajo.
cosa copa 60 copa "Copa de plata" [balde] : ¡La primera reliquia salió en el balde!
salida 88 salon "Castillo"
salida 5 bosque "Bosque"
sala bosque niebla bosque pasto:#306840 arbol@20 pino@70 "Bosque hondo"
cosa cuerda 35 cuerda "Cuerda" : Una soga larga y firme.
cosa cabra 72 vaca "Cabra gruñona" [!cabra] : No deja pasar a nadie. Mira con hambre.
salida 95 pradera "Pradera"
salida 5 cabana "Cabaña"
salida 82 puente "Puente viejo" [cabra] : La cabra no te deja llegar al puente.
sala cabana madera tablas chimenea@80 estante@15 "Cabaña de la bruja"
cosa bruja 50 persona:#302040:#80a060:sombrero+largo:#b0d090 "Bruja Berta" : Revuelve un caldo sin sabor.
cosa espejo 32 espejo "Espejo mágico" [caldo] : La segunda reliquia.
salida 95 bosque "Bosque"
sala puente tarde montes:#604870 tierra puente@50 "Puente viejo"
cosa duende 50 persona:#309040:#e07030:gorra+barba "Duende" [!duende] : Pide que adivinen su acertijo.
salida 5 bosque "Bosque"
salida 92 cueva abertura "Cueva" [duende] : El duende cierra el paso.
sala cueva cueva roca antorcha@15 "Cueva del dragón"
cosa dragon 65 dragon "Dragón" [!apagado] : Duerme con un ojo abierto. Echa chispas.
cosa corona 80 joya:#ffd040 "Corona dorada" [apagado] : La tercera reliquia, entre monedas.
cosa charco 35 fuente "Manantial" : Agua helada que nace de la roca.
salida 5 puente "Salida"
tengo zanahoria "Zanahoria" : Crujiente.
tengo cuerda "Cuerda" : Aguanta mucho peso.
tengo copa "Copa de plata" : Siempre está llena de agua fresca.
tengo espejo "Espejo mágico" : Muestra lo que uno teme.
tengo corona "Corona dorada" : Pesa más de lo que parece.
tengo sal "Saco de sal" : Sal gruesa de la montaña.
regla rey [copa,espejo,corona] > *fin fin : Rey: ¡Las tres! Lo lograste.
regla rey [!copa] : Rey: Empieza por el pozo de la pradera. Algo cayó ahí.
regla rey : Rey: Sigue buscando, joven Teo.
regla zanahoria > +zanahoria : Tiras fuerte y sale entera.
regla cuerda > +cuerda : Te la cuelgas al hombro.
regla pozo + cuerda > *balde -cuerda : Atas la soga al balde y subes algo plateado.
regla copa > +copa : ¡La copa de Alborada!
regla cabra + zanahoria > *cabra -zanahoria : La cabra se va feliz con la zanahoria.
regla cabra : La cabra baja la cabeza. Mejor no.
regla duende > %acertijo *duende +sal : Duende: ¡Bien pensado! Toma esta sal, me sobra.
regla bruja + sal > *caldo -sal : Bruja: ¡Por fin tiene gusto! Llévate ese espejo, me asusta.
regla bruja : Bruja: A este caldo le falta sal. Daría cualquier cosa por ella.
regla espejo > +espejo : Te ves con barba. Qué raro.
regla dragon + copa > *apagado : Le lanzas agua sin fin. El dragón se apaga y huye avergonzado.
regla dragon : ¡Fuaaa! Casi te chamusca. Necesitas mucha agua.
regla corona > +corona : La corona es tuya.
duelo acertijo 2 : Duende: ¡Ja! No es eso.
p Cuanto más le quitas, más grande es. = Un agujero ~ Una montaña ~ Un pastel
p Tiene dientes y no come. = Un peine ~ Un lobo ~ Un niño
p Vuela sin alas y llora sin ojos. = Una nube ~ Un búho ~ El viento
`;
