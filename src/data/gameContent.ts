import type { ChaosCard, GameMode, PromptCard, ReplyCard } from "../types";

export const gameModes: GameMode[] = [
  {
    id: "after-dark-fill",
    name: "After Dark Fill",
    blurb: "Pick a blank post. Everyone else fills one or two blanks.",
    promptLabel: "Blank Post",
    responseKind: "reply"
  }
];

const partyPlaces = ["pregame", "party", "kickback", "rooftop", "afterparty"];
const roommatePlaces = ["dorm room", "kitchen", "bathroom", "hallway", "laundry room"];
const dateMoments = ["date", "car ride", "coffee run", "walk home", "movie night"];
const foodMoments = ["brunch", "cafeteria", "fridge", "snack drawer", "takeout bag"];
const socialMoments = ["group chat", "aux", "Instagram story", "camera roll", "notes app"];
const chaosMoments = ["family dinner", "sleepover", "Uber", "class", "library"];
const phaseWords = ["phase", "era", "moment", "spiral", "breakdown"];
const reactions = ["smile", "excuse", "plan", "energy", "story"];
const promptTemplates = [
  "I got kicked out of the {place} because I brought ____ and ____.",
  "When I walked into the {place}, I saw ____ and ____ on the table.",
  "I knew the {moment} was over when they pulled out ____ and ____.",
  "I lost the {social} after I sent ____ and ____.",
  "I should never be trusted with ____ and ____ at the same time.",
  "I got kicked out of the {place} because I brought ____.",
  "When I walked into the {place}, I immediately smelled ____.",
  "I knew the {moment} was over when they said ____.",
  "I lost the {social} after I posted ____.",
  "I should never be trusted with just ____.",
  "I think my {place} currently smells like ____ and ____.",
  "I became the problem when I mixed ____ and ____.",
  "I knew the night was cursed when somebody yelled ____ and ____.",
  "I would absolutely skip class for ____ and ____.",
  "When I checked my {social}, it was just ____ and ____.",
  "I think my {place} currently smells like ____.",
  "I became the problem when I brought up ____.",
  "I knew the night was cursed when somebody yelled ____.",
  "I would absolutely skip class for ____.",
  "When I checked my {social}, it was just ____.",
  "I looked hot until I stepped in ____ and ____.",
  "I got ghosted right after I admitted I love ____ and ____.",
  "I think my biggest red flag is defending ____ and ____.",
  "When I opened the {food}, all I found was ____ and ____.",
  "I should not have posted after drinking ____ and ____.",
  "I looked hot until I stepped in ____.",
  "I got ghosted right after I admitted I love ____.",
  "I think my biggest red flag is defending ____.",
  "When I opened the {food}, all I found was ____.",
  "I should not have posted after drinking ____.",
  "I knew {food} was ruined when somebody ordered ____ and ____.",
  "I folded instantly when they brought up ____ and ____.",
  "I think my fake apology needs less ____ and more ____.",
  "When I got to the {place}, the playlist was just ____ and ____.",
  "I would block someone for bringing up ____ and ____ on a first date.",
  "I knew {food} was ruined when somebody ordered ____.",
  "I folded instantly when they brought up ____.",
  "I think my fake apology needs more ____.",
  "When I got to the {place}, the playlist was just ____.",
  "I would block someone for bringing up ____ on a first date.",
  "I made the room go silent when I said I miss ____ and ____.",
  "I need a refund after that ____ and ____ experience.",
  "When I tried to flirt, I somehow mentioned ____ and ____.",
  "I accidentally started drama by comparing them to ____ and ____.",
  "I think my weekend plans are just ____ and ____.",
  "I made the room go silent when I said I miss ____.",
  "I need a refund after that ____ experience.",
  "When I tried to flirt, I somehow mentioned ____.",
  "I accidentally started drama by comparing them to ____.",
  "I think my weekend plans are just ____.",
  "When I opened my backpack, it was full of ____ and ____.",
  "I got in trouble for putting ____ and ____ on the aux.",
  "I knew the apartment was bad when I saw ____ and ____ in the sink.",
  "I think the worst thing to hear in a bathroom is ____ and ____.",
  "When I lost my aura, it was because of ____ and ____.",
  "When I opened my backpack, it was full of ____.",
  "I got in trouble for putting ____ on the aux.",
  "I knew the apartment was bad when I saw ____ in the sink.",
  "I think the worst thing to hear in a bathroom is ____.",
  "When I lost my aura, it was because of ____.",
  "I would fail a class called Intro to ____ and ____.",
  "When I tried to act chill, I gave off ____ and ____ instead.",
  "I think my lock screen has too much ____ and not enough ____.",
  "I ruined family dinner by mentioning ____ and ____.",
  "When I saw the {food} menu, it was somehow ____ and ____ again.",
  "I would fail a class called Intro to ____.",
  "When I tried to act chill, I gave off ____ instead.",
  "I think my lock screen has too much ____.",
  "I ruined family dinner by mentioning ____.",
  "When I saw the {food} menu, it was somehow ____ again.",
  "I think my dating life is just ____ and ____ in a trench coat.",
  "I should be banned from buying ____ and ____ after midnight.",
  "When I got caught lying, I blamed ____ and ____.",
  "I think the {place} theme was basically ____ and ____.",
  "When I tried to fix the vibe, I accidentally added ____ and ____.",
  "I think my dating life is just ____ in a trench coat.",
  "I should be banned from buying ____ after midnight.",
  "When I got caught lying, I blamed ____.",
  "I think the {place} theme was basically ____.",
  "When I tried to fix the vibe, I accidentally added ____.",
  "I got kicked out of the Uber for talking about ____ and ____.",
  "I think my notes app is 90% ____ and 10% ____.",
  "When I knew the sleepover was getting weird, someone suggested ____ and ____.",
  "I think my ex texts like ____ and ____.",
  "When I checked under my bed, I found ____ and ____.",
  "I got kicked out of the Uber for talking about ____.",
  "I think my notes app is 90% ____.",
  "When I knew the sleepover was getting weird, someone suggested ____.",
  "I think my ex texts like ____.",
  "When I checked under my bed, I found ____.",
  "I should not have mixed ____ and ____ before noon.",
  "I knew the selfie was bad when it captured ____ and ____.",
  "I think the weirdest thing in my room is ____ and ____.",
  "When I got too comfortable, I started talking about ____ and ____.",
  "I accidentally manifested ____ and then ____.",
  "I told myself tonight would be chill, then ____ showed up.",
  "When I said I was staying in, somehow ____ happened.",
  "I knew the {place} was doomed the second I heard ____.",
  "I posted one selfie and now people think I love ____.",
  "When I tried to be mysterious, I accidentally said ____.",
  "I think my entire personality this week is just ____.",
  "When I opened the door, there was ____ in my hallway.",
  "I should have left the second somebody mentioned ____.",
  "I thought it was a joke until they brought ____.",
  "I knew I overshared when I somehow explained ____.",
  "When I blacked out for one second, I apparently agreed to ____.",
  "I don’t need closure, I need someone to explain ____.",
  "I think the weirdest thing to whisper in public is ____.",
  "When I said I was five minutes away, I was actually ____.",
  "I knew the fit was bad when it started giving ____.",
  "I should never have let my friends hype up ____.",
  "When I checked the bathroom mirror, I looked like ____.",
  "I thought I was flirting, but I was really just saying ____.",
  "When I tried to save money, I somehow bought ____.",
  "I knew the {moment} was cursed when the waiter said ____.",
  "I can’t defend myself after the whole ____ situation.",
  "When I opened my mouth, only ____ came out.",
  "I think my worst habit is acting brave around ____.",
  "When I got home, my room looked like ____.",
  "I would rather admit everything than explain ____.",
  "When I tried to cook, it turned into ____.",
  "I knew I needed sleep when I almost texted ____.",
  "I made the vibe worse by suggesting ____.",
  "When I saw my bank account, I blamed ____.",
  "I thought the dress code was casual, but everyone wore ____.",
  "When I tried to lie smoothly, I brought up ____ for no reason.",
  "I think my biggest enemy right now is ____ with shoes.",
  "When I heard a knock at the door, I hid ____.",
  "I should be embarrassed, but honestly I’m still defending ____.",
  "When I re-read my texts, I sounded like ____.",
  "I knew the hangout was fake classy when they served ____.",
  "I didn’t mean to start drama, I just mentioned ____ near ____.",
  "When I lost the argument, I pivoted straight to ____.",
  "I would absolutely fold if someone surprised me with ____.",
  "When I tried to clean my room, I found ____ under ____.",
  "I think the worst thing to say in an Uber is ____.",
  "I got humbled by ____ in front of ____.",
  "When I was supposed to act normal, I brought up ____ instead.",
  "I knew the party was unserious when someone wore ____ with ____.",
  "I should not have trusted anyone holding ____.",
  "When I sat down, I landed on ____.",
  "I think my personal brand is just ____ but louder.",
  "When I looked in the fridge, even ____ was judging me.",
  "I knew brunch was fake fancy when they put ____ on ____."
] as const;

function pickValues(index: number) {
  return {
    place: partyPlaces[index % partyPlaces.length],
    moment: dateMoments[index % dateMoments.length],
    social: socialMoments[index % socialMoments.length],
    food: foodMoments[index % foodMoments.length]
  };
}

const generatedPromptTexts = Array.from({ length: 250 }, (_, index) => {
  const template = promptTemplates[index % promptTemplates.length];
  const values = pickValues(index);
  return template
    .replace("{place}", values.place)
    .replace("{moment}", values.moment)
    .replace("{social}", values.social)
    .replace("{food}", values.food)
    .replace("{phase}", phaseWords[index % phaseWords.length])
    .replace("{reaction}", reactions[index % reactions.length]);
});

export const tweetPrompts: PromptCard[] = generatedPromptTexts.map((text, index) => ({
  id: `tweet-${index + 1}`,
  text
}));

export const replyCards: ReplyCard[] = [
  "feral raccoon",
  "wet crocs",
  "mystery ranch",
  "sad glitter",
  "expired lipgloss",
  "fake moan",
  "mall goth",
  "busted speaker",
  "extra pickles",
  "toxic slime",
  "bad wifi",
  "crying selfie",
  "chaos gremlin",
  "fake lashes",
  "gas station",
  "club penguin",
  "beige flags",
  "room temp",
  "emo snake",
  "hot yogurt",
  "mint vape",
  "flop era",
  "soft launch",
  "blue gatorade",
  "angry ghost",
  "weird uncle",
  "tiny hammer",
  "fan account",
  "musty hoodie",
  "graveyard shift",
  "brat summer",
  "slow internet",
  "chicken energy",
  "chaos mode",
  "duck boots",
  "bad bangs",
  "thirst trap",
  "loud chewing",
  "ghost pepper",
  "fake tan",
  "sneaky link",
  "mall pretzel",
  "cringe edit",
  "sad hamster",
  "evil laugh",
  "glitch core",
  "fake ID",
  "cold fries",
  "greasy phone",
  "stolen cone",
  "goofy scream",
  "pookie bear",
  "wifi demons",
  "messy bun",
  "broccoli haircut",
  "cracked hydroflask",
  "late fee",
  "dirty mirror",
  "bitter barista",
  "shady cousin",
  "drunk voice",
  "sour gummy",
  "weird sneeze",
  "tiny jorts",
  "mall perfume",
  "party goblin",
  "milk crate",
  "sad baddie",
  "crusty charger",
  "feral duck",
  "uncanny laugh",
  "lore dump",
  "glazed donut",
  "weird rizz",
  "cursed playlist",
  "baby mullet",
  "fake cough",
  "corny text",
  "panic tweet",
  "dorm goblin"
].map((text, index) => ({ id: `reply-${index + 1}`, text }));

export const communityNotesCards: ReplyCard[] = replyCards;

export const chaosCards: ChaosCard[] = [
  {
    id: "chaos-1",
    title: "Double Likes",
    effect: "double-points",
    description: "This round is loud. Winner gets extra points."
  },
  {
    id: "chaos-2",
    title: "Messy Thread",
    effect: "spotlight",
    description: "Go bigger. The room wants the dumbest answer possible."
  },
  {
    id: "chaos-3",
    title: "Pile On",
    effect: "pile-on",
    description: "Everybody is extra petty this round."
  },
  {
    id: "chaos-4",
    title: "Clip Farming",
    effect: "spotlight",
    description: "This one is for the replay. Swing hard."
  },
  {
    id: "chaos-5",
    title: "Ratio Tax",
    effect: "penalty",
    description: "Last place loses extra aura."
  }
];

export const playerTitles = [
  "Most Cooked",
  "Certified Menace",
  "Funniest Fill",
  "Ratio Survivor",
  "Main Character"
];
