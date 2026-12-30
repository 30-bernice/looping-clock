// Edit the story here. Each scene is a list of steps.
// ["Speaker", "line"]  speaker "" = narration
// {bg, clock, loop}    change background, clock or loop number
// {choice:[["label","scene"]]}   {go:"scene"}   {end:"text"}
const STORY = {
  start: [
    {bg:"black", clock:"11:58", loop:1},
    ["", "A clock ticks."],
    ["Healer", "S-class, and it's a party? I should've worn something nicer."],
    ["Tank", "You should've worn armour."],
    {bg:"ballroom"},
    ["", "Gold light. A waltz. Hundreds of dancers, and none of them look over."],
    ["Mage", "No monsters or traps. I don't like it."],
    ["Leader", "Stay close. Find the boss."],
    {bg:"stairs"},
    ["", "The dancers part. A girl stands on the stairs, smiling."],
    ["Cinderella", "Welcome. You're just in time."],
    ["Leader", "For what?"],
    ["Cinderella", "Oh. You're new."],
    ["", "One dancer is crying, but still smiling."],
    ["Healer", "Leader, that dancer has a guild badge."],
    {bg:"shatter", clock:"12:00"},
    ["", "The first stroke of midnight. The music stops."],
    ["Cinderella", "I'm sorry. This part is always quick."],
    ["", "Glass. Screams. You fall, and she kneels beside you. Her hand is bleeding."],
    {choice:[["Reach for her hand","heal"],["\"Don't move. You're hurt.\"","heal"]]}
  ],
  heal: [
    ["Healer", "Your hand... let me see it."],
    ["Cinderella", "What are you doing?"],
    ["Healer", "You're bleeding."],
    ["Cinderella", "You're dying."],
    ["Healer", "Then hold still. I don't have long."],
    ["", "The cut closes. She stares at it for a long time."],
    ["Cinderella", "Hold this for me. Please."],
    ["", "She closes your fingers around a glass slipper. The twelfth stroke."],
    {go:"loop2"}
  ],
  loop2: [
    {bg:"black", clock:"11:58", loop:2},
    ["", "A clock ticks."],
    ["Healer", "S-class, and it's a party? I should've worn something nicer."],
    ["Tank", "You should've worn armour."],
    ["", "There is a glass slipper in your hand. It has one crack."],
    ["Healer", "...You already said that."],
    {choice:[["Warn everyone","warn"],["Say nothing and watch","watch"]]}
  ],
  warn: [
    ["Healer", "Listen to me. At twelve, the glass breaks. We all die."],
    ["Leader", "A premonition?"],
    ["Healer", "A memory."],
    {go:"stairs2"}
  ],
  watch: [
    ["", "The dancers turn on the same beat. The same one is crying."],
    ["Healer", "We've been here. We died here."],
    ["Mage", "That isn't funny."],
    {go:"stairs2"}
  ],
  stairs2: [
    {bg:"stairs"},
    ["Cinderella", "You kept it."],
    ["Leader", "Boss sighted. Positions."],
    ["Healer", "Wait. Her hand."],
    ["", "The cut you healed is back."],
    ["Cinderella", "It always comes back. But thank you for noticing it was gone."],
    {bg:"black", clock:"11:58", loop:8},
    ["", "Six more midnights. Six more times you explain. The slipper has seven cracks."],
    {go:"loop8"}
  ],
  loop8: [
    ["Tank", "You should've worn armour."],
    {choice:[["Say it with them","together"],["Try telling them again","tell"]]}
  ],
  together: [
    ["Healer", "...worn armour."],
    ["Tank", "How did you do that?"],
    {go:"tell"}
  ],
  tell: [
    ["Healer", "Listen. We've done this before. Mage, you're about to say it's an illusion."],
    ["Mage", "...Lucky guess."],
    ["Leader", "If it's true, the boss is doing it. We kill her and it stops."],
    ["Healer", "You tried. Loop three. It doesn't."],
    ["Leader", "Then we try harder."],
    ["Tank", "Hey. Whatever this is, I'll stand in front of you. Okay?"],
    ["Healer", "You did. Every time."],
    ["Healer", "...Never mind. Bad dream."],
    ["Tank", "You sure?"],
    ["Healer", "I should've worn armour."],
    {bg:"stairs", clock:"11:59"},
    ["", "Later. The stairs. She sits down beside you."],
    ["Cinderella", "You didn't tell them this time."],
    ["Healer", "I did. Then I took it back."],
    ["Cinderella", "I stopped telling people too."],
    ["Healer", "When?"],
    ["Cinderella", "I don't remember."],
    ["", "She holds out her cut hand."],
    ["Cinderella", "Do the thing."],
    {choice:[["\"It'll just come back.\"","back"],["Heal her without a word","anyway"]]}
  ],
  back: [
    ["Healer", "It'll just come back."],
    ["Cinderella", "I know. Do it anyway."],
    {go:"anyway"}
  ],
  anyway: [
    ["", "You heal her. For once, she watches you instead of the clock."],
    {end:"To be continued..."}
  ]
};
