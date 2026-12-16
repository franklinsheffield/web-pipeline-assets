const fs=require('fs');const T=fs.readFileSync('oracle-the-hierophant.html','utf8');
const C=[
['death','rws1909-13-death.jpeg','XIII · Death','ENDINGS · TRANSFORMATION · MAKING ROOM','Arcanum XIII rides a pale horse beneath a black banner bearing a white rose.','It almost never means a literal death. It is the ending that clears the ground.'],
['temperance','rws1909-14-temperance.jpeg','XIV · Temperance','BALANCE · BLENDING · THE MIDDLE PATH','Arcanum XIV pours liquid between two cups, one foot on land and one in water.','The alchemist’s patient art: blend opposites in exact measure.'],
['devil','rws1909-15-devil.jpeg','XV · The Devil','ATTACHMENTS · HABITS · WHAT BINDS US','Arcanum XV sits on a black altar, two figures chained loosely at his feet.','The chains are loose enough to slip off. Naming them is the first spell.'],
['tower','rws1909-16-tower.jpeg','XVI · The Tower','SUDDEN INSIGHT · FALSE STRUCTURES FALL','Arcanum XVI is struck by lightning and the crown blows off the top.','A failed experiment teaches faster than a successful one.'],
['star','rws1909-17-star.jpeg','XVII · The Star','HOPE · RENEWAL · GUIDANCE','Arcanum XVII kneels beneath eight stars, pouring water onto the land and back into the pool.','After the Tower comes the calm. You can always find north again.'],
['moon','rws1909-18-moon.jpeg','XVIII · The Moon','ILLUSION · DREAMS · THE UNKNOWN','Arcanum XVIII glows over a road between two towers while a dog and a wolf howl.','Test every shadow before you trust it.'],
['sun','rws1909-19-sun.jpeg','XIX · The Sun','CLARITY · JOY · VITALITY','Arcanum XIX blazes over a child riding a white horse past a wall of sunflowers.','The experiment that finally works: an answer you can see in daylight.'],
];
for(const [slug,img,name,mean,l1,l2] of C){
 let h=T.replace('rws1909-05-hierophant.jpeg',img).replace(/(id="name"[^>]*>)[^<]*/,`$1${name}`).replace(/(id="mean"[^>]*>)[^<]*/,`$1${mean}`)
 .replace(/(id="l1"[^>]*>)[^<]*/,`$1“${l1}”`).replace(/(id="l2"[^>]*>)[^<]*/,`$1“${l2}”`);
 fs.writeFileSync(`oracle-the-${slug}.html`,h);}
