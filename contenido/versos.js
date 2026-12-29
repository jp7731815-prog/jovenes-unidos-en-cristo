// QUÉ SIGNIFICA CADA VERSÍCULO. Un renglón por versículo o grupo de versículos:   cita|qué quiere decir|para tu vida
// Si un versículo no está aquí, la app muestra la explicación de su pasaje (pasajes.js).
const VERSOS = `
Génesis 1:1|Antes de que existiera algo, ya estaba Dios. El verbo hebreo que se traduce "creó" es bara, y en la Biblia solo Dios lo hace. "Los cielos y la tierra" quiere decir todo lo que existe.|Tu vida no es un accidente. Empieza el día, un plan o una familia poniendo a Dios al principio.
Génesis 1:2|La tierra todavía no tenía forma ni vida. El Espíritu de Dios se movía sobre las aguas, listo para poner orden.|Dios puede trabajar con lo que está vacío y revuelto, también en ti.
Génesis 1:3|Dios habla y las cosas suceden. No necesitó materiales ni ayuda: su palabra tiene poder.|Confía en lo que Dios dice. Cuando su Palabra entra, trae luz.
Génesis 1:4|Dios mira lo que hizo y ve que es bueno. Separa la luz de las tinieblas: poner orden es parte de su obra.|Pídele que te enseñe a distinguir lo que es luz de lo que es oscuridad.
Génesis 1:5|Dios les pone nombre al día y a la noche, como dueño de los dos. El día se cuenta desde la tarde, y así lo hicieron después los judíos.|El tiempo es de Dios. También tus noches están en sus manos.
Génesis 1:6|"Expansión" es el espacio que vemos arriba, el cielo. Dios abre lugar para que haya vida.|Antes de llenar, Dios prepara. No te desesperes en el tiempo de preparación.
Génesis 1:7|Dios separa las aguas de abajo de las de arriba. El texto lo cuenta como se ve desde la tierra, sin querer ser un libro de ciencia.|"Y fue así": lo que Dios ordena, se cumple.
Génesis 1:8|Dios llama cielo a la expansión. Otros pueblos adoraban al cielo; aquí es solo algo que Dios hizo.|Admira la creación, pero adora al Creador.
Génesis 1:9|Las aguas se juntan y aparece la tierra seca. El mar, que tanto miedo daba, le obedece a Dios.|Aquello que te rebasa también tiene un límite puesto por Dios.
Génesis 1:10|Dios nombra la tierra y los mares, y ve que es bueno. El mundo material no es malo: Dios lo quiso.|Cuida la tierra y el agua, porque son de Dios.
Génesis 1:11|Dios manda a la tierra producir plantas con semilla. La vida viene preparada para continuar.|Lo que siembras se multiplica. Fíjate qué estás sembrando.
Génesis 1:12|Cada planta da fruto según su género. Hay orden y también mucha variedad.|No tienes que ser igual a otro. Da el fruto que Dios puso en ti.
Génesis 1:13|Termina el tercer día. Dios fue haciendo su obra paso a paso.|Dios pudo hacerlo todo de golpe y prefirió un proceso. Ten paciencia con el tuyo.
Génesis 1:14|El sol, la luna y las estrellas sirven para marcar días y años. No gobiernan nuestra vida.|No busques tu futuro en los astros. Pregúntale a quien los hizo.
Génesis 1:15|Su trabajo es alumbrar la tierra. Fueron puestos para servir.|Tú también fuiste puesto para alumbrar donde estás.
Génesis 1:16|El texto dice "lumbrera mayor" y "menor" sin decir sol y luna, que otros pueblos tenían por dioses. Las estrellas apenas se mencionan: "hizo también las estrellas".|Lo que a otros los asombra o los asusta, para Dios es sencillo.
Génesis 1:17|Dios los puso ahí. No llegaron solos ni por casualidad.|Donde estás hoy también puedes servir a un propósito.
Génesis 1:18|Los astros separan la luz de las tinieblas, y Dios ve que es bueno.|Una luz pequeña también sirve en la noche.
Génesis 1:19|Se cierra el cuarto día. Lo que Dios formó en los primeros días, ahora lo va llenando.|Primero la forma y luego el contenido: deja que Dios ordene tu vida para llenarla.
Génesis 1:20|Las aguas y el cielo se llenan de vida. Dios no hizo un mundo apagado.|La abundancia de la vida nos habla de un Dios generoso.
Génesis 1:21|Hasta los grandes animales del mar, que daban miedo, son criaturas de Dios.|No hay nada tan grande que esté fuera de su control.
Génesis 1:22|Es la primera bendición de la Biblia, y es para los animales: que se multipliquen.|A Dios le importan todas sus criaturas. Trátalas bien.
Génesis 1:23|Termina el quinto día, y todo está listo para los animales de la tierra y el ser humano.|Dios preparó la casa antes de que llegaras.
Génesis 1:24|La tierra se llena de animales, cada uno según su género.|Hay lugar para cada criatura en el plan de Dios.
Génesis 1:25|Animales grandes y pequeños, del campo y de la casa: todos los hizo Dios, y son buenos.|Agradece hasta por lo pequeño.
Génesis 1:26|Dios hace al ser humano a su imagen: puede pensar, amar, escoger lo bueno y conocer a Dios. Señorear es cuidar como encargado, no destruir. "Hagamos" no significa que haya varios dioses o personas divinas: Dios habla delante de sus ángeles, y el versículo 27 dice que uno solo creó.|Toda persona merece respeto, porque lleva la imagen de Dios. Tú también.
Génesis 1:27|Tres veces dice "creó". El hombre y la mujer llevan por igual la imagen de Dios.|Nadie vale más por ser hombre o mujer. Trata a los demás con esa dignidad.
Génesis 1:28|Dios los bendice y les da trabajo: formar familia y administrar la tierra.|La familia y el trabajo son encargos de Dios.
Génesis 1:29|Dios da el alimento antes de que se lo pidan.|Da gracias por la comida de cada día.
Génesis 1:30|También provee para los animales. Al principio, su comida eran las plantas.|El que alimenta a las aves sabe lo que necesitas.
Génesis 1:31|Dios mira todo junto, y ya no dice solo bueno, sino "bueno en gran manera". El mal no vino de la creación de Dios: entró después, con el pecado.|Dios hace bien las cosas, y puede restaurar lo que se dañó.
Salmo 23:1|David había sido pastor y sabía cuánto depende la oveja de quien la cuida. "Nada me faltará" no promete lujos, sino el cuidado diario de Dios.|Pregúntate si de verdad te dejas guiar por él.
Juan 3:16|Jesús se lo dijo a Nicodemo, un maestro religioso. Dios amó primero y dio lo más valioso. Creer es confiarle la vida, no solo aceptar una idea.|El amor de Dios incluye tu nombre. Respóndele con fe.
Filipenses 4:13|Pablo lo escribió preso. Hablaba de saber vivir con mucho y con poco, no de lograr cualquier cosa que se antoje.|Cristo te da fuerza para resistir y obedecer también cuando falta.
Isaías 41:10|Israel tenía miedo de las naciones poderosas. Dios no le dice que no hay peligro, sino que él está presente.|Di en voz alta tu miedo y luego lee este versículo como respuesta.
Josué 1:9|Moisés había muerto y Josué tenía que guiar al pueblo. Su valor no nacía de su capacidad, sino de la compañía de Dios.|Haz lo que te toca, aunque te tiemblen las piernas.
Salmo 46:1|Amparo es un lugar donde protegerse. El salmo habla de montes que tiemblan y aguas que rugen, y aun así hay confianza.|Corre primero a Dios, no al último.
Romanos 8:28|No dice que todo sea bueno. Dice que Dios puede hacer que todo ayude al bien de los que lo aman, y ese bien es parecernos a Cristo.|En lo que no entiendes, sigue confiando. A quien sufre, primero acompáñalo.
Proverbios 3:5-6|No pide apagar la mente, sino no apoyarse solo en ella. "En todos tus caminos" incluye trabajo, dinero y familia.|Antes de decidir, ora y pide consejo.
Mateo 11:28|La gente estaba cansada de reglas pesadas que nadie podía cumplir. Jesús ofrece descanso, y se ofrece a sí mismo.|Llévale hoy tu cansancio, con palabras sencillas.
Salmo 121:1-2|Lo cantaban los que subían a Jerusalén por caminos peligrosos. La ayuda no viene de los montes, sino del que los hizo.|Antes de salir de casa, encomienda tu camino.
Isaías 61:3|Anuncia consuelo para los que lloraban en Sion. Cambia la ceniza del luto por adorno de fiesta y los llama "plantío de Jehová", como el nombre de nuestra iglesia.|Dios puede hacer de una vida quebrada un árbol firme que le dé gloria.
Hechos 2:38|Es la respuesta de Pedro a quienes preguntaron qué hacer: arrepentirse, bautizarse en el nombre de Jesucristo y recibir el Espíritu Santo.|¿Cuál de estos pasos te falta? Platícalo con el pastor.
Deuteronomio 6:4|Es la confesión que los judíos repiten cada día, llamada Shemá, que significa "oye". Alrededor de Israel había muchos dioses; aquí se afirma que Jehová es uno.|Si Dios es uno, tu corazón no tiene por qué estar repartido.
Salmo 27:1|David tenía enemigos reales. Llama a Dios luz, porque muestra el camino, y fortaleza, porque protege.|El miedo se hace chico cuando miras quién te cuida.
Jeremías 29:11|Dios lo dijo a gente llevada a Babilonia, y les avisó que tardarían setenta años en volver. No es una promesa de éxito rápido, sino de que no los había olvidado.|Aunque la espera sea larga, Dios sigue teniendo buenos pensamientos para su pueblo.
2 Corintios 5:17|Estar en Cristo es más que mejorar: es empezar de nuevo.|No te definas por lo que fuiste. Vive hoy como alguien nuevo.
Salmo 37:5|Encomendar es como rodar una carga pesada y ponerla sobre Dios.|Entrégale ese asunto y luego haz tu parte con calma.
Filipenses 4:6-7|Pablo cambia la preocupación por oración con gratitud. La paz llega a guardar el corazón como un soldado en la puerta, aunque el problema siga.|Haz una lista de lo que te preocupa y ora por cada cosa. Si la ansiedad no te deja, busca también ayuda.
Colosenses 2:9|Algunos enseñaban que Jesús no era suficiente. Pablo contesta que en él está toda la plenitud de Dios, no una parte.|No necesitas buscar en otro lado lo que ya tienes en Cristo.
Salmo 34:8|David invita a probar, como quien prueba la comida. La bondad de Dios se conoce viviéndola.|No te quedes con lo que otros te cuentan de Dios.
Hechos 4:12|Pedro lo dijo ante las autoridades que condenaron a Jesús. "Salud" aquí significa salvación.|Pon tu confianza en Jesús, no en tus méritos ni en una persona.
Lamentaciones 3:22-23|Se escribió entre las ruinas de Jerusalén. En medio del llanto, el autor recuerda que la misericordia de Dios se renueva cada mañana.|Hoy es un día que no has usado. Empieza otra vez.
Juan 14:6|Tomás dijo que no sabía el camino. Jesús no le dio un mapa: se presentó a sí mismo.|Conocer a Jesús es conocer al Padre, porque el Padre está en él. Síguelo.
Salmo 119:105|Una lámpara de aceite alumbraba apenas el siguiente paso, no todo el camino.|No necesitas ver el futuro completo. Obedece lo que ya entiendes.
Isaías 40:31|Se dirige a un pueblo agotado. Esperar a Dios no es quedarse sin hacer nada, sino seguir confiando.|Unos días vuelas, otros corres y otros apenas caminas. En todos te sostiene.
Romanos 5:8|Cristo no murió por gente buena, sino por pecadores.|No esperes a componerte para acercarte a Dios.
Salmo 103:2-3|David habla con su propia alma para no olvidar lo que Dios ha hecho: perdona y sana.|Escribe tres cosas que Dios ha hecho por ti.
Efesios 2:8-9|La salvación es regalo. Las buenas obras vienen después, como fruto, según el versículo 10.|No presumas ni te desesperes: agradece y obedece.
Juan 8:12|Jesús lo dijo cerca de la fiesta en que se encendían grandes lámparas en el templo. Quien lo sigue no anda a ciegas.|Pon bajo su luz también lo que escondes.
Salmo 91:1-2|Habitar es quedarse a vivir, no solo visitar en la emergencia. No es un amuleto: el diablo usó este salmo para tentar a Jesús, y él se negó a poner a prueba a Dios.|Vive cerca de Dios todos los días, y sé prudente.
1 Juan 1:9|Confesar es decir la verdad delante de Dios. Él perdona porque es fiel y justo, no porque lo convenzamos.|No cargues otro día con eso. Díselo y deja que te limpie.
Mateo 6:33|Jesús hablaba de la preocupación por comida y ropa. No prohíbe trabajar: pide poner en orden las prioridades.|Dale a Dios lo primero, no lo que sobra.
Salmo 100:4-5|Es un salmo para entrar al templo con gratitud. La razón es que Dios es bueno y su misericordia no se acaba.|Llega al culto dando gracias antes de pedir.
Hebreos 11:1|La fe da firmeza a lo que se espera. No es cerrar los ojos, sino confiar en quien prometió.|Da hoy un paso basado en lo que Dios ha dicho.
Juan 14:27|Jesús lo dijo horas antes de ser arrestado. Su paz no depende de que todo esté tranquilo.|Respira, ora y deja en sus manos lo que no puedes controlar.
Isaías 9:6|Se anunció siglos antes de Jesús. El niño que nacería es llamado Dios fuerte y Padre eterno: el único Dios vendría en carne.|El que gobierna todo se acercó como un bebé. Puedes acercarte a él.
Salmo 51:10|David lo oró después de adulterio y asesinato. Usa el verbo "crear", porque no necesitaba un arreglo, sino un corazón nuevo.|Pídele a Dios que te cambie, no solo que te quite la culpa.
Gálatas 2:20|Pablo dice que su vida vieja murió con Cristo. Ahora vive confiando en quien lo amó.|Pregúntate quién manda hoy en ti.
Romanos 12:2|El mundo nos quiere dar su forma, como un molde. Dios nos cambia desde la manera de pensar.|Cuida lo que alimenta tu mente cada día.
Salmo 118:24|Celebra el día en que Dios dio la victoria. El versículo 22 habla de la piedra rechazada, que el Nuevo Testamento aplica a Jesús.|Recibe este día como un regalo, también si es difícil.
Hebreos 13:8|Los líderes que aquellos creyentes conocieron ya no estaban. Jesucristo no cambia.|Las personas se van y las cosas cambian. Él permanece.
Mateo 5:14-16|Una luz no se enciende para taparla. Las buenas obras son para que alaben a Dios, no a nosotros.|Haz hoy algo bueno donde te conocen.
Salmo 1:3|El justo se parece a un árbol plantado junto al agua: da fruto a su tiempo, no todo el año.|Cuida tu raíz con la Palabra, y el fruto llegará.
Santiago 1:5|Habla de sabiduría en medio de las pruebas. Dios la da sin regañar por pedirla.|Pide sabiduría antes de contestar o de decidir.
Juan 11:25|Se lo dijo a Marta, con su hermano ya en la tumba. La resurrección no es solo un día futuro: es una persona, Jesús.|La muerte duele, pero no tiene la última palabra.
Salmo 133:1|Lo cantaban las familias que subían juntas a Jerusalén. La unidad es buena y también agradable.|Da tú el primer paso para arreglar un disgusto.
1 Pedro 5:7|Echar es aventar la carga sobre otro. Pedro escribe a creyentes perseguidos.|A Dios le importas. Dile lo que te quita el sueño.
Isaías 26:3|La paz completa es de quien mantiene el pensamiento firme en Dios.|Cuando la mente se vaya al problema, regrésala a él.
Romanos 10:9|Creer y confesar van juntos: lo de dentro sale por la boca. Pablo explica en el capítulo 6 que ese creyente también se bautiza.|Di sin pena que Jesús es tu Señor, y vive como tal.
Salmo 145:18|Dios está cerca de quienes lo llaman con sinceridad.|No necesitas palabras bonitas. Háblale con la verdad.
Efesios 4:32|Resume cómo tratarse en la iglesia. La medida del perdón es el que ya recibimos.|Piensa en alguien concreto y haz con él algo amable.
Juan 15:5|Una rama cortada se seca. Permanecer es mantenerse unido a Jesús cada día.|Si no hay fruto, revisa tu comunión antes que tu actividad.
Salmo 32:8|David acababa de confesar su pecado. Dios no solo perdona: también guía.|Déjate enseñar, sin que tengan que jalarte.
2 Timoteo 1:7|Timoteo era joven y tímido. "Templanza" es dominio propio.|Haz con amor eso que por miedo has pospuesto.
Marcos 11:24|Jesús enseña a orar con confianza. El versículo siguiente pide perdonar, y en Getsemaní él mismo oró "no lo que yo quiero".|Pide con fe y deja la respuesta en manos de Dios.
Salmo 19:1|El cielo predica sin palabras, y se oye en todos los idiomas.|Sal un momento, mira arriba y alaba.
Isaías 53:5|Describe a un siervo que sufre por otros. El Nuevo Testamento lo aplica a Jesús en la cruz.|Lo que tú merecías, él lo cargó. Dale gracias.
Colosenses 3:23|Se escribió a siervos con trabajos duros. Hasta lo sencillo se vuelve servicio a Dios.|Haz bien tu trabajo, aunque nadie lo note.
Apocalipsis 3:20|Jesús le habla a una iglesia tibia que lo había dejado afuera. Cenar era señal de amistad.|Quizá ya vas a la iglesia. ¿Le has abierto la puerta de tu vida?
Salmo 55:22|David lo escribió traicionado por un amigo cercano.|Hay cargas que no puedes arreglar, pero sí entregar.
Miqueas 6:8|La gente preguntaba cuántos sacrificios quería Dios. Él pidió tres cosas: justicia, misericordia y humildad.|Escoge una de las tres para practicar hoy.
1 Corintios 13:4-5|"Caridad" quiere decir amor. Pablo lo describe por lo que hace, no por lo que siente.|Lee el versículo con tu nombre en lugar de "la caridad". ¿Es verdad?
Salmo 143:10|David no pide que Dios haga lo que él quiere, sino aprender a hacer lo que Dios quiere.|Cambia hoy un "quiero" por un "enséñame".
Romanos 8:38-39|Pablo enumera todo lo que nos asusta y concluye que nada puede separarnos del amor de Dios.|Tu mal día no cambió el amor de Dios.
Juan 1:12|Recibir a Jesús y creer en su nombre abre la puerta para ser hijos de Dios.|No eres un extraño que toca la puerta: puedes ser de la familia.
Salmo 62:1-2|David espera callado en Dios mientras otros lo atacan.|Date hoy cinco minutos de silencio delante de Dios.
Nahúm 1:7|El libro anuncia juicio contra Nínive, una ciudad cruel. En medio aparece esta promesa.|Dios conoce por nombre a los que confían en él.
Mateo 7:7|Pedir, buscar y llamar: Jesús anima a insistir. Después explica que el Padre da cosas buenas.|No dejes de orar por eso. Dios sabe también cuándo decir que no.
Salmo 139:23-24|El salmo dice que Dios ya lo sabe todo. Aun así, David le abre la puerta para que lo examine.|Haz esta oración sin prisa, y corrige lo que Dios te muestre.
Gálatas 6:9|Sembrar cansa porque el fruto tarda.|No dejes de hacer el bien solo porque no lo ves crecer.
Hechos 1:8|Los discípulos preguntaban por fechas. Jesús les habló de poder para ser testigos, empezando por su ciudad.|Tu Jerusalén es tu casa y tu calle.
Salmo 84:10|El autor prefiere un lugar humilde en la casa de Dios que comodidad entre la maldad.|Valora servir, aunque sea en la puerta.
Isaías 43:2|Dios no dice "si pasas", sino "cuando pasares". Promete compañía en medio del agua y del fuego.|No estás solo en lo que estás pasando.
1 Tesalonicenses 5:16-18|Dice dar gracias en todo, no por todo. Orar sin cesar es vivir en conversación con Dios.|Encuentra hoy algo que agradecer, aunque sea pequeño.
Juan 13:34-35|Jesús lo dijo después de lavar los pies de sus discípulos. El amor es la señal que otros pueden ver.|¿Se nota que eres de Cristo en cómo tratas a tus hermanos?
Salmo 16:11|David encuentra el gozo en la presencia de Dios. En Hechos 2, Pedro aplica este salmo a la resurrección de Jesús.|Lo que buscas en otras partes, búscalo primero en él.
Habacuc 3:17-18|El profeta imagina la cosecha perdida y los corrales vacíos, y decide alegrarse en Dios.|La fe también canta cuando no salieron las cuentas.
Hebreos 4:16|El trono de Dios da respeto, pero para el creyente es un trono de gracia, porque Cristo entiende nuestra debilidad.|Acércate con confianza, sobre todo cuando fallaste.
Salmo 30:5|El llanto es como un huésped que se queda una noche. No es para siempre.|Si hoy es de noche, llora con esperanza.
Romanos 15:13|Es una bendición de Pablo. La esperanza viene de Dios y crece por el poder del Espíritu Santo.|Dile esta bendición a alguien.
Lucas 1:37|El ángel se lo dijo a María al anunciarle el nacimiento de Jesús.|Lo imposible para ti no lo es para Dios. Contesta como ella: hágase conforme a tu palabra.
Salmo 90:12|Moisés pide aprender a contar los días. Saber que la vida es corta nos hace sabios.|¿Qué harías distinto si contaras tus días?
Proverbios 16:3|Poner el trabajo en manos de Dios le da firmeza a los planes.|Ora por tus planes y acepta que Dios los cambie.
Efesios 6:10-11|La lucha no es contra personas. La fuerza y la armadura las da Dios.|Tu vecino o tu familiar no es el enemigo. Ora.
Juan 10:10-11|Jesús se compara con el ladrón que roba y con el asalariado que huye. El buen pastor da su vida.|Conoce al buen pastor por lo que dio por ti.
Salmo 40:1-2|David esperó con paciencia y fue sacado de un pozo de lodo.|Cuenta de dónde te sacó Dios. A alguien le va a servir.
Isaías 55:6-7|Es una invitación con urgencia: hay un momento para buscar a Dios. Promete perdón amplio.|No lo dejes para mañana.
1 Corintios 10:13|La tentación que enfrentas la han pasado otros. Dios da una salida, no siempre la más cómoda.|Busca la salida antes de llegar a la orilla.
Salmo 73:26|Asaf casi pierde la fe por envidiar a los malos. En el templo entendió que Dios era su porción.|Cuando te compares, recuerda lo que ya tienes en Dios.
Mateo 28:20|Es lo último que dice Jesús en Mateo. Enseñar es ayudar a guardar lo que él mandó, y promete estar con nosotros siempre.|Vas acompañado. Enseña lo poco que ya aprendiste.
Sofonías 3:17|Después de anunciar juicio, el profeta muestra a Dios alegrándose y cantando por su pueblo.|Dios no te soporta: se goza en ti.
Salmo 138:8|David confía en que Dios terminará lo que empezó.|Tu historia no está terminada.
Hebreos 12:1-2|La vida cristiana es una carrera larga. Los fieles del capítulo 11 nos animan, y Jesús es la meta.|Suelta lo que te estorba, aunque no sea malo.
Colosenses 3:16|La Palabra debe vivir en abundancia dentro de nosotros, y se comparte enseñando y cantando.|Escoge un canto cuya letra venga de la Biblia y apréndelo.
Salmo 95:6-7|Nos arrodillamos ante quien nos hizo y también nos pastorea.|Ora hoy de rodillas si tu cuerpo te lo permite.
Romanos 6:23|La paga es lo que uno se gana; la dádiva es un regalo. El pecado paga con muerte, y Dios regala vida.|Deja de trabajar para quien paga mal.
Joel 2:28|Se cumplió en Pentecostés, según Pedro en Hechos 2. El Espíritu es para jóvenes y viejos, hombres y mujeres.|La promesa también es para ti. Pídela.
Salmo 126:5-6|El campesino siembra con dolor porque deja de comer esa semilla, esperando la cosecha.|Sigue sembrando, aunque sea llorando.
Juan 4:23-24|Una samaritana preguntó en qué monte adorar. Jesús le enseñó que lo importante no es el lugar, sino adorar en espíritu y en verdad.|Se adora también en la cocina, en el camión y en el trabajo.
2 Corintios 12:9|Pablo pidió tres veces que Dios le quitara un sufrimiento. La respuesta fue gracia para llevarlo.|Tu debilidad no estorba a Dios. Ahí puede mostrar su poder.
Proverbios 18:10|En las ciudades antiguas la gente corría a la torre cuando venía el enemigo. Así es el nombre de Jehová.|En el apuro, clama a su nombre.
Salmo 113:3|Desde donde sale el sol hasta donde se pone: todo lugar y todo el día.|Alaba hoy por la mañana, al mediodía y en la noche.
Isaías 45:22|Dios invita a todas las naciones, no solo a Israel. No hay otro Dios que pueda salvar.|Mirarlo está al alcance de cualquiera.
1 Juan 4:19|El amor empezó en Dios. El nuestro es respuesta.|Si te cuesta amar, recuerda cómo has sido amado.
Mateo 18:20|Jesús hablaba de arreglar ofensas dentro de la iglesia. Él está presente cuando los suyos se reúnen en su nombre.|Una reunión pequeña también cuenta.
Salmo 28:7|El escudo protege por fuera, y la confianza sostiene por dentro.|Convierte la ayuda que recibiste en un canto.
Deuteronomio 31:8|Moisés se despide y anima a Josué. Dios va delante, así que llega primero que nosotros.|A donde vas mañana, Dios ya está.
Tito 2:11-12|La gracia no solo perdona: también nos educa para decir que no a la maldad.|Deja que la gracia te enseñe, no la uses de pretexto.
Salmo 150:6|Es el cierre de los Salmos: todo lo que respira alabe a Jehová.|Si respiras, tienes con qué alabar.
Apocalipsis 1:8|Alfa y Omega son la primera y la última letra del alfabeto griego. Jesús, el que viene, es el Todopoderoso, principio y fin.|Tu vida empieza y termina en buenas manos.
Proverbios 4:23|En la Biblia, el corazón es donde se piensa y se decide. De ahí sale lo demás.|Cuida lo que dejas entrar.
Juan 16:33|Jesús no engañó a nadie: habrá aflicción. También aseguró que ya venció.|Tener problemas no significa que Dios te dejó.
Salmo 42:1-2|Como venado con sed en tiempo seco, así extraña a Dios quien está lejos del templo.|Si extrañas a Dios, ya es buena señal. Búscalo.
Malaquías 3:10|El pueblo descuidaba el templo y a quienes servían ahí. El alfolí era el granero.|Da con fe y con alegría, no para hacer negocio con Dios.
Efesios 3:20-21|Es la alabanza con que Pablo termina una oración. Dios puede hacer más de lo que pedimos.|Ora en grande y dale a él la gloria.
Salmo 86:10|David afirma que solo Dios es Dios y que hace maravillas.|Un solo Dios merece todo tu corazón.
Isaías 12:2|Es un canto de gratitud. Dios no solo da salvación: él mismo es la salvación.|Cuando llegue el miedo, contéstale con este versículo.
Romanos 1:16|Roma despreciaba a un Salvador crucificado. Pablo no se avergüenza, porque ahí está el poder de Dios.|No escondas tu fe. Compártela con respeto.
Salmo 107:1|El salmo cuenta de perdidos, presos, enfermos y marineros que Dios ayudó.|¿En cuál de esas historias te ves tú?
Números 6:24-26|Es la bendición que los sacerdotes daban al pueblo. El rostro que resplandece es señal de favor.|Bendice así a tus hijos antes de dormir.
Apocalipsis 21:4|Es la promesa final: Dios mismo limpiará cada lágrima.|Lo que hoy duele tiene fecha de salida.
Mateo 5:8|Limpio de corazón es quien es de una sola pieza, sin doble intención.|Pide un corazón sincero, no solo una buena apariencia.
Romanos 3:23|Judíos y gentiles, religiosos y no religiosos: todos necesitan a Dios. El versículo siguiente habla de la gracia.|Nadie puede ver a otro de arriba abajo.
Efesios 4:5|Pablo llama a la unidad: un Señor, una fe, un bautismo.|Cuida la unidad de tu iglesia.
Juan 11:35|Jesús sabía que iba a resucitar a Lázaro y aun así lloró con sus amigos.|Dios no se burla de tus lágrimas. Acompaña tú también al que llora.
Hebreos 12:14|Pide buscar dos cosas a la vez: paz con todos y santidad.|La santidad que no sabe vivir en paz está incompleta.
Juan 1:1|"Verbo" quiere decir Palabra. Es Dios mismo expresándose, no otro Dios ni otra persona a su lado. Esa Palabra se hizo carne en Jesús, como dice el versículo 14.|Si quieres saber cómo es Dios, mira a Jesús.
Juan 1:14|"Habitó" es, en griego, poner su tienda de campaña entre nosotros. Dios vino a vivir en nuestra condición.|Dios entiende tu cansancio y tu dolor, porque se acercó.
Mateo 28:19|Jesús manda hacer discípulos y bautizarlos. Dice "nombre", en singular, y ese nombre es Jesús. Los apóstoles lo cumplieron bautizando en el nombre de Jesucristo, como cuenta Hechos.|Lee juntos Mateo 28:19 y Hechos 2:38. En Aprender, Preguntas y respuestas, está la explicación completa.
Génesis 3:15|Es el primer anuncio de esperanza después del pecado. Los cristianos ven aquí a Cristo venciendo a la serpiente.|Dios ya tenía una respuesta antes de que Adán saliera del huerto.
Juan 3:5|Nacer de agua y del Espíritu es nacer de nuevo. Lo relacionamos con el bautismo y con recibir el Espíritu Santo.|No basta con conocer de religión, como Nicodemo. Hay que nacer.
Hechos 2:4|Es la primera vez que los creyentes son llenos del Espíritu Santo. En los versículos siguientes, gente de muchos países entendió lo que decían.|Busca al Señor, no solo la experiencia.
Isaías 7:14|Emanuel significa "Dios con nosotros". Mateo lo aplica al nacimiento de Jesús.|Dios no te mira de lejos.
Lucas 19:10|Jesús lo dijo en casa de Zaqueo, un cobrador de impuestos rechazado por todos.|Nadie está demasiado lejos para que él lo busque.
Mateo 3:16|Al subir Jesús del agua, la paloma fue la señal para que Juan reconociera al Mesías. No es otra persona, sino una señal del Espíritu de Dios.|Jesús obedeció en el agua. Síguelo.
Mateo 3:17|Dios, que habitaba en Cristo y está en todas partes, hace oír su voz para mostrar quién es aquel hombre: su Hijo, Dios venido en carne.|Escucha lo que Dios dice de Jesús y créele.
Juan 10:30|Jesús declara que él y el Padre son uno. Los que oyeron entendieron bien: tomaron piedras porque, siendo hombre, se hacía Dios.|En Jesús encuentras al único Dios, no a un enviado menor.
Juan 14:9|Felipe pidió ver al Padre. Jesús le responde que quien lo ha visto a él ha visto al Padre.|No busques a otro detrás de Jesús. En él se dio a conocer Dios.
Juan 8:58|"Yo soy" es como Dios se presentó a Moisés. Jesús dice que ya era antes de Abraham.|El que te cuida hoy es el eterno Yo soy.
Juan 17:5|Jesús ora como hombre, camino a la cruz. Habla de la gloria que Dios ya tenía preparada en su plan antes de que existiera el mundo.|Dios pensó en salvarte desde antes de la creación.
Juan 20:28|Tomás llama a Jesús "Señor mío, y Dios mío", y Jesús no lo corrige.|Haz tuya esa confesión.
1 Timoteo 3:16|Es el centro de nuestra fe: Dios fue manifestado en carne. No envió a otro Dios; vino él.|Adora al Dios que se acercó.
2 Corintios 13:13|Pablo se despide hablando de la gracia, el amor y la comunión que recibimos del único Dios. No está contando personas, sino bendiciendo a la iglesia.|Vive hoy en su gracia, su amor y su comunión.
1 Juan 5:7|El versículo termina diciendo que estos tres son uno. Lo leemos junto con toda la Biblia: un solo Dios, que se dio a conocer como Padre, en el Hijo y como Espíritu Santo.|Un solo Dios merece todo tu amor.
1 Juan 5:20|Juan termina su carta diciendo de Jesucristo que es el verdadero Dios y la vida eterna.|Guarda tu corazón de cualquier ídolo.
Isaías 44:6|Jehová dice que es el primero y el último y que fuera de él no hay Dios. En Apocalipsis, Jesús dice lo mismo de sí.|No le des a nadie más el lugar de Dios.
Hechos 7:55|Esteban ve la gloria de Dios y a Jesús a la diestra, que en la Biblia es el lugar del poder y del honor. Luego ora a uno solo: "Señor Jesús".|En tu hora difícil, clama a Jesús.
Hebreos 1:3|El Hijo es la imagen misma de Dios: el Dios que nadie puede ver se dejó ver en él.|Mira a Jesús y sabrás cómo es Dios.
Colosenses 1:15|Dios es invisible, y Jesús es su imagen. En él se hizo visible.|Conoce a Dios leyendo los Evangelios.`;
