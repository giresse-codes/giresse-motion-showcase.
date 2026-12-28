# Banque Veo

Plans propres, colorés, sans texte, sans logo, sans visage. On les réutilise. On n'en jette aucun qui soit propre.

| Numéro | Fichier | Ce qu'on voit | Vidéos | État |
|---|---|---|---|---|
| V001 | `V001-burger-couches-jaune.mp4` | Les couches se séparent puis se remettent en place, fond jaune | g27-01, g28-01 | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V001-vertical.mp4` |
| V002 | `V002-burger-fromage-corail.mp4` | Fromage qui coule et vapeur, très près, fond corail | g27-01, g28-01 | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V002-vertical.mp4` |
| V003 | `V003-basket-couleur.mp4` | Une basket sans marque, fond vif | g28-01, g28-03 | à générer |
| V004 | `V004-jus-eclaboussure.mp4` | Jus de mangue et éclaboussure au ralenti | en réserve | à générer |
| V005 | `V005-seau-cinema.mp4` | Un seau en plastique filmé comme une star | en réserve | à générer |
| V006 | `V006-jus-matiere.mp4` | Matière orange très près, utilisable en boucle | en réserve | à générer |
| V008 | `V008-robe-corail.mp4` | Robe corail qui se gonfle, fond bleu ciel | g28-01 | à générer |
| V009 | `V009-chevre-studio.mp4` | Une chèvre blanche mâche un papier et nous fixe | g28-02 | à générer |
| V010 | `V010-coffre-ouvert.mp4` | Porte de coffre qui s'ouvre sur une lumière menthe | g28-02 | à générer |
| V011 | `V011-lampe-interrogatoire.mp4` | Lampe qui se balance au-dessus d'une table vide | g28-03 | à générer |
| V012 | `V012-boule-violette.mp4` | Boule de cristal qui se remplit de violet, puis s'éteint | g28-04 | à générer |
| V013 | `V013-poisson-braise.mp4` | Poisson braisé sur la grille, braises et vapeur | g28-04 | à générer |
| V014 | `V014-pere-noel-perplexe.mp4` | Père Noël 3D qui plisse les yeux devant nous | g28-05 | à générer |
| V015 | `V015-table-reveillon.mp4` | Plat de fête fumant, grand espace vide au-dessus | g28-05 | à générer |
| V016 | `V016-casque-eclate.mp4` | Casque audio qui s'ouvre pièce par pièce | g28-06 | à générer |
| V017 | `V017-montre-mecanisme.mp4` | Montre dorée dont le cadran s'ouvre sur le mécanisme | g28-06 | à générer |
| V018 | `V018-maison-construction.mp4` | Maison qui se construit toute seule | g28-06 | à générer |
| V019 | `V019-rue-reveil.mp4` | Rue commerçante miniature qui se réveille | g28-07 | à générer |
| V020 | `V020-perroquet-lunettes.mp4` | Perroquet multicolore qui met ses lunettes de soleil | g28-08 | à générer |
| V021 | `V021-coureur-frigo.mp4` | Petit personnage qui court avec un frigo sur le dos | g28-09 | à générer |
| V022 | `V022-porte-jaune.mp4` | Porte jaune secouée par trois coups, puis ouverte | g28-10 | à générer |
| V023 | `V023-maison-poupee.mp4` | Maison de poupée en coupe, les pièces s'allument | g28-10 | à générer |

Images : `I001-burger-jaune.png`, `I002-burger-corail.png`, `I003-burger-photo-ratee.png`.

## Prompts

### I001, image
```
Photorealistic food photography, vertical 9:16. One tall cheeseburger centered on a round matte yellow pedestal, seamless saturated sunflower-yellow background (#FFC21A). From bottom to top: toasted brioche bottom bun, crisp green lettuce, one thick grilled beef patty with visible char marks, one slice of melted orange cheddar dripping on the front side, two slices of red tomato, thin rings of purple onion, glossy brioche top bun with white sesame seeds. Burger fills the middle 45% of the frame height, large empty yellow space above and below. Eye-level camera, 85mm lens look, sharp focus from front to back. Soft key light from the left, clean soft shadow to the right, warm highlights on the bun. Bright, clean, colorful. No text, no logo, no packaging, no plate, no hands, no people, no smoke.
```

### V001, vidéo à partir de I001
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, locked camera, no zoom, no cut.
0-1 s: the burger sits still on the yellow pedestal, only a slow drip of melted cheddar moves.
1-3 s: the burger layers lift apart vertically in slow motion, in this exact order from top to bottom: top bun, onion rings, tomato slices, cheddar on patty, lettuce, bottom bun. The layers stay horizontal, aligned on the same vertical axis, with equal gaps. A few small water drops float around the lettuce and tomato.
3-5 s: the layers float almost still, rotating very slightly.
5-6.5 s: the layers drop back down in the same order and stack again into the same burger, with a soft bounce of the top bun.
6.5-8 s: the burger is complete, identical to the first frame, perfectly still.
Background stays the same flat sunflower yellow from start to end, same light, same shadow. No new ingredient, no hand, no person, no text, no logo, no smoke, no sauce splash. Audio: soft whoosh when lifting, soft thud when landing, no music, no voice.
```

### I002, image à partir de I001
```
Use the attached burger image as reference: same burger, same bun, same cheddar, same patty. New framing: extreme close-up, vertical 9:16, on the front side of the burger. The char-grilled beef patty fills the lower half, the melted orange cheddar covers its edge and hangs in one thick drip, the bottom of the glossy top bun is visible at the top. Background: seamless saturated coral red (#FF4F3F), out of focus. Macro lens look, shallow depth of field, focus on the cheddar edge. Bright side light from the left, tiny juice droplets shining on the meat. Clean, colorful, appetizing. No text, no logo, no hands, no people.
```

### V002, vidéo à partir de I002
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous macro shot, no cut.
0-3 s: the cheddar drip stretches slowly downward, thick and glossy. The camera moves slowly from left to right by a few centimeters, always at the same distance.
3-6 s: thin white steam rises gently from the patty, juice droplets glisten and one droplet slides down the meat.
6-8 s: the camera stops, the cheddar drip stops, only the light steam keeps moving.
Background stays flat coral red and out of focus. The burger keeps the same shape and ingredients. No hand, no bite, no person, no text, no logo, no flame. Audio: only the sizzle of meat on a hot grill, close and clear, constant from 0 to 8 s, no music, no voice.
```

### I003, image à partir de I001
```
Use the attached burger image as reference: same burger, same ingredients. Turn it into a bad, hurried phone photo, vertical 9:16. The burger sits on a white plate cut off by the left edge of the frame, on a grey plastic table. Harsh greenish-white neon light from the ceiling, direct phone flash making the bun look flat and greasy, slight tilt of 6 degrees, slightly out of focus, a crumpled paper napkin and an empty glass behind it. The food itself is clean and edible, only the photo is bad. No text, no logo, no hands, no people.
```

### Image I004, I004-basket-menthe.png (Gemini)
```
Photorealistic product photography, vertical 9:16. One single unbranded low-top sneaker, side view, toe pointing to the right, floating 10 cm above a round matte mint-green pedestal. Upper in clean white leather, coral red heel panel, cobalt blue tongue and laces, thick white rubber sole with a thin coral line all around. No logo, no stripe, no swoosh, no letter, no brand sign anywhere on the shoe. Seamless saturated mint-green background (#7FE0C3). The shoe fills 75% of the frame width, centered, empty mint space above and below. Eye-level camera, 85mm lens look, everything in sharp focus. Soft key light from the top left, clean round shadow on the pedestal. Bright, clean, colorful. No text, no hands, no feet, no people, no box.
```

### Vidéo V003, V003-basket-couleur.mp4 (Veo, avec I004 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut.
0-2 s: the sneaker floats and turns very slowly, about 30 degrees, toe moving toward the camera. A band of soft light slides from the toe to the heel.
2-3 s: the sneaker drops onto the mint pedestal, the rubber sole compresses slightly.
3-4.5 s: it bounces up once, about 20 cm, laces moving softly.
4.5-6 s: it lands again and stays on the pedestal.
6-8 s: the sneaker is perfectly still, side view, toe pointing right.
Camera locked. Background and pedestal stay the same flat mint green, same light, same soft shadow. The shoe keeps exactly the same shape and colors: white, coral heel, cobalt laces. No logo appears, no text, no foot, no leg, no person, no dust, no smoke. Audio: one rubber bounce, one soft landing, no music, no voice.
```

### Image I005, I005-verre-turquoise.png (Gemini)
```
Photorealistic beverage photography, vertical 9:16. One tall straight clear glass, without any engraving, three quarters full of thick opaque mango juice, deep golden orange, with three clear ice cubes at the surface. Cold condensation droplets cover the outside of the glass. The glass stands on a round matte turquoise pedestal, seamless saturated turquoise background (#12B5B0). The glass fills the middle 50% of the frame height, centered, large empty turquoise space above for a splash. Eye-level camera, 85mm lens look, sharp focus on the droplets. Bright light from behind on the right making the juice glow, soft fill from the left. Clean, fresh, colorful. No fruit, no straw, no leaf, no label, no text, no logo, no hands, no people.
```

### Vidéo V004, V004-jus-eclaboussure.mp4 (Veo, avec I005 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous slow-motion shot, locked camera, no cut.
0-1.5 s: the glass is still, one condensation droplet slides down the outside.
1.5-2.5 s: two clear ice cubes fall from the top of the frame straight into the glass.
2.5-5 s: a crown-shaped splash of thick orange juice rises above the glass in slow motion, with round separate drops, and stays inside the frame.
5-6.5 s: the splash falls back into the glass, a few drops run down the outside.
6.5-8 s: the juice settles, the ice cubes stop moving, the glass is still.
Background and pedestal stay the same flat turquoise, same light. The glass keeps the same shape and does not break or tip over. No fruit, no hand, no person, no text, no logo, no straw. Audio: ice cubes cracking and clinking, one thick liquid splash, a few drips, very close and clear, no music, no voice.
```

### Vidéo V006, V006-jus-matiere.mp4 (Veo, sans image)
```
Vertical 9:16, 8 seconds, one continuous extreme macro shot, no cut. The whole frame is filled by thick, glossy, opaque golden orange liquid (#FF9A1F), like a smooth fabric. Slow heavy waves fold over each other from the bottom left to the top right, at a constant slow speed, with soft white highlights from one light on the top left. The surface stays continuous and perfectly smooth. The camera does not move. The movement at 8 seconds has the same speed and direction as at 0 seconds, so the clip can be looped. No glass, no container, no fruit, no pulp, no bubble, no object, no hand, no text, no logo. Bright, clean, saturated color. Audio: slow thick liquid moving, very close, no music, no voice.
```

### Image I006, I006-seau-orange.png (Gemini)
```
Photorealistic cinematic photography, vertical 9:16. One simple cobalt-blue plastic bucket with a thin metal handle resting on its rim, slightly scratched, clean, no label. It stands alone on a wet flat concrete rooftop, seen from a very low angle, like a movie hero. Behind it, a huge glowing orange and pink sunset sky after the rain, with a few soft clouds, no buildings, no city skyline. The orange sky reflects in a thin layer of water on the ground around the bucket. The bucket fills the middle 45% of the frame height, centered. Warm rim light on both edges of the bucket, its front still clearly visible and saturated blue. 35mm lens look, sharp focus on the bucket. No text, no logo, no people, no hands, no animals, no other object.
```

### Vidéo V005, V005-seau-cinema.mp4 (Veo, avec I006 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous slow-motion shot, no cut.
0-3 s: the camera pushes in very slowly toward the bucket from the same low angle. Light rain begins, thin bright drops against the orange sky.
3-5 s: drops hit the metal handle and the rim and burst into tiny splashes, small circles spread on the wet ground around the bucket.
5-6 s: one single large drop falls into the bucket, a small splash rises just above the rim.
6-8 s: the rain stops, the camera stops, the bucket stands still, the last circles fade on the ground.
The bucket never moves, never tips over, and keeps the same cobalt blue and the same shape. The sky stays orange and pink. No lightning, no fire, no person, no hand, no animal, no building, no text, no logo. Audio: light rain, one deep drop falling into a plastic bucket, no music, no voice.
```

### Image I007, I007-basket-photo-ratee.png (Gemini, avec I004 en référence)
```
Use the attached sneaker image as reference: same shoe, same white leather, same coral heel, same cobalt laces. Turn it into a bad, hurried phone photo, vertical 9:16. The single shoe lies slightly tilted on a beige tiled floor, at night, lit only by a harsh phone flash that burns the white leather and throws a hard black shadow. The whole photo is a little blurry from hand shake, tilted by 7 degrees, dull greenish colors. At the bottom left edge, the tip of a bare adult foot in a plastic sandal enters the frame by mistake. A broom handle leans in the background. The shoe itself is clean and new, only the photo is bad. No logo, no brand sign, no text, no face, no person visible except the tip of the foot.
```

### I008-robe-corail.png (Gemini)
```
Photorealistic fashion product photography, vertical 9:16. One long flowing coral silk dress on an invisible mannequin, no person inside, standing upright in the center, full length visible, fine pleats and visible fabric weave. Seamless sky-blue background (#8FD3F5), round matte sky-blue floor. Soft daylight from the left, clean soft shadow, sharp focus on the fabric. The dress fills 70% of the frame height. Bright, clean, colorful. No text, no letters, no logo, no brand. No hands, no people.
```

### V008-robe-corail.mp4 (Veo, avec I008 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-2 s: the dress is still, only the hem moves slightly. 2-5 s: a soft wind from the left lifts the skirt in slow motion, wide smooth waves run through the silk, light slides over the pleats. 5-8 s: the wind drops, the skirt falls back and settles in its starting position. Same coral color, same shape, same flat sky-blue background. No person appears. No text, no letters, no logo, no brand. Audio: soft fabric and light wind, no music, no voice.
```

### I009-chevre-studio.png (Gemini)
```
Photorealistic portrait photography, vertical 9:16. One white goat with short horns and amber eyes, seen from the chest up, facing the camera with a serious look, a blank sheet of white paper half in its mouth. Seamless warm orange background (#FF9A3C). Soft studio light from the left, every hair sharp. The goat fills 60% of the frame, empty orange space above. Clean, funny, colorful. No text, no letters, no logo, no brand. No people, no collar.
```

### V009-chevre-studio.mp4 (Veo, avec I009 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-3 s: the goat chews the paper slowly, jaw moving sideways, eyes on the camera. 3-4 s: it stops chewing and stares, one ear flicks. 4-6 s: it tilts its head to the right. 6-8 s: it starts chewing again, calm. The paper stays blank. Same orange background, one goat only, natural anatomy, four-legged animal seen from the chest up. No text, no letters, no logo, no brand. No people. Audio: chewing paper, one short bleat at 5 s, no music, no voice.
```

### I010-coffre-ouvert.png (Gemini)
```
Photorealistic 3D render, vertical 9:16. One huge round steel vault door, closed, seen straight from the front, polished metal with thick bolts and a large spoked wheel in the center. Dark navy-blue wall around it. A thin line of bright mint-green light leaks around the edge of the door. The door fills 80% of the frame width, centered. Crisp reflections, clean and colorful. No text, no letters, no logo, no brand. No keypad, no numbers, no people.
```

### V010-coffre-ouvert.mp4 (Veo, avec I010 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. 0-2 s: the wheel in the center turns half a turn clockwise. 2-3 s: the bolts slide inward together. 3-6 s: the heavy door swings open toward the left, bright mint-green light floods the frame. 6-8 s: the camera moves slowly forward into the light until the frame is almost fully mint green. No person, no hand, nothing visible inside except light. No text, no letters, no logo, no brand. Audio: metal wheel, heavy clunk, deep hinge, no music, no voice.
```

### I011-lampe-interrogatoire.png (Gemini)
```
Photorealistic cinematic photography, vertical 9:16. An empty interrogation room from an old detective film: one metal lamp hanging from a cable at the top center, one bare wooden table below, one empty chair behind it. Warm amber light cone, brown walls with old wood panels, light dust in the beam. Eye-level camera, symmetrical framing. The center of the table is empty. Rich amber and brown colors, readable shadows. No text, no letters, no logo, no brand. No people, no weapon.
```

### V011-lampe-interrogatoire.mp4 (Veo, avec I011 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-6 s: the lamp swings widely from left to right on its cable, the cone of light and the shadows of the table and chair swing with it, dust floats in the beam. 6-8 s: the swing gets smaller and the lamp stops exactly above the center of the empty table. Nobody enters, no object appears. No text, no letters, no logo, no brand. No weapon. Audio: creaking cable, low electric hum, no music, no voice.
```

### I012-boule-violette.png (Gemini)
```
Photorealistic photography, vertical 9:16. One clear crystal ball on a small brass stand, centered on a round table covered with a mustard-yellow velvet cloth, deep teal curtain behind. The ball is empty and transparent, with clean reflections. Warm fairground light from both sides. The ball fills 55% of the frame width. Clean, colorful, playful. No text, no letters, no logo, no brand. No hands, no people, no cards.
```

### V012-boule-violette.mp4 (Veo, avec I012 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-4 s: purple and pink mist appears at the bottom of the ball and swirls slowly upward until it fills the whole ball. 4-6 s: the mist glows brighter and lights the velvet in purple. 6-8 s: the mist fades out quickly like a lamp switched off, the ball is clear and empty again. Nothing readable forms inside the mist. No text, no letters, no logo, no brand. No hands, no people. Audio: soft magical shimmer, small click at 6 s, no music, no voice.
```

### I013-poisson-braise.png (Gemini)
```
Photorealistic food photography, vertical 9:16. One whole grilled fish with crisp golden skin and dark grill marks, brushed with red-orange spices, lying diagonally on a black metal grill above glowing orange embers. Lime halves and green herbs beside it. 45-degree view from above. The fish fills 75% of the frame. Warm ember light from below, soft daylight from the left, sharp focus on the skin. Appetizing, clean, colorful. No text, no letters, no logo, no brand. No hands, no people, no plate.
```

### V013-poisson-braise.mp4 (Veo, avec I013 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. The camera glides very slowly from the head to the tail of the fish. 0-3 s: embers pulse orange, thin steam rises. 3-5 s: a few drops of marinade fall on the skin from the top of the frame, it sizzles and shines. 5-8 s: small sparks rise from the embers, the camera stops. The fish keeps its shape, no large flame. No text, no letters, no logo, no brand. No hands, no people. Audio: loud close sizzle and crackling embers, no music, no voice.
```

### I014-pere-noel-perplexe.png (Gemini)
```
High-quality 3D animated film style, original character, vertical 9:16. A round, friendly Santa Claus with a big fluffy white beard, small round glasses, dark red coat with cream fur, thick eyebrows. He stands in a snowy street at night, seen from the waist up, facing the camera, laughing. Petrol-blue night, warm yellow windows blurred behind. Soft cinematic light, rich detail in the beard. No text, no letters, no logo, no brand. No other character, no bottle, no gifts.
```

### V014-pere-noel-perplexe.mp4 (Veo, avec I014 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera at chest height, Santa looks straight at the camera as if it were a poster on a wall. 0-2 s: he laughs, his belly and beard shake. 2-3 s: the laugh stops, his eyebrows rise. 3-5 s: he leans toward the camera and squints through his glasses. 5-6.5 s: he scratches his beard, completely confused. 6.5-8 s: he shakes his head slowly. Light snow falls. Same face and same clothes from start to end. No text, no letters, no logo, no brand. Audio: snow wind, coat fabric, no speech, no music.
```

### I015-table-reveillon.png (Gemini)
```
Photorealistic food photography, vertical 9:16. One golden roasted chicken with rosemary and glazed orange carrots on a cream ceramic dish, on a dark fir-green tablecloth, two small lit candles behind. The dish sits in the lower 45% of the frame. The upper 55% is an empty plain fir-green background, reserved for text. Warm candle light, soft key light from the left, sharp focus on the crisp skin. Elegant, clean. No text, no letters, no logo, no brand. No people, no hands, no bottle, no glass.
```

### V015-table-reveillon.mp4 (Veo, avec I015 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-8 s: thin steam rises continuously from the chicken into the empty green space, candle flames flicker gently, a slow highlight slides over the golden skin from left to right between 2 s and 6 s. Nothing else moves. The upper half stays empty and plain. Last second similar to the first so it can loop. No text, no letters, no logo, no brand. No hands, no people. Audio: quiet room, light crackle, no music, no voice.
```

### I016-casque-eclate.png (Gemini)
```
Photorealistic 3D product render, vertical 9:16. One over-ear headphone, white matte shell with orange cushions, original design, floating in the center, three-quarter view from the right. Seamless aqua-green background (#BDEBDD). Soft studio light, precise reflections, soft shadow below. The headphone fills 60% of the frame width. Everything in sharp focus. Clean, premium, colorful. No text, no letters, no logo, no brand. No cable, no people, no hands.
```

### V016-casque-eclate.mp4 (Veo, avec I016 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera, perfectly constant speed, no camera shake, made to be played with a scroll. 0-1 s: the headphone is still. 1-6 s: the right ear cup opens into an exploded view, the parts slide apart one after another along one straight horizontal axis: orange cushion, metal grille, round membrane, copper coil, magnet, white shell. The parts stay parallel with even gaps. 6-8 s: all parts float perfectly still. Every part keeps its shape. Same aqua background. No text, no letters, no logo, no brand. No hands. Audio: soft mechanical clicks, no music, no voice.
```

### I017-montre-mecanisme.png (Gemini)
```
Photorealistic macro product render, vertical 9:16. One round gold wristwatch with a plain cream dial, thin hands, no numbers, no markings, brown leather strap, standing upright, front view. Seamless terracotta background (#D9694A). Soft light from the top left, sharp focus on the dial. The watch case fills 70% of the frame width. Clean, luxurious, warm. No text, no letters, no logo, no brand. No numbers, no people, no hands of a person.
```

### V017-montre-mecanisme.mp4 (Veo, avec I017 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Constant slow speed, no camera shake, made to be played with a scroll. 0-1 s: the watch is still. 1-4 s: the cream dial and the hands slide forward together toward the camera, then move up out of the frame. 4-7 s: the camera pushes slowly into the open case, gold gears, a red jewel and the balance wheel turn inside. 7-8 s: the camera stops on the mechanism. Gears stay solid and regular. No text, no letters, no logo, no brand. No numbers, no person. Audio: fine ticking, no music, no voice.
```

### I018-maison-construction.png (Gemini)
```
Photorealistic architectural miniature, vertical 9:16. An empty square plot of fresh green grass on a round floating base, one flat concrete foundation slab in the middle, one small tree on the left. Seamless light sky-blue background. Soft morning sun from the right, clear shadow. 45-degree view from above. The base fills 80% of the frame width. Clean, bright, colorful. No text, no letters, no logo, no brand. No people, no vehicles, no tools.
```

### V018-maison-construction.mp4 (Veo, avec I018 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera, constant speed, made to be played with a scroll. The house builds itself on the slab, each part comes down from above and clicks into place. 0-2 s: terracotta outer walls. 2-4 s: large glass windows and a wooden front door. 4-6 s: a flat white roof with a wooden terrace. 6-7 s: warm light turns on inside. 7-8 s: the finished modern house is perfectly still. The tree and the grass never change. No text, no letters, no logo, no brand. No people, no crane. Audio: soft wooden clicks, one per part, no music, no voice.
```

### I019-rue-reveil.png (Gemini)
```
High-quality 3D animated film style, vertical 9:16. A cheerful small shopping street seen from the front at the end of the road: four narrow shops side by side, painted yellow, green, coral and sky blue, striped awnings folded, metal shutters closed, blank signs without any writing. Clear early morning sky, clean pavement. Warm sun from the left. Symmetrical, bright, very colorful. No text, no letters, no logo, no brand. Signs stay blank. No people, no cars.
```

### V019-rue-reveil.mp4 (Veo, avec I019 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. The camera moves slowly forward at street level. 0-4 s: the four metal shutters roll up one after another from left to right, one per second, warm light comes on in each shop. 4-6 s: the four striped awnings open together. 6-8 s: colorful paper confetti falls from the sky over the whole street, balloons rise behind the roofs. Signs stay blank. No text, no letters, no logo, no brand. No people, no cars. Audio: four rolling shutters in rhythm, confetti pops, birds, no music, no voice.
```

### I020-perroquet-lunettes.png (Gemini)
```
Photorealistic animal portrait, vertical 9:16. One bright red, yellow and blue macaw on a simple wooden perch, seen from the front, looking at the camera with its head slightly tilted. Seamless hot-pink background (#FF4FA0). Soft studio light, every feather sharp. The bird fills 65% of the frame height, empty pink space above. Funny, clean, extremely colorful. No text, no letters, no logo, no brand. No people, no cage.
```

### V020-perroquet-lunettes.mp4 (Veo, avec I020 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-2 s: the macaw bobs its head up and down twice. 2-4 s: small black sunglasses drop from the top of the frame and land perfectly on its beak, in front of its eyes. 4-6 s: it freezes, then turns its head slowly to the left like a star. 6-8 s: it faces the camera again and stays still with the sunglasses on. Natural bird anatomy, one bird only. No text, no letters, no logo, no brand. No people. Audio: feathers, one short squawk at 4 s, no music, no voice, no words.
```

### I021-coureur-frigo.png (Gemini)
```
High-quality 3D animated film style, original character, vertical 9:16. A small round yellow creature with short legs, two arms, big determined eyes and an orange headband, carrying a huge mint-green refrigerator strapped to its back. It runs toward the camera on a brick-red athletics track with white lines, blue sky, a few round clouds. Low front angle. Bright daylight, soft shadows, funny and colorful. No text, no letters, no logo, no brand. No numbers on the track, no other character.
```

### V021-coureur-frigo.mp4 (Veo, avec I021 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. The camera moves backward in front of the character at the same speed, low angle. 0-3 s: the yellow creature runs heavily in place in the center of the frame, the fridge bounces on its back, sweat drops fly. 3-6 s: slow motion, heroic, cheeks shaking, legs barely lifting. 6-8 s: it stumbles, recovers and keeps running, out of breath. The fridge door stays closed. Same character design from start to end, two legs and two arms. No text, no letters, no logo, no brand. Audio: heavy steps, breathing, metal rattling, no music, no voice.
```

### I022-porte-jaune.png (Gemini)
```
Photorealistic photography, vertical 9:16. One bright yellow wooden front door, closed, seen straight from the front from inside a house, brass handle on the right, round brass peephole in the center, duck-blue wall around it, small brick-red doormat on a wooden floor. Soft evening light from the left. The door fills 70% of the frame width. Clean, colorful, symmetrical. No text, no letters, no logo, no brand. No number on the door, no people.
```

### V022-porte-jaune.mp4 (Veo, avec I022 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. Locked camera. 0-0.5 s: first knock, the door shakes. 0.8-1.3 s: second knock. 1.6-2.1 s: third knock, a little dust falls from the frame. 2.1-4 s: silence, a shadow moves behind the peephole. 4-7 s: the handle turns down and the door opens slowly toward us from right to left, warm golden light comes in from outside. 7-8 s: the doorway is fully open and empty, only golden light. No person appears. No text, no letters, no logo, no brand. Audio: three strong knocks, handle, creaking hinge, no music, no voice.
```

### I023-maison-poupee.png (Gemini)
```
High-quality 3D miniature render, vertical 9:16. A tall dollhouse cut open from the front, three floors with two rooms each and a small basement, tiny detailed furniture, walls painted yellow, duck blue and brick red. All rooms dark except the ground floor. Soft navy evening sky behind with a few stars. The house fills 85% of the frame height, front view, perfectly symmetrical. Charming, clean, colorful. No text, no letters, no logo, no brand. No people, no characters.
```

### V023-maison-poupee.mp4 (Veo, avec I023 comme première image)
```
Use the attached image as the exact first frame. Vertical 9:16, 8 seconds, one continuous shot, no cut. 0-5 s: the warm lights turn on room by room, one every 0.8 second, from the ground floor to the top, then the basement last. 5-8 s: the camera pushes slowly toward the basement, its small window is wide open, a white curtain moves in the wind. The furniture stays in place, the house keeps the same shape. No text, no letters, no logo, no brand. No people, no characters. Audio: small light switches, soft wind, no music, no voice.
```
