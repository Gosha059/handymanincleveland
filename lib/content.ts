export interface Service {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  tasks: string[];
  faq: { question: string; answer: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  serviceSlug: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const services: Service[] = [
  {
    slug: "interior-repairs",
    title: "Interior repairs",
    summary: "Drywall patches, paint touch-ups, loose trim, and other small fixes around the house.",
    intro: "A doorknob dent in the hallway, a loose baseboard, and a shelf that needs rehanging can all go on the same request. Send a room-by-room list so we can plan the work together.",
    tasks: [
      "Patch small holes and dents in drywall",
      "Touch up painted walls and trim",
      "Reattach loose baseboards and molding",
      "Hang shelves, curtain rods, and mirrors",
    ],
    faq: [
      {
        question: "Can I combine repairs in several rooms?",
        answer: "Yes. List the jobs by room and mark the ones that matter most. We can review which tasks fit together and which may need a return visit.",
      },
      {
        question: "Should I save leftover wall paint?",
        answer: "Yes, especially if the label still shows the color and sheen. Older paint can fade, so a small test patch helps determine how well a touch-up will blend.",
      },
    ],
  },
  {
    slug: "exterior-maintenance",
    title: "Exterior maintenance",
    summary: "Gutter cleaning, downspout adjustments, and minor repairs to exterior trim and paint.",
    intro: "A gutter that spills over the porch or peeling paint along a window can be easy to overlook between seasons. Tell us where you see the problem and what happens when it rains.",
    tasks: [
      "Clear leaves and debris from gutters",
      "Check loose downspout connections",
      "Repair small sections of exterior trim",
      "Touch up peeling exterior paint",
    ],
    faq: [
      {
        question: "What helps you estimate gutter work?",
        answer: "Share the number of stories, which side of the house needs attention, and a photo from the yard. Mention any porch roofs or tight spaces that affect access.",
      },
      {
        question: "Does weather affect exterior work?",
        answer: "It can. Paints and sealants need suitable temperatures and drying time. We can discuss a weather window once we know the repair and materials involved.",
      },
    ],
  },
  {
    slug: "windows-doors",
    title: "Windows & doors",
    summary: "Adjustments for sticking doors, loose handles, worn weatherstripping, and drafty windows.",
    intro: "If the back door needs a shove to latch or you feel a draft by the kitchen window, a small adjustment may help. Tell us where the door rubs or which side of the window feels cold.",
    tasks: [
      "Adjust sticking interior doors",
      "Align latches and strike plates",
      "Replace worn handles and hinges",
      "Renew weatherstripping and caulk",
    ],
    faq: [
      {
        question: "My door sticks only in summer. Is that useful to know?",
        answer: "Yes. Wood can move as humidity changes. Tell us the season, where the door catches, and whether the latch still lines up.",
      },
      {
        question: "What photos should I send for a window repair?",
        answer: "Start with a picture of the whole window. Add a close-up of the gap, latch, or worn seal and a photo of the manufacturer label if you can see it.",
      },
    ],
  },
  {
    slug: "electrical",
    title: "Electrical",
    summary: "Help with existing light fixtures, switches, outlets, and worn wall plates.",
    intro: "Planning to swap a dated light or replace a damaged wall plate? Send a photo of the existing fixture and the model you have in mind. We’ll review the scope and flag any work that calls for a licensed electrician.",
    tasks: [
      "Replace damaged switch and outlet covers",
      "Review light fixture replacements",
      "Check the scope of switch and outlet requests",
    ],
    faq: [
      {
        question: "Can I choose my own light fixture?",
        answer: "Yes. Send the model number or a product link along with a photo of the current light. Include the ceiling height if you know it.",
      },
      {
        question: "Can I request a new outlet location?",
        answer: "Mention the location in your request. Adding an outlet can involve new wiring, so we’ll help identify whether the job needs an electrician.",
      },
    ],
  },
  {
    slug: "plumbing",
    title: "Plumbing",
    summary: "Everyday fixes for dripping faucets, worn showerheads, and toilets that keep running.",
    intro: "A steady drip and a puddle under the sink can point to different repairs. Tell us when the water appears and share a photo of the fixture so we can narrow down the likely parts.",
    tasks: [
      "Replace faucets and showerheads",
      "Check minor leaks under sinks",
      "Replace worn toilet flappers and fill valves",
      "Repair loose faucet handles",
    ],
    faq: [
      {
        question: "Can I supply a replacement faucet?",
        answer: "Yes. Send the new faucet’s model number and a picture of the sink showing the existing handle and spout layout so we can review the fit.",
      },
      {
        question: "What should I mention about a running toilet?",
        answer: "Tell us whether it runs continuously, starts up on its own, or stops when you move the handle. Include the brand or model if you know it.",
      },
    ],
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    summary: "Seasonal yard cleanup, shrub trimming, edging, and fresh mulch for garden beds.",
    intro: "From clearing the last of the fall leaves to tidying up the front beds in spring, we can help put your yard in order. A wide photo from each end of the yard gives us a sense of its size and layout.",
    tasks: [
      "Clear leaves and small fallen branches",
      "Trim shrubs along paths and entrances",
      "Edge garden beds and walkways",
      "Spread mulch around established plants",
    ],
    faq: [
      {
        question: "How do I describe the size of a cleanup?",
        answer: "A rough length and width or a few wide photos will do. Point out the areas you want cleared and any narrow gates or steps along the way.",
      },
      {
        question: "Can I request a particular mulch?",
        answer: "Yes. Include the color, material, and approximate bed size. If you already have bags on site, tell us how many and the size of each bag.",
      },
    ],
  },
];

export const posts: BlogPost[] = [
  {
    slug: "why-your-door-sticks",
    title: "Why does my door stick?",
    summary: "The spot where a door catches and the time of year it happens can help explain what changed.",
    category: "Windows & doors",
    serviceSlug: "windows-doors",
    sections: [
      {
        heading: "Find the first point of contact",
        paragraphs: [
          "Close the door slowly and notice the first hint of resistance. Does the top corner brush the frame? Does the bottom edge drag across the floor? Or does the door swing freely until the latch meets the strike plate?",
          "Look for a polished spot, a fine line in the paint, or a curl of weatherstripping. A strip of painter’s tape on the frame beside the rub can make the spot easier to find again.",
        ],
      },
      {
        heading: "Look at the gap around the door",
        paragraphs: [
          "With the door nearly closed, follow the narrow gap between the door and the frame. A gap that widens at one end and pinches at the other can point to a change in alignment. If the door moves smoothly all the way to the stop, the latch may be the part that needs attention.",
          "A new rug, a thicker floor, or a fresh coat of paint can also use up the little clearance a door once had. Think back to the last change in the room.",
        ],
      },
      {
        heading: "Note when the rubbing started",
        paragraphs: [
          "A wood door that sticks through a humid Cleveland summer may swing freely once the heating season starts. If it follows that pattern, mention it before anyone trims the edge. Taking material off a swollen door can leave a larger gap in winter.",
          "For an estimate, send a photo of the whole closed door and a close-up of the rub. Add one sentence about when it started and whether the latch still clicks into place.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-drywall-patch",
    title: "Plan a drywall patch before you paint",
    summary: "How to size up wall damage, match the finish, and allow time for a smooth repair.",
    category: "Interior repairs",
    serviceSlug: "interior-repairs",
    sections: [
      {
        heading: "Look beyond the hole",
        paragraphs: [
          "A nail hole from a picture frame and a dent from a doorknob can look about the same from across the room. Up close, the dent may have crushed the drywall or torn the paper around it. Measure the full width of the damaged area, including the ragged edges.",
          "If a stain is damp or keeps coming back, make finding the source of the moisture part of the plan. A new coat of paint will only hide the mark for a while.",
        ],
      },
      {
        heading: "Check the texture and sheen",
        paragraphs: [
          "Stand beside a window and look across the wall as daylight passes over it. You’ll see whether the surface is smooth, lightly stippled from a roller, or deliberately textured. That texture needs to carry across the patch for the repair to blend in.",
          "If you have the old paint can, photograph the label. The sheen matters as much as the color. A glossy spot on a flat wall can stand out every afternoon, even when the shade looks right.",
        ],
      },
      {
        heading: "Leave room in the schedule",
        paragraphs: [
          "Some patches take several thin coats of compound, with drying time between them. The repaired area also needs primer so it absorbs paint evenly. If you’re preparing for a move or a room makeover, plan the patch before you set the painting date.",
          "Ask whether the estimate covers the patch alone, a paint touch-up, or a full wall from corner to corner. The last option can make sense when the original paint has faded.",
        ],
      },
    ],
  },
  {
    slug: "seasonal-gutter-checks",
    title: "A seasonal gutter check from the ground",
    summary: "What to look for around the roofline, downspouts, and flower beds after rain in Cleveland.",
    category: "Exterior maintenance",
    serviceSlug: "exterior-maintenance",
    sections: [
      {
        heading: "Start with the view from a window",
        paragraphs: [
          "During a steady rain, take a look at the roof edges you can see from indoors. A stream spilling over one corner is worth noting, especially if it happens in ordinary showers. Water running down behind the gutter can leave a darker line on the trim.",
          "Make a quick note of the location using a landmark such as the back steps or the garage door. A short video can capture a problem that disappears once the rain stops.",
        ],
      },
      {
        heading: "Follow the water through the yard",
        paragraphs: [
          "After the rain, walk the perimeter from ground level. Look for a line of splashed soil below the roof edge, a trench in the mulch, or a puddle beside the foundation. Check whether downspout extensions are still connected and where their open ends point.",
          "These clues help distinguish water spilling over the gutter from water that reaches the bottom of the downspout and ends up in the wrong place.",
        ],
      },
      {
        heading: "Choose a few checkpoints each year",
        paragraphs: [
          "In Cleveland, the first spring rains are a good time to look for sagging sections or joints that shifted over winter. After the main fall leaf drop, look again near trees and roof valleys where debris tends to collect.",
          "If you spot a repeat overflow, send a wide photo of that side of the house along with the rain video. Include the number of stories and any porch or addition below the problem area.",
        ],
      },
    ],
  },
];
