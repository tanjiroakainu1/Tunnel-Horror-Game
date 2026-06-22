export type StoryPaper = {
  id: string
  title: string
  subtitle: string
  body: string
  order: number
}

export const STORY_PAPERS: StoryPaper[] = [
  {
    id: 'missing-poster',
    order: 1,
    title: 'MISSING CHILD',
    subtitle: 'Oakridge County Sheriff — October 14, 1987',
    body: `HAVE YOU SEEN LILY?

Name: Lily Marsh
Age: 7 years old
Hair: Brown, shoulder length
Last seen: Playing near the old tunnel entrance behind Marsh House

She was wearing a red coat and carrying a stuffed rabbit named "Button."

If you have any information, please contact Sheriff Holt.
Reward: $500

She never came home for dinner.`,
  },
  {
    id: 'junction-scratch',
    order: 2,
    title: 'Scratched Into the Wall',
    subtitle: 'Found at the fork',
    body: `DON'T GO LEFT.
DON'T GO RIGHT.
DON'T GO DEEP.
JUST KEEP WALKING.

— written in a child's handwriting

Below it, scratched deeper by someone older:

She tried every path.
Ash Corridor. Red Maw. Whisper Path.
Forgotten Hall. Bone Depth. Mirror Vault.
Static Vein. Hollow Reach.
Then she went nowhere.`,
  },
  {
    id: 'whisper-drawing',
    order: 3,
    title: "Lily's Drawing",
    subtitle: 'Crayon on torn notebook paper — Whisper Path',
    body: `A drawing of a small girl holding hands with a tall grey figure.

The girl is smiling.
The figure has no face — just two green circles where eyes should be.

Written underneath in messy letters:

"Button and me found a friend in the tunnel. He says he knows the way home."`,
  },
  {
    id: 'whisper-diary',
    order: 4,
    title: 'Torn Diary Page',
    subtitle: 'Whisper Path — dead end',
    body: `Dear Diary,

Mommy says the tunnels are safe. Daddy built them so we never have to leave the house.

I followed the whispers today. They sound like children singing, but when I listen close it is only one voice.

It knows my name.

It asked me to take off my red coat. I said no.

I am writing this so someone remembers me if I forget.

— Lily`,
  },
  {
    id: 'forgotten-news',
    order: 5,
    title: 'Oakridge Gazette',
    subtitle: 'November 2, 1987 — Forgotten Hall',
    body: `SEARCH CALLED OFF FOR MISSING GIRL

After nineteen days, authorities have suspended the search for Lily Marsh, 7, who vanished from her family home.

Sheriff Holt told reporters: "We've checked every room, every tunnel, every inch of that property. The girl is simply gone."

Neighbors report hearing singing from underground vents at night — "a lullaby no one recognizes."

The Marsh family has refused all interviews.`,
  },
  {
    id: 'forgotten-report',
    order: 6,
    title: 'Police Evidence Log',
    subtitle: 'Case #87-4412 — Forgotten Hall',
    body: `Item 14: Red child's coat, found crumpled at tunnel junction. No blood.

Item 22: Stuffed rabbit ("Button"), left eye missing, found 40ft east in secondary tunnel.

Item 31: Audio recording from officer Torres — 3:14 AM:
"…I can hear her. She's calling for her mother. But we're forty feet underground and there's no one here. Oh God, she's right behind me—"

[Recording ends abruptly]

Case status: CLOSED — insufficient evidence`,
  },
  {
    id: 'house-mother-note',
    order: 7,
    title: "Mother's Note",
    subtitle: 'Pinned to the foyer wall',
    body: `If you're reading this, you found our house.

We built it over the tunnels so we could stay close to her.

Thomas says I need to stop leaving food at the junction. He says she's not coming back.

But I hear her every night. Footsteps. Small footsteps. Running through the walls.

Lily, if you're lost, mommy left the door open.

Please come home.`,
  },
  {
    id: 'house-truth',
    order: 8,
    title: 'The Last Letter',
    subtitle: 'Hidden behind the fireplace — Living Room',
    body: `To whoever walks these tunnels:

Lily didn't run away. She didn't get lost.

She followed something that wore our voices. It led her deeper each night until her body stopped but her footsteps didn't.

We buried what we found in the Whisper Path. We sealed the Forgotten Hall. We built this house to watch over her.

It didn't work.

The singing gets louder every year. Sometimes I see her in the tunnel — small, grey, with eyes that glow like embers.

She isn't looking for her coat anymore.

She's looking for company.

Don't let her take your hand.

— Thomas Marsh, 1991`,
  },
  {
    id: 'ash-corridor-note',
    order: 9,
    title: 'Charred Note',
    subtitle: 'Ash Corridor — partially burned',
    body: `Thomas — the fire started in the west tunnel again. I smell burning cloth. Like her coat.

I found another drawing in the soot. Same grey figure. This time Lily isn't smiling.

The walls are warm. The ash forms shapes when I'm not looking.

Do not let Eleanor go down there alone.

— unreadable signature`,
  },
  {
    id: 'red-maw-warning',
    order: 10,
    title: 'Painted Warning',
    subtitle: 'Red Maw — smeared in something dark',
    body: `TURN BACK

This was painted in a hurry. Underneath, fainter, in a child's hand:

"He lives in the red. He eats the light. Button was afraid of him."

The teeth marks on the wall are too small to be an animal.
Too large to be a child.`,
  },
  {
    id: 'bone-depth-tag',
    order: 11,
    title: 'Hospital Toe Tag',
    subtitle: 'Bone Depth — tied to a fragment of fabric',
    body: `PATIENT: [REDACTED]
AGE: 7
ADMITTED: —
DISCHARGED: NEVER

Notes in margin, different handwriting:
"Found 14ft west of junction. Not all of her. Not enough to bury. Not enough to prove."

The tag is dated three years AFTER Lily disappeared.`,
  },
  {
    id: 'mirror-vault-inscription',
    order: 12,
    title: 'Mirror Etching',
    subtitle: 'Mirror Vault — scratched into glass',
    body: `I see her when I don't look directly.

In the mirror she stands behind me. In the mirror she has no face.

Last night I watched my own reflection wave at me. I did not move my hand.

Lily's voice came from the glass:
"Mommy, I'm already home."

I broke the mirror. The pieces still show her.`,
  },
  {
    id: 'static-vein-transcript',
    order: 13,
    title: 'Radio Transcript',
    subtitle: 'Static Vein — officer recording',
    body: `[STATIC — 03:14 AM]

TORRES: Dispatch, I'm in the east tunnel. Equipment failing.

DISPATCH: Repeat?

TORRES: I can hear her singing. It's coming through the pipes. Through the static.

[Child's voice, distant: "…found the way home…"]

TORRES: She's not on any frequency. She's inside the signal.

[Scream — recording ends]

Case note: Tape recovered from Static Vein. Voice analysis inconclusive.`,
  },
  {
    id: 'hollow-reach-map',
    order: 14,
    title: 'Hand-Drawn Tunnel Map',
    subtitle: 'Hollow Reach — pinned to a wooden shrine',
    body: `A child's map of the tunnels. Crayon. Eight paths drawn in different colors.

At the center: a stick figure labelled "ME"
At every exit: the same grey figure labelled "FRIEND"

The Hollow Reach is marked with a red X and one word:

"HERE"

Below the map, newer handwriting — shaking:

"If you're reading this in the Hollow, she's already standing behind you."`,
  },
  {
    id: 'nursery-loop-lullaby',
    order: 15,
    title: 'Lullaby Sheet',
    subtitle: 'Nursery Loop — folded beside a toy crib',
    body: `Rock-a-bye Lily, down in the stone.

Mommy is calling.
Don't go alone.

When the wall opens,
Slip through the seam.
Follow the hand
That appears in your dream.

The last line is written later in darker ink:

She still sings this from behind the plaster.`,
  },
  {
    id: 'flooded-annex-ledger',
    order: 16,
    title: 'Basement Ledger',
    subtitle: 'Flooded Annex — water warped and stained',
    body: `Pump repairs. Wall cracks. Loss of supplies.

November 11:
Found muddy footprints in the annex though the door was sealed.

November 12:
Water level rose two inches overnight.
Heard splashing when no one was downstairs.

November 13:
Something small stood in the water and asked where its rabbit went.

I locked the annex.
The footsteps kept moving.`,
  },
  {
    id: 'foyer-family-photo',
    order: 17,
    title: 'Family Photograph',
    subtitle: 'Foyer table — frame cracked',
    body: `The Marsh family stands in front of the house.

Mother is smiling too hard.
Thomas will not look at the camera.
Lily is holding Button in one arm and pointing toward the tunnel hatch with the other.

On the back, someone wrote:

"Taken two days before she vanished.
She said someone underground wanted to meet us."

There is a fourth shadow in the picture.
No fourth person was there.`,
  },
  {
    id: 'study-confession',
    order: 18,
    title: 'Study Confession',
    subtitle: 'Study desk — sealed in an envelope',
    body: `I lied to the sheriff.

The tunnels were never safe.
I kept expanding them because Lily said she could hear a girl crying behind the walls, and every new passage made the crying move farther away.

I thought if I found the source, I could stop it.
Instead I taught it the shape of our house.

If anyone finds this, burn the plans.
Seal the lower forks.
And if you hear my daughter's voice, answer with silence.

— Thomas`,
  },
  {
    id: 'house-tunnel-plans',
    order: 19,
    title: 'Secret Tunnel Blueprint',
    subtitle: 'House Tunnel Entrance — hidden behind the foyer wall',
    body: `PRIVATE PASSAGE — DO NOT SHOW GUESTS

Thomas built this tunnel so the family could reach the lower forks without crossing the main hall.

Lily used it every night after bedtime.

Last entry in the margin:
"She drew arrows on the plans. All of them point deeper underground."

The final arrow points toward the castle gate.`,
  },
  {
    id: 'castle-royal-decree',
    order: 20,
    title: 'Royal Decree',
    subtitle: 'Castle Great Hall — sealed behind the throne',
    body: `BY ORDER OF THE MARSH ESTATE

The east wing is no longer part of the house.

What stands beyond the gate was never meant to be lived in.
It was built to watch over what the tunnels buried.

If the singing reaches the castle courtyard, seal the gate and do not answer.

The child is not a guest.
She is the keeper now.`,
  },
]

export function getPaperById(id: string) {
  return STORY_PAPERS.find((p) => p.id === id)
}

export const TOTAL_PAPERS = STORY_PAPERS.length
