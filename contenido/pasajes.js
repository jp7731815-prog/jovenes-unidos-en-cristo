// EXPLICACIÓN DE CADA PASAJE. "# Libro|de qué trata". Luego, un renglón por grupo de capítulos:  capítulos|qué pasa o enseña|para tu vida
const PASAJES = `
# Génesis|El libro de los comienzos: el mundo, el pecado y la familia por la que Dios bendeciría a todos. La tradición lo atribuye a Moisés.
1-2|Dios crea todo con orden y lo llama bueno. Hace al hombre y a la mujer a su imagen, les da trabajo, descanso y el matrimonio.|Tu vida tiene un Creador y un propósito.
3|La serpiente siembra dudas, y Adán y Eva desobedecen. Llegan la vergüenza y la muerte, pero Dios los busca y promete un vencedor.|No te escondas cuando falles. Dios todavía pregunta dónde estás.
4-5|Caín mata a Abel por envidia. El pecado crece, aunque hay quienes invocan a Dios, como Enoc, que caminó con él.|Domina el enojo antes de que te domine.
6-9|La maldad llena la tierra. Dios juzga con el diluvio y salva a Noé y su familia. El arco es señal de su pacto.|Obedece aunque nadie más lo haga.
10-11|Se reparten las naciones. En Babel la gente quiere hacerse un nombre sin Dios, y sus lenguas se confunden.|Pregúntate para la fama de quién trabajas.
12-15|Dios llama a Abram y le promete tierra, descendencia y bendición para todas las familias. Abram cree, y Dios se lo cuenta por justicia.|La fe empieza a caminar antes de verlo todo.
16-20|Abraham y Sara se adelantan con Agar, y hay dolor. Dios ve a Agar y repite su promesa. Sodoma es destruida.|Dios no llega tarde. No fuerces lo que él prometió.
21-25|Nace Isaac. Dios prueba a Abraham y provee un carnero. Después Isaac se casa con Rebeca.|Lo que más amas también está seguro en manos de Dios.
26-31|Jacob engaña a su hermano y huye. Dios se le aparece en Betel, y luego a él también lo engañan.|Se cosecha lo que se siembra, y aun así Dios no abandona.
32-36|Jacob lucha con el ángel, recibe el nombre de Israel y se reconcilia con Esaú.|Arregla las cosas con Dios y también con tu hermano.
37-41|José es vendido por sus hermanos y encarcelado siendo inocente. Dios está con él y lo levanta en Egipto.|Sé fiel en lo oculto. Dios ve.
42-50|José perdona a sus hermanos: ellos pensaron mal, pero Dios lo encaminó a bien. Jacob bendice a sus hijos.|El perdón puede salvar a una familia.
# Éxodo|Dios libera a Israel de Egipto, hace un pacto con él y vive en medio del pueblo.
1-4|Israel es esclavo. Dios guarda a Moisés, lo llama desde la zarza y le da a conocer su nombre: Yo soy.|Dios oye el clamor y usa a gente que se siente incapaz.
5-11|Faraón endurece su corazón y Dios manda las plagas, mostrando que los dioses de Egipto no son nada.|No endurezcas el corazón cuando Dios te avisa.
12-15|La sangre del cordero protege las casas en la Pascua. El pueblo cruza el mar y canta. Pablo llama a Cristo nuestra Pascua.|Tu libertad costó sangre. Vive agradecido.
16-18|En el desierto, Dios da maná y agua, aunque el pueblo se queja. Moisés aprende a repartir el trabajo.|Confía por el pan de hoy, y acepta ayuda.
19-24|En Sinaí, Dios da los diez mandamientos y leyes para tratar con justicia al débil.|La libertad necesita obediencia.
25-31|Instrucciones para el tabernáculo, donde Dios habitaría con su pueblo. Cada detalle hablaba de su santidad.|Dios quiere vivir cerca. Hoy somos su templo.
32-34|El pueblo adora un becerro de oro. Moisés intercede, y Dios se muestra misericordioso y justo.|Cuidado con lo que pones en lugar de Dios. Ora por otros.
35-40|El pueblo da con gusto y se construye el tabernáculo. La gloria de Dios lo llena.|Ofrece con alegría lo que sabes hacer.
# Levítico|Enseña cómo un pueblo pecador puede vivir cerca de un Dios santo.
1-7|Los sacrificios enseñaban que el pecado cuesta la vida. Hebreos explica que apuntaban a Cristo.|Ya no llevas un cordero: Cristo se ofreció por ti.
8-10|Aarón y sus hijos son consagrados. Nadab y Abiú ofrecen fuego extraño y mueren.|Servir a Dios pide reverencia.
11-15|Leyes de limpieza que distinguían a Israel y cuidaban la vida del campamento. Los cristianos no estamos bajo esas reglas.|Lo que más ensucia sale del corazón.
16|El día de la expiación: una vez al año se cubría el pecado del pueblo.|Lo que se repetía cada año, Cristo lo hizo una vez para siempre.
17-22|Santidad en la vida diaria: justicia, pureza, respeto y amor al prójimo.|La santidad se nota en cómo tratas a los demás.
23-27|Fiestas, descanso y jubileo, cuando se perdonaban deudas y se devolvía la tierra. Hay bendición al obedecer y advertencia al que se aparta.|Aparta tiempo para celebrar, descansar y perdonar.
# Números|Cuarenta años en el desierto: la desconfianza del pueblo y la paciencia de Dios.
1-10|Se cuenta al pueblo y se organiza el campamento alrededor de Dios. Aquí está la bendición sacerdotal.|Pon a Dios en el centro de tu casa.
11-14|El pueblo se queja y se asusta con los gigantes. Solo Josué y Caleb confían. Esa generación no entra a la tierra.|El miedo puede dejarte a la orilla de la promesa.
15-19|Coré se rebela contra Moisés. Dios confirma a quien llamó.|Cuidado con la ambición disfrazada de justicia.
20-25|Moisés golpea la roca con enojo. La serpiente de bronce da vida al que la mira; Jesús se comparó con ella. Balaam no puede maldecir a Israel.|Mira a Cristo y vive.
26-36|Una nueva generación se prepara para entrar y repartir la tierra.|Prepara a los que vienen detrás de ti.
# Deuteronomio|Las palabras de despedida de Moisés: recordar, amar y obedecer.
1-4|Moisés repasa el camino y lo que Dios hizo.|Recordar te ayuda a confiar.
5-11|Repite los mandamientos y pide amar al único Dios con todo el corazón y enseñarlo a los hijos.|La fe se enseña en la casa.
12-18|Leyes sobre adoración, justicia y ayuda al pobre. Dios promete un profeta como Moisés, que Hechos aplica a Jesús.|Escucha al profeta que Dios envió.
19-26|Leyes para la vida en sociedad. Muchas protegen al extranjero, al huérfano y a la viuda. Algunas eran para aquel tiempo y hay que leerlas a la luz de Jesús.|Fíjate en quién está desprotegido cerca de ti.
27-30|Bendiciones y maldiciones: hay dos caminos, y Dios pide escoger la vida.|Cada día escoges. Escoge la vida.
31-34|Moisés anima a Josué, canta, bendice y muere viendo la tierra.|No siempre verás terminada tu obra, y aun así vale la pena.
# Josué|La entrada a la tierra prometida y la fidelidad de Dios.
1-5|Dios anima a Josué. El pueblo cruza el Jordán, y Rahab es salvada por su fe.|Tu pasado no impide que Dios te reciba.
6-12|Cae Jericó. El pecado de Acán trae derrota. Son guerras de un momento único, como juicio de Dios, no un permiso para la violencia de hoy.|Obedece aunque el plan parezca raro.
13-22|Se reparte la tierra. Caleb, ya anciano, pide su monte. No falló ninguna promesa.|Nunca es tarde para tomar lo que Dios prometió.
23-24|Josué se despide y pide decidir a quién servir.|Decide por ti y guía a tu casa.
# Jueces|El pueblo peca, sufre, clama y Dios lo libra, una y otra vez.
1-5|Israel olvida a Dios. Él levanta libertadores, como Débora, jueza y profetisa.|Dios usa a hombres y mujeres dispuestos.
6-8|Gedeón se siente pequeño y vence con trescientos hombres. Después también se equivoca.|La victoria es de Dios, no del número.
9-12|Abimelec busca el poder con sangre. Jefté hace un voto imprudente con consecuencias terribles.|No prometas a Dios sin pensar.
13-16|Sansón tiene fuerza, pero no domina sus deseos. Al final clama a Dios.|Un don sin dominio propio se desperdicia.
17-21|Cada quien hace lo que le parece, y hay violencia espantosa. La Biblia lo cuenta como denuncia, no como ejemplo.|Sin Dios como rey, el más débil sufre.
# Rut|Una historia de lealtad en tiempos difíciles. Rut, una extranjera, llega a ser bisabuela de David.
1|Noemí lo pierde todo. Rut decide quedarse con ella y con su Dios.|La lealtad se prueba en la pérdida.
2-4|Rut trabaja en el campo de Booz, quien la trata con respeto y la redime casándose con ella.|Dios obra en lo cotidiano y en la gente buena.
# 1 Samuel|Israel pide un rey. Samuel, Saúl y David.
1-3|Ana ora por un hijo y lo entrega a Dios. El niño Samuel aprende a escuchar.|Di como Samuel: habla, que tu siervo oye.
4-8|Israel usa el arca como amuleto y pierde. Luego pide un rey para ser como los demás.|No uses las cosas de Dios como amuleto.
9-15|Saúl empieza bien, pero desobedece y busca quedar bien con la gente.|Obedecer vale más que los sacrificios.
16-17|Dios escoge a David mirando el corazón. David vence a Goliat confiando en el nombre de Jehová.|Tu gigante no es más grande que Dios.
18-26|Saúl persigue a David por celos. Jonatán es un amigo fiel, y David se niega a vengarse.|No tomes la venganza por tu mano.
27-31|David vive huyendo. Saúl consulta a una adivina y muere en batalla.|Cuando Dios parece callado, no busques respuestas en lo oculto.
# 2 Samuel|El reinado de David, con sus victorias y sus pecados.
1-6|David es rey y lleva el arca a Jerusalén danzando.|Alaba sin preocuparte por el qué dirán.
7-10|Dios promete a David un trono para siempre. El Nuevo Testamento ve a Jesús como ese descendiente.|Dios da más de lo que ofrecemos.
11-12|David abusa de su poder con Betsabé y manda matar a Urías. Natán lo confronta y él se arrepiente.|Nadie está por encima de la ley de Dios. Reconoce tu pecado.
13-20|Hay abuso, venganza y rebelión en la familia de David. El silencio del padre lo empeora.|No calles el abuso en la familia.
21-24|Cantos finales, los valientes de David y un censo hecho por orgullo.|No ofrezcas a Dios lo que no te cuesta.
# 1 Reyes|Del esplendor de Salomón a la división del reino y el profeta Elías.
1-4|Salomón pide sabiduría en vez de riquezas.|Pide lo que te ayude a servir mejor.
5-8|Se construye y se dedica el templo. Salomón reconoce que Dios no cabe en él.|Dios es más grande que cualquier edificio.
9-11|Salomón se aparta poco a poco por seguir otros dioses.|Empezar bien no basta. Cuida cómo terminas.
12-16|El reino se divide por la dureza de Roboam. Jeroboam hace becerros de oro.|Escucha a los que tienen experiencia.
17-19|Elías ora y Dios responde con fuego. Después se deprime, y Dios lo cuida y le habla en un silbo suave.|Hasta los fuertes se cansan. Descansa y escucha.
20-22|Acab roba la viña de Nabot con mentiras. Micaías dice la verdad aunque no agrade.|Dios ve la injusticia contra el pequeño.
# 2 Reyes|El ministerio de Eliseo y la caída de los dos reinos.
1-8|Elías sube al cielo y Eliseo sigue su obra: aceite para una viuda y sanidad para Naamán.|Dios se ocupa de lo grande y de lo de la cocina.
9-17|Israel insiste en sus ídolos y cae ante Asiria.|Las advertencias de Dios son misericordia.
18-20|Ezequías confía en Dios ante el ejército asirio y ora en su enfermedad.|Extiende tu problema delante de Dios.
21-25|Josías encuentra el libro de la ley y hace cambios. Después, Jerusalén cae ante Babilonia.|Vuelve a la Palabra aunque se haya empolvado.
# 1 Crónicas|Repasa la historia de David para animar a los que volvieron del destierro.
1-9|Listas de familias. Recuerdan que Dios conoce a su pueblo por nombre. Ahí aparece la oración de Jabes.|Para Dios no eres un número.
10-16|David reina y lleva el arca a Jerusalén con alabanza.|Haz las cosas de Dios a la manera de Dios.
17-29|David prepara el templo que hará su hijo y organiza a los que sirven.|Prepara el camino, aunque otro se lleve el nombre.
# 2 Crónicas|Los reyes de Judá: les va bien cuando buscan a Dios.
1-9|Salomón construye el templo. Dios promete oír a su pueblo si se humilla y ora.|Humíllate, ora y cambia de rumbo.
10-20|Josafat pone a los cantores delante del ejército, y Dios da la victoria.|Alaba antes de ver el resultado.
21-28|Reyes buenos y malos. Uzías se llenó de orgullo cuando se hizo fuerte.|Cuídate más cuando te va bien.
29-36|Ezequías y Josías restauran la adoración. Al final llega el destierro, y también el permiso de volver.|Siempre se puede volver a empezar.
# Esdras|El regreso del destierro y la reconstrucción del templo.
1-6|Dios mueve al rey Ciro, y el pueblo reconstruye el templo entre oposición.|La oposición no significa que vas mal.
7-10|Esdras enseña la ley y el pueblo se arrepiente. La separación de matrimonios fue una situación especial, no una regla para divorciarse hoy.|Estudia, practica y luego enseña.
# Nehemías|Se levantan los muros de Jerusalén y también el pueblo.
1-7|Nehemías ora, planea y trabaja. Reconstruye en medio de burlas.|Ora como si todo dependiera de Dios y trabaja con orden.
8-13|Esdras lee la ley, el pueblo entiende, llora y se alegra.|El gozo de Jehová es tu fuerza.
# Ester|Dios cuida a su pueblo aunque el libro no menciona su nombre.
1-4|Ester llega a ser reina. Amán planea matar a los judíos y Mardoqueo la anima a actuar.|Quizá estás donde estás para un momento como este.
5-10|Ester arriesga su vida, y el plan de Amán se vuelve contra él.|Usa tu posición para defender a otros.
# Job|¿Por qué sufre el justo? Un libro para no dar respuestas fáciles.
1-3|Job pierde todo sin haberlo merecido. Llora, y sus amigos se sientan callados con él.|Sufrir no siempre es castigo.
4-31|Los amigos insisten en que Job pecó. Él se defiende, se queja con Dios y aun así espera en su Redentor. Ojo: lo que dicen los amigos no siempre es correcto.|Puedes hablarle a Dios con honestidad.
32-37|Eliú, más joven, dice que Dios también enseña por medio del dolor.|Escucha antes de opinar.
38-42|Dios habla y muestra su grandeza. No explica todo, pero se da a conocer. Al final reprende a los amigos y restaura a Job.|A veces no recibes la razón, pero sí la presencia de Dios.
# Salmos|Oraciones y cantos para todos los momentos: alegría, miedo, culpa, coraje y gratitud. Muchos son de David.
1-2|Dos caminos: el del justo y el del malo. Dios ha puesto a su Rey.|Escoge con cuidado de quién tomas consejo.
3-41|Muchos cantos de David en peligro, enfermedad y perdón. Se queja con Dios, pide ayuda y termina confiando.|Ora como David: di lo que sientes y recuerda quién es Dios.
42-72|Sed de Dios en la tristeza, arrepentimiento (Salmo 51) y confianza en medio de la tormenta.|Háblale a tu alma y dile que espere en Dios.
73-89|Preguntas difíciles: por qué prosperan los malos y dónde está Dios en la derrota.|Lleva tus dudas a la presencia de Dios.
90-106|Dios es eterno y reina. Invitan a adorar y a recordar lo que él hizo.|Mide tus problemas junto a un Dios eterno.
107-118|Gratitud por la ayuda de Dios. Varios se cantaban en la Pascua.|Que se note tu agradecimiento.
119|El capítulo más largo de la Biblia, dedicado a la Palabra de Dios. Sigue el orden del alfabeto hebreo.|Pide amor por la Palabra, no solo disciplina.
120-134|Cantos para subir a Jerusalén: ayuda, familia, trabajo y unidad.|Canta en el camino a la iglesia.
135-145|Alabanza y oración de quien se sabe conocido por Dios. Algunos piden justicia con palabras fuertes: le entregan el coraje a Dios en lugar de vengarse.|Dios te conoce por completo y no te deja.
146-150|El final es pura alabanza: todo lo que respira alabe a Jehová.|Termina el día alabando.
# Proverbios|Consejos para vivir con sabiduría. Son principios generales, no promesas automáticas.
1-9|Un padre aconseja a su hijo: el temor de Jehová es el principio de la sabiduría. Advierte de las malas compañías y del adulterio.|Respetar a Dios es donde empieza la sabiduría.
10-22|Frases cortas sobre las palabras, el trabajo, el dinero, el enojo y la familia.|Lee un capítulo por día, según la fecha.
23-29|Más consejos sobre el vino, la envidia, los amigos y la justicia.|Acepta que te corrijan.
30-31|La humildad de Agur y el poema de la mujer virtuosa, trabajadora y sabia. También pide defender al que no tiene voz.|Valora el carácter más que la apariencia.
# Eclesiastés|¿Qué sentido tiene la vida? "Vanidad" quiere decir algo que se va como el humo.
1-6|El placer, el trabajo y el dinero no llenan. Hay tiempo para todo.|No le pidas al dinero lo que solo Dios da.
7-12|Aprovecha la vida como regalo y acuérdate de Dios desde joven. La conclusión: teme a Dios y guarda sus mandamientos.|Disfruta con gratitud y vive sabiendo que darás cuentas.
# Cantares|Poemas de amor entre esposos. Muchos ven también una figura del amor de Dios por su pueblo.
1-4|Los enamorados se admiran y se buscan. Se repite el consejo de no despertar el amor antes de tiempo.|El amor tiene su tiempo. No lo apresures.
5-8|Hay desencuentros y reencuentros. El amor es fuerte como la muerte y no se compra.|Cuida tu matrimonio de las pequeñas zorras que lo dañan.
# Isaías|Anuncia juicio y también consuelo, y habla del Mesías más que casi cualquier otro profeta.
1-6|Dios reclama una religión sin justicia. Isaías ve su santidad y responde: envíame a mí.|Deja que Dios te limpie y luego ofrécete.
7-12|En tiempos de guerra se anuncia a Emanuel, el niño que será llamado Dios fuerte.|La esperanza tiene nombre: Jesús.
13-27|Mensajes a las naciones. Dios gobierna la historia de todos los pueblos.|Ninguna potencia es eterna.
28-39|Llama a confiar en Dios y no en alianzas. Ezequías ora y Jerusalén es librada.|¿En quién te apoyas cuando hay crisis?
40-48|Consuelo para los desterrados. No hay otro Dios ni otro Salvador.|Dios da fuerzas al cansado.
49-55|Los cantos del Siervo que sufre por otros. El Nuevo Testamento los aplica a Jesús.|Él llevó tu culpa. Recibe su invitación.
56-66|El ayuno que agrada a Dios es ayudar al oprimido. Se anuncian buenas nuevas, el plantío de Jehová y cielos nuevos.|Que tu adoración se vea en tu trato al necesitado.
# Jeremías|El profeta que lloró por su pueblo antes de la caída de Jerusalén.
1-10|Dios llama a Jeremías siendo joven. El pueblo cambió la fuente de agua viva por pozos rotos.|¿De qué pozo estás bebiendo?
11-20|El profeta sufre rechazo y se queja con Dios. En la casa del alfarero, el barro se vuelve a formar.|Déjate formar de nuevo.
21-29|Denuncia a reyes y falsos profetas. Escribe a los desterrados que vivan y busquen la paz de su ciudad.|Haz el bien donde estás, aunque no sea donde quisieras.
30-33|Promesa de restauración y de un nuevo pacto escrito en el corazón. Hebreos dice que se cumple en Cristo.|Dios quiere cambiarte por dentro.
34-45|Queman el rollo del profeta, lo echan a una cisterna y Jerusalén cae.|La Palabra no se destruye por ignorarla.
46-52|Mensajes a las naciones y el relato final de la caída.|Dios es justo con todos los pueblos.
# Lamentaciones|Cinco poemas de dolor por la destrucción de Jerusalén.
1-2|La ciudad está sola y en ruinas. El dolor se dice sin disimulo.|Llorar delante de Dios también es orar.
3|En el centro del libro aparece la esperanza: las misericordias de Jehová son nuevas cada mañana.|Recuerda esto en tu peor día.
4-5|Se describe el hambre y se pide a Dios que los haga volver.|Pide volver, aunque no sepas cómo.
# Ezequiel|Visiones para los desterrados en Babilonia. Dios se fue con ellos.
1-11|Ezequiel ve la gloria de Dios y es puesto como centinela. La gloria sale del templo.|Avisa con amor al que está en peligro.
12-24|Señales y comparaciones fuertes sobre el pecado. Cada quien responde por sí mismo.|No culpes a otros de lo tuyo. Vuélvete y vive.
25-32|Mensajes a las naciones y contra el orgullo de sus reyes.|El orgullo va antes de la caída.
33-39|Dios mismo será el pastor. Promete corazón nuevo y da vida a huesos secos.|Lo que parece muerto puede volver a vivir.
40-48|Visión de un templo del que sale un río que da vida.|Donde Dios está, hay vida.
# Daniel|Fidelidad en tierra extraña y la certeza de que Dios gobierna los reinos.
1-3|Daniel y sus amigos no se dejan cambiar. Tres jóvenes entran al horno antes que adorar una estatua.|Decide tus límites antes de la presión.
4-6|Dos reyes orgullosos son humillados. Daniel sigue orando y Dios lo libra de los leones.|No dejes de orar por miedo.
7-12|Visiones de reinos que pasan y de un reino eterno. Son difíciles, y hay cristianos que las explican de maneras diferentes.|No busques fechas. Busca ser fiel.
# Oseas|El amor de Dios por un pueblo infiel, contado con el matrimonio del profeta.
1-3|La infidelidad de Gomer representa la de Israel. Dios busca y restaura.|Dios te ama más de lo que le has fallado.
4-14|Denuncia una religión de apariencia y termina llamando a volver.|Dios quiere misericordia más que sacrificios.
# Joel|Una plaga de langostas sirve de llamado al arrepentimiento.
1-2|El profeta pide rasgar el corazón y no la ropa. Dios promete restituir y derramar su Espíritu.|Vuelve a Dios de verdad, no por fuera.
3|Dios juzga a las naciones y protege a los suyos.|La justicia final es de Dios.
# Amós|Un pastor de ovejas denuncia la injusticia en tiempos de riqueza.
1-6|Dios condena a los que oprimen al pobre mientras hacen fiestas religiosas.|El culto no tapa la injusticia.
7-9|Visiones de juicio, y al final una promesa de restauración.|Mídete con la plomada de Dios.
# Abdías|El libro más corto del Antiguo Testamento, contra el orgullo de Edom.
1|Edom se alegró cuando su hermano Israel cayó. Dios le pide cuentas.|No te alegres del mal ajeno.
# Jonás|Un profeta que no quería que Dios perdonara a sus enemigos.
1-2|Jonás huye, Dios lo detiene con una tormenta y un gran pez, y él ora desde lo profundo.|Puedes orar desde el fondo.
3-4|Nínive se arrepiente y Jonás se enoja. Dios le enseña que también ama a los de fuera.|¿A quién no quisieras que Dios perdone?
# Miqueas|Justicia, juicio y la promesa de un gobernante nacido en Belén.
1-3|Denuncia a jefes y profetas que se aprovechan de la gente.|El liderazgo es para servir.
4-5|Anuncia paz y un gobernante que saldría de Belén. Mateo lo aplica a Jesús.|Dios usa lo pequeño.
6-7|Dios pide justicia, misericordia y humildad, y echa nuestros pecados a lo profundo del mar.|Si Dios los echó al mar, no los pesques.
# Nahúm|El juicio contra Nínive, un imperio cruel.
1-3|Dios es lento para la ira, pero no deja sin castigo la crueldad. Es refugio de quienes confían en él.|La maldad no dura para siempre.
# Habacuc|Un profeta que le pregunta a Dios por qué permite la injusticia.
1-2|Habacuc se queja y espera respuesta. Dios le dice que el justo vivirá por su fe.|Pregunta con respeto y espera.
3|Termina con un canto: aunque falte todo, se alegrará en Dios.|Decide confiar antes de que mejore.
# Sofonías|El día de Jehová y el gozo de Dios por su pueblo.
1-2|Advierte del juicio y llama a buscar a Dios con humildad.|Búscalo hoy.
3|Dios purifica a un pueblo humilde y se alegra con cantos.|Dios canta sobre los suyos.
# Hageo|Un llamado a terminar el templo.
1-2|El pueblo cuidaba sus casas y dejaba la de Dios. El profeta los anima: trabajen, porque Dios está con ustedes.|Revisa tus prioridades y retoma lo que dejaste.
# Zacarías|Visiones de ánimo y anuncios del Mesías.
1-8|Visiones para animar la reconstrucción: no con fuerza, sino con el Espíritu de Dios.|No desprecies los comienzos pequeños.
9-14|Un rey humilde llega en un asno y es traspasado. Los Evangelios ven aquí a Jesús.|Tu Rey vino con humildad.
# Malaquías|El último profeta del Antiguo Testamento, contra una fe hecha de costumbre.
1-2|El pueblo ofrece lo peor y los esposos son infieles. Dios reclama.|Dale a Dios lo mejor, y sé fiel en casa.
3-4|Dios promete un mensajero que prepare el camino. Jesús lo aplicó a Juan el Bautista. También habla de los diezmos.|Vuélvete a Dios y él se volverá a ti.
# Mateo|Presenta a Jesús como el Mesías prometido y el Rey.
1-2|Jesús nace como estaba anunciado. Sabios de lejos lo adoran y Herodes lo persigue.|Búscalo como los sabios, aunque el camino sea largo.
3-4|Juan bautiza a Jesús. En el desierto, Jesús vence la tentación con la Palabra y llama a sus discípulos.|Aprende versículos para el día difícil.
5-7|El Sermón del monte: cómo viven los del reino. Va más allá de cumplir por fuera.|No basta oír: construye sobre la roca.
8-10|Jesús sana, calma el mar, perdona y envía a los doce.|Él tiene autoridad sobre lo que te asusta.
11-13|Unos dudan y otros lo rechazan. Jesús enseña con parábolas cómo crece el reino.|¿Qué tipo de tierra eres?
14-18|Alimenta multitudes, camina sobre el agua y anuncia su muerte. Enseña humildad y perdón.|Si te hundes, haz la oración corta de Pedro: Señor, sálvame.
19-23|Habla del matrimonio, las riquezas y el servicio. Entra a Jerusalén y denuncia la hipocresía.|Cuida que por dentro seas lo que muestras.
24-25|Anuncia tiempos difíciles y su venida. Pide velar, usar los talentos y cuidar al necesitado.|Espera trabajando.
26-27|La cena, Getsemaní, la negación de Pedro y la cruz. Jesús se entrega por nosotros.|Mira la cruz sin prisa.
28|La tumba está vacía. Jesús envía a sus discípulos a todas las naciones.|Él vive, y te envía.
# Marcos|El Evangelio más corto y rápido: Jesús, el Siervo que actúa.
1-3|Jesús anuncia el reino, sana, perdona y llama a gente común.|Deja que Jesús interrumpa tu rutina.
4-7|Parábolas, la tormenta, Jairo y la mujer que tocó su manto.|Acércate, aunque sea con una fe pequeña.
8-10|Pedro confiesa que es el Cristo. Jesús enseña que el mayor es el que sirve.|Toma tu cruz y sirve.
11-13|Entra a Jerusalén, limpia el templo y confirma que Dios es uno y hay que amarlo con todo.|Revisa qué hace falta limpiar.
14-16|Su entrega, muerte y resurrección. Manda predicar y bautizar. Algunos manuscritos antiguos no traen los últimos versículos del capítulo 16.|Cree, bautízate y cuéntalo.
# Lucas|Escrito con cuidado por un médico. Muestra a Jesús cerca de pobres, mujeres, enfermos y extranjeros.
1-2|El anuncio a María, el nacimiento en un pesebre y los pastores.|Dios llega a los sencillos.
3-6|Jesús empieza su obra lleno del Espíritu y anuncia buenas nuevas a los pobres.|Ama también a quien no te ama.
7-9|Perdona a una mujer despreciada, resucita a un joven y se transfigura.|A quien mucho se le perdona, mucho ama.
10-13|El buen samaritano, Marta y María, y cómo orar.|Hazte prójimo de quien encuentres.
14-16|La oveja, la moneda y el hijo perdidos: Dios se alegra cuando alguien vuelve.|El Padre sigue mirando el camino.
17-19|Gratitud, oración persistente, el fariseo y el publicano, y Zaqueo.|Ora con humildad y repara lo que dañaste.
20-21|Preguntas con trampa, la ofrenda de la viuda y las señales.|Dios mide el corazón, no la cantidad.
22-24|La cena, la cruz y el camino a Emaús. Jesús abre las Escrituras.|Jesús camina contigo aunque no lo reconozcas.
# Juan|Escrito para que creamos que Jesús es el Cristo y tengamos vida.
1|El Verbo era Dios y se hizo carne. Juan el Bautista lo presenta como el Cordero.|Recibe a quien vino por ti.
2-4|Las bodas de Caná, Nicodemo y la samaritana: hay que nacer de agua y del Espíritu.|Jesús conoce tu historia y te ofrece agua viva.
5-7|Sana a un paralítico, alimenta a cinco mil y se presenta como el pan de vida.|Búscalo a él y no solo lo que da.
8-10|La luz del mundo, el ciego de nacimiento y el buen pastor.|Aprende a reconocer su voz.
11-12|Resucita a Lázaro y entra a Jerusalén.|Él llora contigo y tiene poder sobre la muerte.
13-17|Lava los pies, promete el Consolador, enseña a permanecer y ora por los suyos.|Permanece en él y ama como él.
18-21|La cruz, la tumba vacía, la fe de Tomás y la restauración de Pedro.|Si fallaste, Jesús todavía te pregunta si lo amas.
# Hechos|Cómo el Espíritu Santo llevó el evangelio de Jerusalén hasta Roma.
1-2|Jesús asciende, viene el Espíritu Santo y tres mil se bautizan en el nombre de Jesucristo.|La promesa es también para ti.
3-7|Sanidades, persecución, ayuda a las viudas y la muerte de Esteban.|Habla con valor y perdona como Esteban.
8-9|El evangelio llega a Samaria y al etíope. Saulo, el perseguidor, se convierte.|Nadie está fuera del alcance de Dios.
10-12|Cornelio y su casa reciben el Espíritu Santo. Dios no hace diferencia entre personas.|Deja tus prejuicios.
13-15|Primer viaje de Pablo. La iglesia acuerda no poner cargas a los que se convierten.|No le pongas a otro cargas que Dios no puso.
16-20|Lidia, el carcelero de Filipos, Atenas, Corinto y Éfeso.|Canta también en la cárcel.
21-28|Pablo es arrestado, defiende su fe, naufraga y predica en Roma.|Dios sigue obrando aunque cambien tus planes.
# Romanos|La explicación más completa del evangelio que escribió Pablo.
1-3|Todos han pecado, religiosos o no. Dios nos hace justos por gracia, mediante la fe.|Nadie puede presumir delante de Dios.
4-5|Abraham fue contado justo por creer. Tenemos paz con Dios por Jesucristo.|Descansa en lo que Cristo hizo.
6-7|El bautismo nos une a su muerte y a su vida. Pablo describe la lucha contra el pecado.|Ya no tienes que obedecer al pecado.
8|No hay condenación para los que están en Cristo. El Espíritu nos ayuda y nada nos separa del amor de Dios.|Lee este capítulo cuando la culpa te acuse.
9-11|El dolor de Pablo por Israel, y el plan de Dios para judíos y gentiles.|Dios cumple su palabra. Ora por tu gente.
12-16|La vida que responde a la gracia: servir, amar, respetar a la autoridad y no pelear por opiniones.|Que tu fe se vea el lunes.
# 1 Corintios|Pablo corrige a una iglesia con muchos dones y muchos pleitos.
1-4|No hay que dividirse por seguir a un predicador. La cruz es sabiduría de Dios.|Sigue a Cristo, no a personas.
5-7|Pecado sexual, demandas entre hermanos, matrimonio y soltería.|Tu cuerpo es templo del Espíritu Santo.
8-10|La libertad se usa con amor, sin hacer tropezar a otros.|Pregunta si ayuda, no solo si se puede.
11|El velo, el orden en la reunión y la Santa Cena.|Examínate y respeta a tu hermano.
12-14|Los dones son para edificar, y sin amor no sirven. Todo con orden.|Busca primero amar.
15-16|Cristo resucitó, y nosotros resucitaremos.|Tu trabajo en el Señor no es en vano.
# 2 Corintios|La carta más personal de Pablo: consuelo, debilidad y sinceridad.
1-5|Dios consuela para que consolemos. Llevamos un tesoro en vasos de barro.|Lo que sufriste puede ayudar a otro.
6-9|Pide pureza y anima a ofrendar con alegría.|Da de corazón.
10-13|Pablo se defiende de falsos apóstoles y presume solo de su debilidad.|El poder de Dios se nota en tu flaqueza.
# Gálatas|Somos salvos por la fe en Cristo, no por guardar la ley de Moisés.
1-4|No hay otro evangelio. El que se bautiza en Cristo se reviste de él, y ahí no hay unos más que otros.|No regreses a la esclavitud de quedar bien.
5-6|Libertad para amar. Contrasta las obras de la carne y el fruto del Espíritu.|Revisa qué fruto estás dando.
# Efesios|Lo que Dios hizo por la iglesia y cómo debemos vivir.
1-3|Salvos por gracia y unidos en un solo pueblo. Pablo ora para que conozcan el amor de Cristo.|Recuerda quién eres en Cristo.
4-6|Unidad, vida nueva, familia y la armadura de Dios.|Vive de acuerdo con lo que ya recibiste.
# Filipenses|Una carta llena de gozo, escrita en prisión.
1-2|Para Pablo, vivir es Cristo. Pide la humildad de Jesús, que se entregó hasta la cruz.|Considera las necesidades del otro.
3-4|Todo es pérdida comparado con conocer a Cristo. Enseña a orar y a estar contento.|Olvida lo que queda atrás y sigue.
# Colosenses|Cristo es suficiente y está por encima de todo.
1-2|En Cristo fueron creadas todas las cosas y habita la plenitud de Dios. No hacen falta añadidos.|Quédate con Cristo.
3-4|Poner la mira en lo de arriba cambia la casa, el trabajo y las palabras.|Vístete cada mañana de amor.
# 1 Tesalonicenses|Ánimo para una iglesia joven que esperaba la venida de Cristo.
1-3|Pablo agradece su fe en medio de la persecución.|Tu ejemplo habla más de lo que crees.
4-5|Pide pureza y consuela con la venida del Señor.|Espera despierto y anima a otros.
# 2 Tesalonicenses|Aclara dudas sobre la venida de Cristo.
1-3|No hay que asustarse con rumores del fin. Mientras tanto, a trabajar y hacer el bien.|No creas a quien pone fechas.
# 1 Timoteo|Consejos para un pastor joven y para el orden de la iglesia.
1-3|Cuidar la doctrina, orar por todos y escoger bien a los líderes.|Ora por los que gobiernan y por tu pastor.
4-6|Ser ejemplo aunque uno sea joven, cuidar a las viudas y no amar el dinero.|Que nadie te tenga en poco: sé ejemplo.
# 2 Timoteo|Las últimas palabras de Pablo antes de morir.
1-2|Pide no avergonzarse del evangelio y enseñar a otros que enseñen.|Aviva lo que Dios te dio.
3-4|Vienen tiempos difíciles. La Escritura nos prepara. Pablo ha peleado la buena batalla.|Termina bien tu carrera.
# Tito|Orden y buenas obras para las iglesias de Creta.
1-3|Requisitos de los ancianos, y consejos para cada edad. La gracia nos enseña a vivir bien.|Que tu vida haga atractiva la enseñanza.
# Filemón|Una carta corta para pedir perdón por un esclavo que huyó.
1|Pablo pide recibir a Onésimo ya no como siervo, sino como hermano amado.|El evangelio cambia cómo ves a las personas.
# Hebreos|Jesús es mejor que los ángeles, que Moisés y que los sacrificios antiguos.
1-4|Dios habló por el Hijo. Advierte de no endurecer el corazón y ofrece descanso.|Si oyes hoy su voz, responde.
5-10|Jesús es el sumo sacerdote perfecto, y su sacrificio basta una vez para siempre.|Acércate con confianza.
11|Hombres y mujeres que vivieron por fe, algunos sin ver lo prometido.|La fe también resiste.
12-13|Correr con paciencia, aceptar la corrección, amar y ser hospitalarios.|Pon los ojos en Jesús.
# Santiago|Una fe práctica, que se ve en los hechos.
1-2|Pruebas, sabiduría y no hacer diferencias entre ricos y pobres. La fe sin obras está muerta.|Haz algo con lo que crees.
3-5|Dominar la lengua, ser humildes, ser justos con el trabajador y orar por los enfermos.|Cuida lo que dices hoy.
# 1 Pedro|Esperanza para cristianos que sufrían.
1-2|Tenemos una esperanza viva y somos llamados a ser santos.|Eres parte del pueblo de Dios.
3-5|Trato en el matrimonio, dar razón de la fe y sufrir sin avergonzarse. El bautismo se compara con el arca de Noé.|Echa sobre él tu ansiedad.
# 2 Pedro|Advierte de los falsos maestros y anima a crecer.
1-3|Añadir a la fe virtud y dominio propio. El Señor no tarda: tiene paciencia para que nos arrepintamos.|Crece un poco cada día.
# 1 Juan|Cómo saber que conocemos a Dios.
1-2|Dios es luz. Si confesamos, él perdona. Quien lo conoce guarda sus mandamientos.|Camina en la luz y sin secretos.
3-5|Dios es amor, y quien ama a Dios ama a su hermano.|No digas que amas a Dios si odias a alguien.
# 2 Juan|Verdad y amor, sin separar una de la otra.
1|Pide amarse y no recibir a quienes niegan que Jesucristo vino en carne.|Ama con discernimiento.
# 3 Juan|Una nota personal sobre la hospitalidad.
1|Felicita a Gayo por ayudar a los que predican, y reprende a Diótrefes por querer mandar.|Sirve sin buscar el primer lugar.
# Judas|Defender la fe frente a quienes la usan mal.
1|Advierte de los que usan la gracia como permiso para pecar, y pide tener misericordia de los que dudan.|Mantente firme y sé paciente con el que duda.
# Apocalipsis|Una revelación llena de símbolos para dar esperanza a iglesias perseguidas: Cristo vence.
1-3|Juan ve a Jesús glorioso, que manda mensajes a siete iglesias.|¿Qué le diría hoy a tu iglesia y a ti?
4-7|Un trono en el cielo, el Cordero digno, los sellos y una multitud de todas las naciones.|Hay un trono, y no está vacío.
8-11|Las trompetas anuncian juicios que llaman al arrepentimiento.|Las advertencias son una oportunidad.
12-14|El dragón y las bestias persiguen a los fieles. Los símbolos se han explicado de varias maneras.|La fidelidad vale más que la comodidad.
15-18|Las copas y la caída de Babilonia, símbolo de un mundo lleno de orgullo y abuso.|No pongas el corazón en lo que va a caer.
19-20|Cristo regresa como Rey, y llega el juicio final.|Vive preparado.
21-22|Cielo nuevo y tierra nueva. Dios vive con su pueblo y ya no hay muerte.|Así termina la historia: Ven, Señor Jesús.`;
