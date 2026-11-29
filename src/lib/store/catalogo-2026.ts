/**
 * Catálogo 2026 (PDF "Detalles personalizados 2026 - SP" + fotos del Drive "Productos susprises").
 * Descripción y fotos adicionales por id de producto, mientras la BD no tenga
 * `products.description` ni `products.images`. Lo usa `product-extras.ts`.
 */

const CL = "https://res.cloudinary.com/lnofvbec/image/upload";

export const DESCRIPCIONES_CATALOGO: Record<string, string> = {
  // Cuadro A4 personalizado
  "074b51be-3981-4b05-ba3c-539760684d41": "Su foto favorita en un cuadro de madera, impreso en papel fotográfico y listo para regalar 📸\n\n🎁 Qué incluye:\n• Impresión de 20 x 30 cm (22 x 32 cm con marco)\n• Marco de madera con fino acabado\n• Impresión en papel fotográfico, colores nítidos y acabado brillante\n• Caja de folcote temática con lazo, sticker corazón con linda frase y tag\n\n🎀 De regalo:\n• Foto Polaroid y mini chocolate\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 63)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro 3D temático
  "5e5a82ed-5cea-4919-bd9e-0b6d332bcd26": "Un cuadro 3D con el tema que más le gusta y sus fotos, para colgar o poner en su escritorio 🖼️\n\n🎁 Qué incluye:\n• Cuadro de madera con marco de 23 x 33 cm\n• Acabado blanco plano o negro encajonado\n• Impresión en papel fotográfico de alta calidad\n• Para colgar en la pared o poner en el escritorio (el modelo plano incluye parador)\n• Caja de cartón folcote con lazo y sticker temático\n• Cuadro envuelto en papel con diseño de nuestra marca\n\n🎀 De regalo:\n• Chocolate y Polaroid\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 70)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro giratorio
  "6fbbde6d-f878-41aa-9a57-2b1af4810a80": "Un cuadro de madera que gira y muestra sus fotos por ambos lados 🔄💕\n\n🎁 Qué incluye:\n• Medida: 20 x 15 cm\n• Madera de pino con fino acabado\n• Impresión en papel fotográfico, colores nítidos y acabado brillante\n• Caja de folcote temática con lazo, sticker corazón y tag\n\n🎀 De regalo:\n• Pulseras infinito para compartir\n• 2 photo strips y 1 chocolate\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 73)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro viral con luces
  "129fb071-f28a-438f-b43e-3a2d16cd73fb": "El cuadro con luces doradas que se volvió viral, con sus fotos y un código con video sorpresa ✨\n\n🎁 Qué incluye:\n• Impresión de 20 x 30 cm (22 x 32 cm con marco)\n• Luces doradas\n• Marco de madera con fino acabado\n• Impresión en papel fotográfico, colores nítidos y acabado brillante\n• Caja de folcote temática con diseño en vinil, lazo y tag\n• Código para escanear con video sorpresa\n\n🎀 De regalo:\n• Polaroid temática\n• Chocolate y tarjeta\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 75)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro 3D con luces Corazón eterno
  "6c6e8aff-3912-447a-bef0-2b18f3988d9b": "Un corazón de flores eternas con sus fotos y luces doradas, en un cuadro 3D 💖\n\n🎁 Qué incluye:\n• Cuadro 3D con fondo de 22 x 32 cm\n• Madera con fino acabado\n• Corazón de flores eternas de microporoso personalizado con diseño en vinil\n• Impresión en papel fotográfico de alta calidad\n• Luces doradas\n• Caja de folcote temática con lazo, sticker corazón y tag\n\n🎀 De regalo:\n• Carta personalizada en sobre\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 85)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro 3D Cumpleaños
  "f631271d-b7f0-43d7-ae52-70843ceec604": "Su cumpleaños en un cuadro 3D con sus fotos, su edad y luces doradas 🎂✨\n\n🎁 Qué incluye:\n• Cuadro 3D con fondo de 22 x 32 cm\n• Madera con fino acabado\n• Diseño 3D con sus fotos y su edad\n• Impresión en papel fotográfico de alta calidad\n• Luces doradas\n• Caja de folcote temática con lazo y tag\n\n🎀 De regalo:\n• Carta personalizada en sobre\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 85)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro 3D graduación
  "69090873-454a-4707-b91a-c9ac700e1cfb": "Su graduación en un cuadro 3D con sus fotos y luces doradas 🎓✨\n\n🎁 Qué incluye:\n• Cuadro 3D con fondo de 22 x 32 cm\n• Madera con fino acabado\n• Diseño 3D con sus fotos\n• Impresión en papel fotográfico de alta calidad\n• Luces doradas\n• Caja de folcote temática con lazo y tag\n\n🎀 De regalo:\n• Carta personalizada en sobre\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 85)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Cuadro alcancía
  "5c127ba4-48ec-4a7b-b450-ee3be8cbddc7": "Un cuadro tipo libro con 3 lados de recuerdos… y uno de ellos es una alcancía con luces 💡💰\n\n🎁 Qué incluye:\n• Medida: 20 x 15 cm, cuadro tipo libro de pino personalizado\n• Lado 1: 3 fotos estilo cabina fotográfica con mensaje\n• Lado 2: foto y fecha marcada en el calendario\n• Lado 3: foto con luces (el lado de la alcancía)\n• Presentación en caja ventana con vinil\n\n🎀 De regalo:\n• Polaroid, pulseras, chocolate Bon o Bon y tarjeta\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 99)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Pack cerdito universitario
  "0cb4a9a5-4ee0-4897-9cc3-94ee2aae1cd1": "Para el hincha crema: cerdito de la U con collar y carta personalizada 💛❤️\n\n🎁 Qué incluye:\n• Peluche cerdito universitario\n• Collar de acero con cajita temática\n• Chocolate Vizzio temático\n• Carta temática personalizada\n• Caja con lazo y tag temático\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 69)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Pack cerdito aliancista
  "cd4f9edb-579f-4e85-ad67-ede433cf6ac1": "Para el hincha blanquiazul: cerdito de Alianza con collar y carta personalizada 💙🤍\n\n🎁 Qué incluye:\n• Peluche cerdito aliancista\n• Collar de acero con cajita temática\n• Chocolate Vizzio temático\n• Carta temática personalizada\n• Caja con lazo y tag temático\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 69)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Peluche Lucifer
  "963de9a2-9fad-41b6-98d5-723c2a02bf5d": "El gato Lucifer en peluche importado de 45 cm, para quien ama a los villanos más tiernos 😼\n\n🎁 Qué incluye:\n• Peluche Lucifer de calidad importada (45 cm con su cola)\n• Cartillas temáticas\n• Caja de cartón con lazo\n\n🎀 De regalo:\n• Foto Polaroid\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 69)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Baby Sullivan pequeño
  "6f29f26b-57d5-441b-a871-afd3f35e6220": "Baby Sullivan de 35 cm, suavecito y antialérgico 💙\n\n🎁 Qué incluye:\n• Peluche de 35 cm, material importado\n• Antialérgico en felpa fina\n• Cartilla con lindas frases\n• Caja con lazo\n\n🎀 De regalo:\n• Foto Polaroid\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 69)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Lotso dormilón pequeño con collarcito
  "da7befed-02bf-432c-9c3c-f2dba57390a2": "Lotso dormilón de 33 cm con su collarcito de corazón de cristal 🍓💕\n\n🎁 Qué incluye:\n• Lotso dormilón importado (33 cm)\n• Collar de acero con dije corazón de cristal\n• Cartillas temáticas\n• Caja de cartón con lazo de fresitas\n\n🎀 De regalo:\n• Aretitos según stock (en el box completo)\n\n✔️ Personalizado y hecho a mano\nℹ️ Peluche solo en caja: S/ 60\n💸 Precio especial (antes S/ 73)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box Stitch con patito
  "efca493e-4110-4da8-8b8e-c679371e6632": "Stitch con su patito en una cajita temática con carta para esa persona especial 💙🐥\n\n🎁 Qué incluye:\n• Cajita personalizada temática Stitch\n• Stitch con patito (peluche importado)\n• Caja decorada con lazo\n• Sobre con carta o dedicatoria personalizada\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 80)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box cariñosita rosada
  "ec8618c9-8b4d-4c32-b69f-53ec949d2bf6": "Una osita cariñosita rosada en cajita temática, con su carta 💗\n\n🎁 Qué incluye:\n• Cajita personalizada temática\n• Peluche cariñosito importado (32 cm)\n• Caja decorada con lazo\n• Sobre con carta o dedicatoria personalizada\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 80)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box spidernovio
  "189d50f1-55e8-4f53-a210-52421d86743c": "Para tu spidernovio: Spiderman, Hot Wheels, snacks y luces en una caja temática 🕷️❤️\n\n🎁 Qué incluye:\n• Peluche Spiderman\n• Carrito Hot Wheels temático\n• Snacks: galleta Morochas, chocolate KitKat y Bon o Bon\n• Tarjeta temática\n• Luces hada doradas\n• 2 fotos estilo cabina fotográfica\n• Caja temática con lazo y tag\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 83)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Baby Sullivan grande
  "3c3fdb7a-631c-4f5d-9e62-18e1bf75d5fb": "Baby Sullivan de 45 cm, de calidad importada, listo para abrazar 💙\n\n🎁 Qué incluye:\n• Peluche Baby Sullivan de calidad importada (45 cm)\n• Cartillas temáticas\n• Caja con lacito\n\n🎀 De regalo:\n• Foto Polaroid\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 93)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box “El dueño de mi corazón”
  "ba49596b-2507-46f5-b0f7-9d4de38a6db9": "Para él: peluche, copa personalizada y diploma de “El dueño de mi corazón” 🏆❤️\n\n🎁 Qué incluye:\n• Peluche gorila o pingüino\n• Cuadro diploma con parante y marco de vidrio\n• Copa personalizada\n• Chocolate Snickers\n• Caja de folcote con frase personalizada en vinil “Para el dueño de mi corazón”\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 97)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box pollito
  "a30fc80d-a66f-4d10-8f46-356278b6325d": "Un pollito suavecito con su mini ramo de rosas 🐥🌹\n\n🎁 Qué incluye:\n• Peluche importado de pollito\n• Mini ramo de rosas con papel coreano y lazo\n• Caja temática con viruta y lazo\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 69)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box pollito reconocimiento
  "9af2d60b-2956-4beb-a2d7-e01674c2a5a8": "Para la mejor novia del mundo: pollito, dulces, rosas eternas y su diploma 🐥🏅\n\n🎁 Qué incluye:\n• Peluche importado de pollito, suavecito y adorable\n• Caja personalizada con diseño “Para endulzar tu día”\n• Dulces: 3 Bon o Bon, 2 mini chocolates Nestlé y 1 Snickers\n• Tres rosas eternas de microporoso amarillas con mariposa decorativa\n• Diploma personalizado “La mejor novia del mundo”\n• Carta personalizada\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 95)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Lotso dormilón grande con collarcito
  "ee41191f-4519-418d-92fd-e1bf770a8ef0": "Lotso dormilón de 55 cm con su collarcito de corazón de cristal 🍓💕\n\n🎁 Qué incluye:\n• Lotso dormilón importado (55 cm)\n• Collar de acero con dije corazón de cristal\n• Cartillas temáticas\n• Caja de cartón con lazo de fresitas\n\n🎀 De regalo:\n• Aretitos según stock (en el box completo)\n\n✔️ Personalizado y hecho a mano\nℹ️ Peluche solo en caja: S/ 93\n💸 Precio especial (antes S/ 103)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box Winnie flores amarillas
  "685e21dc-f020-4d07-aed4-fd6ca1cc03da": "Winnie the Pooh con corona y vestido, y un bouquet de rosas amarillas con luces 🌼🍯\n\n🎁 Qué incluye:\n• Peluche Winnie the Pooh importado con corona, vestido y lazo\n• Bouquet de rosas amarillas con luces, mariposa de acero, papel coreano y tul de perlitas\n• Carta temática personalizada\n• Caja de folcote temática con stickers, viruta y lazo\n\n✔️ Personalizado y hecho a mano\nℹ️ Precio de preventa\n💸 Precio especial (antes S/ 99)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box corderito premium
  "eea12f98-96bf-4dce-ba09-651cb6c5ac62": "“Eres el sol que ilumina mi vida”: corderito con girasol, collar de sol, carta y su foto 🌻🐑\n\n🎁 Qué incluye:\n• Peluche cordero importado con girasol de peluche artesanal\n• 2 chocolates Bon o Bon\n• Collar girasol giratorio de acero en caja de trupan con frase y frasco de vidrio con flor seca amarilla\n• Carta personalizada temática en sobre\n• Foto temática\n• Caja de folcote con frase en vinil, lazo y tarjeta temática\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 105)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Caja recuerdos Love Memories Box
  "446f487e-5bdf-4684-a482-7f839f48895f": "Una cajita con sus fotos en carrete y estilo cabina fotográfica, para recordar cada momento 📷💌\n\n🎁 Qué incluye:\n• Caja de trupan 10 x 10 cm con tapa personalizada en vinil\n• 3 fotos estilo cabina fotográfica\n• Carrete de fotos impresas con frases temáticas\n• 1 mini chocolate Nestlé y un bombón\n• 1 llavero Polaroid\n• Bolsa de folcote, lista para regalar\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 38)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box recuerdos compartidos
  "557cbae0-cdc7-4179-b9bd-0fccf5e67d31": "Fotos, llaveros y pulseras para compartir: un box para los dos 💑\n\n🎁 Qué incluye:\n• Fotos estilo cabina fotográfica con sus fotos favoritas\n• Cuadro pequeño con diseño personalizado\n• Dos llaveros para compartir\n• Pulseras para compartir en cartilla temática\n• Cajita de presentación temática\n• Tarjeta de dedicatoria\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 49)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Álbum personalizado
  "45e83c54-a27d-4ab3-bc6f-df0c1d6e8f3f": "Un álbum con tapa dura y 12 fotos Polaroid de sus mejores momentos 📖\n\n🎁 Qué incluye:\n• Álbum A5 personalizado con tapa dura, anillado y esquineros dorados\n• 30 páginas de cartulina negra\n• 12 fotos Polaroid\n• Carta personalizada\n• Caja de folcote temática con diseño en vinil\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 53)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box Hot Wheels
  "1ed36612-75b3-41bb-9de8-6774dfd0a73f": "Para su niño interior: Hot Wheels, trofeo de “Mejor novio” y una rosa azul 🏎️💙\n\n🎁 Qué incluye:\n• Carrito Hot Wheels en su empaque original\n• Trofeo dorado “Mejor novio”\n• Rosa azul con envoltura y lazo\n• 2 Bon o Bon y tarjeta temática\n• Caja con relleno azul y luces decorativas\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 63)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box cumpleaños para ella
  "861a1ecf-7aac-4d1c-841c-29111acc0095": "El box de cumpleaños más completo: Lotso, rosas eternas con luces, cuadro con su foto y joyas 🎂💗\n\n🎁 Qué incluye:\n• Peluche Lotso importado con gorrito de cumpleaños y detalles de perlas\n• Bouquet de rosas eternas con tul y luces LED\n• Cuadro temático personalizado con foto y edad\n• Cajita con collar y aretes\n• Carta temática con mensaje personalizado\n• Caja de folcote personalizada “Para mi persona favorita”, cinta satinada y viruta\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 117)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Llavero corazón Alianza Lima
  "44a61d27-4e12-41c1-8481-381f6b5138df": "Llavero relicario de corazón con su foto, para el hincha de Alianza 💙\n\n🎁 Qué incluye:\n• 1 llavero relicario\n• Dije 100% acero\n• Argolla de metal con dije de llave\n• Con la foto de tu elección, laminada para mayor duración\n• Presentación en cajita\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 37)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Llavero corazón universitario
  "bcdb552e-3c41-423a-b5bb-d3e98882a25f": "Llavero relicario de corazón con su foto, para el hincha de la U ❤️\n\n🎁 Qué incluye:\n• 1 llavero relicario\n• Dije 100% acero con logo del equipo\n• Argolla de metal\n• Con la foto de tu elección, laminada para mayor duración\n• Presentación en cajita\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 37)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Llavero corazón Sporting Cristal
  "b3eb6788-db29-4eea-a6a9-1eb83375109e": "Llavero relicario de corazón con su foto, para el hincha celeste 🩵\n\n🎁 Qué incluye:\n• 1 llavero relicario\n• Dije 100% acero con logo del equipo\n• Argolla de metal\n• Con la foto de tu elección, laminada para mayor duración\n• Presentación en cajita\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 37)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
  // Box Girasol eterno
  "3940f82f-309b-443a-8f9d-e93872c75cb2": "“Flores amarillas para ti bonita”: collar de girasol giratorio y botellita con flor seca 🌻\n\n🎁 Qué incluye:\n• Collar de girasol giratorio, único y brillante\n• Botella de cristal con flor seca amarilla (puedes añadir tu foto o frase)\n• Tarjeta con girasoles “Flores amarillas para ti bonita”\n• Caja de madera con lazo en bolsa de la marca\n\n✔️ Personalizado y hecho a mano\n💸 Precio especial (antes S/ 43)\n\nEscríbenos al WhatsApp y lo armamos para ti 📲",
};

export const FOTOS_CATALOGO: Record<string, string[]> = {
  // Cuadro A4 personalizado
  "074b51be-3981-4b05-ba3c-539760684d41": [`${CL}/v1795993002/surprises/products/gzvpre8rmppieisyfec4.jpg`, `${CL}/v1795993002/surprises/products/albisaai3itkk15dwruz.jpg`],
  // Cuadro 3D temático
  "5e5a82ed-5cea-4919-bd9e-0b6d332bcd26": [`${CL}/v1795992998/surprises/products/koli6thiaqclegiai4io.jpg`, `${CL}/v1795992999/surprises/products/x6llfhbk9j2gw0ybof7l.jpg`, `${CL}/v1795992999/surprises/products/dmwzmv3zvk4xf7abesha.jpg`, `${CL}/v1795992999/surprises/products/bimp2b8p94x9mlxoryik.jpg`, `${CL}/v1795992999/surprises/products/ku9ftxc5tndcdjy2jihz.jpg`, `${CL}/v1795992999/surprises/products/vnwb4czrm7fsdp9dmwv1.jpg`],
  // Cuadro giratorio
  "6fbbde6d-f878-41aa-9a57-2b1af4810a80": [`${CL}/v1795992996/surprises/products/m5al6zrvzdykbcosmh7u.jpg`],
  // Cuadro viral con luces
  "129fb071-f28a-438f-b43e-3a2d16cd73fb": [],
  // Cuadro 3D con luces Corazón eterno
  "6c6e8aff-3912-447a-bef0-2b18f3988d9b": [`${CL}/v1795992998/surprises/products/v37lnryd8zxhhxpkens6.jpg`, `${CL}/v1795992998/surprises/products/jrleynsqjszvjuofv5is.jpg`],
  // Cuadro 3D Cumpleaños
  "f631271d-b7f0-43d7-ae52-70843ceec604": [`${CL}/v1795992996/surprises/products/nttv9nj7dnarjulmaggl.jpg`, `${CL}/v1795992996/surprises/products/akwgnvfxt6itv4nlsdlw.jpg`, `${CL}/v1795992996/surprises/products/ozubing5ewqnu5zpmw6n.jpg`, `${CL}/v1795992997/surprises/products/sn1ap1ssxdxlcgko8nul.jpg`, `${CL}/v1795992997/surprises/products/ecnji5cvdgw2t7e98drc.jpg`, `${CL}/v1795992997/surprises/products/mi4msggicmf8o0ya9agq.jpg`, `${CL}/v1795992997/surprises/products/izzuip0nrvgad1ebnke7.jpg`, `${CL}/v1795992997/surprises/products/rewtygxlh3pbadhcvepa.jpg`, `${CL}/v1795992998/surprises/products/ibutloqwgjodeonsmwr8.jpg`, `${CL}/v1795992998/surprises/products/qlb7szocxdk6ndttvtos.jpg`],
  // Cuadro 3D graduación
  "69090873-454a-4707-b91a-c9ac700e1cfb": [`${CL}/v1795993001/surprises/products/g6ntxhvassleci2qaknl.jpg`, `${CL}/v1795993002/surprises/products/z83vomdmhzjiteejh1le.jpg`],
  // Cuadro alcancía
  "5c127ba4-48ec-4a7b-b450-ee3be8cbddc7": [`${CL}/v1795993000/surprises/products/spobiawjg71fmnzaybqr.jpg`, `${CL}/v1795993000/surprises/products/ycboksdfjkphxhkrklfc.jpg`],
  // Pack cerdito universitario
  "0cb4a9a5-4ee0-4897-9cc3-94ee2aae1cd1": [`${CL}/v1795992992/surprises/products/lgbbkvb9gxfjoio4vhi6.jpg`, `${CL}/v1795992992/surprises/products/aakh5vv7eppw7flutz6e.jpg`, `${CL}/v1795992992/surprises/products/howqgrtlteucbtopb9b2.jpg`, `${CL}/v1795992992/surprises/products/uo7xxazypz8kcidrm2rd.jpg`, `${CL}/v1795992992/surprises/products/xujmce7uhbuqjrvdivab.jpg`],
  // Pack cerdito aliancista
  "cd4f9edb-579f-4e85-ad67-ede433cf6ac1": [`${CL}/v1795992994/surprises/products/wxd65gdp9hrhmjio3xmt.jpg`, `${CL}/v1795992994/surprises/products/d1exqputrwwkb6pqhium.jpg`, `${CL}/v1795992994/surprises/products/ndoqviaw4cnaz9stuyz9.png`],
  // Peluche Lucifer
  "963de9a2-9fad-41b6-98d5-723c2a02bf5d": [],
  // Baby Sullivan pequeño
  "6f29f26b-57d5-441b-a871-afd3f35e6220": [`${CL}/v1795993013/surprises/products/qorkyalnt72qlesmefh3.jpg`],
  // Lotso dormilón pequeño con collarcito
  "da7befed-02bf-432c-9c3c-f2dba57390a2": [`${CL}/v1795992995/surprises/products/bopxrxi0aphg5ewcakhz.jpg`, `${CL}/v1795992996/surprises/products/slw7gglgzw98mordu6tp.jpg`],
  // Box Stitch con patito
  "efca493e-4110-4da8-8b8e-c679371e6632": [`${CL}/v1795993004/surprises/products/clcvq8ieyirda5yphmp7.jpg`],
  // Box cariñosita rosada
  "ec8618c9-8b4d-4c32-b69f-53ec949d2bf6": [`${CL}/v1795993011/surprises/products/p3mjtmplxoij90apaatu.jpg`, `${CL}/v1795993011/surprises/products/rjx7jliwuk0xwpkqr2f3.jpg`],
  // Box spidernovio
  "189d50f1-55e8-4f53-a210-52421d86743c": [`${CL}/v1795993004/surprises/products/sqoehtydgn7n0bgoitko.jpg`],
  // Baby Sullivan grande
  "3c3fdb7a-631c-4f5d-9e62-18e1bf75d5fb": [`${CL}/v1795993005/surprises/products/n9ezybaxcxaqosafierd.jpg`],
  // Box “El dueño de mi corazón”
  "ba49596b-2507-46f5-b0f7-9d4de38a6db9": [`${CL}/v1795993003/surprises/products/aygkrlhionshtxxucadk.jpg`, `${CL}/v1795993003/surprises/products/snkl2mkuu8ujcvgenpen.jpg`, `${CL}/v1795993004/surprises/products/czw20ow9th48zcpabciw.jpg`, `${CL}/v1795993004/surprises/products/uwe8blbpkjcvnsrisf4o.jpg`],
  // Box pollito
  "a30fc80d-a66f-4d10-8f46-356278b6325d": [`${CL}/v1795993011/surprises/products/bgrcykznp1roviewoaqu.jpg`],
  // Box pollito reconocimiento
  "9af2d60b-2956-4beb-a2d7-e01674c2a5a8": [`${CL}/v1795993010/surprises/products/mpuyqxspzjsw0sqh3nuy.jpg`, `${CL}/v1795993010/surprises/products/rhrdadxjp15anmbd2kga.jpg`, `${CL}/v1795993010/surprises/products/wkhcnknexmxxf7q68bz8.jpg`, `${CL}/v1795993011/surprises/products/fsy9idt00hzxcunqss7s.jpg`, `${CL}/v1795993010/surprises/products/hwriyxv0ycsifrorsnlj.jpg`],
  // Lotso dormilón grande con collarcito
  "ee41191f-4519-418d-92fd-e1bf770a8ef0": [`${CL}/v1795992996/surprises/products/rqmfdujfftien6wouh6f.jpg`],
  // Box Winnie flores amarillas
  "685e21dc-f020-4d07-aed4-fd6ca1cc03da": [`${CL}/v1795993002/surprises/products/fxpaqlskz9kvbnr0qjun.jpg`, `${CL}/v1795993002/surprises/products/ixsgzuawvvkcjf0zdcxj.jpg`, `${CL}/v1795993002/surprises/products/uan4w6jrskio30cazclt.jpg`, `${CL}/v1795993003/surprises/products/f25abp2cnjbhzvzvybbf.jpg`, `${CL}/v1795993003/surprises/products/c2fcdrfrv5stptooyznb.jpg`],
  // Box corderito premium
  "eea12f98-96bf-4dce-ba09-651cb6c5ac62": [`${CL}/v1795993008/surprises/products/ie80gvjdbu06ixysctv5.jpg`, `${CL}/v1795993008/surprises/products/qs8hmk90eq2hrqmli4om.jpg`, `${CL}/v1795993008/surprises/products/fb6fbzfasit2ttcuuxt3.jpg`, `${CL}/v1795993008/surprises/products/orgpm0ueihiycp0ggezi.jpg`, `${CL}/v1795993008/surprises/products/jodee4edodiyq7qkbydh.jpg`, `${CL}/v1795993009/surprises/products/rtv3nddplztg9zqiskcv.jpg`],
  // Caja recuerdos Love Memories Box
  "446f487e-5bdf-4684-a482-7f839f48895f": [`${CL}/v1795992999/surprises/products/dejjsrqwce2vjt3fq8ht.jpg`, `${CL}/v1795993000/surprises/products/e2n4ljk1h6tlnldvfpco.jpg`, `${CL}/v1795993000/surprises/products/e7hqryibfepm5zdc40xv.jpg`, `${CL}/v1795993000/surprises/products/ngmbwy88heaxwcifufxs.jpg`],
  // Box recuerdos compartidos
  "557cbae0-cdc7-4179-b9bd-0fccf5e67d31": [`${CL}/v1795993009/surprises/products/qlqsxrzsejt3zhg6wm4t.jpg`, `${CL}/v1795993009/surprises/products/fpodv96cfaelfpf4hxdz.jpg`, `${CL}/v1795993009/surprises/products/whmqn9xbtkaa1pvtbqoq.jpg`, `${CL}/v1795993009/surprises/products/l7or1ccm958ctxvr0lm5.jpg`, `${CL}/v1795993010/surprises/products/gcl5gaxoirmcgkofs2qb.jpg`, `${CL}/v1795993010/surprises/products/fbwlgu2olhivbeyobr0w.jpg`],
  // Álbum personalizado
  "45e83c54-a27d-4ab3-bc6f-df0c1d6e8f3f": [`${CL}/v1795993012/surprises/products/wovldmu81oz808xqibe8.jpg`, `${CL}/v1795993012/surprises/products/qmuixql1clkg7esf7pvl.jpg`, `${CL}/v1795993012/surprises/products/vfbqeuiswhomkzwr300j.jpg`, `${CL}/v1795993012/surprises/products/zhaqe9dvokqijyq5gj61.jpg`],
  // Box Hot Wheels
  "1ed36612-75b3-41bb-9de8-6774dfd0a73f": [`${CL}/v1795993007/surprises/products/dyoqkseljfk5hxhojtjw.jpg`, `${CL}/v1795993007/surprises/products/urqmnjta8wltzovfvcto.jpg`, `${CL}/v1795993007/surprises/products/iyjfocnbjc61hcsoinft.jpg`, `${CL}/v1795993007/surprises/products/mtwxfn2nobax43of3usp.jpg`, `${CL}/v1795993007/surprises/products/qvyjq4xxlrjlie6mhfsz.jpg`, `${CL}/v1795993008/surprises/products/k3qikbwpehhj8ju0m1o2.jpg`],
  // Box cumpleaños para ella
  "861a1ecf-7aac-4d1c-841c-29111acc0095": [`${CL}/v1795993005/surprises/products/ci80a2nn41klrrsbrgne.jpg`, `${CL}/v1795993006/surprises/products/gdtxvozadgveqygwukx3.jpg`, `${CL}/v1795993006/surprises/products/mgb1k0uzx8fypknuvzwe.jpg`, `${CL}/v1795993006/surprises/products/kfmoar0hkqqubzpzgdcp.jpg`, `${CL}/v1795993006/surprises/products/gbqbvw9ht6zixntmfpid.jpg`, `${CL}/v1795993006/surprises/products/hmdd5ijlfxw3hsanaoax.jpg`, `${CL}/v1795993006/surprises/products/ih1snafsohxwugdlkoyh.jpg`, `${CL}/v1795993006/surprises/products/cox3hzyljhciwxnibwv6.jpg`, `${CL}/v1795993007/surprises/products/r2ltxt3oeqkywoog5lig.jpg`, `${CL}/v1795993007/surprises/products/jmepstezlbkdeendgz2c.jpg`, `${CL}/v1795993007/surprises/products/qspd9e2i8upsjeff7zzo.jpg`],
  // Llavero corazón Alianza Lima
  "44a61d27-4e12-41c1-8481-381f6b5138df": [],
  // Llavero corazón universitario
  "bcdb552e-3c41-423a-b5bb-d3e98882a25f": [],
  // Llavero corazón Sporting Cristal
  "b3eb6788-db29-4eea-a6a9-1eb83375109e": [],
  // Box Girasol eterno
  "3940f82f-309b-443a-8f9d-e93872c75cb2": [`${CL}/v1795993010/surprises/products/dvhnbdlwjxp7b3a3dfxk.jpg`, `${CL}/v1795993010/surprises/products/b653mp615g6ctyohwv2q.jpg`],
};
