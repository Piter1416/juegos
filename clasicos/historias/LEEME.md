# Guiones de aventuras

Cada archivo es una historia propia: `const GUION=` con líneas de texto que lee `../motores/historia.js`.

- `intro` y `fin`: textos separados por `|`.
- `heroe id sala ropa:pelo:extras "Nombre"`: uno o más protagonistas.
- `sala id fondos... "Nombre" : descripción`: los fondos son dibujos del motor (`noche`, `mar`, `mesa@30`...).
- `cosa id x dibujo "Nombre" [condiciones] : lo que se ve al mirar`. La `x` va de 0 a 100.
- `salida x destino dibujo "Nombre" [condiciones] : aviso si está cerrada`. Sin aviso, la salida cerrada no se ve.
- `tengo id "Nombre" : descripción` de algo que se puede llevar.
- `regla cosa + objeto [condiciones] > acciones : textos`. Acciones: `+objeto`, `-objeto`, `*marca`, `/marca`, `@sala`, `fin`,
  `?123` pide una clave, `~1234` una melodía, `=up,left` una reacción rápida y `%id` un duelo de respuestas.
- `duelo id aciertos : texto al fallar`, seguido de `p pregunta = correcta ~ falsa ~ falsa`.
- Condiciones: marcas u objetos separados por comas; `!` niega y `&id` exige un protagonista.
