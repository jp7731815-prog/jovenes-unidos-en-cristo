// ESCUELA DOMINICAL. Cada historia: título | pasaje | texto (párrafos separados por ¶) | enseñanza
// Debajo, sus preguntas: * pregunta | respuesta correcta | otras dos
const HISTORIAS = `
La creación|Génesis 1-2|Al principio no había árboles, ni mar, ni estrellas. Solo Dios. Entonces él habló: "Sea la luz", y la luz apareció.¶En seis días hizo el cielo, la tierra, las plantas, el sol y la luna, los peces, las aves y los animales. Al final hizo algo especial: al hombre y a la mujer, a su imagen.¶Vio todo lo que había hecho, y era muy bueno. El séptimo día descansó.|Dios te hizo a propósito, y lo que él hace es bueno.
* ¿Qué fue lo primero que dijo Dios?|Sea la luz|Haya peces|Vengan los árboles
* ¿A imagen de quién fueron hechos el hombre y la mujer?|De Dios|De los ángeles|De nadie
* ¿Qué hizo Dios el séptimo día?|Descansó|Hizo las aves|Hizo el mar
* ¿Qué día hizo Dios al ser humano?|El sexto|El primero|El séptimo
* ¿Cómo quedó todo lo que hizo Dios?|Muy bueno|Incompleto|Oscuro
Adán y Eva|Génesis 3|Adán y Eva vivían en el huerto del Edén. Podían comer de todos los árboles, menos de uno.¶La serpiente engañó a Eva diciéndole que Dios no hablaba en serio. Eva comió, le dio a Adán, y los dos se escondieron con vergüenza.¶Dios los buscó. Hubo consecuencias y tuvieron que salir del huerto, pero Dios mismo les hizo ropa y prometió que un día alguien vencería a la serpiente.|Cuando fallamos, Dios nos busca. No hay que esconderse de él.
* ¿Quién engañó a Eva?|La serpiente|Un león|Adán
* ¿Qué hicieron después de comer?|Se escondieron|Se durmieron|Cantaron
* ¿Quién les hizo ropa?|Dios|Un ángel|Sus hijos
* ¿Dónde vivían?|En el huerto del Edén|En Egipto|En Belén
* ¿Cuántos árboles les prohibió Dios?|Uno|Todos|Siete
Caín y Abel|Génesis 4|Caín cultivaba la tierra y Abel cuidaba ovejas. Los dos trajeron una ofrenda a Dios. A Dios le agradó la de Abel, y Caín se enojó mucho.¶Dios le advirtió a Caín que el pecado estaba a la puerta y que debía dominarlo. Caín no hizo caso y mató a su hermano.¶"¿Dónde está tu hermano?", le preguntó Dios. Caín contestó: "¿Soy yo guarda de mi hermano?".|El enojo se tiene que detener a tiempo. Sí debemos cuidar a nuestros hermanos.
* ¿A qué se dedicaba Abel?|Cuidaba ovejas|Era pescador|Hacía casas
* ¿Qué sintió Caín?|Enojo|Alegría|Sueño
* ¿Qué le aconsejó Dios a Caín?|Dominar el pecado|Irse lejos|Comprar ovejas
* ¿De quién aceptó Dios la ofrenda?|De Abel|De Caín|De ninguno
* ¿Qué eran Caín y Abel?|Hermanos|Primos|Vecinos
El arca de Noé|Génesis 6-9|La gente se había vuelto muy violenta, pero Noé caminaba con Dios. Dios le mandó construir un arca enorme, y Noé obedeció.¶Entraron su familia y los animales. Llovió cuarenta días y cuarenta noches, y el agua cubrió la tierra.¶Cuando bajó el agua, una paloma volvió con una hoja de olivo. Noé dio gracias, y Dios puso el arcoíris como señal de su promesa.|Obedecer a Dios vale la pena, aunque los demás no lo entiendan.
* ¿Cuántos días llovió?|Cuarenta|Siete|Cien
* ¿Qué trajo la paloma?|Una hoja de olivo|Un pez|Una flor
* ¿Qué señal puso Dios en el cielo?|El arcoíris|Una estrella|Una nube negra
* ¿Cuántos días llovió?|Cuarenta|Siete|Diez
* ¿Qué señal puso Dios en el cielo?|El arcoíris|Una estrella|Una nube negra
La torre de Babel|Génesis 11|Todos hablaban el mismo idioma. Quisieron construir una ciudad y una torre que llegara al cielo para hacerse famosos.¶No le preguntaron a Dios: solo pensaban en su propio nombre. Entonces Dios confundió su lengua. Uno pedía ladrillos y el otro no entendía.¶Dejaron la obra y se fueron por toda la tierra.|Lo que se hace por orgullo no llega lejos.
* ¿Para qué querían la torre?|Para hacerse famosos|Para guardar trigo|Para ver el mar
* ¿Qué confundió Dios?|Su lengua|Su comida|Sus animales
* ¿Qué pasó con la gente?|Se fue por toda la tierra|Terminó la torre|Se quedó dormida
* ¿Qué se confundió en Babel?|Las lenguas|Los caminos|Los nombres
* ¿Hasta dónde querían que llegara la torre?|Hasta el cielo|Hasta el mar|Hasta Egipto
Dios llama a Abraham|Génesis 12|Abram vivía con su familia cuando Dios le dijo: "Vete a la tierra que te mostraré". No le dio un mapa, le dio una promesa: haría de él una nación grande, y en él serían bendecidas todas las familias.¶Abram tenía setenta y cinco años. Salió con Sarai, su esposa, y con su sobrino Lot.¶En cada lugar donde paraba, hacía un altar para adorar a Dios.|La fe camina aunque no conozca todo el camino.
* ¿Cuántos años tenía Abram al salir?|Setenta y cinco|Veinte|Cien
* ¿Cómo se llamaba su sobrino?|Lot|Isaac|Noé
* ¿Qué hacía donde paraba?|Un altar|Un pozo de oro|Una torre
* ¿Cómo se llamaba la esposa de Abraham?|Sara|Rebeca|Raquel
* ¿Quiénes serían benditos por medio de Abraham?|Todas las familias de la tierra|Solo sus hijos|Solo los reyes
Las estrellas y la risa|Génesis 15; 18; 21|Abraham y Sara ya eran viejos y no tenían hijos. Una noche Dios llevó a Abraham afuera y le dijo que contara las estrellas: así de grande sería su familia.¶Tiempo después llegaron tres visitantes. Abraham les dio de comer, y uno anunció que Sara tendría un hijo. Sara se rió: ¡ya era muy grande!¶Pero nació Isaac, cuyo nombre recuerda la risa. Abraham tenía cien años.|Nada es demasiado difícil para Dios.
* ¿Qué le mandó contar Dios a Abraham?|Las estrellas|Las ovejas|Los camellos
* ¿Qué hizo Sara al oír la noticia?|Se rió|Se enojó|Corrió
* ¿Cómo se llamó el hijo?|Isaac|Jacob|José
* ¿Cómo se llamó el hijo prometido?|Isaac|Esaú|Lot
* ¿Qué le mandó contar Dios a Abraham?|Las estrellas|Las ovejas|Las piedras
Dios ve a Agar|Génesis 16; 21|Agar era la sierva de Sara. Hubo problemas en la casa, y Agar terminó sola en el desierto con su hijo Ismael.¶Se les acabó el agua. Agar puso al muchacho bajo un arbusto y lloró.¶Dios oyó la voz del niño y habló con ella. Le abrió los ojos, y Agar vio un pozo. Ella ya le había puesto un nombre a Dios: el que me ve.|Dios ve al que nadie mira y oye al que llora.
* ¿Cómo se llamaba el hijo de Agar?|Ismael|Esaú|Leví
* ¿Qué se les acabó en el desierto?|El agua|El pan|La leña
* ¿Qué le mostró Dios?|Un pozo|Una casa|Un camello
* ¿Cómo se llamaba el hijo de Agar?|Ismael|Isaac|Jacob
* ¿Quién habló con Agar en el desierto?|El ángel de Jehová|Abraham|Un pastor
Abraham e Isaac en el monte|Génesis 22|Dios probó a Abraham: le pidió que le entregara a Isaac, su hijo amado. Abraham confió en que Dios sabía lo que hacía.¶En el camino, Isaac preguntó dónde estaba el cordero. "Dios proveerá", contestó su padre.¶En el momento decisivo, el ángel de Jehová lo detuvo. Dios nunca quiso que Isaac muriera. Entre los arbustos había un carnero, y ese fue el sacrificio.|Dios provee. Muchos años después, él mismo se entregó por nosotros en Jesús.
* ¿Qué preguntó Isaac?|Dónde estaba el cordero|Cuánto faltaba|Qué iban a comer
* ¿Quién detuvo a Abraham?|El ángel de Jehová|Sara|Un pastor
* ¿Qué había entre los arbustos?|Un carnero|Una paloma|Un león
* ¿Qué animal proveyó Dios?|Un carnero|Una paloma|Un buey
* ¿Qué cargó Isaac?|La leña|El agua|El pan
Rebeca en el pozo|Génesis 24|Abraham mandó a su siervo a buscar esposa para Isaac. El siervo llegó cansado junto a un pozo y oró: la joven que le ofreciera agua a él y también a sus camellos sería la indicada.¶No había terminado de orar cuando llegó Rebeca. Le dio de beber, y luego sacó agua para los diez camellos. ¡Era muchísima agua!¶El siervo adoró a Dios. Rebeca aceptó ir, e Isaac la amó.|La amabilidad se nota en lo que haces por otros.
* ¿Dónde encontró el siervo a Rebeca?|Junto a un pozo|En una fiesta|En el mercado
* ¿Cuántos camellos llevaba el siervo?|Diez|Dos|Cincuenta
* ¿Qué hizo el siervo al llegar?|Oró|Se durmió|Se regresó
* ¿Quién buscaba esposa para Isaac?|El siervo de Abraham|Esaú|Labán
* ¿A qué animales les dio agua Rebeca?|A los camellos|A los leones|A los caballos
Jacob y Esaú|Génesis 25; 27|Isaac y Rebeca tuvieron gemelos. Esaú era cazador y velludo; Jacob era tranquilo.¶Un día Esaú llegó con hambre y cambió su derecho de hijo mayor por un plato de lentejas.¶Más tarde Jacob se vistió como su hermano y engañó a su padre, que ya no veía, para recibir la bendición. Esaú se enojó tanto que Jacob tuvo que huir.|No cambies lo valioso por algo del momento, y no consigas nada con engaños.
* ¿Por qué cambió Esaú su derecho?|Por un plato de lentejas|Por un caballo|Por una túnica
* ¿Qué era Esaú?|Cazador|Pescador|Rey
* ¿Qué hizo Jacob después del engaño?|Huyó|Hizo una fiesta|Se durmió en su casa
* ¿Qué vendió Esaú por un guisado?|Su primogenitura|Su casa|Sus ovejas
* ¿Qué eran Jacob y Esaú?|Gemelos|Primos|Amigos
La escalera de Jacob|Génesis 28|Jacob huía solo. Al anochecer puso una piedra por almohada y se durmió.¶Soñó con una escalera que llegaba al cielo, y ángeles que subían y bajaban por ella. Dios le dijo: "Yo estoy contigo, y te guardaré por dondequiera que vayas".¶Despertó asombrado: "Jehová está en este lugar, y yo no lo sabía". Y lo llamó Betel, que significa casa de Dios.|Dios está contigo también cuando te sientes lejos de casa.
* ¿Qué usó Jacob como almohada?|Una piedra|Su ropa|Un tronco
* ¿Quiénes subían y bajaban?|Ángeles|Ovejas|Soldados
* ¿Cómo llamó a ese lugar?|Betel|Belén|Babel
* ¿Quiénes subían y bajaban por la escalera?|Ángeles|Soldados|Pastores
* ¿Cómo llamó Jacob a aquel lugar?|Betel|Babel|Belén
Jacob vuelve a casa|Génesis 32-33|Pasaron muchos años. Jacob tenía ya una familia grande y volvía a su tierra, pero le daba miedo encontrarse con Esaú.¶Una noche luchó hasta el amanecer con un varón misterioso y no lo soltó hasta recibir su bendición. Desde entonces se llamó Israel.¶Al día siguiente vio venir a Esaú con cuatrocientos hombres. Esaú corrió, lo abrazó, y los dos lloraron.|Pedir perdón da miedo, pero Dios puede preparar el corazón del otro.
* ¿Qué nuevo nombre recibió Jacob?|Israel|Abraham|Judá
* ¿Qué hizo Esaú al verlo?|Corrió y lo abrazó|Le gritó|Se escondió
* ¿Cuántos hombres venían con Esaú?|Cuatrocientos|Doce|Mil
* ¿Qué nombre nuevo recibió Jacob?|Israel|Abraham|Judá
* ¿Qué hizo Esaú al ver a Jacob?|Lo abrazó|Lo golpeó|Huyó
José, el soñador|Génesis 37|José tenía diecisiete años, y su papá, Jacob, le regaló una túnica de colores. Sus hermanos le tenían envidia.¶José soñó que las gavillas de sus hermanos se inclinaban ante la suya, y se los contó. Se enojaron más.¶Un día lo echaron en una cisterna y luego lo vendieron por veinte piezas de plata a unos mercaderes que iban a Egipto. A su papá le hicieron creer que un animal lo había matado.|La envidia lastima a toda la familia.
* ¿Qué le regaló Jacob a José?|Una túnica de colores|Un anillo|Un camello
* ¿Por cuántas piezas de plata lo vendieron?|Veinte|Treinta|Cien
* ¿A dónde lo llevaron?|A Egipto|A Roma|A Babilonia
* ¿Quién era el papá de José?|Jacob|Isaac|Noé
* ¿A dónde llevaron a José?|A Egipto|A Roma|A Babilonia
José en Egipto|Génesis 39-41|En Egipto, José fue esclavo de Potifar y trabajó con honradez. La esposa de Potifar lo acusó con mentiras, y José terminó en la cárcel. Pero Dios estaba con él.¶Allí explicó los sueños de dos presos. Dos años después, Faraón soñó con siete vacas gordas y siete flacas, y nadie entendía el sueño.¶Llamaron a José. Dijo que vendrían siete años de abundancia y siete de hambre. Faraón lo puso a cargo de todo Egipto.|Sé fiel aunque sea injusto lo que te pasa. Dios no te ha olvidado.
* ¿Para quién trabajó José primero?|Potifar|Moisés|Labán
* ¿Cuántas vacas flacas soñó Faraón?|Siete|Tres|Diez
* ¿Quién explicó el sueño?|José|Un mago|Esaú
* ¿Qué interpretó José para Faraón?|Sus sueños|Una carta|Un mapa
* ¿Cuántos años de abundancia anunció?|Siete|Tres|Doce
José perdona|Génesis 42-50|Llegó el hambre, y los hermanos de José fueron a Egipto a comprar trigo. No lo reconocieron, pero él a ellos sí.¶José los probó para ver si habían cambiado. Judá se ofreció a quedarse como esclavo para que el menor, Benjamín, volviera con su padre. José no pudo más y lloró: "¡Yo soy José!".¶Los perdonó y trajo a toda la familia. "Ustedes pensaron mal contra mí, pero Dios lo encaminó a bien", les dijo.|Perdonar rompe la cadena del rencor.
* ¿A qué fueron los hermanos a Egipto?|A comprar trigo|A vender ovejas|A pelear
* ¿Quién era el hermano menor?|Benjamín|Rubén|Leví
* ¿Qué hizo José con sus hermanos?|Los perdonó|Los encerró para siempre|Los echó
* ¿Cómo se llamaba el hermano menor de José?|Benjamín|Rubén|Judá
* ¿Por qué fueron sus hermanos a Egipto?|Por comida|Por oro|Por una boda
Moisés en la canastilla|Éxodo 1-2|En Egipto, un nuevo Faraón tuvo miedo de los hebreos. Los hizo esclavos y mandó echar al río a los niños recién nacidos.¶Una mamá escondió a su bebé tres meses. Después lo puso en una canastilla entre los juncos del Nilo, y su hermana se quedó vigilando.¶La hija de Faraón lo encontró llorando y se compadeció. Lo llamó Moisés. Su hermana ofreció buscar quien lo criara, ¡y trajo a su propia mamá!|Dios cuida su plan y usa a personas valientes.
* ¿Dónde puso la mamá al bebé?|En una canastilla|En una cueva|En un barco
* ¿Quién lo encontró?|La hija de Faraón|Un pescador|Un soldado
* ¿Quién se quedó vigilando?|Su hermana|Su tío|Un ángel
* ¿Quién sacó a Moisés del río?|La hija de Faraón|Su hermana|Una pastora
* ¿Cómo se llamaba la hermana de Moisés?|María|Sara|Rut
La zarza que ardía|Éxodo 3-4|Moisés creció, huyó de Egipto y fue pastor cuarenta años. Un día vio una zarza que ardía sin quemarse.¶"Quita tus zapatos, porque el lugar en que estás es santo", le dijo Dios. Había visto el dolor de su pueblo y quería mandar a Moisés a liberarlo.¶Moisés puso pretextos: que no lo creerían, que hablaba mal. Dios le contestó que iría con él y le dio a su hermano Aarón para ayudarle.|Dios no escoge a los que se creen listos, sino que acompaña a los que llama.
* ¿Qué tenía de raro la zarza?|Ardía sin quemarse|Hablaba en verso|Tenía frutas de oro
* ¿Qué se tuvo que quitar Moisés?|Los zapatos|El manto|El cinto
* ¿Quién le ayudaría a hablar?|Aarón|Josué|Jetro
* ¿Qué tuvo que quitarse Moisés?|El calzado|El manto|El cinto
* ¿Con qué nombre se presentó Dios?|Yo soy|Yo fui|Soy muchos
Las diez plagas|Éxodo 7-12|"Deja ir a mi pueblo", le dijo Moisés a Faraón. Faraón se negó, y vinieron las plagas: agua hecha sangre, ranas, piojos, moscas, enfermedad, úlceras, granizo, langostas y tinieblas.¶Cada vez Faraón prometía, y luego se arrepentía.¶Antes de la última, Dios mandó a su pueblo sacrificar un cordero y poner la sangre en la puerta. La muerte pasó de largo en esas casas. Esa noche salieron libres. Fue la Pascua.|Un corazón duro lastima a muchos. La sangre del cordero nos recuerda a Jesús.
* ¿Cuántas plagas hubo?|Diez|Siete|Doce
* ¿Qué pusieron en la puerta?|La sangre del cordero|Flores|Aceite
* ¿Cómo se llama esa fiesta?|Pascua|Pentecostés|Navidad
* ¿En qué se convirtió el agua del Nilo?|En sangre|En vino|En hielo
* ¿Qué se celebró la última noche?|La Pascua|Pentecostés|Una boda
El mar se abre|Éxodo 14-15|Israel acampó junto al mar, y Faraón salió a perseguirlos con sus carros. El pueblo gritó de miedo.¶"No teman; Jehová peleará por ustedes", dijo Moisés. Extendió su vara, y Dios mandó un viento fuerte toda la noche. El mar se abrió, y pasaron en seco.¶Los egipcios entraron detrás, y las aguas volvieron. Del otro lado, Miriam tomó un pandero y todas cantaron.|Cuando no hay salida, Dios puede abrir una.
* ¿Quién perseguía a Israel?|Faraón|Goliat|Herodes
* ¿Cómo cruzaron el mar?|En seco|En barcos|Nadando
* ¿Qué tocó Miriam?|Un pandero|Un arpa|Una trompeta
* ¿Qué levantó Moisés?|Su vara|Una espada|Una antorcha
* ¿Quiénes perseguían al pueblo?|Los egipcios|Los romanos|Los filisteos
Maná y mandamientos|Éxodo 16; 20|En el desierto el pueblo tuvo hambre y se quejó. Dios mandó maná, un pan que aparecía cada mañana. Tenían que juntar solo lo de cada día.¶Luego llegaron al monte Sinaí. Hubo truenos, relámpagos y humo, y Dios les dio los diez mandamientos.¶Les enseñaban a amar a Dios sobre todo, a honrar a sus padres, a no matar, no robar y no mentir.|Dios nos da lo de cada día, y sus mandamientos nos cuidan.
* ¿Qué mandó Dios para comer?|Maná|Manzanas|Miel
* ¿En qué monte dio los mandamientos?|Sinaí|Carmelo|Olivos
* ¿Cuántos mandamientos son?|Diez|Cinco|Doce
* ¿Cuántos mandamientos dio Dios en el monte?|Diez|Siete|Doce
* ¿En qué monte los recibió Moisés?|Sinaí|Los Olivos|Carmelo
Rahab y las murallas de Jericó|Josué 2-6|Josué mandó a dos hombres a mirar la ciudad de Jericó. Rahab los escondió, porque creyó que Jehová era el Dios verdadero.¶Dios dio una orden extraña: dar vueltas a la ciudad durante siete días. El último día tocaron las bocinas, el pueblo gritó y los muros cayeron.¶Rahab y su familia se salvaron. Ella había atado un cordón rojo en su ventana.|Dios recibe a quien confía en él, sin importar su pasado.
* ¿Quién escondió a los hombres?|Rahab|Rut|Débora
* ¿Cuántos días dieron vueltas a la ciudad?|Siete|Tres|Cuarenta
* ¿Qué ató Rahab en su ventana?|Un cordón rojo|Una lámpara|Una campana
* ¿Quién guiaba al pueblo?|Josué|Moisés|David
* ¿Qué sonó el último día?|Las bocinas|Las campanas|Los tambores
Gedeón y los trescientos|Jueces 6-7|Los madianitas robaban las cosechas de Israel. Dios llamó a Gedeón, que se sentía el más pequeño de su casa.¶Gedeón juntó miles de hombres, pero Dios le dejó solo trescientos, para que nadie presumiera la victoria.¶De noche rodearon el campamento con trompetas y antorchas dentro de cántaros. Los rompieron, gritaron, y el enemigo huyó.|Con Dios no hace falta ser muchos ni ser fuerte.
* ¿Cómo se sentía Gedeón?|Pequeño|Muy importante|Aburrido
* ¿Con cuántos hombres se quedó?|Trescientos|Tres mil|Treinta
* ¿Qué llevaban en los cántaros?|Antorchas|Agua|Trigo
* ¿Quiénes robaban las cosechas?|Los madianitas|Los romanos|Los egipcios
* ¿Por qué dejó Dios tan pocos hombres?|Para que no presumieran|Porque faltaba comida|Porque llovía
Sansón|Jueces 13-16|Desde niño, Sansón fue apartado para Dios y no se cortaba el cabello. Dios le daba una fuerza enorme.¶Pero Sansón no cuidaba sus decisiones. Le contó su secreto a Dalila, le cortaron el cabello y lo llevaron preso.¶Ciego y arrepentido, pidió fuerza a Dios una vez más, empujó las columnas y cayó el templo de los filisteos.|De nada sirve un gran don si no sabemos decir que no.
* ¿A quién le contó su secreto?|A Dalila|A su mamá|A un rey
* ¿Qué le cortaron?|El cabello|La túnica|La barba
* ¿Qué hizo al final?|Oró a Dios|Se escondió|Compró un caballo
* ¿Quiénes lo llevaron preso?|Los filisteos|Los egipcios|Los romanos
* ¿Qué empujó al final?|Las columnas|Una puerta|Un carro
Rut y Noemí|Rut 1-4|Noemí perdió a su esposo y a sus hijos. Su nuera Rut no quiso dejarla sola: "Tu pueblo será mi pueblo, y tu Dios mi Dios".¶Rut recogía espigas en el campo para que las dos comieran. Booz, el dueño, la trató con respeto.¶Booz y Rut se casaron, y su hijo Obed fue abuelo del rey David.|La lealtad y el trabajo sencillo también son parte del plan de Dios.
* ¿A quién acompañó Rut?|A Noemí|A Ester|A Ana
* ¿Qué recogía en el campo?|Espigas|Uvas|Flores
* ¿De qué rey fue antepasada Rut?|De David|De Saúl|De Faraón
* ¿Con quién se casó Rut?|Con Booz|Con Elí|Con David
* ¿Cómo se llamó su hijo?|Obed|Samuel|Isaac
Ana y el niño Samuel|1 Samuel 1-3|Ana lloraba porque no podía tener hijos. Oró en silencio y Dios le dio a Samuel. Ella lo llevó a servir en la casa de Dios.¶Una noche, el niño oyó que lo llamaban y corrió con el sacerdote Elí. Pasó tres veces, hasta que Elí entendió que era Dios.¶Samuel respondió: "Habla, que tu siervo oye".|Dios también les habla a los niños. Hay que aprender a escuchar.
* ¿Quién era la mamá de Samuel?|Ana|Sara|Rebeca
* ¿A quién corría Samuel cuando lo llamaban?|A Elí|A David|A Moisés
* ¿Quién lo llamaba?|Dios|Un amigo|Un soldado
* ¿Qué le pidió Ana a Dios?|Un hijo|Una casa|Oro
* ¿Cuántas veces corrió Samuel con Elí?|Tres|Una|Siete
David y Goliat|1 Samuel 17|Goliat era un gigante que se burlaba del ejército de Israel, y todos le tenían miedo.¶David, un joven pastor, fue a llevarles comida a sus hermanos. Le ofrecieron armadura, pero él tomó su honda y cinco piedras.¶"Yo vengo a ti en el nombre de Jehová", le dijo. Con una sola piedra lo derribó.|Los problemas grandes se enfrentan en el nombre del Señor.
* ¿Cuántas piedras tomó David?|Cinco|Una|Doce
* ¿A qué se dedicaba David?|Era pastor|Era herrero|Era pescador
* ¿En nombre de quién fue David?|De Jehová|De Saúl|De sus hermanos
* ¿Qué usó David?|Una honda|Una espada|Un arco
* ¿Por qué fue David al campamento?|Llevaba comida a sus hermanos|Quería ser rey|Buscaba una oveja
David y Jonatán|1 Samuel 18-20|Jonatán era hijo del rey Saúl, y se hizo el mejor amigo de David. Le regaló su manto y su espada.¶Saúl tenía celos de David y quería matarlo. Jonatán lo defendió y le avisó con una señal: tiró flechas en el campo para que huyera.¶Los dos lloraron al despedirse y prometieron cuidarse siempre.|Un buen amigo se alegra de tu bien y te cuida del mal.
* ¿De quién era hijo Jonatán?|De Saúl|De Elí|De Samuel
* ¿Qué usó para avisarle?|Flechas|Una trompeta|Una carta
* ¿Qué sentía Saúl?|Celos|Sueño|Risa
* ¿Qué le regaló Jonatán a David?|Su manto y su espada|Una corona|Una oveja
* ¿Qué hicieron al despedirse?|Lloraron|Pelearon|Cantaron
Salomón pide sabiduría|1 Reyes 3|Una noche, Dios le dijo a Salomón que pidiera lo que quisiera. No pidió dinero ni larga vida, sino sabiduría para guiar al pueblo.¶Un día llegaron dos mujeres peleando por un bebé. Salomón fingió que lo partiría para dárselo a las dos.¶Una de ellas prefirió perderlo con tal de que viviera. Así supo el rey quién era la madre.|Pide a Dios sabiduría antes que cosas.
* ¿Qué pidió Salomón?|Sabiduría|Oro|Caballos
* ¿Por qué peleaban las mujeres?|Por un bebé|Por una casa|Por una oveja
* ¿Qué mostró quién era la madre?|Su amor|Su ropa|Su voz
* ¿De quién era hijo Salomón?|De David|De Saúl|De Samuel
* ¿Qué no pidió Salomón?|Riquezas|Sabiduría|Ayuda para guiar
Elías y el fuego del cielo|1 Reyes 18|El pueblo adoraba a Baal, un dios falso. Elías le preguntó: "¿Hasta cuándo van a estar indecisos?".¶Los profetas de Baal gritaron todo el día y no pasó nada. Elías mojó su altar con mucha agua y oró una vez.¶Cayó fuego y consumió todo. El pueblo gritó: "¡Jehová es el Dios!".|Hay un solo Dios verdadero, y él sí responde.
* ¿Cómo se llamaba el dios falso?|Baal|Faraón|Goliat
* ¿Con qué mojó Elías el altar?|Con agua|Con aceite|Con vino
* ¿Qué gritó el pueblo?|Jehová es el Dios|Viva el rey|Queremos pan
* ¿Qué consumió el fuego?|El altar y el sacrificio|La ciudad|El bosque
* ¿Cuántas veces oró Elías por el fuego?|Una|Cien|Siete
La viuda y el aceite|2 Reyes 4|Una viuda debía dinero, y querían llevarse a sus hijos como esclavos. Solo tenía una vasija con aceite.¶Eliseo le dijo que pidiera vasijas prestadas y echara ahí el aceite. Llenó una, y otra, y otra.¶El aceite se detuvo cuando ya no hubo vasijas. Lo vendió, pagó su deuda y vivieron con lo que quedó.|Dios puede empezar con lo poco que tienes en casa.
* ¿Qué tenía la viuda?|Aceite|Harina|Plata
* ¿Qué pidió prestado?|Vasijas|Dinero|Camas
* ¿Qué hizo con el aceite?|Lo vendió|Lo tiró|Lo escondió
* ¿Qué profeta la ayudó?|Eliseo|Elías|Natán
* ¿Cuándo se detuvo el aceite?|Cuando no hubo vasijas|Al amanecer|Al tercer día
Naamán se lava siete veces|2 Reyes 5|Naamán era un general importante, pero tenía lepra. Una muchacha que servía en su casa le habló del profeta de Israel.¶Eliseo le mandó lavarse siete veces en el Jordán. Naamán se enojó, porque le pareció demasiado sencillo.¶Sus siervos lo animaron. Se metió siete veces, y su piel quedó como la de un niño.|Obedece aunque lo que Dios pide parezca sencillo.
* ¿Quién le habló del profeta?|Una muchacha|Un rey|Un ángel
* ¿Cuántas veces se lavó?|Siete|Una|Diez
* ¿En qué río?|El Jordán|El Nilo|El Éufrates
* ¿Qué enfermedad tenía?|Lepra|Ceguera|Fiebre
* ¿Cómo quedó su piel?|Como la de un niño|Igual|Morada
La reina Ester|Ester 2-7|Ester era una joven judía que llegó a ser reina. Un hombre malo, Amán, planeó matar a todo su pueblo.¶Nadie podía presentarse ante el rey sin ser llamado. Ester pidió que ayunaran por ella y dijo: "Si perezco, que perezca".¶El rey la recibió, ella contó la verdad y su pueblo se salvó.|Quizá estás donde estás para ayudar a otros.
* ¿Quién quería matar a los judíos?|Amán|Mardoqueo|Daniel
* ¿Qué pidió Ester al pueblo?|Que ayunara|Que huyera|Que peleara
* ¿Qué llegó a ser Ester?|Reina|Profeta|Jueza
* ¿Quién era Mardoqueo?|Su primo|Su hermano|El rey
* ¿Qué dijo Ester?|Si perezco, que perezca|No me importa|Mejor me voy
Los tres jóvenes en el horno|Daniel 3|El rey Nabucodonosor hizo una estatua de oro y mandó que todos la adoraran. Sadrac, Mesac y Abed-nego no se inclinaron.¶"Nuestro Dios puede librarnos", dijeron, "y aunque no lo haga, no adoraremos la estatua".¶Los echaron al horno, y el rey vio a cuatro caminando en el fuego. Salieron sin quemarse.|Solo Dios merece adoración, y él nos acompaña en el fuego.
* ¿De qué era la estatua?|De oro|De madera|De barro
* ¿Cuántos fueron echados al horno?|Tres|Dos|Siete
* ¿Cómo salieron?|Sin quemarse|Dormidos|Enojados
* ¿Quién hizo la estatua?|Nabucodonosor|Faraón|Herodes
* ¿Cuántos vio el rey en el fuego?|Cuatro|Tres|Dos
Daniel y los leones|Daniel 6|Daniel oraba tres veces al día con la ventana abierta. Sus enemigos lograron una ley que prohibía orar a Dios.¶Daniel siguió orando, y lo echaron al foso de los leones. El rey no pudo dormir.¶En la mañana, Daniel contestó: "Mi Dios envió su ángel, que cerró la boca de los leones".|No dejes de orar por miedo a lo que digan.
* ¿Cuántas veces oraba al día?|Tres|Una|Diez
* ¿A dónde lo echaron?|Al foso de los leones|Al mar|A un horno
* ¿Quién no pudo dormir?|El rey|Daniel|Los leones
* ¿Quién cerró la boca de los leones?|El ángel de Dios|El rey|Un domador
* ¿Cómo oraba Daniel?|Con la ventana abierta|A escondidas|En el río
Jonás y el gran pez|Jonás 1-4|Dios mandó a Jonás a Nínive, y él se fue en barco para el otro lado. Vino una gran tormenta.¶Lo echaron al mar y se lo tragó un gran pez. Ahí estuvo tres días y oró. El pez lo dejó en tierra.¶Jonás predicó y la ciudad se arrepintió. Él se enojó, y Dios le enseñó a tener compasión.|No se puede huir de Dios, y él ama también a los que no nos caen bien.
* ¿A qué ciudad debía ir?|A Nínive|A Belén|A Roma
* ¿Cuántos días estuvo en el pez?|Tres|Siete|Uno
* ¿Qué hizo Nínive?|Se arrepintió|Lo corrió|Se burló
* ¿Qué hizo Jonás dentro del pez?|Oró|Durmió|Pescó
* ¿Qué vino cuando huyó en el barco?|Una tormenta|Un ejército|Una sequía
Nehemías levanta el muro|Nehemías 1-6|Nehemías servía al rey de Persia. Supo que los muros de Jerusalén estaban caídos, lloró, ayunó y oró.¶El rey le dio permiso de ir. Cada familia reconstruyó un pedazo, mientras otros se burlaban de ellos.¶Trabajaban con una mano y cuidaban con la otra. Lo terminaron en cincuenta y dos días.|Ora, organízate y no dejes la obra por las burlas.
* ¿Qué estaba caído?|El muro|El arca|Un puente
* ¿Qué hizo primero Nehemías?|Orar|Pelear|Dormir
* ¿En cuántos días terminaron?|Cincuenta y dos|Siete|Cien
* ¿De qué ciudad era el muro?|De Jerusalén|De Jericó|De Nínive
* ¿A qué rey servía Nehemías?|Al de Persia|Al de Egipto|Al de Roma
Nace Jesús|Lucas 1-2|El ángel Gabriel le dijo a María que tendría un hijo por obra del Espíritu Santo. Se llamaría Jesús, que quiere decir "Jehová salva".¶María y José fueron a Belén. No hubo lugar para ellos en el mesón, y Jesús nació y fue acostado en un pesebre.¶Los ángeles avisaron a unos pastores: "Os ha nacido un Salvador, que es Cristo el Señor".|Dios mismo se acercó a nosotros haciéndose hombre.
* ¿Dónde nació Jesús?|En Belén|En Nazaret|En Egipto
* ¿A quiénes avisaron los ángeles?|A unos pastores|A los soldados|A Herodes
* ¿Qué quiere decir Jesús?|Jehová salva|Hombre fuerte|Hijo menor
* ¿Qué ángel habló con María?|Gabriel|Miguel|Rafael
* ¿Dónde acostaron a Jesús?|En un pesebre|En una cuna de oro|En una barca
Jesús es bautizado|Mateo 3|Juan predicaba en el desierto y bautizaba a los que se arrepentían. Un día llegó Jesús.¶Juan no quería bautizarlo, porque sabía que era mayor que él. Jesús le dijo que así convenía cumplir toda justicia.¶Al subir del agua, la paloma fue la señal que Juan esperaba, y una voz del cielo mostró quién era aquel hombre.|Si Jesús, sin pecado, bajó al agua, nosotros también obedecemos.
* ¿Quién bautizó a Jesús?|Juan|Pedro|José
* ¿Qué señal vio Juan?|Una paloma|Una estrella|Un arcoíris
* ¿Tenía Jesús pecado?|No|Sí|Solo uno
* ¿Dónde predicaba Juan?|En el desierto|En Roma|En un barco
* ¿En qué río bautizaba Juan?|El Jordán|El Nilo|El Tigris
La tentación en el desierto|Mateo 4|Jesús ayunó cuarenta días y tuvo hambre. El diablo le dijo que convirtiera las piedras en pan.¶Lo tentó tres veces, y las tres Jesús contestó: "Escrito está".¶El diablo se fue, y unos ángeles le sirvieron.|La Palabra de Dios nos ayuda a decir que no.
* ¿Cuántos días ayunó?|Cuarenta|Siete|Doce
* ¿Qué contestaba Jesús?|Escrito está|Tal vez|Mañana
* ¿Cuántas veces lo tentó?|Tres|Una|Diez
* ¿Qué le dijo el diablo que convirtiera en pan?|Piedras|Arena|Hojas
* ¿Quiénes sirvieron después a Jesús?|Unos ángeles|Los discípulos|Los pastores
El agua hecha vino|Juan 2|En una boda en Caná se acabó el vino. María avisó a Jesús y dijo a los sirvientes: "Haced todo lo que os dijere".¶Jesús mandó llenar de agua seis tinajas de piedra.¶Cuando la probaron ya era vino, y del bueno. Fue su primera señal.|Haz lo que Jesús te diga, aunque no lo entiendas.
* ¿Dónde fue la boda?|En Caná|En Roma|En Jericó
* ¿Cuántas tinajas había?|Seis|Dos|Doce
* ¿Qué dijo María?|Haced todo lo que os dijere|Vámonos|Compren más
* ¿Qué se acabó en la boda?|El vino|El pan|La leña
* ¿De qué eran las tinajas?|De piedra|De oro|De madera
Jesús calma la tormenta|Marcos 4|Jesús y sus discípulos cruzaban el lago. Se levantó una gran tormenta, y él dormía en la barca.¶Lo despertaron asustados. Jesús se levantó y dijo: "Calla, enmudece". El viento cesó.¶Ellos se preguntaban: "¿Quién es este, que aun el viento y el mar le obedecen?".|El que manda sobre el mar es Dios, y va en tu barca.
* ¿Qué hacía Jesús en la barca?|Dormía|Pescaba|Comía
* ¿Qué le obedeció?|El viento y el mar|La barca|Los peces
* ¿Cómo estaban los discípulos?|Asustados|Contentos|Aburridos
* ¿Qué dijo Jesús al mar?|Calla, enmudece|Ábrete|Sube
* ¿Por dónde viajaban?|Por el lago|Por el río Nilo|Por el desierto
Cinco panes y dos peces|Juan 6|Una multitud siguió a Jesús, y no había qué comer. Andrés encontró a un muchacho con cinco panes y dos peces.¶Jesús dio gracias y los repartió. Comieron cinco mil hombres, además de mujeres y niños.¶Todos se llenaron, y sobraron doce cestas.|Pon lo poco que tienes en manos de Jesús.
* ¿Quién tenía los panes?|Un muchacho|Pedro|Una viuda
* ¿Cuántas cestas sobraron?|Doce|Cinco|Ninguna
* ¿Qué hizo Jesús antes de repartir?|Dio gracias|Cobró|Se fue
* ¿Cuántos hombres comieron?|Cinco mil|Cien|Doce
* ¿Quién encontró al muchacho?|Andrés|Judas|Mateo
Pedro camina sobre el agua|Mateo 14|De noche, los discípulos remaban contra el viento. Vieron a Jesús caminar sobre el agua y creyeron que era un fantasma.¶Pedro pidió ir hacia él y caminó. Pero miró el viento fuerte, tuvo miedo y empezó a hundirse.¶"¡Señor, sálvame!", gritó, y Jesús lo tomó de la mano.|Mira a Jesús más que a la tormenta.
* ¿Qué creyeron ver los discípulos?|Un fantasma|Un barco|Un pez
* ¿Por qué se hundió Pedro?|Tuvo miedo|Se resbaló|No sabía nadar
* ¿Qué gritó Pedro?|Señor, sálvame|Adiós|Auxilio, Juan
* ¿Quién lo tomó de la mano?|Jesús|Juan|Andrés
* ¿Qué miró Pedro que lo asustó?|El viento fuerte|Un pez|Una luz
El buen samaritano|Lucas 10|Unos ladrones golpearon a un hombre y lo dejaron tirado. Pasaron un sacerdote y un levita, y no lo ayudaron.¶Un samaritano, de un pueblo despreciado por los judíos, se detuvo. Le curó las heridas y lo llevó a un mesón.¶Pagó por él y prometió volver. Jesús dijo: "Ve, y haz tú lo mismo".|Mi prójimo es quien me necesita, sea quien sea.
* ¿Quién lo ayudó?|Un samaritano|Un sacerdote|Un soldado
* ¿A dónde lo llevó?|A un mesón|Al templo|A la cárcel
* ¿Qué dijo Jesús?|Ve, y haz tú lo mismo|Ten cuidado|No pases por ahí
* ¿Quiénes golpearon al hombre?|Unos ladrones|Unos soldados|Sus hermanos
* ¿Quién pagó el mesón?|El samaritano|El levita|El herido
El hijo que regresó|Lucas 15|Un hijo pidió su herencia, se fue lejos y la gastó toda. Terminó cuidando cerdos y con hambre.¶Decidió volver y pedir trabajo. Su padre lo vio de lejos, corrió, lo abrazó y lo besó.¶Hizo fiesta. El hermano mayor se enojó, y el padre también salió a buscarlo a él.|Dios recibe con alegría al que vuelve.
* ¿Qué animales cuidaba?|Cerdos|Ovejas|Vacas
* ¿Qué hizo el padre al verlo?|Corrió a abrazarlo|Lo regañó|Cerró la puerta
* ¿Quién se enojó?|El hermano mayor|El vecino|La mamá
* ¿Qué pidió el hijo?|Su herencia|Un caballo|Una casa
* ¿Qué organizó el padre?|Una fiesta|Un viaje|Un juicio
Zaqueo sube al árbol|Lucas 19|Zaqueo era rico, cobraba impuestos y nadie lo quería. Como era bajito, subió a un árbol para ver a Jesús.¶Jesús se detuvo y le dijo: "Zaqueo, date prisa, desciende, porque hoy es necesario que pose en tu casa".¶Zaqueo cambió: dio la mitad de sus bienes a los pobres y devolvió cuatro veces lo que había quitado.|Quien se encuentra con Jesús arregla lo que hizo mal.
* ¿A dónde subió Zaqueo?|A un árbol|A una torre|A un barco
* ¿Cuánto dio a los pobres?|La mitad|Nada|Una moneda
* ¿A dónde fue Jesús?|A su casa|Al mar|Al desierto
* ¿En qué trabajaba Zaqueo?|Cobraba impuestos|Pescaba|Curaba enfermos
* ¿Cuántas veces más devolvería?|Cuatro|Dos|Diez
Lázaro, sal fuera|Juan 11|Lázaro, amigo de Jesús, enfermó y murió. Cuando Jesús llegó, ya llevaba cuatro días en el sepulcro.¶Jesús lloró con Marta y María. Luego dijo: "Yo soy la resurrección y la vida".¶Mandó quitar la piedra y gritó: "¡Lázaro, ven fuera!". Y Lázaro salió vivo.|Jesús llora con nosotros y tiene poder sobre la muerte.
* ¿Quiénes eran las hermanas de Lázaro?|Marta y María|Rut y Noemí|Ana y Ester
* ¿Cuántos días llevaba en el sepulcro?|Cuatro|Uno|Siete
* ¿Qué hizo Jesús antes del milagro?|Lloró|Se rió|Se fue
* ¿Qué dijo Jesús que él era?|La resurrección y la vida|Un profeta más|Un ángel
* ¿Qué mandó quitar?|La piedra|El techo|La puerta
La cruz y la tumba vacía|Lucas 22-24|Jesús cenó con sus discípulos, oró en Getsemaní y fue arrestado. Lo juzgaron sin culpa y lo crucificaron. Desde la cruz pidió perdón para sus enemigos.¶Lo pusieron en un sepulcro cerrado con una piedra.¶El primer día de la semana, unas mujeres hallaron la tumba vacía: "No está aquí, sino que ha resucitado".|Jesús murió por nuestros pecados y vive para siempre.
* ¿Dónde oró Jesús?|En Getsemaní|En Belén|En Caná
* ¿Quiénes hallaron la tumba vacía?|Unas mujeres|Los soldados|Los reyes
* ¿Qué pidió para sus enemigos?|Perdón|Castigo|Dinero
* ¿Qué día hallaron la tumba vacía?|El primero de la semana|El sábado|El jueves
* ¿Con qué cerraron el sepulcro?|Con una piedra|Con una puerta|Con arena
Tomás ve al Señor|Juan 20|Tomás no estaba cuando Jesús resucitado visitó a los discípulos. Dijo que no creería si no veía sus heridas.¶Ocho días después, Jesús llegó y le mostró sus manos y su costado.¶Tomás respondió: "¡Señor mío, y Dios mío!". Jesús no lo corrigió: le dijo bienaventurados a los que creen sin ver.|Jesús es nuestro Señor y nuestro Dios.
* ¿Qué quería ver Tomás?|Las heridas de Jesús|Un milagro|Una estrella
* ¿Qué dijo al verlo?|Señor mío, y Dios mío|No puede ser|Buenas noches
* ¿Quiénes son bienaventurados?|Los que creen sin ver|Los ricos|Los sabios
* ¿Cuántos días después volvió Jesús?|Ocho|Cuarenta|Tres
* ¿Corrigió Jesús a Tomás por llamarlo Dios?|No|Sí|Se enojó
El día de Pentecostés|Hechos 2|Unos ciento veinte discípulos oraban juntos. De repente se oyó un viento fuerte, se vieron lenguas como de fuego y todos fueron llenos del Espíritu Santo.¶Hablaron en otras lenguas, y gente de muchos países los entendía.¶Pedro predicó a Jesús. Preguntaron qué hacer, y él contestó: "Arrepentíos, y bautícese cada uno en el nombre de Jesucristo". Se bautizaron como tres mil.|La promesa del Espíritu Santo es también para nosotros.
* ¿Qué se oyó?|Un viento fuerte|Una campana|Un trueno
* ¿En qué nombre mandó Pedro bautizarse?|En el nombre de Jesucristo|En el de Moisés|En el de Juan
* ¿Cuántos se bautizaron?|Como tres mil|Doce|Como cien
* ¿Cuántos discípulos había, más o menos?|Ciento veinte|Doce|Mil
* ¿Quién predicó?|Pedro|Pablo|Felipe
El cojo de la puerta Hermosa|Hechos 3|Un hombre cojo de nacimiento pedía limosna en la puerta del templo. Pedro y Juan iban a orar.¶Pedro le dijo: "Ni tengo plata ni oro, mas lo que tengo te doy: en el nombre de Jesucristo de Nazaret, levántate y anda".¶El hombre saltó y entró al templo alabando a Dios.|Lo mejor que podemos dar es el nombre de Jesús.
* ¿Qué pedía el hombre?|Limosna|Comida|Trabajo
* ¿En qué nombre se levantó?|En el de Jesucristo|En el de Pedro|En el de César
* ¿Qué hizo al sanar?|Saltó y alabó|Se durmió|Se fue callado
* ¿Quién iba con Pedro?|Juan|Pablo|Marcos
* ¿Cómo se llamaba la puerta?|Hermosa|Angosta|De las Ovejas
Felipe y el etíope|Hechos 8|Un hombre importante de Etiopía iba en su carro leyendo a Isaías, pero no entendía. Dios mandó a Felipe a su encuentro.¶Felipe le habló de Jesús. Llegaron a donde había agua, y el etíope preguntó: "¿Qué impide que yo sea bautizado?".¶Bajaron los dos al agua, y Felipe lo bautizó. Siguió su camino lleno de gozo.|Quien entiende y cree no deja el bautismo para después.
* ¿Qué profeta leía?|Isaías|Jonás|Daniel
* ¿De dónde era?|De Etiopía|De Roma|De Grecia
* ¿Cómo siguió su camino?|Gozoso|Triste|Dormido
* ¿En qué viajaba el etíope?|En un carro|En barco|A pie
* ¿A dónde bajaron los dos?|Al agua|A una cueva|Al mercado
Saulo ve la luz|Hechos 9|Saulo perseguía a los cristianos. Camino a Damasco lo rodeó una luz y cayó a tierra.¶Preguntó: "¿Quién eres, Señor?". La voz contestó: "Yo soy Jesús, a quien tú persigues". Quedó ciego tres días.¶Ananías oró por él, recobró la vista y fue bautizado. Después lo conocimos como Pablo.|Jesús puede cambiar a cualquiera.
* ¿A dónde iba Saulo?|A Damasco|A Belén|A Roma
* ¿Quién le habló?|Jesús|Pedro|Ananías
* ¿Cuántos días estuvo ciego?|Tres|Uno|Diez
* ¿Quién oró por Saulo?|Ananías|Pedro|Esteban
* ¿Con qué nombre lo conocemos después?|Pablo|Silas|Bernabé
La casa de Cornelio|Hechos 10|Cornelio era un soldado romano que oraba y ayudaba a los pobres. Un ángel le dijo que mandara llamar a Pedro.¶Mientras Pedro predicaba, el Espíritu Santo cayó sobre todos, y hablaban en lenguas.¶Pedro entendió que Dios no hace diferencias, y mandó bautizarlos en el nombre del Señor Jesús.|El evangelio es para todos los pueblos.
* ¿Qué era Cornelio?|Un soldado romano|Un pescador|Un sacerdote
* ¿Qué pasó mientras Pedro predicaba?|Cayó el Espíritu Santo|Llovió|Se durmieron
* ¿Qué mandó Pedro después?|Que se bautizaran|Que se fueran|Que callaran
* ¿A quién mandó llamar Cornelio?|A Pedro|A Juan|A Felipe
* ¿Qué señal hubo al recibir el Espíritu?|Hablaban en lenguas|Llovió|Cayeron piedras
Cantos en la cárcel|Hechos 16|A Pablo y Silas los azotaron y los encerraron en Filipos. A medianoche oraban y cantaban himnos.¶Un terremoto abrió las puertas. El carcelero creyó que todos habían huido y quiso matarse, pero Pablo gritó: "¡No te hagas ningún mal, que todos estamos aquí!".¶Esa misma noche creyó con su casa, y todos se bautizaron.|Alaba también en la noche difícil. Alguien te está oyendo.
* ¿Qué hacían a medianoche?|Orar y cantar|Dormir|Pelear
* ¿Qué abrió las puertas?|Un terremoto|Una llave|Un soldado
* ¿Cuándo se bautizó el carcelero?|Esa misma noche|Al año|Nunca
* ¿En qué ciudad fue?|En Filipos|En Roma|En Atenas
* ¿Quién más se bautizó con el carcelero?|Toda su casa|Nadie|Los presos
Los doce espías|Números 13-14|Moisés mandó a doce hombres a mirar la tierra prometida. Volvieron con un racimo de uvas tan grande que lo cargaban entre dos.¶Diez dijeron: "Hay gigantes, no podemos". Josué y Caleb dijeron: "Jehová está con nosotros".¶El pueblo le hizo caso al miedo, y pasó cuarenta años en el desierto.|El miedo mira a los gigantes; la fe mira a Dios.
* ¿Cuántos espías mandó Moisés?|Doce|Dos|Siete
* ¿Qué trajeron de la tierra?|Uvas|Oro|Trigo
* ¿Quiénes confiaron en Dios?|Josué y Caleb|Coré y Datán|Aarón y María
* ¿Qué les dio miedo?|Los gigantes|Los leones|El mar
* ¿Cuántos años pasaron en el desierto?|Cuarenta|Siete|Cien
La serpiente de bronce|Números 21|El pueblo habló mal de Dios y de Moisés, y llegaron serpientes venenosas. Entonces reconocieron su pecado.¶Dios mandó a Moisés hacer una serpiente de bronce y ponerla en alto en una asta.¶Quien había sido mordido la miraba y vivía. Jesús dijo que él también sería levantado, para que todo el que crea tenga vida.|Mira a Cristo con fe y vive.
* ¿De qué era la serpiente?|De bronce|De oro|De madera
* ¿Qué tenía que hacer el mordido?|Mirarla|Tocarla|Comprarla
* ¿Dónde la puso Moisés?|En una asta|En una cueva|En el arca
* ¿Quién se comparó con ella?|Jesús|Pedro|David
* ¿Por qué llegaron las serpientes?|El pueblo habló mal de Dios|Hacía calor|Faraón las mandó
Balaam y su asna|Números 22|El rey Balac quiso pagarle a Balaam para que maldijera a Israel. Balaam se puso en camino montado en su asna.¶El ángel de Jehová se paró delante. El asna lo vio y se apartó, y Balaam le pegó tres veces.¶Dios hizo hablar al asna, y luego Balaam vio al ángel. Al final solo pudo bendecir al pueblo.|Nadie puede maldecir a quien Dios bendice.
* ¿Qué quería el rey Balac?|Que maldijera a Israel|Comprar el asna|Hacer una fiesta
* ¿Quién vio primero al ángel?|El asna|Balaam|El rey
* ¿Cuántas veces le pegó?|Tres|Una|Siete
* ¿Quién hizo hablar al asna?|Dios|Balac|Moisés
* ¿Qué hizo Balaam al final?|Bendijo a Israel|Lo maldijo|Se quedó mudo
Débora, la jueza|Jueces 4-5|Débora era profetisa y juzgaba al pueblo debajo de una palma. Le dijo a Barac que Dios le daría la victoria sobre Sísara.¶Barac contestó: "Si tú fueres conmigo, yo iré". Y Débora fue.¶Sísara tenía novecientos carros de hierro, pero Dios lo derrotó. Débora y Barac cantaron.|Dios usa a hombres y mujeres que se atreven a obedecer.
* ¿Dónde juzgaba Débora?|Debajo de una palma|En un palacio|En un barco
* ¿Quién no quiso ir sin ella?|Barac|Sísara|Gedeón
* ¿Cuántos carros tenía Sísara?|Novecientos|Diez|Doce
* ¿Qué hicieron después de ganar?|Cantaron|Lloraron|Huyeron
* ¿Qué era Débora?|Profetisa y jueza|Reina|Cocinera
Dios escoge a David|1 Samuel 16|Dios mandó a Samuel a casa de Isaí para ungir a un nuevo rey. Samuel vio al hijo mayor, alto y fuerte, y pensó que era él.¶Dios le dijo: "El hombre mira lo que está delante de sus ojos, mas Jehová mira el corazón".¶Pasaron siete hijos. Faltaba David, el menor, que cuidaba las ovejas. Él era.|Dios ve en ti lo que otros no ven.
* ¿A casa de quién fue Samuel?|De Isaí|De Saúl|De Booz
* ¿Qué mira Jehová?|El corazón|La estatura|La ropa
* ¿Cuántos hijos pasaron antes?|Siete|Dos|Doce
* ¿Dónde estaba David?|Con las ovejas|En la guerra|Dormido
* ¿Con qué lo ungió Samuel?|Con aceite|Con agua|Con miel
David no se venga|1 Samuel 24|Saúl buscaba a David para matarlo. Un día entró solo a una cueva, sin saber que David estaba escondido al fondo.¶Los hombres de David le dijeron que aprovechara. Él solo cortó la orilla del manto, y hasta eso le dolió.¶Afuera le gritó: "No extenderé mi mano contra mi señor". Saúl lloró.|No devuelvas mal por mal. Deja la justicia en manos de Dios.
* ¿Dónde se escondía David?|En una cueva|En un árbol|En un pozo
* ¿Qué cortó David?|La orilla del manto|Una cuerda|El cabello de Saúl
* ¿Qué le aconsejaban sus hombres?|Que matara a Saúl|Que se fuera|Que orara
* ¿Qué hizo Saúl al final?|Lloró|Se rió|Lo atacó
* ¿Quién quería matar a David?|Saúl|Jonatán|Samuel
Un lugar en la mesa del rey|2 Samuel 9|David ya era rey y preguntó: "¿Queda alguien de la casa de Saúl, a quien haga yo misericordia por amor de Jonatán?".¶Quedaba Mefi-boset, hijo de Jonatán, que no podía caminar bien. Llegó con miedo.¶David le devolvió las tierras de su familia y lo sentó a comer a su mesa todos los días.|Cumple lo que prometes y dale lugar al que se siente menos.
* ¿De quién era hijo Mefi-boset?|De Jonatán|De David|De Samuel
* ¿Qué problema tenía?|No caminaba bien|No veía|No oía
* ¿Dónde lo sentó David?|A su mesa|En la puerta|En el establo
* ¿Por amor de quién lo ayudó?|De Jonatán|De Goliat|De Salomón
* ¿Cómo llegó Mefi-boset?|Con miedo|Enojado|Cantando
La harina que no se acabó|1 Reyes 17|No llovía, y había hambre. Dios cuidó a Elías junto a un arroyo, y unos cuervos le llevaban pan y carne.¶Después lo mandó con una viuda de Sarepta. Ella tenía solo un puño de harina y un poco de aceite para la última comida.¶Le dio primero a Elías, y la harina y el aceite no se acabaron.|Comparte con fe, aunque tengas poco.
* ¿Qué animales alimentaron a Elías?|Cuervos|Ovejas|Palomas
* ¿Dónde vivía la viuda?|En Sarepta|En Belén|En Jericó
* ¿Qué le quedaba?|Harina y aceite|Pescado|Queso
* ¿A quién le dio primero?|A Elías|A su vecina|Al rey
* ¿Por qué había hambre?|No llovía|Hubo un incendio|Hubo una guerra
Carros de fuego|2 Reyes 6|El rey de Siria mandó de noche un ejército para atrapar a Eliseo. En la mañana, su criado se asustó mucho.¶Eliseo le dijo: "No hayas miedo: porque más son los que están con nosotros que los que están con ellos". Oró, y el criado vio el monte lleno de caballos y carros de fuego.¶Los enemigos quedaron ciegos. Eliseo les dio de comer y los mandó a su casa.|Aunque no lo veas, Dios te está cuidando.
* ¿Quién se asustó?|El criado|Eliseo|El rey
* ¿De qué estaba lleno el monte?|De carros de fuego|De ovejas|De nieve
* ¿Qué pidió Eliseo en su oración?|Que abriera sus ojos|Que lloviera|Que huyeran
* ¿Qué les dio Eliseo a los enemigos?|De comer|Un castigo|Dinero
* ¿De dónde era el ejército?|De Siria|De Egipto|De Roma
El rey Josías y el libro perdido|2 Reyes 22-23|Josías empezó a reinar a los ocho años y buscó a Dios.¶Mientras arreglaban el templo, el sacerdote Hilcías halló el libro de la ley. Se lo leyeron al rey, y él rasgó su ropa al ver cuánto habían desobedecido.¶Josías reunió a todos, leyó el libro, quitó los ídolos y celebró la Pascua.|Cuando la Palabra se vuelve a abrir, las cosas cambian.
* ¿A qué edad empezó a reinar?|A los ocho años|A los veinte|A los cuarenta
* ¿Qué hallaron en el templo?|El libro de la ley|Una espada|Un tesoro
* ¿Quién lo halló?|Hilcías|Elías|Isaías
* ¿Qué hizo el rey al oírlo?|Rasgó su ropa|Se durmió|Se rió
* ¿Qué fiesta celebró?|La Pascua|Su cumpleaños|Pentecostés
La escritura en la pared|Daniel 5|El rey Belsasar hizo un banquete y bebió en los vasos sagrados del templo de Dios.¶De pronto apareció una mano que escribía en la pared. El rey tembló, y nadie entendía las palabras.¶Daniel las explicó: "Pesado has sido en balanza, y fuiste hallado falto". Esa misma noche perdió el reino.|No te burles de lo que es de Dios.
* ¿Qué apareció en la pared?|Una mano que escribía|Una luz|Un león
* ¿Quién explicó las palabras?|Daniel|José|Elías
* ¿De dónde eran los vasos?|Del templo de Dios|De Egipto|Del mercado
* ¿Cuándo perdió el reino?|Esa misma noche|Al año|Nunca
* ¿Cómo se llamaba el rey?|Belsasar|David|Herodes
Job confía en el dolor|Job 1-42|Job era un hombre recto que tenía muchos bienes y una familia grande. En poco tiempo perdió todo, y después enfermó.¶Sus amigos dijeron que era castigo por algo malo, pero se equivocaban. Job lloró, hizo preguntas y dijo: "Yo sé que mi Redentor vive".¶Dios le habló, y Job entendió que podía confiar en él. Oró por sus amigos, y Dios lo restauró.|Sufrir no siempre es castigo. Dios sigue contigo.
* ¿Cómo era Job?|Recto|Mentiroso|Flojo
* ¿Qué pensaban sus amigos?|Que era castigo|Que era un juego|Que era un sueño
* ¿Qué dijo Job?|Mi Redentor vive|No hay Dios|Quiero volver a Egipto
* ¿Por quiénes oró al final?|Por sus amigos|Por el rey|Por los soldados
* ¿Tenían razón sus amigos?|No|Sí|En todo
Los sabios del oriente|Mateo 2|Unos sabios vieron una estrella y viajaron desde lejos para adorar al rey de los judíos. Herodes se turbó y quiso engañarlos.¶Hallaron al niño con María y lo adoraron. Le dieron oro, incienso y mirra.¶Dios les avisó en sueños que no volvieran con Herodes, y José llevó a su familia a Egipto.|Busca a Jesús, aunque el camino sea largo, y dale lo mejor.
* ¿Qué siguieron los sabios?|Una estrella|Un río|Un mapa
* ¿Qué regalos llevaron?|Oro, incienso y mirra|Pan y vino|Ovejas y miel
* ¿Quién quiso engañarlos?|Herodes|José|Juan
* ¿A dónde huyó la familia?|A Egipto|A Roma|A Siria
* ¿Cuántos sabios dice la Biblia que eran?|No dice cuántos|Tres|Doce
Jesús a los doce años|Lucas 2|La familia de Jesús fue a Jerusalén para la Pascua. De regreso, María y José se dieron cuenta de que no venía con ellos.¶Lo buscaron tres días. Estaba en el templo, oyendo a los maestros y haciéndoles preguntas.¶"En los negocios de mi Padre me conviene estar", les dijo. Volvió a casa y los obedecía.|Se puede amar la Palabra desde niño, y también obedecer en casa.
* ¿Cuántos años tenía Jesús?|Doce|Siete|Veinte
* ¿Cuántos días lo buscaron?|Tres|Uno|Diez
* ¿Dónde estaba?|En el templo|En el mercado|En un barco
* ¿Qué fiesta era?|La Pascua|Pentecostés|Una boda
* ¿Qué hacía al volver a casa?|Obedecía|Se escondía|Peleaba
La gran pesca|Lucas 5|Pedro había trabajado toda la noche sin pescar nada. Jesús le dijo que echara otra vez la red.¶"En tu palabra echaré la red", contestó. Sacaron tantos peces que la red se rompía y se llenaron dos barcas.¶Pedro cayó de rodillas. Jesús le dijo: "No temas: desde ahora pescarás hombres". Lo dejaron todo y lo siguieron.|Obedece otra vez, aunque ya estés cansado.
* ¿Cuánto habían pescado en la noche?|Nada|Cien peces|Dos peces
* ¿En qué palabra echó Pedro la red?|En la de Jesús|En la de Juan|En la suya
* ¿Cuántas barcas se llenaron?|Dos|Una|Doce
* ¿Qué pescaría Pedro desde entonces?|Hombres|Ballenas|Perlas
* ¿Qué hicieron al llegar a tierra?|Siguieron a Jesús|Vendieron la barca|Se durmieron
La mujer del pozo|Juan 4|Jesús, cansado, se sentó junto a un pozo en Samaria y le pidió agua a una mujer. Ella se sorprendió, porque judíos y samaritanos no se trataban.¶Jesús le habló del agua viva y le mostró que conocía toda su vida, sin despreciarla.¶Ella dejó su cántaro y corrió a contarlo. Muchos creyeron.|Jesús conoce tu historia y aun así te busca.
* ¿Qué le pidió Jesús?|Agua|Pan|Dinero
* ¿De dónde era la mujer?|De Samaria|De Roma|De Egipto
* ¿Qué le ofreció Jesús?|Agua viva|Oro|Una casa
* ¿Qué dejó junto al pozo?|Su cántaro|Su manto|Sus zapatos
* ¿Qué hizo después?|Avisó a su pueblo|Se escondió|Se enojó
Cuatro amigos y un techo|Marcos 2|Un hombre no podía caminar. Cuatro amigos lo llevaron a Jesús, pero la casa estaba llena.¶Subieron, abrieron el techo y lo bajaron en su lecho. Jesús le dijo: "Hijo, tus pecados te son perdonados".¶Unos pensaron: "¿Quién puede perdonar pecados, sino solo Dios?". Jesús lo sanó para que supieran quién era él.|Jesús perdona porque es Dios. Lleva a tus amigos a él.
* ¿Cuántos amigos lo llevaron?|Cuatro|Dos|Diez
* ¿Por dónde lo bajaron?|Por el techo|Por la ventana|Por la puerta
* ¿Qué hizo Jesús primero?|Perdonó sus pecados|Cerró la casa|Pidió agua
* ¿Quién puede perdonar pecados?|Solo Dios|Un rey|Un ángel
* ¿Cómo salió el hombre?|Caminando|Cargado|Dormido
Jairo y la mujer del manto|Marcos 5|Jairo le rogó a Jesús que fuera a sanar a su hija de doce años. En el camino, una mujer enferma desde hacía doce años tocó su manto y sanó.¶Jesús se detuvo: "Hija, tu fe te ha hecho salva".¶Avisaron que la niña había muerto. Jesús dijo: "No temas, cree solamente". La tomó de la mano y ella se levantó.|Para Jesús no es tarde, y tiene tiempo para todos.
* ¿Cuántos años tenía la niña?|Doce|Cinco|Veinte
* ¿Qué tocó la mujer?|El manto de Jesús|Su mano|La puerta
* ¿Qué le dijo Jesús a Jairo?|No temas, cree solamente|Ya es tarde|Vete a dormir
* ¿Qué hizo la niña?|Se levantó|Se escondió|Lloró
* ¿Cuántos años llevaba enferma la mujer?|Doce|Uno|Cuarenta
La oveja perdida|Lucas 15|Un pastor tenía cien ovejas y perdió una. Dejó a las noventa y nueve y salió a buscarla.¶Cuando la halló, no le pegó: la puso sobre sus hombros, contento.¶Llamó a sus amigos para celebrar. Jesús dijo que así hay gozo en el cielo por un pecador que se arrepiente.|Para Dios, uno solo importa. Tú importas.
* ¿Cuántas ovejas tenía?|Cien|Diez|Cincuenta
* ¿Cuántas se perdieron?|Una|Tres|Noventa y nueve
* ¿Cómo la cargó?|En sus hombros|En un carro|En una red
* ¿Qué hizo al volver?|Celebró|La vendió|La regañó
* ¿Cuándo hay gozo en el cielo?|Cuando alguien se arrepiente|Cuando llueve|En la cosecha
El ciego Bartimeo|Marcos 10|Bartimeo era ciego y pedía limosna junto al camino. Oyó que pasaba Jesús y gritó: "¡Hijo de David, ten misericordia de mí!".¶Lo callaban, pero él gritaba más. Jesús se detuvo y lo llamó.¶"¿Qué quieres que te haga?", le preguntó. "Maestro, que cobre la vista". Al instante vio y lo siguió.|No dejes que te callen cuando buscas a Jesús.
* ¿Qué problema tenía Bartimeo?|Era ciego|Era mudo|Era cojo
* ¿Cómo llamó a Jesús?|Hijo de David|Rey de Roma|Profeta Elías
* ¿Qué hacía la gente?|Lo callaba|Lo ayudaba|Lo cargaba
* ¿Qué pidió?|Ver|Dinero|Comida
* ¿Qué hizo al sanar?|Siguió a Jesús|Se fue a dormir|Buscó su capa
La entrada a Jerusalén|Mateo 21|Jesús entró a Jerusalén montado en un pollino, como lo había anunciado el profeta Zacarías.¶La gente tendía sus mantos y ramas en el camino y gritaba: "¡Hosanna! ¡Bendito el que viene en el nombre del Señor!".¶Después entró al templo y echó a los que vendían ahí: "Mi casa, casa de oración será llamada".|Recibe a Jesús como Rey, también cuando corrige.
* ¿En qué entró Jesús?|En un pollino|En un caballo|En un carro
* ¿Qué gritaba la gente?|Hosanna|Fuera|Silencio
* ¿Qué tendían en el camino?|Mantos y ramas|Flores|Redes
* ¿Quién lo había anunciado?|Zacarías|Jonás|Salomón
* ¿Cómo debe ser la casa de Dios?|Casa de oración|Un mercado|Un palacio
Jesús lava los pies|Juan 13|En la última cena, Jesús se levantó, tomó una toalla y se puso a lavar los pies de sus discípulos. Era trabajo de siervos.¶Pedro no quería dejarse. Jesús le dijo que si no lo lavaba, no tendría parte con él.¶"Ejemplo os he dado", les dijo, "para que como yo os he hecho, vosotros también hagáis".|El más grande es el que sirve.
* ¿Qué tomó Jesús?|Una toalla|Una espada|Una vara
* ¿Quién no quería dejarse?|Pedro|Juan|Andrés
* ¿De quién era ese trabajo?|De los siervos|De los reyes|De los niños
* ¿Qué nos dejó Jesús?|Un ejemplo|Una casa|Un mapa
* ¿Cuándo pasó?|En la última cena|En la boda|En el desierto
El camino a Emaús|Lucas 24|Dos discípulos caminaban tristes a Emaús. Un hombre se les acercó y les explicó lo que las Escrituras decían del Cristo. No lo reconocieron.¶Lo invitaron a quedarse. Al partir el pan se les abrieron los ojos: ¡era Jesús!¶"¿No ardía nuestro corazón en nosotros?", dijeron, y regresaron corriendo a Jerusalén.|Jesús camina contigo, aunque no te des cuenta.
* ¿A dónde iban?|A Emaús|A Belén|A Damasco
* ¿Cuándo lo reconocieron?|Al partir el pan|Al saludarlo|En el camino
* ¿Qué les explicó Jesús?|Las Escrituras|El clima|Un juego
* ¿Cómo iban al principio?|Tristes|Contentos|Corriendo
* ¿Qué hicieron después?|Volvieron a Jerusalén|Se durmieron|Se fueron a pescar
El desayuno en la playa|Juan 21|Pedro y otros pescaron toda la noche sin sacar nada. Alguien les dijo desde la playa que echaran la red a la derecha, y salieron ciento cincuenta y tres peces.¶Era Jesús. Los esperaba con brasas, pescado y pan.¶Tres veces le preguntó a Pedro si lo amaba, y tres veces le dijo que cuidara sus ovejas.|Jesús restaura al que falló y le vuelve a dar trabajo.
* ¿Cuántos peces sacaron?|Ciento cincuenta y tres|Doce|Mil
* ¿Qué les preparó Jesús?|Pescado y pan|Cordero|Fruta
* ¿Cuántas veces le preguntó a Pedro si lo amaba?|Tres|Una|Siete
* ¿Qué le encargó?|Cuidar sus ovejas|Vender peces|Hacer una barca
* ¿Hacia qué lado echaron la red?|A la derecha|A la izquierda|Atrás
Esteban perdona|Hechos 6-7|Esteban servía repartiendo ayuda a las viudas, y estaba lleno de fe y del Espíritu Santo. Lo acusaron con mentiras.¶Contó la historia de su pueblo con valor. Enojados, lo sacaron de la ciudad y le tiraron piedras.¶Él oró: "Señor Jesús, recibe mi espíritu", y pidió: "Señor, no les imputes este pecado".|Quien está lleno de Dios puede perdonar hasta lo peor.
* ¿A quiénes ayudaba Esteban?|A las viudas|A los soldados|A los reyes
* ¿Cómo lo acusaron?|Con mentiras|Con pruebas|Con cartas
* ¿A quién le entregó su espíritu?|Al Señor Jesús|A Pedro|A un ángel
* ¿Qué pidió para sus enemigos?|Perdón|Castigo|Dinero
* ¿Quién cuidaba la ropa de los que lo apedreaban?|Saulo|Tomás|Cornelio
Un ángel abre la cárcel|Hechos 12|Herodes metió a Pedro en la cárcel, encadenado entre dos soldados. La iglesia oraba por él sin cesar.¶En la noche, un ángel lo despertó, las cadenas se cayeron y la puerta de hierro se abrió sola.¶Pedro tocó en casa de María. La muchacha Rode se alegró tanto que corrió a avisar y se le olvidó abrirle.|Dios oye cuando la iglesia ora unida.
* ¿Quién metió a Pedro en la cárcel?|Herodes|Pilato|César
* ¿Qué hacía la iglesia?|Oraba|Dormía|Huía
* ¿Quién lo despertó?|Un ángel|Un soldado|Juan
* ¿Qué se le olvidó a Rode?|Abrir la puerta|Su nombre|La comida
* ¿Entre cuántos soldados dormía?|Dos|Cinco|Diez
El naufragio de Pablo|Hechos 27-28|Pablo iba preso en barco rumbo a Roma. Una tormenta duró muchos días, y perdieron la esperanza.¶Un ángel le dijo que nadie moriría. Pablo los animó a comer y dio gracias a Dios delante de todos.¶El barco se rompió, pero las doscientas setenta y seis personas llegaron a tierra. En la isla de Malta, una víbora mordió a Pablo y no le pasó nada.|En la tormenta, tu fe puede animar a los demás.
* ¿A dónde llevaban a Pablo?|A Roma|A Belén|A Egipto
* ¿Cuántas personas murieron?|Ninguna|Diez|Cien
* ¿A qué isla llegaron?|Malta|Chipre|Creta
* ¿Qué mordió a Pablo?|Una víbora|Un perro|Un pez
* ¿Qué hizo Pablo antes de comer?|Dio gracias|Se quejó|Lloró
`.trim().split('\n').reduce((l, r) => {
  if (r[0] === '*') { const [q, ...o] = r.slice(2).split('|'); l.at(-1).p.push([q, o]); }
  else { const [t, c, x, e] = r.split('|'); l.push({ t, c, x: x.split('¶'), e, p: [] }); }
  return l;
}, []);

// Las historias nuevas se agregan al final de la lista, para no perder lo que cada quien ya leyó.
// Aquí se dice después de cuál va cada una: 'nueva': 'la de antes'
const LUGAR = {
'Los doce espías': 'Maná y mandamientos',
'La serpiente de bronce': 'Los doce espías',
'Balaam y su asna': 'La serpiente de bronce',
'Débora, la jueza': 'Rahab y las murallas de Jericó',
'Dios escoge a David': 'Ana y el niño Samuel',
'David no se venga': 'David y Jonatán',
'Un lugar en la mesa del rey': 'David no se venga',
'La harina que no se acabó': 'Salomón pide sabiduría',
'Carros de fuego': 'Naamán se lava siete veces',
'El rey Josías y el libro perdido': 'Carros de fuego',
'La escritura en la pared': 'Los tres jóvenes en el horno',
'Job confía en el dolor': 'Nehemías levanta el muro',
'Los sabios del oriente': 'Nace Jesús',
'Jesús a los doce años': 'Los sabios del oriente',
'La gran pesca': 'La tentación en el desierto',
'La mujer del pozo': 'El agua hecha vino',
'Cuatro amigos y un techo': 'La gran pesca',
'Jairo y la mujer del manto': 'Jesús calma la tormenta',
'La oveja perdida': 'El buen samaritano',
'El ciego Bartimeo': 'El hijo que regresó',
'La entrada a Jerusalén': 'Lázaro, sal fuera',
'Jesús lava los pies': 'La entrada a Jerusalén',
'El camino a Emaús': 'La cruz y la tumba vacía',
'El desayuno en la playa': 'Tomás ve al Señor',
'Esteban perdona': 'El cojo de la puerta Hermosa',
'Un ángel abre la cárcel': 'La casa de Cornelio',
'El naufragio de Pablo': 'Cantos en la cárcel'
};
const ORDEN = HISTORIAS.map((_, i) => i).filter(i => !LUGAR[HISTORIAS[i].t]);
HISTORIAS.forEach((h, i) => { if (LUGAR[h.t]) ORDEN.splice(ORDEN.findIndex(j => HISTORIAS[j].t === LUGAR[h.t]) + 1, 0, i); });

// Más preguntas para la trivia: pregunta | correcta | otras dos
const TRIVIA = `
¿Quién venció a Goliat?|David|Saúl|Sansón
¿En qué ciudad nació Jesús?|Belén|Nazaret|Jerusalén
¿Quién estuvo dentro de un gran pez?|Jonás|Pedro|Elías
¿A quién echaron en el foso de los leones?|Daniel|José|Pablo
¿Cuántos discípulos escogió Jesús?|Doce|Diez|Siete
¿Quién bautizó a Jesús?|Juan el Bautista|Pedro|Felipe
¿Quién negó a Jesús tres veces?|Pedro|Tomás|Andrés
¿Quién subió a un árbol para ver a Jesús?|Zaqueo|Mateo|Lázaro
¿Cuál es el primer libro de la Biblia?|Génesis|Salmos|Mateo
¿Cuál es el último libro de la Biblia?|Apocalipsis|Judas|Hechos
¿Cuántos libros tiene la Biblia?|66|50|72
¿Qué día se derramó el Espíritu Santo?|Pentecostés|La Pascua|El sábado
¿En qué nombre mandó Pedro bautizarse en Hechos 2:38?|Jesucristo|Moisés|Juan
¿Cuántas personas se bautizaron el día de Pentecostés?|Como tres mil|Doce|Como cien
¿Qué fue primero el trabajo de Pedro?|Pescador|Médico|Carpintero
¿Quién escribió el libro de los Hechos?|Lucas|Pablo|Marcos
¿A quién resucitó Jesús después de cuatro días?|Lázaro|Jairo|Esteban
¿Qué construyó Salomón?|El templo|El arca|La torre de Babel
¿Quién fue la reina valiente que salvó a su pueblo?|Ester|Rut|Dalila
¿Con cuántos panes alimentó Jesús a cinco mil?|Cinco|Doce|Siete
¿Quién guió al pueblo después de Moisés?|Josué|Caleb|Aarón
¿Qué perdió Sansón cuando le cortaron el cabello?|La fuerza|La vista|La voz
¿Quién era la suegra de Rut?|Noemí|Sara|Marta
¿Cómo se llamaba Pablo antes?|Saulo|Simón|Silas
¿En qué lugar oró Jesús antes de ser arrestado?|Getsemaní|Betania|Capernaum
¿Quiénes cantaban en la cárcel a medianoche?|Pablo y Silas|Pedro y Juan|David y Jonatán
¿De dónde era el eunuco que bautizó Felipe?|Etiopía|Roma|Egipto
¿Cuántos días estuvo Lázaro en el sepulcro?|Cuatro|Tres|Siete
¿Qué dice Deuteronomio 6:4 de Dios?|Que es uno|Que son dos|Que son tres
¿Qué animal habló con Balaam?|Un asno|Un león|Un cuervo
¿Cuántas personas se salvaron en el arca de Noé?|Ocho|Dos|Cuarenta
¿Quién fue el hombre que más años vivió?|Matusalén|Adán|Noé
¿Quién se convirtió en estatua de sal?|La esposa de Lot|Sara|Agar
¿Cuántos hijos varones tuvo Jacob?|Doce|Siete|Tres
¿Quién era el hermano de Moisés?|Aarón|Josué|Caleb
¿Qué comida cayó del cielo?|Maná|Uvas|Pescado
¿Qué hizo Aarón con el oro del pueblo?|Un becerro|Una corona|Un arca
¿Qué guardaba el arca del pacto?|Las tablas de la ley|Dinero|Ropa
¿Qué espía confió en Dios junto con Josué?|Caleb|Coré|Acán
¿Quién fue el primer rey de Israel?|Saúl|David|Salomón
¿Quién ungió a David como rey?|Samuel|Natán|Elías
¿Qué profeta reprendió a David?|Natán|Jonás|Joel
¿Qué hijo de David se rebeló contra él?|Absalón|Salomón|Jonatán
¿Qué reina visitó a Salomón?|La de Sabá|Ester|Jezabel
¿Quién era la esposa del rey Acab?|Jezabel|Ester|Rut
¿En qué subió Elías al cielo?|En un torbellino|En una nube de polvo|En una escalera
¿Quién siguió la obra de Elías?|Eliseo|Isaías|Amós
¿Qué rey oró y vivió quince años más?|Ezequías|Saúl|Acab
¿A qué ciudad llevaron cautivo a Daniel?|A Babilonia|A Roma|A Nínive
¿Qué profeta vio un valle de huesos secos?|Ezequiel|Daniel|Oseas
¿A qué profeta echaron en una cisterna?|A Jeremías|A Joel|A Malaquías
¿Cuál es el capítulo más largo de la Biblia?|Salmo 119|Salmo 23|Génesis 1
¿Cuál es el último libro del Antiguo Testamento?|Malaquías|Zacarías|Daniel
¿Quién escribió muchos de los Salmos?|David|Pedro|Noé
¿En qué libro están los consejos de Salomón?|Proverbios|Hechos|Éxodo
¿Quiénes eran los papás de Juan el Bautista?|Zacarías y Elisabet|José y María|Aquila y Priscila
¿Qué comía Juan el Bautista?|Langostas y miel|Pan y uvas|Pescado
¿De qué trabajaba José, el esposo de María?|Carpintero|Pescador|Pastor
¿Quiénes eran los hermanos hijos de Zebedeo?|Jacobo y Juan|Pedro y Andrés|Marta y María
¿Quién entregó a Jesús?|Judas Iscariote|Pedro|Tomás
¿Por cuántas monedas lo entregó?|Treinta|Diez|Cien
¿Quién se lavó las manos?|Pilato|Herodes|César
¿A quién soltaron en lugar de Jesús?|A Barrabás|A Judas|A Bernabé
¿Quién ayudó a cargar la cruz?|Simón de Cirene|Pedro|Nicodemo
¿Quién prestó su sepulcro para Jesús?|José de Arimatea|Zaqueo|Lázaro
¿Quién vio primero a Jesús resucitado, según Marcos?|María Magdalena|Tomás|Felipe
¿Desde qué monte subió Jesús al cielo?|El de los Olivos|El Sinaí|El Carmelo
¿Quién tomó el lugar de Judas?|Matías|Pablo|Silas
¿Quién vendía púrpura en Filipos?|Lidia|Dorcas|Priscila
¿Quién hacía ropa para las viudas?|Dorcas|Lidia|Marta
¿Quién se durmió y cayó de una ventana?|Eutico|Timoteo|Tito
¿Quién era compañero de viaje de Pablo?|Silas|Caleb|Natán
¿Dónde estaba Juan cuando vio el Apocalipsis?|En la isla de Patmos|En Roma|En Belén
¿A cuántas iglesias escribió en Apocalipsis?|Siete|Tres|Doce
¿Qué dice Juan 11:35?|Y lloró Jesús|Jesús oró|Jesús comió
¿Cuántos libros tiene el Nuevo Testamento?|27|39|12
¿Cuántos libros tiene el Antiguo Testamento?|39|27|50
¿Cuáles son los cuatro Evangelios?|Mateo, Marcos, Lucas y Juan|Mateo, Pedro, Lucas y Juan|Marcos, Pablo, Juan y Judas
¿Qué oración enseñó Jesús?|El Padre nuestro|El Salmo 23|El cántico de María
¿Cuál es el primer fruto del Espíritu en Gálatas 5?|El amor (caridad)|La fe|La paz
¿Qué pieza de la armadura es la Palabra de Dios?|La espada|El escudo|El yelmo
¿Qué pieza de la armadura es la fe?|El escudo|La coraza|El calzado
¿Cuántas veces hay que perdonar, según Jesús?|Setenta veces siete|Siete|Tres
¿Qué construyó el hombre prudente sobre la roca?|Su casa|Un barco|Un altar
¿Cuántas vírgenes eran prudentes?|Cinco|Diez|Dos
¿Qué dio la viuda pobre en el templo?|Dos monedas|Una oveja|Aceite
¿Cuántos leprosos sanó Jesús en un mismo encuentro?|Diez|Uno|Siete
¿Cuántos volvieron a darle gracias?|Uno|Diez|Ninguno
¿Quién estaba ocupada mientras María escuchaba a Jesús?|Marta|Ana|Rut
¿Qué rey mandó matar a los niños de Belén?|Herodes|David|Ciro
¿Qué rey permitió volver a los judíos a su tierra?|Ciro|Faraón|Nabucodonosor
¿En qué ciudad llamaron cristianos por primera vez a los discípulos?|Antioquía|Roma|Corinto
¿Qué cruzó el pueblo para entrar a la tierra prometida?|El río Jordán|El mar de Galilea|El Nilo
`.trim().split('\n').map(r => { const [q, ...o] = r.split('|'); return [q, o]; });

// ¿Quién soy?: nombre | tres pistas, de difícil a fácil
const QUIEN = `
Noé|Tuve tres hijos|Dios me mandó construir algo muy grande|Metí animales en un arca
Moisés|Mi hermana me vigiló desde los juncos|Fui pastor en el desierto|Pasé el mar en seco con mi pueblo
José|Interpreté sueños en la cárcel|Mis hermanos me vendieron|Mi papá me regaló una túnica de colores
Abraham|Salí de mi tierra sin saber a dónde iba|Dios me mandó contar las estrellas|Fui papá de Isaac a los cien años
David|Toqué el arpa para un rey|Cuidaba las ovejas de mi papá|Vencí a un gigante con una honda
Ester|Me crió mi primo Mardoqueo|Llegué a ser reina|Arriesgué la vida para salvar a mi pueblo
Daniel|Oraba tres veces al día|Viví en Babilonia|Dormí entre leones
Jonás|Me subí a un barco para huir|Prediqué en Nínive|Estuve tres días dentro de un pez
Pedro|Mi hermano se llama Andrés|Caminé un poco sobre el agua|Negué a Jesús y lloré; luego prediqué en Pentecostés
Pablo|Era fabricante de tiendas|Una luz me tiró al suelo camino a Damasco|Escribí muchas cartas a las iglesias
Rut|Era de Moab|Recogía espigas en el campo de Booz|Le dije a Noemí: tu pueblo será mi pueblo
Sansón|Desde niño no me cortaban el cabello|Maté un león con las manos|Dalila me engañó
Jacob|Usé una piedra de almohada|Tuve doce hijos|Me cambiaron el nombre por Israel
Zaqueo|Era rico y cobraba impuestos|Soy bajito|Me subí a un árbol para ver a Jesús
Rebeca|Fui muy amable junto a un pozo|Di de beber a diez camellos|Me casé con Isaac
María|Un ángel me visitó en Nazaret|Viajé a Belén|Soy la mamá de Jesús
Samuel|Mi mamá me entregó a Dios|De niño oí que me llamaban de noche|Ungí a Saúl y a David
Elías|Unos cuervos me dieron de comer|Me escondí en una cueva|Pedí fuego del cielo en el Carmelo
Eliseo|Dejé mis bueyes para seguir a un profeta|Ayudé a una viuda con su aceite|Mandé a Naamán a lavarse
Salomón|Mi papá fue rey|Escribí proverbios|Construí el templo y pedí sabiduría
Gedeón|Me escondía para limpiar el trigo|Puse un vellón de lana en el suelo|Gané con trescientos hombres
Débora|Me sentaba debajo de una palma|Era profetisa y jueza|Fui con Barac a la batalla
Josué|Serví a Moisés|Fui uno de los doce espías|Marché alrededor de Jericó
Job|Tenía muchos animales|Mis amigos no me entendieron|Perdí todo y seguí confiando en Dios
Nehemías|Servía la copa al rey de Persia|Lloré por mi ciudad|Levanté el muro de Jerusalén
Isaías|Vi al Señor en un trono alto|Un carbón tocó mis labios|Anuncié que una virgen concebiría
Jeremías|Dije que era muy joven|Me echaron en una cisterna|Lloré por Jerusalén
Juan el Bautista|Mi papá se quedó mudo por un tiempo|Comía langostas y miel|Bauticé a Jesús
Tomás|Era uno de los doce|No estaba cuando llegó Jesús|Quise ver las heridas para creer
Mateo|Trabajaba sentado en una mesa|Cobraba impuestos|Escribí el primer Evangelio
Marta|Vivía en Betania|Me afanaba en la cocina|Mi hermano Lázaro resucitó
Nicodemo|Era maestro en Israel|Fui a ver a Jesús de noche|Jesús me habló de nacer otra vez
Esteban|Repartía ayuda a las viudas|Me acusaron con mentiras|Perdoné a los que me apedrearon
Felipe|Prediqué en Samaria|Corrí junto a un carro|Bauticé a un etíope
Cornelio|Era centurión|Un ángel me dijo que llamara a Pedro|Recibí el Espíritu Santo en mi casa
Timoteo|Mi abuela se llamaba Loida|Era joven y servía en la iglesia|Pablo me escribió dos cartas
Lázaro|Vivía en Betania|Enfermé y morí|Jesús me llamó y salí del sepulcro
Sara|Me reí de una promesa|Me cambiaron el nombre|Tuve a Isaac siendo anciana
Agar|Era de Egipto|Huí al desierto|Llamé a Dios el que me ve
Lidia|Era de Tiatira|Vendía púrpura|Me bauticé en Filipos con mi familia
`.trim().split('\n').map(r => r.split('|'));

// Memorama: personaje y lo que hizo
const PARES = [['Noé', 'El arca'], ['Moisés', 'El mar'], ['David', 'La honda'], ['José', 'La túnica'], ['Jonás', 'El pez'], ['Daniel', 'Los leones'], ['Eva', 'La serpiente'], ['Zaqueo', 'El árbol'], ['Jacob', 'La escalera'], ['Sansón', 'El cabello'], ['Pedro', 'La red'], ['Rebeca', 'El pozo'], ['Elías', 'Los cuervos'], ['Gedeón', 'El vellón'], ['Ester', 'La corona'], ['Salomón', 'El templo'], ['Rut', 'Las espigas'], ['Josué', 'Jericó'], ['Nehemías', 'El muro'], ['Naamán', 'El Jordán'], ['Tomás', 'Las heridas'], ['Pablo', 'Damasco'], ['Balaam', 'El asna'], ['Lázaro', 'El sepulcro'], ['Abraham', 'Las estrellas'], ['Mateo', 'Los impuestos'], ['Samuel', 'El aceite'], ['Lidia', 'La púrpura']];
// Sopa de letras: sin acentos ni espacios, máximo 9 letras
const SOPAS = [['Génesis', ['ADAN', 'EVA', 'ABEL', 'NOE', 'ABRAHAM', 'SARA', 'ISAAC', 'JACOB']], ['Éxodo', ['MOISES', 'AARON', 'FARAON', 'EGIPTO', 'MANA', 'ZARZA', 'SINAI', 'VARA']], ['Jesús y sus amigos', ['JESUS', 'PEDRO', 'JUAN', 'ANDRES', 'FELIPE', 'TOMAS', 'MATEO', 'MARTA']], ['La iglesia', ['FE', 'AMOR', 'BIBLIA', 'ORAR', 'BAUTISMO', 'TEMPLO', 'HIMNO', 'PAZ']], ['Reyes y profetas', ['SAUL', 'DAVID', 'SALOMON', 'ELIAS', 'ELISEO', 'ISAIAS', 'JONAS', 'DANIEL']], ['Mujeres de la Biblia', ['RUT', 'ESTER', 'DEBORA', 'ANA', 'MARIA', 'LIDIA', 'REBECA', 'MARTA']], ['Lugares', ['BELEN', 'JERICO', 'NINIVE', 'JORDAN', 'SAMARIA', 'CANA', 'ROMA', 'EFESO']], ['Fruto del Espíritu', ['AMOR', 'GOZO', 'PAZ', 'PACIENCIA', 'BONDAD', 'FE', 'TEMPLANZA']], ['Armadura de Dios', ['CINTO', 'CORAZA', 'CALZADO', 'ESCUDO', 'YELMO', 'ESPADA', 'VERDAD', 'FE']], ['La primera iglesia', ['PEDRO', 'PABLO', 'SILAS', 'ESTEBAN', 'FELIPE', 'CORNELIO', 'TIMOTEO', 'BERNABE']]];
