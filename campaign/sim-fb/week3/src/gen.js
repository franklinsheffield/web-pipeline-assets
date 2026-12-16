const fs=require('fs');const T=fs.readFileSync('oracle-the-hierophant.html','utf8');
const C=[
['lovers','rws1909-06-lovers.jpeg','VI · The Lovers','CHOICE · VALUES · UNION','Arcanum VI shows two figures beneath an angel, and the choice between them is the real subject.','What you choose reveals what you worship.'],
['chariot','rws1909-07-chariot.jpeg','VII · The Chariot','WILLPOWER · DIRECTION · MOMENTUM','Arcanum VII charges forward behind two sphinxes, one black and one white, pulling in opposite directions.','Victory comes from aligning forces that would rather tear you apart.'],
['strength','rws1909-08-strength.jpeg','VIII · Strength','PATIENCE · QUIET COURAGE · GENTLE MASTERY','Arcanum VIII shows a woman gently closing the jaws of a lion, the infinity sigil above her head.','Her power is not muscle but patience: she tames the beast by befriending it.'],
['hermit','rws1909-09-hermit.jpeg','IX · The Hermit','SOLITUDE · STUDY · THE INNER LAMP','Arcanum IX climbs the snowy peak alone, holding a lantern that contains a six-pointed star.','He climbs so he can show others the path.'],
['wheel-of-fortune','rws1909-10-wheel-of-fortune.jpeg','X · Wheel of Fortune','CYCLES · CHANCE · TURNING POINTS','Arcanum X spins with the sphinx on top and the serpent descending.','Don’t fear the wheel. Ride it: every low is a rising.'],
['justice','rws1909-11-justice.jpeg','XI · Justice','TRUTH · FAIRNESS · CAUSE AND EFFECT','Arcanum XI holds the double-edged sword and the scales, and her gaze does not blink.','What is measured honestly can finally be corrected.'],
['hanged-man','rws1909-12-hanged-man.jpeg','XII · The Hanged Man','A NEW ANGLE · SURRENDER · PAUSE','Arcanum XII hangs upside down from a living tree, serene, a halo glowing round his head.','Some truths are only visible from a strange angle.'],
];
for(const [slug,img,name,mean,l1,l2] of C){
 let h=T.replace('rws1909-05-hierophant.jpeg',img)
 .replace(/(id="name"[^>]*>)[^<]*/,`$1${name}`)
 .replace(/(id="mean"[^>]*>)[^<]*/,`$1${mean}`)
 .replace(/(id="l1"[^>]*>)[^<]*/,`$1“${l1}”`)
 .replace(/(id="l2"[^>]*>)[^<]*/,`$1“${l2}”`);
 fs.writeFileSync(`oracle-the-${slug}.html`,h);}
