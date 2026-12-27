/* PIER 40 · Los 56 personajes. Aquí van solo los datos: nombre, rareza, colores del arma y de los efectos, y poder.
   El cuerpo de cada uno está esculpido en pj/NN.bin (mismo orden que esta lista) y lo carga personajes.js.
   No cambies el orden: las skins compradas se guardan por su número.
   Campos: nombre, descripción, rareza (-1 gratis, 0 común, 1 rara, 2 épica, 3 legendaria), a/a2 colores del arma, t adornos, g energía, aura, poder [tipo, nombre] (los tipos están en index.html, POW) */
(function(){'use strict';
const PW={},L=(n,d,r,a,a2,t,g,au,k,pn)=>{PW[n]=[k,pn];const o={n,d,a,a2,c:a,c2:a2,t,s:'#c98a64',h:[a,a2],g,e:g,lv:r==3?1.4:.6};if(r>=0)o.r=r;if(au)o.aura=1;return o};
const LIST=[
// Gratis
L('Reina Lamento','Corona rota y vestido de luto. Su llanto se oye en todo el muelle.',-1,'#4a5a70','#8a98a8','#b8c8d8',[.25,.65,1],1,0,'Lluvia de lágrimas'),
L('Rey Esqueleto','Armadura oxidada y una corona que no suelta ni muerto.',-1,'#8a7450','#b0a078','#d8a838',[1,.75,.25],0,1,'Guardia de huesos'),
L('Doncella Cornuda','Cuernos de guerra, melena blanca y falda hecha jirones.',-1,'#6a2a22','#8a3a30','#c8b898',[1,.3,.15],0,8,'Vuelo de guerra'),
L('Banshee Violeta','Un grito, una corona de espinas y pelo que se mueve solo.',-1,'#4a1c5a','#7a2a8a','#c89ae0',[.85,.2,1],0,3,'Grito eléctrico'),
L('Rey Dorado','No tiene cara. Solo oro, pinchos y hambre.',-1,'#a8842c','#d0a840','#f0cc60',[1,.65,.12],0,4,'Ojo del vacío'),
L('Diablo Rojo','Cuernos, cola y una sonrisa que da mala espina.',-1,'#5a1a14','#8a2a1c','#7a5038',[1,.1,.05],0,1,'Muro infernal'),
// Comunes
L('Vaquero Muerto','Murió en un duelo y volvió a por la revancha.',0,'#6b4426','#8a5a30','#d8b04a',[1,.5,.1],0,3,'Galope salvaje'),
L('Pirata Maldito','Rastas, tricornio y un barco que ya no existe.',0,'#4a2018','#6a3a24','#e0b252',[1,.72,.2],0,0,'Andanada pirata'),
L('Chef Carnicero','Hoy hay menú del día. Mejor no preguntes qué lleva.',0,'#e4e0d8','#c9342a','#c9342a',[1,.25,.05],0,2,'Caldo picante'),
L('Exploradora Perdida','Sombrero, trenzas y un mapa que no llevaba a la salida.',0,'#a8834e','#8a6a3c','#e0bc50',[1,.75,.1],0,2,'Botiquín de campaña'),
L('Grafitera Zombi','Gorra, cascos y tentáculos que pintan solos.',0,'#4a4038','#6a5a50','#f0a0c8',[.1,1,.75],0,6,'Nube de spray'),
L('Minera Fantasma','Se apagó la mina, pero su linterna sigue encendida.',0,'#d89a24','#3a3f46','#f2e24a',[1,.85,.2],0,5,'Martillazo'),
L('Buzo Abisal','Escafandra de cobre. Dentro solo hay luz azul.',0,'#8a7a58','#b0682e','#c87a34',[.1,.85,1],0,4,'Sónar abisal'),
L('Dama Congelada','Abrigo de pelo blanco y mil inviernos encima.',0,'#8ab4cc','#dfe8ee','#e8f4fa',[.4,.85,1],0,7,'Ventisca'),
L('Bombera Calcinada','Apagó todos los fuegos menos el suyo.',0,'#a83a1c','#24262b','#f0d83a',[1,.4,.05],0,1,'Traje ignífugo'),
L('Chica Zombi','Gorro de lana, vaqueros rotos y cero prisa.',0,'#3a3438','#5a5250','#c8b89a',[.4,1,.5],0,3,'Contraataque'),
L('Motorista Fantasma','Casco de espejo y cuero negro. Nadie le vio la cara.',0,'#1b1c20','#3a3c42','#b8bcc4',[1,.2,.08],0,3,'Nitro'),
L('Mosca Abeja','Ojos gigantes, aguijón y alas que zumban.',0,'#e0a414','#1d1a16','#f5d14a',[1,.75,.1],0,9,'Aguijón'),
// Raras
L('Ninja Sombra','Dos katanas, una máscara y ningún ruido.',1,'#322c58','#1c1a30','#a89058',[.65,.2,1],0,6,'Bomba de humo'),
L('Samurái Calavera','Su honor sigue vivo. Él, no tanto.',1,'#7a2018','#2a1410','#c89a44',[1,.25,.08],0,9,'Filo carmesí'),
L('Vikingo de Hueso','Cuernos, pieles y sed de batalla eterna.',1,'#6a5030','#7a6a4c','#c79a45',[.3,.75,1],0,5,'Grito vikingo'),
L('Faraona Momia','Vendas, oro y una maldición de tres mil años.',1,'#c99a2e','#c8b890','#2a5aa0',[.1,.8,1],0,0,'Ira del sol'),
L('Bruja del Pantano','Verruga incluida. Su risa se oye antes que ella.',1,'#35204f','#4a2d6e','#7fd838',[.45,1,.12],0,9,'Hechizo de vida'),
L('Alienígena Astronauta','Robó el traje. La nave también.',1,'#d0862a','#b6bcc6','#e8e8e0',[.4,1,.3],0,8,'Despegue'),
L('Robot Oxidado','Tornillos sueltos y dos pantallas que no parpadean.',1,'#8a7c6a','#46403a','#e2a516',[.4,.95,1],0,4,'Escáner oxidado'),
L('Gato Callejero','Ya gastó sus siete vidas. Va por la octava.',1,'#3a3a42','#4a4c56','#e8d860',[1,.85,.25],0,6,'Paso de gato'),
L('Conejo Sangriento','No es suya. Casi seguro que no es suya.',1,'#c8c0b8','#8a2a24','#c83030',[1,.12,.12],0,8,'Supersalto'),
L('Zorro Errante','Bufanda, vendas y una cola que lo delata.',1,'#b0561e','#6a5038','#e8dcc4',[1,.55,.1],0,6,'Truco de zorro'),
L('Panda Zombi','Barriga feliz, mirada perdida y un cuerno de regalo.',1,'#cdc8bc','#1c1c20','#8a8070',[.5,1,.45],0,2,'Calma zen'),
L('Rana Dentuda','Sonríe siempre. Eso es lo que preocupa.',1,'#6a9a34','#3f6e22','#c4c878',[.4,1,.15],0,8,'Salto de rana'),
// Épicas
L('Rey Calabaza','Raíces por cuerpo y fuego en la cabeza.',2,'#5a4a2a','#c8641a','#5a6a2a',[1,.42,.03],0,9,'Maldición'),
L('Catrina de Rosas','Huesos limpios y rosas que nunca se marchitan.',2,'#d2c8ac','#b8283a','#3a7a4a',[1,.2,.4],0,9,'Robar almas'),
L('Caballero de Hierro','Yelmo cerrado, penacho rojo y dos brasas dentro.',2,'#8c8c8e','#5a1618','#c8b070',[1,.22,.08],0,1,'Escudo de hierro'),
L('Ángel Caído','Lágrimas negras y alas que ya no vuelan solas.',2,'#d8d0b8','#a89a78','#d8b868',[.5,.95,1],0,2,'Luz sanadora'),
L('Demonio Alado','Alas de cuero, barba y muy mal genio.',2,'#8a1a14','#5a1812','#6a4434',[1,.12,.03],0,0,'Lluvia del infierno'),
L('Hada de Hielo','Alas de cristal que cortan el aire.',2,'#7ac0dc','#d0f0fc','#e8faff',[.35,.85,1],0,2,'Polvo de escarcha'),
L('Bufón Siniestro','Cascabeles, dientes y un chiste que nadie pilla.',2,'#4e1c6a','#3c6a20','#c89a2a',[.75,.25,1],0,5,'¡Bum sorpresa!'),
L('Hombre Tiburón','Huele una gota de jet a un kilómetro.',2,'#5a7288','#c4ccce','#e4e0d0',[.1,.7,1],0,4,'Olfato de tiburón'),
L('Seta Venenosa','Sombrero de lunares. Prohibido probarla.',2,'#a88a68','#a82a1c','#e8dcc4',[.6,1,.3],1,7,'Esporas pegajosas'),
L('Cara de Tele','Dos pantallas y un solo canal: tú pierdes.',2,'#b0341c','#2c2c30','#a89c7c',[.3,1,.95],0,4,'Señal en directo'),
// Legendarias
L('Dragón Esmeralda','Cuernos, escamas y alas de verdad.',3,'#2c6a34','#b8a860','#c8b080',[.3,1,.25],1,5,'Rugido esmeralda'),
L('Carnero Maldito','Lana, cuernos y un ojo rojo que no descansa.',3,'#b8a888','#6a4a40','#a89470',[1,.12,.08],0,5,'Embestida real'),
L('Unicornio Zombi','Rosa, brillante y muy, muy muerto.',3,'#d06a98','#8a3a72','#e8c8d8',[1,.35,.75],1,3,'Galope maldito'),
L('Reina del Hielo Eterno','Armadura helada y púas que no se derriten.',3,'#6aa4be','#c8e8f4','#e8faff',[.35,.85,1],1,7,'Trono helado'),
L('Eclipse Solar','Donde debía estar su cara hay un sol apagado.',3,'#17110f','#3a2418','#ff9a30',[1,.45,.05],1,8,'Alas de eclipse'),
L('Diosa Cósmica','Una noche llena de estrellas con anillo de luz.',3,'#2a1866','#5a30a8','#c8b0ff',[.65,.35,1],1,7,'Gravedad cósmica'),
L('Medusa','Serpientes vivas por pelo. No la mires a los ojos.',3,'#6a7a4a','#3a7a44','#a8843c',[.5,1,.2],1,7,'Mirada de piedra'),
L('Segadora Lunar','Capucha vacía y una guadaña hecha de luna.',3,'#22242c','#3a3c44','#8ac8d8',[.35,.95,1],1,9,'Cosecha de almas'),
L('Kraken Rosa','Diecisiete tentáculos y ganas de abrazos.',3,'#a03a78','#d86aa4','#e8a8c4',[1,.35,.8],1,5,'Tentaculazo'),
L('Hombre Lobo','La luna está llena. Tú deberías correr.',3,'#5a5c66','#2c3646','#8a8c96',[1,.4,.1],1,3,'Carrera lunar'),
L('Mecha Dragón','Blindaje blanco, alas de dragón y motor naranja.',3,'#b8b8b4','#d0661a','#2e3034',[.2,.9,1],1,8,'Propulsores'),
L('Reina del Trueno','Vestido de oro y un anillo de rayos a la espalda.',3,'#b8963c','#8a6a24','#e8cc70',[1,.88,.3],1,0,'Tormenta de rayos'),
L('Reina de Corazones','Baraja en mano. Siempre reparte ella.',3,'#a81420','#dcd2c0','#d8a838',[1,.12,.22],1,1,'Guardia de cartas'),
L('Emperatriz Pavo Real','Cien ojos en las plumas y todos te miran.',3,'#143c74','#14786a','#c89a34',[.1,1,.75],1,6,'Destello de plumas'),
L('Relojero Loco','Engranajes, chistera y todo el tiempo del mundo.',3,'#9a6e2c','#8a4424','#d8a848',[1,.7,.25],1,2,'Rebobinar'),
L('Guerrero Quetzal','Corona de plumas y espíritu de selva.',3,'#6a4630','#d8a83c','#3a84a8',[1,.75,.1],1,4,'Vista de quetzal'),
];
window.SKINS={LIST,PW};
})();
