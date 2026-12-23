export const creativeResume = "/elijah-de-los-santos-creative-resume.pdf";

export const films = [
  {
    id: "clearpass",
    title: "Clearpass",
    kind: "Home services · Spec ad",
    duration: 35,
    src: "/assets/creative/clearpass.mp4",
    poster: "/assets/creative/clearpass.webp",
    pitch: "A driveway washing ad with one request. Send a photo for a quote.",
    chapters: [
      { at: 0, title: "Open on the stain", note: "The water hits the concrete before the first question ends. The viewer knows where to look." },
      { at: 11, title: "Show the method", note: "A shift from close-ups to wider shots explains the surface check and the even passes." },
      { at: 25, title: "Ask for one photo", note: "A camera frame shows exactly what to send for a quote. The last line gives one action." },
    ],
    transcript: "Think your driveway’s supposed to be that color? Look at the edge, right where the water hits. That’s the line between years of buildup and the surface underneath. At Clearpass, we check the concrete first. Then we work in even passes, from the garage to the curb. One final rinse, and take a look at that entrance. Want a price for your driveway? Take one wide photo. Get the whole driveway in the frame. Tap Send Message and send us the photo for a free quote.",
  },
  {
    id: "dog",
    title: "Five signs of love",
    kind: "Pet stories · YouTube Short",
    duration: 45,
    src: "/assets/creative/dog.mp4",
    poster: "/assets/creative/dog.webp",
    pitch: "A faceless short about the small ways a dog says “I love you.”",
    chapters: [
      { at: 0, title: "Tease the last sign", note: "A close-up and a question set up a surprise. The last sign looks like almost nothing." },
      { at: 7, title: "Count the clues", note: "A five-dot counter, a short sound cue and a new shot mark each change in the story." },
      { at: 35, title: "Let the ending breathe", note: "The pace slows for the quietest sign of trust. A final question invites a story from the viewer." },
    ],
    transcript: "Your dog might be saying “I love you” in five different ways. And the last one looks like absolutely nothing. One, that full-body wiggle when you get home. Look for loose shoulders and a soft, happy face. Two, they bring you their favorite tennis ball. Sometimes, the best part of fetch is getting you to play. Three, they lean in. Pause the scratches. Do they nudge your hand for more? Four, those little check-ins on a walk. A whole park to explore, and they still look back for you. Five, they settle down right next to you. Just being close can be a sign of trust. Which one does your dog do?",
  },
] as const;

export type Film = (typeof films)[number];
