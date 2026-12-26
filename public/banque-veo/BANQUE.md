# Banque Veo

Plans propres, colorés, sans texte, sans logo, sans visage. On les réutilise. On n'en jette aucun qui soit propre.

| Numéro | Fichier | Ce qu'on voit | Vidéos | État |
|---|---|---|---|---|
| V001 | `V001-burger-couches-jaune.mp4` | Les couches se séparent puis se remettent en place, fond jaune | 1, puis toute vidéo restaurant | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V001-vertical.mp4` |
| V002 | `V002-burger-fromage-corail.mp4` | Fromage qui coule et vapeur, très près, fond corail | 1, 10 | prêt (paysage 1280x720, 10 s) ; version verticale : `public/g27-01/V002-vertical.mp4` |
| V003 | `V003-basket-couleur.mp4` | Une basket sans marque, fond vif | 4, 12 | prompt à venir |
| V004 | `V004-jus-eclaboussure.mp4` | Jus de mangue et éclaboussure au ralenti | 6, 10 | prompt à venir |
| V005 | `V005-seau-cinema.mp4` | Un seau en plastique filmé comme une star | 14 | prompt à venir |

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
