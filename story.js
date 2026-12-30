/* ============================================================
   LOOPING CLOCK: all the writing lives in this file.

   HOW TO EDIT
     Plain line                 narration
     Tank: text                 someone speaks
     Cinderella [sad]: text     someone speaks with an expression
                                (neutral smile soft sad shock broken cry closed)
     @bg ballroom               background: black ballroom stairs kitchen garden shatter ash dawn
     @clock 12:00               change the clock
     @hide                      hide the character
     @outfit rags               Cinderella's look: gown, rags, ribbon
     @bell  @glass  @chime      sounds        @shake   shake the screen
     @note key                  add a line to the Healer's notes (see NOTES)
     * Label => scene           a choice that plays another scene, then comes back
     * Label => .               a choice that just carries on
     * Label => =value          a choice the game reacts to (keep the =value)
     {n} loop number   {words} loop number in words   {total} her full count
   ============================================================ */

const NOTES = {
  slipper: "Only I remember. Her glass slipper gains a crack every time the night resets.",
  dancers: "The dancers wear guild badges. They were parties like ours.",
  kill:    "Killing her does nothing. The night just starts again.",
  stone:   "Kitchen: she scrubbed every stone except the one she hid things under. It'll be the dirty one.",
  tree:    "Garden: the tree by her mother's grave doesn't like people in a hurry.",
  prince:  "Ballroom: the Prince never asked who she really was, or where she slept. The kitchen could tell him.",
  wish:    "Nobody cursed her. She wished the night would never end, and meant it completely.",
  order:   "If I give her life back, do it in order: her mother, then herself, then tonight.",
  tell:    "She thinks I should tell the others the truth. I'd need proof they can't argue with.",
  rush:    "I had all three things and it still wasn't enough. Some wounds can't be rushed.",
  alone:   "The others will attack her unless they understand. I can't do the last part alone.",
  tank:    "Tank keeps a child's drawing taped inside their shield.",
  mage:    "Mage failed the academy exam three times and never told anyone.",
  leader:  "Leader planned to quit. This was going to be their last dungeon.",
  battle:  "Blades: Tank. Music: Mage. Dancers: Leader. If she's bleeding, that one's mine."
};

const ITEMS = {
  ribbon:  { name: "Her mother's ribbon", hint: "Blue, and soft from being held." },
  letter:  { name: "The letter with her name", hint: "Her real one, not the one they gave her." },
  slipper: { name: "The other slipper", hint: "The one she wore tonight." }
};

const STORY = {

/* ---------- START OF EACH LOOP ---------- */

intro1: `
@bg black
A clock ticks.
Healer: S-class, and it's a party? I should've worn something nicer.
Tank [smile]: You should've worn armour.
@bg ballroom
Gold light. A waltz. Hundreds of dancers, and none of them look over.
Mage: No monsters, no traps. I don't like it.
Leader: The clock says eleven. Dungeons like this one love a deadline.
Leader: We have an hour. Look around, but be at the stairs before midnight. Don't be late.
`,
intro2: `
@bg black
A clock ticks.
Healer: S-class, and it's a party? I should've worn something nicer.
Tank [smile]: You should've worn armour.
@glass
There is a glass slipper in your hand. It has one crack.
Healer: ...You already said that.
Tank: Said what?
* "Listen to me. At midnight we all die." => intro2warn
* Say nothing. Watch. => intro2watch
@bg ballroom
Leader: The clock says eleven. We have an hour. Look around.
`,
intro2warn: `
Leader: A premonition?
Healer: A memory.
Mage: Healers don't get premonitions. I've read about it.
@note slipper
`,
intro2watch: `
The dancers turn on the same beat as before. One of them is crying, and still smiling.
Healer: We've been here. We died here.
Mage: That isn't funny.
@note slipper
`,
intro3: `
@bg black
A clock ticks. Two cracks.
Tank [smile]: You should've worn armour.
Healer: The boss is the girl on the stairs. She's hurt. I don't think she wants to do this.
Leader: You've been talking to the boss?
Healer: Yes. Last time.
Leader: Then this time, I'll do the talking.
@bg ballroom
`,
intro4: `
@bg black
A clock ticks. Three cracks.
Tank [smile]: You should've worn armour.
Healer: ...worn armour. Listen. We've done this before.
Leader: Are you feeling all right?
Healer: Mage, you're about to say it's an illusion.
Mage [shock]: ...Lucky guess.
Leader: If it's true, the boss is doing it. We kill her and it stops.
Healer: You tried. Last night. It doesn't.
Leader: Then we try harder.
Tank [soft]: Hey. Whatever this is, I'll stand in front of you. Okay?
Healer: You did. Every time.
Healer: ...Never mind. Bad dream.
Tank: You sure?
Healer: I should've worn armour.
@bg ballroom
`,
intro5: `
@bg black
A clock ticks. Four cracks.
Tank [smile]: You should've worn armour.
@bg ballroom
Something is different.
It takes you a moment to find it. She isn't at the top of the stairs. She's at the bottom, looking for you.
`,
intro6: `
@bg black
Tank [smile]: You should've worn armour.
Mage: You didn't jump when the doors slammed.
Healer: They slam every time.
Mage: They slammed once.
@bg ballroom
`,
intro7: `
@bg black
Tank [smile]: You should've worn armour.
You catch yourself mouthing it along with them.
Leader: The clock says eleven...
Healer: We have an hour. Look around. I know.
@bg ballroom
`,
intro8: `
@bg black
Healer: S-class, and it's a party.
Tank [smile]: You should've worn armour.
It's easier if you give them their lines.
@bg ballroom
`,
intro9: `
@bg black
Tank [smile]: You should've worn armour.
You laugh in the right place. It's not hard. You know where it goes.
@bg ballroom
`,
intro10: `
@bg black
Healer: S-class, and it's a party.
Tank [smile]: You should've worn armour.
Tank: ...You okay? You said that like you were reading it.
Healer: I'm fine. Let's go.
@bg ballroom
`,
intro11: `
@bg black
Tank [smile]: You should've worn armour.
The crying dancer passes you, right on time. You nod to them. It feels rude not to.
@bg ballroom
`,
intro12: `
@bg black
You start laughing a second before the joke.
Tank [smile]: You should've... okay, wow. I haven't even said it yet.
@bg ballroom
`,
intro13: `
@bg black
Tank [smile]: You should've worn armour.
You forget to laugh.
Tank [sad]: Tough crowd.
@bg ballroom
`,
intro14: `
@bg black
Tank [smile]: You should've worn armour.
Healer: Can we skip this part?
Tank [sad]: ...Which part?
@bg ballroom
`,
intro15: `
@bg black
Mage: Why are you already holding out your hand?
You were about to catch the book. The one Mage always drops here.
@shake
Mage drops the book. You catch it.
Mage [shock]: ...
@bg ballroom
`,
intro16: `
@bg black
Tank [smile]: You should've worn...
Healer: Armour. Yes. I know. Everyone knows.
Nobody says anything for a while.
@bg ballroom
`,
intro17: `
@bg black
Leader: You look exhausted. We only just got here.
Healer: Did we?
@bg ballroom
`,
intro18: `
@bg black
A clock ticks. Seventeen cracks. There's hardly any slipper left between them.
Tank [smile]: You should've worn armour.
You look at the person who said it. You know their face. It takes far too long to find the word.
Healer: ...Tank.
Tank [soft]: That's me.
@bg ballroom
`,
intro19: `
@bg black
A clock ticks. Eighteen cracks.
Your feet are moving. One, two, three. One, two, three.
Tank [sad]: Are you... dancing?
@bg ballroom
`,
intro20: `
@bg black
A clock ticks. Nineteen cracks. When you breathe on the slipper, it creaks.
Tank [smile]: You should've worn armour.
Healer: I should have. I really should have.
This is the last one. You can feel it.
@bg ballroom
`,

again: `
Healer: She let go. She was right there, and she let go.
There's nobody to say it to. As far as they know, you've only just arrived.
`,

/* From loop 5, the Healer starts each night thinking about what's still missing. */
nudgeLetter:  `Healer: The kitchen. There's one stone she never cleaned, and I still haven't looked under it.`,
nudgeRibbon:  `Healer: The garden. That ribbon was her mother's. I should stop rushing at it and just sit down.`,
nudgeSlipper: `Healer: The Prince still has her other slipper. He needs to hear who she really is, and where she sleeps.`,
nudgeTank:    `Healer: I need the others to believe me. I should talk to Tank until I learn something only Tank would know.`,
nudgeMage:    `Healer: I need the others to believe me. Mage is hiding something. I should talk to them again.`,
nudgeLeader:  `Healer: I need the others to believe me. Leader keeps watching the door. I should ask why.`,
nudgeTell:    `Healer: I know something about all three of them now. It's time to tell them everything.`,
nudgeReady:   `Healer: I know where it all is, and they'll believe me. Tonight. Her mother first, then her, then the slipper.`,

/* ---------- KITCHEN: the letter ---------- */

kitchen1: `
@bg kitchen
The music stops at the door. It's a kitchen, and it's cold, even though the hearth is burning blue.
A thin blanket is folded beside the ashes. Someone slept here.
`,
kitchen2: `
@bg kitchen
The kitchen. Blue fire, cold floor, one folded blanket.
`,
kitchenLook: `
The floor shines. She must have scrubbed it on her knees, every day, for years. Every stone but one, black with soot, right at the back.
@note stone
A girl with no room and no lock. You wonder where she kept anything that mattered.
You could lift one of the hearthstones. The fire doesn't look friendly.
`,
kitchenLook2: `
There are little marks inside the hearth, low down. A tally, in neat groups of five.
You count to ninety. After that she stopped keeping it neat.
`,
kitchenLook3: `
You find the end of the tally. Next to the last mark, someone has drawn a very small face.
It might be smiling. It's hard to draw with ash.
You think it might be you.
`,
kitchenLook4: `
Shining floor. One folded blanket. You straighten the corner of it before you go on.
`,

kitchenPick: `
You kneel by the blue fire. Which stone?
* The one worn smooth => =worn
* The one with a crack in it => =crack
* The one black with soot => =soot
* The one that shines brightest => =shine
`,
kitchenWrong: `
@shake
The stone doesn't move. The blue fire does.
You pull back with your sleeve burning and spend precious minutes healing your own hands.
`,
kitchenRight: `
Soot comes off on your fingers. It's the only dirty stone in the room.
Underneath is a letter, folded small. The handwriting is a mother's.
It begins with a name. It isn't Cinderella.
@chime
You read it twice, so you won't lose it.
`,
kitchenTold: `
Mage: Blue fire. Memory magic. Hold on.
Mage closes one hand, and the hearth goes dark.
Mage [soft]: Go. I've got it.
`,

/* ---------- GARDEN: the ribbon ---------- */

garden1: `
@bg garden
Moonlight. A garden nobody has walked in for a long time.
A hazel tree leans over a small grave. A blue ribbon is tied to one branch, out of reach behind a hedge of glass thorns.
`,
garden2: `
@bg garden
The garden. The grave, the hazel tree, the ribbon. The thorns turn towards you as you come in.
`,
gardenLook: `
The headstone has no name you can read. The grass in front is worn down in the shape of two knees.
When you step closer, the thorns grow. When you step back, they stop.
Whoever came here used to stay for a while.
@note tree
`,
gardenLook2: `
There are birds asleep in the hazel tree, a whole row of them, all leaning the same way.
They're leaning towards the grave.
`,
gardenLook3: `
Someone has left a white flower on the grave. It's fresh.
You look around. There aren't any flowers in this garden.
She must still come here. Maybe she doesn't remember why.
`,
gardenLook4: `
The grave, the tree, the birds. It's quiet here. You can see why she liked it.
`,

gardenPick: `
The ribbon moves in a wind you can't feel.
* Cut through the thorns => =cut
* Climb the wall and jump => =climb
* Kneel at the grave and wait => =kneel
* Reach in quickly and grab it => =grab
`,
gardenWrong: `
@glass
@shake
The hedge snaps shut like a jaw. You get out, minus some skin and some time.
The ribbon hasn't moved.
`,
gardenRight: `
You kneel where she used to kneel. You don't ask for anything.
A minute goes by. It's the first one tonight you haven't counted.
The thorns fold back, one at a time. The branch bends down like someone leaning in to listen.
@chime
The ribbon slides into your hand.
`,
gardenTold: `
Tank: Glass thorns. Finally, something I can stand in front of.
Healer: You don't have to. Just sit with me for a minute.
Tank [soft]: ...Yeah. Okay. I can do that too.
`,

/* ---------- BALLROOM: the other slipper ---------- */

ball1: `
@bg ballroom
You step between the dancers. They part without looking at you.
In the middle of the floor stands the Prince. He's holding a cushion, and on the cushion is a glass slipper.
Prince: Good evening. Do you know whose this is?
His mouth smiles. The rest of him doesn't.
`,
ball2: `
@bg ballroom
Prince: Good evening. Do you know whose this is?
Same words. Same angle of the head.
`,
ballLook: `
You look at the dancers instead. Really look.
Under the silk, one is wearing scorched boots. Another has a guild badge. The crying one has a healer's hands.
@note dancers
They aren't part of the dungeon. They came to clear it.
The Prince looks right past them. He asks whose shoe it is. He never asks who she was, or where she slept.
@note prince
`,
ballLook2: `
You watch one couple go all the way round the room. When they pass you, one dancer's lips are moving.
You wait for them to come round again. It's the same two words.
Keep going.
`,
ballLook3: `
There's a gap in the third row. The dancers turn around it carefully, as if they're saving it for someone.
The one who's always crying catches your eye, and shakes their head. Just slightly.
Not you. Not yet.
`,
ballLook4: `
One, two, three. One, two, three. The crying one gives you a tiny nod as they go by.
`,

ballPick: `
Prince: Do you know whose this is?
* "It's mine." => =mine
* "It belongs to a princess." => =princess
* "It belongs to a girl who sleeps by the ashes." => =ashes
* Snatch it and run => =snatch
`,
ballWrong: `
Prince: No. I don't believe so.
@shake
Every dancer in the room turns to face you at once. By the time you've talked your way out, the clock has moved.
Prince: Good evening. Do you know whose this is?
`,
ballRight: `
The smile stops.
Prince [sad]: Ashes?
It's the first new word he's said in three hundred nights.
Prince [sad]: I danced with her until midnight. I never asked where she slept.
@chime
He puts the slipper in your hands as if it's heavy.
`,
ballTold: `
Leader: I'll keep the dancers busy. Talk to him.
Healer: You're not going to ask if I'm sure?
Leader [smile]: You told me about my last dungeon. I'm done asking.
`,

known: `
You've done this before. Your hands remember.
`,

/* ---------- THE PARTY ---------- */

tank1: `
Tank: Nothing's attacked us yet. I hate it.
Healer: You'd rather be hit?
Tank [smile]: If they're hitting me, I know where they're looking.
`,
tank2: `
Tank sets the shield down to stretch. For a second you see the inside of it.
There's a drawing taped there. Crayon. Two stick figures, one with enormous arms.
Tank [soft]: My little sibling did it. That's me. Apparently I'm mostly arms.
Tank: Don't tell the others. I've got a reputation.
@note tank
`,
tank3: `
Tank [soft]: You ever stand in front of somebody and still not be enough?
Healer: ...Yes.
Tank: Me too. You stand there again the next day, though. What else are you going to do?
`,
mage1: `
Mage: The clock is wrong. It's keeping time, but it isn't going anywhere.
Healer: What does that mean?
Mage: If I knew that, I'd sound a lot more smug.
`,
mage2: `
Mage: Can I tell you something? You look like you'll have forgotten it by tomorrow.
Healer: You'd be surprised.
Mage [sad]: I failed the academy exam. Three times. I bought the robe second-hand.
Mage: Every time I say "obviously", I'm terrified.
@note mage
`,
mage3: `
Mage: Theoretically, a night can't repeat unless something wants it to. Magic isn't stubborn. People are.
Healer: So you'd have to change what the person wants.
Mage [soft]: That isn't magic. That's just... talking to someone. For a really long time.
`,
leader1: `
Leader: Stay focused. We find the boss, we end it, we go home.
Healer: What if the boss is the one who needs help?
Leader: Then I feel terrible about it. At home.
`,
leader2: `
Leader watches the door instead of the dancers.
Leader [sad]: I lost a party once. Not to a monster. I waited too long to call it.
Leader: This is my last dungeon. I've got the letter written. I haven't told the others.
@note leader
`,
leader3: `
Leader: If I say run, you run. Even if there's someone still in there.
Healer: I don't think I can do that.
Leader [soft]: No. You never could tell when to stop. That's why I'm asking.
`,

tellStart: `
@bg ballroom
Healer: Stop. All of you. I need to tell you something, and I need you to let me finish.
Healer: We've been here before. This is my night number {n}.
Leader: That's not possible.
Healer: I can prove it. Tank first.
`,
tellTank: `
Tank: Go on, then.
* "You keep a lucky coin in your boot." => =no
* "There's a child's drawing inside your shield." => =yes
* "You're afraid of the dark." => =no
`,
tellMage: `
Tank [shock]: ...I never showed anyone that.
Healer: Mage.
Mage: This should be good.
* "You stole that staff." => =no
* "You're scared of fire." => =no
* "You failed the academy exam. Three times." => =yes
`,
tellLeader: `
Mage [shock]: ...Second-hand robe?
Healer: Second-hand robe.
Healer: Leader. You...
* "...were planning to quit. This is your last dungeon." => =yes
* "...have been here before." => =no
* "...aren't really S-class." => =no
`,
tellNo: `
A silence, and then someone laughs, kindly.
Leader: You're tired. Sit down for a bit. We'll cover you.
You sit down. It takes a while before they stop checking on you.
`,
tellYes: `
Nobody moves.
Leader [shock]: I haven't told anyone that.
Healer: You told me. You were watching the door.
Tank [sad]: How long have you been doing this by yourself?
You open your mouth to say "I'm fine". What comes out isn't words.
Tank [cry]: Okay. Okay, come here.
Three people put their arms around you. You've healed all of them more times than you can count. You can't remember the last time anyone asked where it hurt.
Mage [soft]: Tell us what you need.
Healer: There's a girl. She's been here three hundred nights. I don't want to kill her. I want to take her home.
Leader [soft]: Then that's the job.
`,
tellYesShort: `
A drawing. An exam. A letter of resignation.
It goes quiet, the way it did before. And, just like before, they put their arms around you.
Leader [soft]: Tell us what you need.
`,

/* ---------- MIDNIGHT: one scene for every loop ---------- */

// these play when you spend three or more looks in one night
lookLate: `
You're still looking when the first bell starts to turn. You forgot there was a clock.
`,
idleFirst: `
@bg stairs
@clock 11:59
There's someone at the top of the stairs, behind the dancers. You get the feeling they've been watching you look at things.
When you look up, they look away.
`,
idle1: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You just stood there tonight. Looking.
Healer: I was trying to see what would happen.
Cinderella [smile]: I did that for a while too.
Cinderella [neutral]: Nothing happens. That's what happens.
`,
idle2: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You wasted it again.
Healer: There's always another one.
She looks at you for a long moment.
Cinderella [sad]: I remember the night I first said that.
`,
idle3: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You didn't even hesitate this time. When the night started over.
Healer: Didn't I?
Cinderella [broken]: You used to flinch.
`,

// if you aren't with her when the clock runs out
tooLate: `
@bg shatter
@clock 12:00
@bell
The bell catches you on the wrong side of the palace.
The dancers stop. Then, all together, they hold out their hands to you.
Cinderella [sad]: You didn't come.
She waited on the stairs all night. You can tell, because there's a space swept clean beside her.
@glass
@hide
Your feet start moving with the others. One, two, three. One, two, three.
`,
tooLateAgain: `
@bg shatter
@clock 12:00
@bell
Cinderella [sad]: I saved you a step.
You're too far away to answer. One, two, three. One, two, three.
`,

late: `
You have all three. You're on the wrong side of the room.
The first bell rings before you reach the stairs.
`,

mid1: `
@bg stairs
@clock 11:59
The dancers part. A girl stands on the stairs, smiling.
Cinderella [smile]: Welcome. You're just in time.
Leader: For what?
Cinderella [neutral]: Oh. You're new.
@bg shatter
@clock 12:00
@bell
The first stroke of midnight. The music stops.
Cinderella [broken]: I'm sorry. This part is always quick.
@glass
@shake
Glass. Shouting. You fall, and she kneels beside you. Her hand is bleeding.
* Reach for her hand => .
* "Don't move. You're hurt." => .
Healer: Your hand... let me see it.
Cinderella [shock]: What are you doing?
Healer: You're bleeding.
Cinderella [shock]: You're dying.
Healer: Then hold still. I don't have long.
The cut closes. She stares at it for a long time.
Cinderella [sad]: Hold this for me. Please.
She closes your fingers around a glass slipper.
`,
mid2: `
@bg stairs
@clock 11:59
Cinderella [shock]: You kept it.
Leader: Boss sighted. Positions.
Healer: Wait. Look at her hand.
Leader: Her what?
The cut you healed is back.
Cinderella [sad]: It always comes back.
Cinderella [soft]: But thank you for noticing it was gone.
Healer: What did you do? Before all this.
Cinderella [neutral]: I cleaned. I scrubbed every stone in that kitchen but one. If a stone is clean, somebody looks under it.
@note stone
Healer: What was under it?
Cinderella [sad]: I used to know that.
@bg shatter
@clock 12:00
@bell
`,
mid3: `
@bg stairs
@clock 11:59
Leader: No talking. We end this.
Cinderella [smile]: Oh, good. It's been a while since anyone was angry.
`,
mid3late: `
@bg shatter
@clock 11:59
By the time you find the others, the Leader is already on the stairs, sword out.
Healer: Wait! Don't!
`,
mid3after: `
@bg shatter
The Leader's sword reaches her, and she comes apart like a dropped glass. There's no blood. She just looks tired.
Cinderella [closed]: That's ninety-two.
Healer: Ninety-two what?
Then she's gone. The room holds its breath. For one second you think it might be over.
@clock 12:00
@bell
@note kill
@note battle
The bell rings anyway.
`,
mid4: `
@bg stairs
@clock 11:59
She sits down beside you. Beside, not above.
Cinderella [neutral]: You didn't tell them this time.
Healer: I did. Then I took it back.
Cinderella [sad]: I stopped telling people too. You told them about me, and about the clock. Did you ever try telling them something about themselves?
@note tell
She holds out her cut hand.
Cinderella [neutral]: Do the thing.
* "It'll just come back." => mid4back
* Heal her without a word => .
You heal her. For once, she watches you instead of the clock.
Healer: Who did this to you?
Cinderella [sad]: Nobody. It was one minute to twelve, and I was happy, and I thought... don't let this night end.
Cinderella [cry]: I've never meant anything so much. And it didn't.
@note wish
Cinderella [soft]: If someone ever handed me my life back, I'd want it in order. My mother first. Then me. Then tonight.
@note order
@bg shatter
@clock 12:00
@bell
`,
mid5: `
@bg stairs
@clock 11:59
She meets you at the bottom step, holding up one hand with the fingers spread.
Cinderella [soft]: Five. I've been counting on my fingers. I've run out of hand.
Healer: You were looking for me.
Cinderella [shock]: I was, wasn't I? I wanted to know if you'd come. I haven't wanted to know anything in so long.
Cinderella [soft]: Nobody's ever remembered me for five whole nights.
Cinderella [neutral]: I think if somebody asked me now, properly, I might listen.
@bg shatter
@clock 12:00
@bell
`,
mid6: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You smell like grass.
Healer: There's a garden.
Cinderella [soft]: There's a tree. I planted it for my mother. I used to sit there until it stopped hurting.
Cinderella [soft]: It never liked people who were in a hurry.
@note tree
Healer: What was she like?
Cinderella [sad]: She did my hair. That's all I've got left. Hands, doing my hair.
@bg shatter
@clock 12:00
@bell
`,
mid7: `
@bg stairs
@clock 11:59
Tank is halfway up the stairs when the music changes. They stop, turn around, and begin to waltz.
Healer: What did you do?
Cinderella [broken]: You always come up with the same face. I wanted to see a different one.
Healer: Tank hates dancing.
Cinderella [neutral]: They'll be back in a minute. They won't even remember.
Healer: They're scared now, though.
Her smile goes out like a candle. The music lets go, and Tank sits down hard on the step.
Cinderella [sad]: ...I'd forgotten that part.
Cinderella [sad]: I'm sorry. Will you tell them I'm sorry?
@bg shatter
@clock 12:00
@bell
`,
mid8: `
@bg stairs
@clock 11:59
Healer: Your Prince keeps asking everyone the same question.
Cinderella [smile]: Whose is this. Whose is this. For the first thirty nights I thought it was romantic.
Cinderella [neutral]: He thinks I'm a princess. He never once asked who I was, and I never once corrected him.
@note prince
Healer: Why not?
Cinderella [sad]: Because then he'd know where I sleep.
@bg shatter
@clock 12:00
@bell
`,
mid4back: `
Cinderella [soft]: I know. Do it anyway.
`,
mid9: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You're counting under your breath.
Healer: It's the waltz. It's been stuck in my head for a week.
Cinderella [smile]: You're counting it wrong. Give me your hands.
She stands on the bottom step and shows you. You step on her foot twice.
Cinderella [closed]: You're terrible at this.
She laughs. It surprises both of you. It isn't the laugh she uses for guests.
@bg shatter
@clock 12:00
@bell
`,
mid10: `
@bg stairs
@clock 11:59
Cinderella [neutral]: Tell me something about outside. Something small.
Healer: Bread, in the morning. You can smell it before you're properly awake.
Cinderella [soft]: I used to be up before the bread.
Healer: You could sleep in.
Cinderella [shock]: ...Could I?
She thinks about that until the bell.
@bg shatter
@clock 12:00
@bell
`,
mid11: `
@bg stairs
@clock 11:59
She lifts one hand, and the waltz stops. The dancers stop. You didn't know she could do that.
Cinderella [closed]: I can only hold it for a minute. I wanted you to hear it.
Healer: Hear what?
Cinderella [closed]: Nothing.
You sit in it together. It's the best thing you've ever heard.
Cinderella [soft]: I've been practising. I didn't have anyone to show.
@bg shatter
@clock 12:00
@bell
`,
mid12: `
@bg stairs
@clock 11:59
She looks past you, at the others.
Cinderella [neutral]: Do they know how tired you are?
Healer: It's easier if they don't.
Cinderella [sad]: That's what I said. Around the fortieth.
@note tell
@bg shatter
@clock 12:00
@bell
`,
mid13: `
@bg stairs
@clock 11:59
Cinderella [neutral]: You didn't laugh at the joke.
Healer: I've heard it thirteen times.
Cinderella [sad]: I used to laugh too. I tried to laugh a little differently every night, so it'd feel like mine.
Cinderella [sad]: Then one night I couldn't be bothered. That was the night I got lost, I think. Not the first one. That one.
@note tell
@bg shatter
@clock 12:00
@bell
`,
mid14: `
@bg stairs
@clock 11:59
You reach for her hand. Nothing happens. No light at all.
Healer: That's... give me a second. I can do this.
Cinderella [sad]: You're shaking.
Healer: I can do this.
She tears a strip off the most beautiful dress in the world and wraps it around your hand instead.
Cinderella [soft]: There. It won't last either. I did it anyway.
@bg shatter
@clock 12:00
@bell
`,
mid15: `
@bg stairs
@clock 11:59
Healer: What if we just stayed?
Cinderella [neutral]: What?
Healer: It's warm. Nobody here ever really dies. I'd never lose anyone again.
She grabs your collar with both hands.
Cinderella [broken]: Don't. Don't you dare. That's how it sounds. That's exactly how it sounds.
Cinderella [cry]: Take it back. Take it back before it hears you.
* "I take it back." => .
* "...I didn't mean it." => .
Cinderella [cry]: Mean it less than that.
@bg shatter
@clock 12:00
@bell
`,
mid16: `
@bg stairs
@clock 11:59
Cinderella [neutral]: I had no one to tell. That's the difference between us.
Cinderella [soft]: You've got three people over there who would believe you if you gave them half a reason.
Healer: They never do.
Cinderella [neutral]: You've told them about me. About the clock. Have you ever told them something about themselves?
@note tell
@bg shatter
@clock 12:00
@bell
`,
mid17: `
@bg stairs
@clock 11:59
She takes your wrist and turns the slipper to the light. Sixteen cracks.
Cinderella [sad]: I shouldn't have given you this.
Healer: You asked me to hold it.
Cinderella [cry]: Drop it. You'll forget. You'll walk in laughing about armour and it'll be over quickly, and it won't hurt.
Healer: And you?
She doesn't answer.
Healer: Then no.
@bg shatter
@clock 12:00
@bell
`,
mid18: `
@bg stairs
@clock 11:59
You're sitting on some stairs. There's a girl. You had something to tell her.
Healer: Sorry. Why did I come here?
Cinderella [cry]: You're a healer. I was bleeding, and you were dying, and you told me to hold still.
Healer: Did it work?
Cinderella [soft]: Every time.
@bg shatter
@clock 12:00
@bell
`,
mid19: `
@bg stairs
@clock 11:59
Cinderella [neutral]: There's a space next to the crying one. In the third row. I noticed it tonight.
Healer: That's mine, isn't it?
Cinderella [cry]: One more. You've got one more. Please don't be polite about it.
@bg shatter
@clock 12:00
@bell
`,

/* ---------- NEAR ENDINGS ---------- */

nearFirst: `
@bg stairs
@clock 11:59
You hold them out. The ribbon, the letter, the slipper.
Cinderella [shock]: Where did you... how long did it take you?
Healer: We only just got here.
Cinderella [neutral]: One night?
Her smile disappears.
Cinderella [broken]: One. No. That's too fast.
Cinderella [broken]: You don't know which step I fall on. You've never heard me at midnight. You don't know me at all.
Cinderella [sad]: You're just another dream.
@bg shatter
@clock 12:00
@bell
@glass
Glass, and then the floor. Your hand is already reaching for hers. She's bleeding.
Cinderella [shock]: ...Dreams don't do that.
She presses her own slipper into your palm.
Cinderella [cry]: If you're real, come back.
@note rush
`,
nearEarly: `
@bg stairs
@clock 11:59
But tonight, your hands aren't empty. The ribbon, the letter, the slipper.
Cinderella [shock]: You found them. All of them.
She reaches out. Her fingers stop just short.
Cinderella [sad]: {words}. You've been here {words} nights. I've been here three hundred.
Cinderella [broken]: What if I wake up and you were only being kind?
She steps back up the stairs.
Cinderella [cry]: Just one more minute.
@note rush
@bg shatter
@clock 12:00
@bell
`,
nearAlmost: `
@bg stairs
@clock 11:59
You hold out all three. She doesn't step back this time.
Cinderella [soft]: You're still here.
Healer: I'm still here.
Cinderella [cry]: I nearly believe you. Isn't that awful? I'm so close.
Cinderella [cry]: Come back. Please. Just a little longer.
@note rush
@bg shatter
@clock 12:00
@bell
`,
nearAlone: `
@bg stairs
@clock 11:59
You hold out all three. Her hand comes up to meet yours.
Leader: Healer, get DOWN!
@shake
@glass
The Leader's blade comes between you. Of course it does. All they see is a monster reaching for their friend.
Cinderella [sad]: They don't know. You never told them.
Healer: I was trying to protect them.
Cinderella [cry]: You're doing it alone. You're doing it exactly like me.
@note alone
@bg shatter
@clock 12:00
@bell
`,
nearOrder: `
She looks at it, and nothing behind her eyes moves.
Cinderella [neutral]: I don't know what this belongs to. There's nothing for it to go next to.
Cinderella [broken]: You're doing it backwards. You're just like the others.
She runs for the doors, sees the dark behind them, and stops with her hand on the frame.
Cinderella [cry]: Just one more minute.
@bg shatter
@clock 12:00
@bell
`,
nearWords: `
Something closes in her face.
Cinderella [sad]: No. You nearly had it.
She lets go of your hand on the third step. You feel every finger.
Cinderella [cry]: Just one more minute.
@bg shatter
@clock 12:00
@bell
`,
nearBattle: `
@glass
@shake
One of you falls, and then another. She's screaming at the glass to stop, and it won't, because she once asked it not to let anything end.
@clock 12:00
@bell
`,

/* ---------- THE LAST NIGHT ---------- */

fin1: `
@bg stairs
@clock 11:59
You climb the stairs. This time, there are four of you.
Cinderella [shock]: You told them.
Tank [soft]: Hi. We've heard a lot about you.
Cinderella looks at the ribbon, the letter, the slipper. She starts to smile. Then the chandeliers begin to shake.
Cinderella [broken]: It knows. It knows I'm thinking about leaving. It won't let me.
Leader: Nobody touches the girl. Everything else is fair game.
`,
finAsh: `
@bg ash
@outfit rags
The gown catches, like paper. It burns without smoke. Underneath is a patched grey dress and a girl with soot on her elbows.
Cinderella [shock]: Don't look. Please don't look at me.
Healer: I've been looking at you for {n} nights.
Cinderella [broken]: I don't remember what's out there. In here I at least know what happens. Let me stay. Let me STAY.
You hold out your hands. What do you give her first?
`,
giveRibbon: `
@outfit ribbon
You tie the ribbon into her hair. Your hands aren't very good at it.
Cinderella [cry]: She pulled too tight. She always pulled too tight, and said sorry, and kissed the top of my head.
Cinderella [cry]: I had a mother.
@chime
What next?
`,
giveLetter: `
You don't read the letter out loud. You only say the first word.
Her name. Her real one.
She goes completely still, the way you do when someone calls you from another room.
Cinderella [cry]: ...Yes?
Cinderella [cry]: Yes. That's me. I'm here.
@chime
There's only one thing left.
`,
giveSlipper: `
You set the slipper on the step in front of her. She doesn't put it on.
Cinderella [sad]: I was so happy. That's the worst part. It was the best night of my life, and I was so scared of the morning that I broke it.
Cinderella [broken]: I did this. I did this to all of them. I asked for it.
* "It wasn't you. Something did this to you." => =bad
* "You wanted one happy night. That isn't a crime." => =good
* "There's no time for this. We have to go." => =bad
`,
finWish: `
She laughs, or sobs. It's hard to tell.
Cinderella [cry]: One happy night.
Healer: You were allowed to want it.
@clock 11:59
The doors at the top of the stairs are open. There's nothing behind them but dark.
Cinderella [sad]: Tell me what to say. Tell me how to end it.
* "Wish for the night to end. Quickly." => =bad
* "I can't say it for you. What do you want?" => =good
* "Don't wish for anything. Just run." => =bad
`,
finStrokes: `
She's quiet for so long that you hear all of them breathing.
Cinderella [cry]: I want to see tomorrow.
Cinderella [soft]: Even if it's ashes.
@bg stairs
@clock 12:00
@bell
One. The dancers turn towards the stairs.
@bell
Two. Tank steps in front of you. Of course.
@bell
Three. Mage takes the music apart, note by note.
@bell
Four. The Leader doesn't look at the door. Not once.
@bell
Five. Her hand finds yours.
@bell
Six. It's bleeding again. You heal it anyway.
@bell
Seven. The chandeliers go out.
@bell
Eight. Someone in the third row stops dancing.
@bell
Nine. Then someone else.
@bell
Ten. The slipper in your pocket is burning hot.
@bell
Eleven. She doesn't let go.
@bell
Twelve.
@bg black
@hide
Silence. Everyone waits for the ticking to start again.
...
`,
finOne: `
@clock 1:00
@bell
Healer: ...That was one.
@bg stairs
Cinderella [shock]: No. One is where I wake up. One is the ashes, and the cold floor, and somebody shouting for breakfast.
Healer: Look around. You're still here.
She looks at the clock. For the first time in three hundred nights, the hand keeps moving.
Cinderella [cry]: What comes after one?
@clock 2:00
Healer: Two.
Cinderella [soft]: Two. I'd forgotten.
Around the ballroom, people are looking at their own hands. The crying dancer isn't smiling any more. They're just crying, properly, and someone is holding them.
They leave one by one, through the open doors.
`,
finDawn: `
@bg dawn
@clock 6:12
You sit on the palace steps, the five of you. The sky is turning a colour none of you has a word for.
Cinderella [soft]: It's morning. I'd forgotten what that looked like.
Tank [smile]: You should've worn...
Tank looks at the grey dress, the bare feet, the ribbon tied badly in her hair.
Tank [soft]: Nah. You look great.
You laugh. It's the first time in {n} nights that you didn't know the joke was coming.
Cinderella [neutral]: {total}.
Healer: What?
Cinderella [soft]: That's how many midnights it took. The last {words} were yours.
The light has reached her feet. You can see the steps through them.
Healer: Wait. Your hand. Let me...
She holds it out. There's no cut. There's nothing left to heal.
Cinderella [closed]: Thank you for coming back.
@hide
@chime
She fades slowly, smiling, facing the sun. The palace goes with her, from the top down, until it's only the four of you in a field.
There's one glass slipper in the grass. It doesn't have a single crack.
Tank [soft]: Come on. Let's go home.
You pick it up. It's cold.
Much colder than it should be. There's frost on the heel.
`,

/* ---------- THE BAD ENDING ---------- */

badEnd: `
@bg stairs
@clock 11:59
The slipper has no room left for another crack.
Cinderella [cry]: I'm sorry. You were so close. You were the closest anyone ever got.
Healer: Your hand. Let me see it.
Cinderella [cry]: Hold still. I don't have long either.
@bg shatter
@clock 12:00
@bell
@glass
@shake
It breaks in your palm, without any noise at all.
@bg black
@hide
A clock ticks.
@bg ballroom
Gold light. A waltz. One, two, three. One, two, three.
Your feet know what to do. You're in the third row, next to the one who cries. You feel like you were holding something.
The doors open. Four people walk in. One of them is laughing about armour.
On the stairs, a girl turns around and smiles.
Cinderella [broken]: Have you come to save me too?
`
};

/* ---------- THE BATTLE ----------
   Each threat is what you see. "answer" is who should deal with it. */
const BATTLE = {
  threats: [
    { text: "The broken glass lifts off the floor and turns, point first, towards you.", answer: "tank",
      win: "Tank slams the shield down. It sounds like hail on a roof." },
    { text: "The waltz swells. Your feet start to move without asking you.", answer: "mage",
      win: "Mage snaps their fingers, and every violin in the room loses its place." },
    { text: "The dancers stop, turn their heads together, and start to close in.", answer: "leader",
      win: "Leader: \"With me! Push them back, don't hurt them!\" The line holds." },
    { text: "She's gripping the banister so hard that the glass has cut her palm open.", answer: "healer",
      win: "You run straight through the middle of it and take her hand. The light holds." }
  ],
  actions: [
    { id: "tank",   label: "Tank, shield us!" },
    { id: "mage",   label: "Mage, kill the music!" },
    { id: "leader", label: "Leader, hold the line!" },
    { id: "healer", label: "Heal her" }
  ],
  miss: "Wrong call. It gets through, and somebody cries out."
};

const ENDINGS = {
  late: { name: "One More Dance", kind: "Bad ending", line: "The night ran out before you reached her." },
  bad:  { name: "One More Dance", kind: "Bad ending",  line: "The slipper shattered. There's always room for one more dancer." },
  near: { name: "Just One More Minute", kind: "Near ending", line: "She was almost at the door." },
  good: { name: "Tomorrow", kind: "Good ending", line: "The clock struck one, and kept going." }
};
