# Banque Veo

Plans propres, colorés, sans texte, sans logo, sans visage. On les réutilise. On n'en jette aucun qui soit propre.

| Numéro | Fichier | Ce qu'on voit | Vidéos | État |
|---|---|---|---|---|
| V001 | `V001-burger-couches-jaune.mp4` | Les couches se séparent puis se remettent en place, fond jaune | g27-01, g28-01 | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V001-vertical.mp4` |
| V002 | `V002-burger-fromage-corail.mp4` | Fromage qui coule et vapeur, très près, fond corail | g27-01, g28-01 | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V002-vertical.mp4` |
| V003 | `V003-basket-couleur.mp4` | Une basket sans marque, fond vif | g28-03 | à générer |
| V004 | `V004-jus-eclaboussure.mp4` | Jus de mangue et éclaboussure au ralenti | en réserve | à générer |
| V005 | `V005-seau-cinema.mp4` | Un seau en plastique filmé comme une star | en réserve | à générer |
| V006 | `V006-jus-matiere.mp4` | Matière orange très près, utilisable en boucle | en réserve | à générer |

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
