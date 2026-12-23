export const creativeResume = "/elijah-de-los-santos-creative-resume.pdf";

export const films = [
  {
    id: "clearpass",
    title: "Clearpass",
    kind: "Home services · Spec ad",
    duration: 35,
    src: "/assets/creative/wash.mp4",
    poster: "/assets/creative/concrete.webp",
    pitch: "A driveway washing ad with one request. Send a photo for a quote.",
    chapters: [
      {
        at: 0,
        title: "Open on the stain",
        note: "The water hits the concrete before the first question ends. The viewer knows where to look.",
      },
      {
        at: 11,
        title: "Show the method",
        note: "Staying on one driveway keeps the edge of the cleaning pass in view.",
      },
      {
        at: 25,
        title: "Ask for one photo",
        note: "A wide framing guide shows what to photograph for a quote. The last line gives one action.",
      },
    ],
    transcript:
      "Think your driveway’s supposed to be that color? Look at the edge, right where the water hits. That’s the line between years of buildup and the surface underneath. At Clearpass, we check the concrete first. Then we work in even passes, from the garage to the curb. One final rinse, and take a look at that entrance. Want a price for your driveway? Take one wide photo. Get the whole driveway in the frame. Tap Send Message and send us the photo for a free quote.",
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
      {
        at: 0,
        title: "Tease the last sign",
        note: "A close-up and a question set up a surprise. The last sign looks like almost nothing.",
      },
      {
        at: 7,
        title: "Count the clues",
        note: "A five-dot counter, a short sound cue and a new shot mark each change in the story.",
      },
      {
        at: 35,
        title: "Let the ending breathe",
        note: "The pace slows for the quietest sign of trust. A final question invites a story from the viewer.",
      },
    ],
    transcript:
      "Your dog might be saying “I love you” in five different ways. And the last one looks like absolutely nothing. One, that full-body wiggle when you get home. Look for loose shoulders and a soft, happy face. Two, they bring you their favorite tennis ball. Sometimes, the best part of fetch is getting you to play. Three, they lean in. Pause the scratches. Do they nudge your hand for more? Four, those little check-ins on a walk. A whole park to explore, and they still look back for you. Five, they settle down right next to you. Just being close can be a sign of trust. Which one does your dog do?",
  },
  {
    id: "pulse",
    title: "Pulse",
    kind: "Product · 3D concept",
    duration: 12,
    src: "/assets/creative/pulse.mp4",
    poster: "/assets/creative/speaker.webp",
    pitch: "Three openings for one speaker. I kept the rest of the edit identical to isolate the hook.",
    chapters: [
      {
        at: 0,
        title: "Start with scale",
        note: "A small desk and a bold sound promise introduce the product.",
      },
      { at: 3, title: "Cut to the dial", note: "A close-up shows the single control as the beat changes." },
      { at: 9, title: "Leave space to act", note: "A wider angle leaves room for a single product link." },
    ],
    transcript:
      "Small desk. Big sound. One dial. All yours. On repeat. Pulse. Explore the speaker. An original 3D speaker turns to an electronic beat.",
  },
  {
    id: "umbra",
    title: "Umbra",
    kind: "Cinema · Concept trailer",
    duration: 18,
    src: "/assets/creative/umbra.mp4",
    poster: "/assets/creative/eclipse.webp",
    pitch:
      "A planetarium teaser built from a moving eclipse, a restrained title sequence and an AI-generated score.",
    chapters: [
      {
        at: 0,
        title: "Begin in light",
        note: "A bright crescent fills the frame before the question appears.",
      },
      { at: 9, title: "Let the corona emerge", note: "The music opens up as the moon crosses the star." },
      { at: 14, title: "Name the show", note: "The title lands in the empty center of the eclipse." },
    ],
    transcript:
      "What happens when the light goes? Stay for the dark. Umbra. A planetarium film. See the night show. An ambient instrumental builds under an animated eclipse.",
  },
  {
    id: "canopy",
    title: "Canopy",
    kind: "Software · Product film",
    duration: 24,
    src: "/assets/creative/canopy.mp4",
    poster: "/assets/creative/contours.webp",
    pitch:
      "A product story for my independent learning demo. Two students ask the same question with different access.",
    chapters: [
      {
        at: 0,
        title: "Ask one question",
        note: "Two markers introduce the learners before the question appears.",
      },
      {
        at: 8,
        title: "Show both paths",
        note: "One learner can read the guide. The other gets no invented directions.",
      },
      {
        at: 16,
        title: "Compare the answers",
        note: "The two outcomes appear together before the invitation to try the demo.",
      },
    ],
    transcript:
      "One question. Two learners. Which trail is safe? Mira gets a cited answer from the field guide. Theo cannot access the lesson, so the answer is withheld. Canopy. Follow the evidence. Try the independent demo.",
  },
  {
    id: "webb",
    title: "Seeing farther",
    kind: "Interview · Editorial study",
    duration: 9,
    src: "/assets/creative/webb.mp4",
    poster: "/assets/creative/smith.webp",
    pitch:
      "A nine-second science excerpt. I reframed the interview for mobile, cleaned up the voice and timed the captions.",
    chapters: [
      {
        at: 0,
        title: "Identify the speaker",
        note: "A lower third introduces the scientist without obscuring his face.",
      },
      {
        at: 2,
        title: "Illustrate the mirror",
        note: "A small hexagon motif accompanies the reference to a larger mirror.",
      },
      {
        at: 5,
        title: "Emphasize the answer",
        note: "Short captions give the comparison with Hubble room to land.",
      },
    ],
    transcript:
      "We designed Webb to have a larger mirror and an infrared-optimized system to see farther into the universe than Hubble can today.",
  },
] as const;

export type Film = (typeof films)[number];
