// DATOS DE LOS JUEGOS. En cada renglón, la respuesta correcta va primero.
const lineas = t => t.trim().split('\n').map(r => r.split('|'));

// Verdadero o falso: frase | V o F | cita que lo aclara
const VERDAD = lineas(`
La Biblia enseña que hay un solo Dios.|V|Deuteronomio 6:4
Jesús nació en Nazaret.|F|Mateo 2:1
Pedro caminó sobre el agua.|V|Mateo 14:29
Noé tuvo cuatro hijos.|F|Génesis 6:10
Tomás llamó a Jesús "Señor mío, y Dios mío".|V|Juan 20:28
David era el mayor de sus hermanos.|F|1 Samuel 16:11
Pedro mandó bautizarse en el nombre de Jesucristo.|V|Hechos 2:38
Sabemos el día exacto en que Jesús volverá.|F|Mateo 24:36
Lázaro llevaba cuatro días en el sepulcro.|V|Juan 11:39
Jonás quiso ir a Nínive desde el principio.|F|Jonás 1:3
Moisés recibió los mandamientos en el monte Sinaí.|V|Éxodo 34:29
Judas Iscariote fue quien negó a Jesús tres veces.|F|Lucas 22:61
Lucas era médico.|V|Colosenses 4:14
La torre de Babel se terminó.|F|Génesis 11:8
Jesús ayunó cuarenta días.|V|Mateo 4:2
Dios quiere que demos con tristeza.|F|2 Corintios 9:7
Pablo y Silas cantaban en la cárcel.|V|Hechos 16:25
Sansón fue rey de Israel.|F|Jueces 16:31
En el cielo, Juan vio un solo trono con uno sentado en él.|V|Apocalipsis 4:2
Salomón pidió riquezas a Dios.|F|1 Reyes 3:11
Rut era de Moab.|V|Rut 1:4
Eva fue formada de una costilla de Adán.|V|Génesis 2:22
Abraham tenía veinte años cuando nació Isaac.|F|Génesis 21:5
Zaqueo era muy alto.|F|Lucas 19:3
El etíope fue bautizado por Felipe.|V|Hechos 8:38
Elías fue alimentado por cuervos.|V|1 Reyes 17:6
José fue vendido por sus hermanos.|V|Génesis 37:28
Dios es Espíritu.|V|Juan 4:24
La Biblia dice que los sabios de oriente eran tres.|F|Mateo 2:1
Jesús dijo: "Yo y el Padre una cosa somos".|V|Juan 10:30
Saulo iba a Roma cuando vio la luz.|F|Hechos 9:3
Jesús lavó los pies de sus discípulos.|V|Juan 13:5
Goliat venció a David.|F|1 Samuel 17:50
La fe viene por el oír la palabra de Dios.|V|Romanos 10:17
Daniel dejó de orar por miedo.|F|Daniel 6:10
El Espíritu Santo se derramó el día de Pentecostés.|V|Hechos 2:1-4
Juan el Bautista vestía ropa fina.|F|Mateo 3:4
El hijo pródigo fue recibido con una fiesta.|V|Lucas 15:23
La paga del pecado es muerte.|V|Romanos 6:23
Naamán se lavó en el Jordán tres veces.|F|2 Reyes 5:14
Ester era prima de Mardoqueo.|V|Ester 2:7
Los mandamientos son doce.|F|Éxodo 34:28
Jesús lloró.|V|Juan 11:35
Dios creó primero al hombre y luego la luz.|F|Génesis 1:3
Isaías anunció que el niño sería llamado Padre eterno.|V|Isaías 9:6
Mateo cobraba impuestos.|V|Mateo 9:9
Nadie cuidó al hombre herido de la parábola.|F|Lucas 10:33
Josué guió al pueblo después de Moisés.|V|Josué 1:2
María Magdalena vio a Jesús resucitado.|V|Juan 20:18
Dios se dejó encerrar en el templo de Salomón.|F|1 Reyes 8:27
`);

// ¿Quién lo dijo?: frase | quién | cita
const DIJO = lineas(`
Habla, que tu siervo oye.|Samuel|1 Samuel 3:10
Señor mío, y Dios mío.|Tomás|Juan 20:28
¿Soy yo guarda de mi hermano?|Caín|Génesis 4:9
Tu pueblo será mi pueblo, y tu Dios mi Dios.|Rut|Rut 1:16
Yo y mi casa serviremos a Jehová.|Josué|Josué 24:15
Si perezco, que perezca.|Ester|Ester 4:16
Heme aquí, envíame a mí.|Isaías|Isaías 6:8
Yo sé que mi Redentor vive.|Job|Job 19:25
Haced todo lo que os dijere.|María|Juan 2:5
Señor, sálvame.|Pedro|Mateo 14:30
He aquí el Cordero de Dios.|Juan el Bautista|Juan 1:29
Yo soy la resurrección y la vida.|Jesús|Juan 11:25
Todo lo puedo en Cristo que me fortalece.|Pablo|Filipenses 4:13
Señor Jesús, recibe mi espíritu.|Esteban|Hechos 7:59
¿Qué impide que yo sea bautizado?|El etíope|Hechos 8:36
La mitad de mis bienes doy a los pobres.|Zaqueo|Lucas 19:8
Si tú fueres conmigo, yo iré.|Barac|Jueces 4:8
Jehová es mi pastor; nada me faltará.|David|Salmo 23:1
Vosotros pensasteis mal sobre mí, mas Dios lo encaminó a bien.|José|Génesis 50:20
¿Quién soy yo, para que vaya a Faraón?|Moisés|Éxodo 3:11
El Dios mío envió su ángel, el cual cerró la boca de los leones.|Daniel|Daniel 6:22
Acuérdate de mí cuando vinieres a tu reino.|El ladrón en la cruz|Lucas 23:42
¿Cómo puede el hombre nacer siendo viejo?|Nicodemo|Juan 3:4
Señor, muéstranos el Padre, y nos basta.|Felipe|Juan 14:8
¿De Nazaret puede haber algo de bueno?|Natanael|Juan 1:46
¿Qué cosa es verdad?|Pilato|Juan 18:38
Ni tengo plata ni oro; mas lo que tengo te doy.|Pedro|Hechos 3:6
Por este niño oraba, y Jehová me dio lo que le pedí.|Ana|1 Samuel 1:27
Dios se proveerá de cordero para el holocausto, hijo mío.|Abraham|Génesis 22:8
He peleado la buena batalla.|Pablo|2 Timoteo 4:7
`);

// Adivina la palabra: palabra (sin acentos) | pista
const PALABRAS = lineas(`
BAUTISMO|Se hace en agua y en el nombre de Jesús
JERUSALEN|Ciudad del templo
PENTECOSTES|Día en que se derramó el Espíritu Santo
EVANGELIO|Quiere decir buenas noticias
JERICO|Sus muros cayeron
BELEN|Ahí nació Jesús
GALILEA|Región donde Jesús llamó a pescadores
APOCALIPSIS|El último libro de la Biblia
MISERICORDIA|Amor de Dios que perdona y ayuda
SALOMON|Pidió sabiduría
NEHEMIAS|Levantó el muro de Jerusalén
SAMARITANO|Ayudó al hombre herido
PARABOLA|Historia que Jesús usaba para enseñar
DISCIPULO|El que sigue y aprende de Jesús
SANTIDAD|Vida apartada para Dios
ARREPENTIMIENTO|Cambiar de rumbo y volver a Dios
RESURRECCION|Volver a vivir después de morir
GETSEMANI|Huerto donde oró Jesús
CALVARIO|Lugar de la cruz
TABERNACULO|Tienda donde Dios habitaba con su pueblo
PROFETA|Hablaba de parte de Dios
MANDAMIENTO|Dios dio diez en el monte
EMANUEL|Quiere decir Dios con nosotros
CORDERO|Animal de la Pascua; así llamó Juan a Jesús
ALABANZA|Lo que cantamos a Dios
OBEDIENCIA|Vale más que los sacrificios
ESPERANZA|Confiar en lo que Dios prometió
NINIVE|Ciudad donde predicó Jonás
MARDOQUEO|Primo de la reina Ester
JORDAN|Río donde bautizaba Juan
DAMASCO|Saulo iba para allá cuando vio la luz
TESTIMONIO|Contar lo que Dios hizo en mí
PASTOR|Cuida a las ovejas
SABIDURIA|Empieza con el temor de Jehová
UNICIDAD|Enseña que Dios es uno solo
FILIPOS|Ahí creyó el carcelero
OFRENDA|Se da con alegría
AYUNO|Dejar de comer un tiempo para buscar a Dios
TEMPLANZA|Dominio propio
GEDEON|Ganó con trescientos hombres
`);

// ¿Qué pasó primero?: título | sucesos en su orden
const EVENTOS = lineas(`
De la creación a Abraham|Dios crea el mundo|Adán y Eva salen del huerto|Caín mata a Abel|El diluvio|La torre de Babel|Dios llama a Abraham
La vida de José|Recibe una túnica de colores|Lo venden sus hermanos|Está en la cárcel|Interpreta los sueños de Faraón|Gobierna en Egipto|Perdona a sus hermanos
La vida de Moisés|Lo ponen en una canastilla|Huye a Madián|Ve la zarza que arde|Las diez plagas|Cruzan el mar|Recibe los mandamientos
La vida de David|Cuida ovejas|Samuel lo unge|Vence a Goliat|Huye de Saúl|Es rey|Nace su hijo Salomón
La vida de Jesús|Nace en Belén|Lo hallan en el templo a los doce años|Juan lo bautiza|Ayuna en el desierto|Entra a Jerusalén en un pollino|Resucita
Los últimos días de Jesús|La última cena|Ora en Getsemaní|Lo arrestan|Pedro lo niega|Lo crucifican|La tumba está vacía
Después de la resurrección|Se aparece a María Magdalena|Tomás ve sus heridas|Asciende al cielo|Escogen a Matías|Viene el Espíritu Santo|Se bautizan tres mil
La primera iglesia|El día de Pentecostés|Sana el cojo de la puerta Hermosa|Muere Esteban|Felipe bautiza al etíope|Se convierte Saulo|Cornelio recibe el Espíritu Santo
Personajes del Antiguo Testamento|Noé|Abraham|Moisés|Josué|David|Daniel
La historia de Jonás|Dios lo manda a Nínive|Huye en un barco|Lo echan al mar|Ora dentro del pez|Predica en Nínive|Se enoja bajo la calabacera
La vida de Pedro|Jesús lo llama a pescar hombres|Camina sobre el agua|Niega a Jesús|Predica en Pentecostés|Visita a Cornelio|Un ángel lo saca de la cárcel
La vida de Pablo|Persigue a la iglesia|Ve la luz camino a Damasco|Ananías ora por él|Canta en la cárcel de Filipos|Naufraga|Llega a Roma
`).map(([t, ...o]) => [t, o]);

// Trivia de doctrina: pregunta | correcta | otras dos
const DOCTRINA = lineas(`
¿Cuántos dioses hay?|Uno|Dos|Tres
¿Qué significa el nombre de Jesús?|Jehová salva|Rey fuerte|Hijo menor
¿En qué nombre bautizaron los apóstoles?|En el nombre de Jesucristo|En el nombre de Moisés|En el nombre de Juan
¿Cómo se bautiza?|Por inmersión|Con aceite|Con unas gotas de vino
¿Qué representa entrar al agua?|Ser sepultado con Cristo|Lavarse la ropa|Cruzar un río
¿Qué dice 1 Timoteo 3:16?|Dios fue manifestado en carne|Dios envió a otro Dios|Dios está lejos
¿Qué dice Colosenses 2:9 de Jesús?|En él habita toda la plenitud de la divinidad|Es solo un profeta|Es un ángel
¿Qué señal hubo al recibir el Espíritu Santo en Hechos?|Hablaron en lenguas|Cayó nieve|Se durmieron
¿Para quién es la promesa del Espíritu Santo?|Para todos los que Dios llame|Solo para los apóstoles|Solo para los ancianos
¿Qué recordamos con el pan?|El cuerpo de Cristo|El maná solamente|La cosecha
¿Qué recordamos con la copa?|La sangre de Cristo|El agua del mar|La lluvia
¿Qué enseña el lavatorio de pies?|Humildad y servicio|Limpieza de la casa|Que somos más que otros
¿Cómo se da la ofrenda?|Con alegría|Con tristeza|Para presumir
¿Qué parte es el diezmo?|La décima parte|La mitad|Todo
¿Con qué se unge a los enfermos?|Con aceite|Con miel|Con vino
¿Está mal que un cristiano vaya al médico?|No|Sí|Solo en domingo
¿Qué quiere decir santo?|Apartado para Dios|Persona sin familia|Persona famosa
¿Quiénes resucitarán?|Los justos y los injustos|Solo los reyes|Nadie
¿Quién sabe el día de la venida del Señor?|Solo Dios|El pastor|Los sabios
¿Cuántos años reinará Cristo, según Apocalipsis 20?|Mil|Cien|Siete
¿Qué respondió Jesús a Felipe?|El que me ha visto, ha visto al Padre|El Padre no existe|Pregunta a Pedro
¿Quién es la cabeza de la iglesia?|Cristo|Pedro|El templo
¿Qué hicieron en Éfeso los que tenían el bautismo de Juan?|Se bautizaron en el nombre del Señor Jesús|Se fueron|Se enojaron
¿Qué es el evangelio, según 1 Corintios 15?|Cristo murió, fue sepultado y resucitó|Una lista de reglas|Un viaje
¿Cómo llama Isaías 9:6 al niño que nacería?|Dios fuerte y Padre eterno|Rey de Roma|Maestro pobre
¿Qué debe hacer quien peca?|Confesarlo y apartarse|Esconderlo|Culpar a otro
¿Qué dijo Jesús que era el primer mandamiento?|El Señor nuestro Dios, el Señor uno es|No comerás|No viajarás
¿A quién debemos obedecer si una ley va contra Dios?|A Dios|Al más fuerte|A nadie
¿Qué día se reunían los primeros cristianos a partir el pan?|El primero de la semana|El tercero|El quinto
¿Qué habrá en el cielo nuevo y la tierra nueva?|Ya no habrá muerte ni dolor|Más guerras|Oscuridad
`).map(([q, ...o]) => [q, o]);
