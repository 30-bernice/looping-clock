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
  stone:   "Kitchen: she scrubbed every stone except the one she hid things under.",
  tree:    "Garden: the tree by her mother's grave doesn't like people in a hurry.",
  prince:  "Ballroom: the Prince thinks she's a princess. He never asked who she really was.",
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
Leader: We have an hour. Look around, stay in earshot, and find the boss.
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
You killed her last night. It's eleven o'clock, and the waltz is playing.
Healer: Can we just... look around? No fighting. Please.
Leader: You sound like you've already lost.
@bg ballroom
`,
intro5: `
@bg black
A clock ticks. Four cracks.
Healer: S-class, and it's a party.
Tank [smile]: You should've worn armour.
It's easier if you give them their lines.
@bg ballroom
`,
intro6: `
@bg black
A clock ticks. Five cracks.
Tank [smile]: You should've worn armour.
Mage: You didn't jump when the doors slammed.
Healer: They slam every time.
Mage: They slammed once.
@bg ballroom
`,
intro7: `
@bg black
A clock ticks. Six cracks.
Tank [smile]: You should've worn armour.
You catch yourself mouthing it along with them.
Leader: The clock says eleven...
Healer: We have an hour. Look around. I know.
@bg ballroom
`,
intro8: `
@bg black
A clock ticks. Seven cracks.
Tank [smile]: You should've worn armour.
Healer: ...worn armour. Listen. We've done this before.
Leader: Are you feeling all right?
Healer: Mage, you're about to say it's an illusion.
Mage [shock]: ...Lucky guess.
Leader: If it's true, the boss is doing it. We kill her and it stops.
Healer: You tried. Loop three. It doesn't.
Leader: Then we try harder.
Tank [soft]: Hey. Whatever this is, I'll stand in front of you. Okay?
Healer: You did. Every time.
Healer: ...Never mind. Bad dream.
Tank: You sure?
Healer: I should've worn armour.
@bg ballroom
`,
intro9: `
@bg black
A clock ticks. Eight cracks.
Tank [smile]: You should've worn armour.
You laugh in the right place. It's not hard. You know where it goes.
@bg ballroom
`,
intro10: `
@bg black
A clock ticks. Nine cracks.
Healer: S-class, and it's a party.
Tank [smile]: You should've worn armour.
Tank: ...You okay? You said that like you were reading it.
Healer: I'm fine. Let's go.
@bg ballroom
`,
intro11: `
@bg black
A clock ticks. Ten cracks.
Tank [smile]: You should've worn armour.
The crying dancer passes you, right on time. You nod to them. It feels rude not to.
@bg ballroom
`,
intro12: `
@bg black
A clock ticks. Eleven cracks.
Tank [smile]: You should've worn armour.
@bg ballroom
Something is different.
It takes you a moment to find it. She isn't at the top of the stairs. She's at the bottom, looking for you.
`,
intro13: `
@bg black
A clock ticks. Twelve cracks.
Tank [smile]: You should've worn armour.
You forget to laugh.
Tank [sad]: Tough crowd.
@bg ballroom
`,
intro14: `
@bg black
A clock ticks. Thirteen cracks.
Tank [smile]: You should've worn armour.
Healer: Can we skip this part?
Tank [sad]: ...Which part?
@bg ballroom
`,
intro15: `
@bg black
A clock ticks. Fourteen cracks.
Mage: Why are you already holding out your hand?
You were about to catch the book. The one Mage always drops here.
@shake
Mage drops the book. You catch it.
Mage [shock]: ...
@bg ballroom
`,
intro16: `
@bg black
A clock ticks. Fifteen cracks.
Tank [smile]: You should've worn...
Healer: Armour. Yes. I know. Everyone knows.
Nobody says anything for a while.
@bg ballroom
`,
intro17: `
@bg black
A clock ticks. Sixteen cracks.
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
The floor shines. She must have scrubbed it on her knees, every day, for years.
A girl with no room and no lock. You wonder where she kept anything that mattered.
You could lift one of the hearthstones, if you knew which. The fire doesn't look friendly.
`,
kitchenLook2: `
You look longer than you need to.
There are scratches inside the hearth, low down, where you'd only see them lying on the floor. Tally marks, in neat groups of five.
You count to ninety. After that they stop being neat.
`,
kitchenLook3: `
You find the end of the tally. The last mark is fresh. There's still dust falling from it.
You don't remember kneeling down.
There's grit under your fingernails.
`,
kitchenLook4: `
Shining floor. One folded blanket. The tally hasn't changed. You check it twice, to be sure.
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
`,
gardenLook2: `
There are birds in the hazel tree. A whole row of them, perfectly still.
You wave a hand. Nothing. You take a step to the left.
Every one of them is still facing you.
`,
gardenLook3: `
You look at the worn patch in front of the grave again. Two dents in the grass, where she used to kneel.
There are four now.
You measure the new ones against your own knees, and then wish you hadn't.
`,
gardenLook4: `
The grave, the tree, the birds. You've stopped expecting them to blink.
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
`,
ballLook2: `
You watch one couple go all the way round the room. When they pass you, the dancer's lips are moving.
You wait for them to come round again. It's the same two words.
Don't watch.
`,
ballLook3: `
There's a gap in the third row. The dancers turn around it carefully, as if someone's already standing there.
It's about your height.
You look down. Your foot is keeping time.
`,
ballLook4: `
One, two, three. One, two, three. You catch your foot doing it again.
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
You're still looking when the light changes. You forgot there was a clock.
`,
idleFirst: `
@bg stairs
@clock 11:59
There's someone at the top of the stairs, behind the dancers. You get the feeling they've been there a while.
They're standing exactly the way you were standing. Same tilt of the head. Same hands.
Then they notice you've noticed, and stop.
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
@bg shatter
@clock 12:00
@bell
She closes her eyes before the glass does.
`,
mid3: `
@bg stairs
@clock 11:59
Leader: No talking. We end this.
Cinderella [smile]: Oh, good. It's been a while since anyone was angry.
`,
mid3after: `
@bg shatter
The Leader's sword finds her. She looks down at it, politely.
Cinderella [closed]: That's ninety-two.
Healer: Ninety-two what?
She falls. The room holds its breath. For one second you think it might be over.
@clock 12:00
@bell
@note kill
@note battle
The bell rings anyway.
`,
mid4: `
@bg stairs
@clock 11:59
You sit down on the step below her. Nobody's ever done that, by the look on her face.
Healer: What did you do? Before all this.
Cinderella [neutral]: I cleaned.
Cinderella [smile]: I scrubbed every stone in that kitchen but one. If a stone is clean, somebody looks under it.
Healer: What was under it?
@note stone
Cinderella [sad]: I don't... I used to know that.
@bg shatter
@clock 12:00
@bell
`,
mid5: `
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
mid6: `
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
mid7: `
@bg stairs
@clock 11:59
@glass
@shake
Tank goes down before you've reached the first step.
Cinderella [broken]: There. That's new.
Healer: Why did you do that?
Cinderella [broken]: You always come up the stairs with the same face. I wanted to see another one.
You're on your knees, hands glowing, and it's not working, and she's watching you the way people watch snow.
Healer: They have someone waiting at home.
Cinderella [shock]: They'll be back in a minute.
Healer: It still hurt them.
Her smile goes out like a candle.
Cinderella [sad]: ...I'd forgotten that part.
@bg shatter
@clock 12:00
@bell
`,
mid8: `
@bg stairs
@clock 11:59
She sits down beside you. Beside, not above.
Cinderella [neutral]: You didn't tell them this time.
Healer: I did. Then I took it back.
Cinderella [sad]: I stopped telling people too.
Healer: When?
Cinderella [neutral]: I don't remember.
She holds out her cut hand.
Cinderella [neutral]: Do the thing.
* "It'll just come back." => mid8back
* Heal her without a word => .
You heal her. For once, she watches you instead of the clock.
@bg shatter
@clock 12:00
@bell
`,
mid8back: `
Cinderella [soft]: I know. Do it anyway.
`,
mid9: `
@bg stairs
@clock 11:59
Healer: Who did this to you?
Cinderella [smile]: Everyone asks that. They want a witch. They bring such nice swords.
Cinderella [sad]: It was one minute to twelve. I was happy. I thought about the kitchen, and the cold floor, and I thought...
Cinderella [cry]: Don't let this night end.
Cinderella [cry]: I didn't say it to anyone. I just meant it. I've never meant anything so much.
@note wish
Cinderella [broken]: And it didn't. Nobody did this to me. I asked.
@bg shatter
@clock 12:00
@bell
`,
mid10: `
@bg stairs
@clock 11:59
Cinderella [neutral]: Do you know what they all bring me? The slipper. They run up and wave it at me like I'm a door.
Healer: What should they bring?
Cinderella [neutral]: If someone handed me my life back, I'd want it in order. My mother first. Then me. Then tonight.
Cinderella [soft]: You can't start a story at the ball.
@note order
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
Cinderella [soft]: That's eleven nights you've stayed. Nobody's ever stayed for twelve.
@bg shatter
@clock 12:00
@bell
`,
mid12: `
@bg stairs
@clock 11:59
She meets you at the bottom step.
Cinderella [soft]: Twelve. I counted.
Healer: You were looking for me.
Cinderella [shock]: I was, wasn't I? I wanted to know if you'd come. I haven't wanted to know anything in so long.
She looks past you, at the others.
Cinderella [neutral]: Do they know? How tired you are?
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
  bad:  { name: "One More Dance", kind: "Bad ending",  line: "The slipper shattered. There's always room for one more dancer." },
  near: { name: "Just One More Minute", kind: "Near ending", line: "She was almost at the door." },
  good: { name: "Tomorrow", kind: "Good ending", line: "The clock struck one, and kept going." }
};
