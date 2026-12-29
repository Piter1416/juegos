const GUION=`
intro Leo Rulos escribe para El Chisme Diario noticias que nadie cree.|Hoy soñó con una máquina que vuelve tonta a la gente por teléfono. Y al despertar, el teléfono zumbaba.
heroe leo piso #c08040:#602010: "Leo"
fin La máquina se apaga y la ciudad vuelve a pensar.|Leo escribe la verdad en primera plana. Nadie le cree.
sala piso papel:#807040 alfombra:#406080 cama@18 ventana@45 "Departamento"
cosa telefono 72 telefono "Teléfono" : Zumba en una nota rara.
cosa pez 58 mesa "Pecera" : Gluglú te mira con lástima.
cosa pan 34 bolsa "Pan de anteayer" : Duro como una piedra.
salida 95 calle puerta "Calle"
sala calle dia ciudad:#506080 asfalto farola@20 cartel@45 "Avenida"
cosa bache 35 agujero "Bache" [!trozo] : Le vendría bien algo duro para taparlo.
cosa pasajero 60 persona:#a06030:#e0e0e0:barba+sombrero "Explorador" : Perdió su autobús por el bache.
salida 5 piso puerta "Departamento"
salida 90 aeropuerto "Aeropuerto"
sala aeropuerto metal:#7088a0 losas ventana:#80c0f0@20 "Aeropuerto"
cosa azafata 45 persona:#3050a0:#c08030:falda "Encargada" : Vende pasajes con sonrisa de piedra.
salida 5 calle "Avenida"
salida 78 selva avion "Vuelo a la selva" [pasaje] : Necesitas un pasaje.
salida 94 piramide avion "Vuelo al desierto" [pasaje,cristal] : Aún no sabes qué buscar allá.
sala selva dia selva pasto:#287040 "Selva"
cosa chaman 60 persona:#d06030:#101010:tunica+largo:#a06840 "Sabia" : Cuida un cristal amarillo.
cosa loro 25 loro "Loro" : Repite: ¡dos, cuatro, uno!
salida 5 aeropuerto avion "Aeropuerto"
sala piramide tarde sol@80 dunas arena ruinas "Pirámide"
cosa ojo 40 estatua "Estatua" : Tiene un hueco para un cristal.
cosa panel 65 maquina "Máquina zumbadora" [abierta] : ¡Aquí nace el zumbido! Tiene una clave de tres números.
salida 5 aeropuerto avion "Aeropuerto"
tengo pan "Pan duro" : Peligroso.
tengo pasaje "Pase mundial" : Vuela a donde quieras.
tengo cristal "Cristal amarillo" : Vibra con las mentiras.
tengo nota "Nota del zumbido" : El zumbido sigue el orden que dice el loro.
regla telefono > +nota : Anotas el zumbido: tres tonos. Alguien debe saber los números.
regla pan > +pan : Pesa como un ladrillo.
regla bache + pan > *trozo -pan : El pan tapa el bache. El autobús vuelve a pasar.
regla pasajero [trozo] > +pasaje : Explorador: ¡Mi autobús! Toma mi pase mundial, me jubilo hoy.
regla pasajero : Explorador: Con ese bache nadie frena aquí.
regla azafata : Encargada: Sin pasaje no hay nube.
regla chaman + nota > +cristal : Sabia: Ese zumbido apaga las mentes. Lleva el cristal a la pirámide.
regla chaman : Sabia: Tráeme una prueba de lo que oyes.
regla loro > *loro : Loro: ¡Dos, cuatro, uno! ¡Dos, cuatro, uno!
regla ojo + cristal > *abierta -cristal : La pared se abre y aparece una máquina.
regla panel [loro] > ?241 *listo fin : ¡El zumbido se apaga en todo el mundo!
regla panel : Pide una clave de tres números. Alguien en la selva la repetía.
`;
