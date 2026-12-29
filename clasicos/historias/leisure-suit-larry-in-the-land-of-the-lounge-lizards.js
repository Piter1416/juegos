const GUION=`
intro Tito Galante cumplió cuarenta y nunca ganó un concurso de baile.|Esta noche, en Ciudad Neón, eso va a cambiar... si encuentra pareja y ritmo.
heroe tito calle #f0f0f0:#302018:calva "Tito"
fin Tito y Rosa ganan la Copa Neón con un paso inventado: el tropezón elegante.|A veces la torpeza también tiene ritmo.
sala calle noche ciudad asfalto neon:#ff40a0@30 farola@75 "Calle Neón"
cosa taxi 60 auto:#ffd020 "Taxi" : El taxista mira el reloj.
cosa charco 88 papel "Folleto" : Gran concurso de baile. Se exige zapatos brillantes.
salida 28 bar puerta:#a03060 "Bar El Gallo"
salida 5 tienda puerta:#3060a0 "Tienda"
salida 94 disco "Discoteca" [taxi] : Queda lejos. Mejor en taxi.
sala bar madera:#603040 tablas estante@85 lampara@40 "Bar El Gallo"
cosa barman 62 persona:#ffffff:#201010:barba "Cantinero" : Seca siempre el mismo vaso.
cosa barra 66 barra "Barra" : Está muy pegajosa.
cosa triste 25 persona:#406080:#604020 "Señor triste" [!triste] : Suspira mirando una foto de su perro.
cosa moneda 12 disco "Moneda" [triste] : Rodó hasta la pared.
salida 5 calle puerta "Calle"
sala tienda papel:#407070 losas estante@20 estante@80 "Tienda 25 horas"
cosa vendedor 55 persona:#309050:#402010:gorra "Vendedor" : Vende de todo, menos paciencia.
cosa betun 35 botella:#302018 "Betún" : Deja los zapatos como espejo. Cuesta una moneda.
salida 95 calle puerta "Calle"
sala disco pared:#402060 losas:#c050c0 neon:#40e0ff@20 neon:#ffe040@80 "Discoteca Láser"
cosa portero 15 persona:#101018:#101010:lentes "Portero" [!pase] : Es más ancho que la puerta.
cosa rosa 55 persona:#e03060:#301008:falda+largo "Rosa" [pase] : Baila sola y mejor que nadie.
cosa pista 80 radio "Tocadiscos" [pase] : La música está muy lenta.
salida 5 calle "Calle"
tengo chiste "Chiste malo" : El del pollo y la carretera.
tengo moneda "Moneda" : Una sola. Bien usada alcanza.
tengo betun "Betún" : Negro brillante.
tengo flor "Flor de papel" : La hizo el señor triste.
regla barman > +chiste : Cantinero: ¿Un consejo? Aquí todo se arregla con un chiste malo.
regla triste + chiste > *triste +flor : Se ríe tanto que se le cae una moneda. Te regala una flor de papel.
regla triste : Señor: Nadie me hace reír desde el martes.
regla moneda > +moneda : La limpias con la solapa.
regla betun + moneda > +betun -moneda *pago : Vendedor: Hecho. Y no toques nada más.
regla betun : Vendedor: Primero la moneda, galán.
regla vendedor : Vendedor: Mirar es gratis. Lo demás no.
regla taxi > *taxi : Taxista: ¿A la discoteca? Sube, voy para allá.
regla charco > *folleto : Zapatos brillantes. Los tuyos dan pena.
regla portero + betun > *pase -betun : Lustras tus zapatos y también los suyos. Portero: Pase, caballero.
regla portero : Portero: Con esos zapatos, no.
regla rosa + flor > *rosa -flor : Rosa: Nadie me había hecho una flor. ¿Bailamos? Pero sube ese ritmo.
regla rosa [rosa] : Rosa: ¡Sube el ritmo!
regla rosa : Rosa: Bailo con quien traiga algo hecho a mano.
regla pista [rosa] > =left,right,up,left,5 *baile fin : ¡Qué paso! El público se pone de pie.
regla pista : Todavía no tienes con quién bailar.
`;
