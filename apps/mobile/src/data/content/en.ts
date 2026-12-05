import type { Content } from './types';

// Quotes are free translations made for the app. Check the original work before citing.
export const en: Content = {
  "help": [
    {
      "id": "cup",
      "title": "The cup",
      "body": [
        "Pick a brewer on Home and tap Start, or flip the phone face down.",
        "The cup fills while you stay away. It counts by the clock, so it stays right with the screen off.",
        "Picking the phone up ends the cup. Stopped early? You keep what filled. Under 30 seconds does not count.",
        "If flipping does not start a cup, calibrate the sensor in Settings."
      ]
    },
    {
      "id": "offline",
      "title": "A phone left alone counts too",
      "body": [
        "With usage access (on iPhone, Screen Time), locked-screen time becomes offline time on its own. No need to open the app or start a cup.",
        "Checking the time or a notification on the lock screen does not break it: only unlocked time counts as use.",
        "Only your minimum sleep is left out (6 h by default; change it in Settings, 4 to 9 h). Cup time is not counted twice.",
        "This time shows on Home, in the Wellbeing log and in the weekly ranking. Goal, streak and balance still count cups only."
      ],
      "ios": ["On iPhone, screen time is an estimate in 15 minute steps and there is no unlock count."]
    },
    {
      "id": "coins",
      "title": "Coins and shop",
      "body": [
        "In a cup, every minute is 1 coin. Brewer, cup and coffee pack can raise the gain.",
        "For a phone left alone: 1 coin every 10 minutes after your minimum sleep, with no daily cap. Each day is paid the next day.",
        "Missions, the daily practice and articles earn too. Coins buy brewers, cups and coffees in the Guide.",
        "Check-ins on consecutive days and offline time give discounts on brewers."
      ]
    },
    {
      "id": "notices",
      "title": "Notices",
      "body": [
        "In Settings you can turn on the morning quote, the check-in reminder and the daily summary at 8 pm.",
        "Likes and comments arrive without saying who it was.",
        "With the app closed, the system decides when to update, so an alert may be late."
      ],
      "android": ["There is also an alert at 100 unlocks and a pinned cup showing its level filling up."],
      "ios": ["On iPhone the delay can reach a few hours. Opening the app updates right away."]
    },
    {
      "id": "community",
      "title": "Community and ranking",
      "body": [
        "Choose a handle, find friends by handle and accept requests.",
        "Posts, photos, likes and comments are only visible to you and your friends.",
        "The ranking adds up offline time since Monday and is sent on its own. Among friends it always shows; globally only if you turn it on.",
        "In the ranking the sleep discount is never under 6 h. You can turn off automatic time in Settings."
      ]
    },
    {
      "id": "wellbeing",
      "title": "Wellbeing",
      "body": [
        "Summary brings missions, your goal, the offline log and phone usage.",
        "Balance goes from 0 to 100: half is the daily goal, 30% finished cups and 20% streak.",
        "A day joins the streak with at least 10 minutes in cups.",
        "Patterns shows your strongest hours, what interrupts your cups, mood and energy."
      ]
    },
    {
      "id": "pomodoro",
      "title": "Pomodoro",
      "body": [
        "On Home, switch to Pomodoro mode: 25 minutes of focus and a 5 minute break, with a long break every 4 rounds.",
        "Times can be changed in Settings."
      ]
    },
    {
      "id": "latte",
      "title": "Latte art",
      "body": [
        "In Learn you can read the steps for the milk, the pour and each design.",
        "In the simulator your finger is the pitcher spout: hold still and the pool grows; move fast and the line thins.",
        "Each cup takes a single pour. Finish with a quick pull through the design.",
        "Sound can be turned off in the simulator itself."
      ]
    },
    {
      "id": "widgets",
      "title": "Widgets",
      "body": [
        "There are five widgets: daily quote, current cup, streak and coins, today’s goal and missions."
      ],
      "android": ["To add one, hold an empty spot on the home screen and choose Widgets."],
      "ios": ["To add one, hold the home screen, tap Edit and then Add widget."]
    },
    {
      "id": "tips",
      "title": "Tips",
      "body": [
        "Start with a short cup at a fixed time, such as right after lunch.",
        "Leave the phone in another room: face down helps, far away helps more.",
        "Picked it up early? Note why. Patterns show what pulls you the most.",
        "The first hour of the day without a screen is gold, and now it counts on its own."
      ]
    },
    {
      "id": "privacy",
      "title": "Your data",
      "body": [
        "Screen time, unlocks and hours stay on the device. The app does not know which apps you use.",
        "Only your weekly total of offline time and cups goes to the community.",
        "The full policy and account deletion are in Settings."
      ]
    }
  ],
  creator: {
    title: 'Why this app exists',
    byline: 'André Luis Teixeira, who built Flip & Brew',
    motto: 'Every second counts.',
    blocks: [
      { heading: 'Who makes it', text: 'I am André Luis, a platform engineer. My job is to build the foundation nobody sees, so everything else runs without friction. Outside work I do short and long treks of every kind. On the trail there is only the next step, and I never know what it will be: it is unpredictable. That is what brings me comfort, stepping out of my comfort zone.' },
      { heading: 'The phrase on my arm', text: 'I have this phrase tattooed. It is not a motivational poster. It is simple math: time is the only resource that does not come back. Hesitation, noise and illusion spend the same clock as everything else.' },
      { heading: 'The turning point', text: 'The end of a cycle showed me how much time and energy I had been giving to something with no future. I am grateful for that. It took off the blindfold and gave me back control of my own clock.' },
      { heading: 'What this app is', text: 'Flip & Brew does not want your attention. It has no trick to keep you. Alerts are created on your phone, with no sound and no vibration, and you can turn each one off in Settings. There is a discreet banner at the bottom of some screens, which you remove for good with a one-time purchase. The app exists for the opposite: you put the phone down, the coffee brews, and your time goes to what matters off the screen.' }
    ],
    closing: 'Safe travels.',
    signature: 'André Luis'
  },
  latte: {
    "milk": {
      "title": "The milk: the base of everything",
      "summary": "Without well-made microfoam, no design shows up.",
      "steps": [
        "Use very cold whole milk in a clean pitcher, filled only halfway.",
        "Steam with the tip just under the surface for 2 to 3 seconds, only to let a little air in (a soft hiss, no bubble noise).",
        "Sink the tip and let the milk spin in a whirlpool until the pitcher is hot in your hand, near 140 °F (60 °C).",
        "Tap the pitcher on the counter to pop bubbles and swirl until the milk is shiny, like wet paint."
      ],
      "tips": [
        "Boiled milk loses its sweetness and will not draw. Stop when the pitcher is too hot to hold.",
        "If it has big bubbles, discard it and start over: there is no fixing it."
      ]
    },
    "pour": {
      "title": "The pour: height and flow",
      "summary": "The same milk makes different designs just by changing how you pour.",
      "steps": [
        "Tilt the cup about 20 degrees and start with the pitcher high and a thin stream, in the middle of the coffee. The milk sinks and makes the brown base.",
        "When the cup is half full, level it slowly and bring the spout close to the surface.",
        "Increase the flow a little: the milk starts to float and the white appears.",
        "Finish with a quick straight line, which pulls the design and gives it its final shape."
      ],
      "tips": [
        "Too close at the start shows white too early and ruins the base.",
        "In the simulator, holding your finger still grows the pool; moving fast thins the line."
      ]
    },
    "heart": {
      "title": "Heart",
      "summary": "The first design: a round pool with a pulled tip.",
      "steps": [
        "Hold your finger in the middle of the cup, a bit above the center, and let the pool grow for about 2 seconds.",
        "When it is the size of a large coin, drag your finger out of the pool and down, in a straight, fast line.",
        "Go to near the cup edge, passing through the middle of the pool."
      ],
      "tips": [
        "A pool that is too small becomes a dot; too large fills the whole cup.",
        "The pull must be straight and fast. If slow, the white spreads instead of thinning."
      ]
    },
    "tulip": {
      "title": "Tulip",
      "summary": "Several stacked layers of milk, joined by a line through the middle.",
      "steps": [
        "Make a small pool and pause for a moment.",
        "Move your finger forward a little and make another pool over the last one, then a third, always on the same axis.",
        "Finish with a straight line through all the layers."
      ],
      "tips": [
        "Each layer is smaller than the previous one. The pause between them is what creates the petals.",
        "If the layers come out crooked, bring your finger back to the middle axis before each pool."
      ]
    },
    "rosetta": {
      "title": "Rosetta",
      "summary": "Leaves formed by a side-to-side wiggle while you move back.",
      "steps": [
        "Start with a small pool at the far end of the cup.",
        "Wiggle your finger right and left in short, quick moves while slowly moving back toward the middle of the cup.",
        "Make six to ten wiggles, keeping the same width.",
        "Finish with a quick straight line back through the middle to close the leaves."
      ],
      "tips": [
        "The wiggle comes from the wrist, not the arm. Too big a motion blurs the leaves.",
        "Move back slowly: if you go fast, the leaves come out spaced and thin."
      ]
    }
  },
  quotes: {
    'sq-13': {
      text: 'We suffer more often in imagination than in reality.',
      author: 'Seneca',
      source: 'Letters to Lucilius, 13',
      context:
        'Seneca writes to Lucilius about the fear of things that have not happened yet. Most suffering comes from scenes the mind rehearses, not from what actually arrives. Staying away from the phone removes the easiest fuel for those scenes: the endless scroll of bad news.',
      tryToday: ['Write down a worry and, next to it, what has actually happened so far.', 'Stay ten minutes without a screen and notice what your mind rehearses.'],
    },
    'ma-520': {
      text: 'What stands in the way becomes the way.',
      author: 'Marcus Aurelius',
      source: 'Meditations, 5.20',
      context:
        'The emperor trains himself to see the obstacle as raw material for action. It is the same idea Taleb calls antifragility: friction is not a detour, it is the training. An interrupted cup also teaches something about what pulled you away.',
      tryToday: ['Pick an obstacle from today and ask what it could train in you.', 'When you interrupt a cup, note the reason without judging yourself.'],
    },
    'ep-5': {
      text: 'People are not disturbed by things, but by the judgments they form about them.',
      author: 'Epictetus',
      source: 'Enchiridion, 5',
      context:
        'For Epictetus, what shakes us is the interpretation we give to facts. A notification is just a notice. The urgency comes from what we tell ourselves about it.',
      tryToday: ['When a message makes you rush, ask: what am I assuming?', 'Reply only after you finish the cup.'],
    },
    'ep-1': {
      text: 'Some things are up to us, and some are not.',
      author: 'Epictetus',
      source: 'Enchiridion, 1',
      context:
        'The first line of the Enchiridion separates what we control (opinions, desires, actions) from what we do not (the body, reputation, what others do). You control putting the phone aside. You do not control what arrives on it.',
      tryToday: ['List three things that bother you today and mark the ones that are up to you.', 'Turn off notifications for an app that does not need a reply.'],
    },
    'sq-1': {
      text: 'While we postpone, life passes by.',
      author: 'Seneca',
      source: 'Letters to Lucilius, 1',
      context:
        'In the first letter, Seneca asks Lucilius to claim his own time. What slips away unnoticed is the greatest loss. Every cup you finish is an hour you chose.',
      tryToday: ['Pick a postponed task and work on it for a whole cup.', 'Look at how much offline time you gathered this week.'],
    },
    'sq-brev': {
      text: 'We do not have a short time. We waste a lot of it.',
      author: 'Seneca',
      source: 'On the Shortness of Life, 1',
      context:
        'The essay opens by contradicting the most common complaint. Life is long enough for those who use it well. Attention is the modern form of that time, and it is the first thing screens compete for.',
      tryToday: ['Write down where your time went yesterday. No fixing, just seeing.', 'Reserve one hour of the day that nobody can ask for.'],
    },
    'ma-847': {
      text: 'If something external distresses you, it is not the thing that disturbs you, but your judgment of it. And it is in your power to wipe that out.',
      author: 'Marcus Aurelius',
      source: 'Meditations, 8.47',
      context:
        'Marcus Aurelius hands the power back to the person: if the discomfort comes from judgment, the judgment can change. It is a daily exercise, not a permanent state of calm.',
      tryToday: ['Rewrite a discomfort from today as a neutral fact, without adjectives.', 'Take three deep breaths before opening your phone.'],
    },
    'ep-8': {
      text: 'Do not demand that events happen as you wish. Wish them to happen as they do, and you will live well.',
      author: 'Epictetus',
      source: 'Enchiridion, 8',
      context:
        'Accepting is not giving up. It is to stop spending energy against what already happened and direct it to what can still be done. When a cup is interrupted, the next one can still be made.',
      tryToday: ['When something goes off plan, say out loud: this is how it is. What can I do now?'],
    },
    'nt-vento': {
      text: 'Wind extinguishes a candle and energizes fire.',
      author: 'Nassim Nicholas Taleb',
      source: 'Antifragile',
      context:
        'Taleb uses the image to separate the fragile, which breaks under shock, from the antifragile, which improves with it. A habit can be of the second kind: a bad day does not destroy it, it shows where to reinforce.',
      tryToday: ['Pick a small, voluntary discomfort: ten minutes without your phone.', 'After a slip, write down what it taught you before starting again.'],
    },
  },
  articles: {
    antifragil: {
      title: 'Antifragile, in 3 minutes',
      summary: 'What gains from disorder and why that applies to your routine.',
      oneLine: 'Some things only resist shock. Others improve with it. Your habit can be of the second kind.',
      inApp: 'A bad day does not erase your progress. The shelf stays, the streak only pauses, and the Wellbeing screen shows what the day taught.',
      body: [
        'Nassim Taleb proposes three kinds of things. The fragile breaks under shock, like a glass. The robust withstands it and stays the same, like a stone. The antifragile improves, like muscles after training or the immune system after contact with a virus.',
        'For a wellbeing routine, the question is which of the three it is. A habit that depends on never failing is fragile: at the first slip, the person drops everything. An antifragile habit expects the failure and uses what it shows.',
        'In Flip & Brew this shows up in small decisions. An interrupted cup earns proportional coins instead of zero. A missed day pauses the streak instead of wiping the shelf. And when you stop a cup, you note what pulled you away. Over time, those notes show where to reinforce.',
      ],
      tryToday: ['Pick a small, voluntary discomfort: ten minutes without your phone.', 'At the end, write what you felt in one sentence.', 'Repeat tomorrow, a little longer.'],
    },
    controle: {
      title: 'What is under your control',
      summary: 'The distinction that changes how you deal with notifications.',
      oneLine: 'You control whether you look at the phone. You do not control what arrives on it.',
      inApp: 'When you interrupt a cup, the result screen asks why. Noticing the pattern is the first step to getting the trigger out of the way.',
      body: [
        'The first page of Epictetus’s Enchiridion separates what is up to us (our judgments, desires and actions) from what is not (what others do, their opinion, the final outcome). The thesis is simple: spend energy only on the first group.',
        'Applied to the phone, the math changes. You do not control when someone will message you. You control whether notifications are on, whether the device is in your pocket or in another room, and when you reply.',
        'This lifts a weight. If the reply can wait a cup, the urgency was in your head. If it cannot, you handle it without guilt. In both cases, the decision is yours again.',
      ],
      tryToday: ['List three annoyances from today and mark which are up to you.', 'Pick an app and turn off its notifications.'],
    },
    notificacoes: {
      title: 'Turn off what does not need a reply',
      summary: 'A five-minute fix that cuts dozens of interruptions.',
      oneLine: 'A notification that does not need you in the next few minutes is just noise.',
      inApp: 'Every cup you finish is a window without interruption. Fewer notifications let those windows last longer.',
      body: [
        'Open your phone’s notification settings and look at the list of apps. For each one, ask whether it needs you now. Messages from people, yes. Likes, promotions, daily highlights and counters almost never.',
        'Start with the ones that interrupt you most. Turn off the sound and the banner, and leave only the number on the app icon. That way the information exists when you go looking for it, but does not come after you.',
        'After a week, review. What you missed, turn back on. The rest is not missed, and it was what filled your hours.',
      ],
      tryToday: ['Turn off notifications for three apps.', 'Set a focus mode with a fixed schedule for your first cup of the day.'],
    },
    sono: {
      title: 'One less hour of screen before bed',
      summary: 'What can change in your sleep and how to start without suffering.',
      oneLine: 'Keeping the phone away from the bed in the last hour of the day helps the body slow down.',
      inApp: 'A late-night cup counts like any other. The phone face down, away from the pillow, is the habit.',
      body: [
        'Bright light and content that holds your attention can delay sleep. There is no magic number and the effect varies from person to person, but the rule of thumb is the same: the last hour of the day asks for less stimulation.',
        'Start small. Charge the phone outside the bedroom, or at least out of arm’s reach. If you use the device as an alarm clock, get a simple one. Swapping the last habit of the day (looking at a screen) for another (reading, stretching, talking) is what sustains the change.',
        'If something comes to mind at bedtime, write it on paper next to the bed. The goal is to get the topic out of your head without lighting up a screen.',
      ],
      tryToday: ['Set a fixed time to put the phone on its charger, away from the bed.', 'Do a 30-minute cup before going to bed.'],
    },
    'via-negativa': {
      title: 'Subtract before you add',
      summary: 'Removing what gets in the way often pays off more than adding something new.',
      oneLine: 'Before looking for a new app that solves it, see what you can remove.',
      inApp: 'The app has few screens on purpose. The idea is for the phone to be put aside, not for you to spend more time on it.',
      body: [
        'Taleb calls via negativa the idea of improving by subtraction. Cutting what hurts tends to be more reliable than adding what might help, because the harm from an excess is more certain than the benefit of a novelty.',
        'For the phone, that means deleting before installing. One more productivity app is one more thing asking for attention. Removing the app that pulls you most from the home screen is a small change that people usually feel the same day.',
        'It also applies to tasks and commitments. Ask what you can stop doing, not only what you need to include.',
      ],
      tryToday: ['Take the app that pulls you most off your home screen.', 'Cancel a commitment you would not choose again.'],
    },
    desconforto: {
      title: 'Training discomfort on purpose',
      summary: 'Small voluntary abstentions prepare the calm for when the day gets tough.',
      oneLine: 'Going through a chosen discomfort takes away the power fear has over it.',
      inApp: 'A cup is a short discomfort workout: the urge to look at the screen shows up, you watch it, and it passes.',
      body: [
        'In letter 18, Seneca suggests setting aside a few days to live with little: simple food, modest clothes, no luxuries. The question he asks is whether it is really as bad as feared. Almost always, it is not.',
        'Voluntary abstention works the same way with the screen. The urge to grab the phone rises, stays strong for a few minutes and then eases. Whoever has gone through it once knows they can go through it again.',
        'The trick is to choose the size of the discomfort yourself. When it comes from outside, it is stress. When you choose it and lead it, it is training.',
      ],
      tryToday: ['Stay ten minutes without a screen, sitting, doing nothing else.', 'Notice when the urge appears and when it passes.'],
    },
    atencao: {
      title: 'Attention is what you pay',
      summary: 'Where your attention goes is the most important decision of the day.',
      oneLine: 'Nothing is free. In free apps, what you pay with is your time.',
      inApp: 'Coins count the time you got back. Spending them in the store is a way to see that time become something on the shelf.',
      body: [
        'Many apps are free because the product is your attention. They are designed for you to come back, not to finish what you came to do. Knowing this helps you notice when a break turned into half an hour.',
        'You do not need to give up anything. You can decide beforehand what deserves your time: this app for twenty minutes, then something else. Agreeing on the end before you start prevents the spiral.',
        'Seneca would say time is the only possession we truly have. Treating attention like money, and watching where it goes at the end of the day, is a good start.',
      ],
      tryToday: ['Before opening an app, tell yourself how long you will stay.', 'At the end of the day, write down where your attention went.'],
    },
    recaida: {
      title: 'A slip does not reset anything',
      summary: 'How to use a bad day to strengthen the habit.',
      oneLine: 'Failing is part of it. What decides the habit is the next day.',
      inApp: 'The Wellbeing screen compares the day after a slip with your average, so you can see whether the stumble made you stronger.',
      body: [
        'Most habits end at the first failure, not for lack of will, but because of an inner all-or-nothing rule. If the streak is everything, losing it feels like erasing the effort.',
        'An antifragile design separates the two. The streak can pause, but what you accumulated (the time, the shelf, the learning) stays. And the bad day becomes data: what happened, at what time, what was around you.',
        'After a slip, the useful question is not why did I fail, but what do I do differently in the next cup. A small adjustment, and start again as soon as possible.',
      ],
      tryToday: ['If today did not work out, note the reason in one sentence.', 'Schedule a short cup for tomorrow, at the easiest time.'],
    },
    manha: {
      title: 'The first hour without your phone',
      summary: 'How to start the day with your attention still yours.',
      oneLine: 'What you look at first often sets the mood for the rest of the morning.',
      inApp: 'Start the day with a cup. The morning has the fewest interruptions you create yourself.',
      body: [
        'Opening the phone before getting up hands the start of your day to other people’s agenda. News, messages and comparisons arrive before you decide what matters.',
        'An alternative is to leave the device outside the bedroom and reserve the first half hour for your own things: water, stretching, coffee, looking out the window. Nothing special, just having the start of the day back.',
        'If the idea feels big, start with ten minutes. One V60 cup is already a different morning.',
      ],
      tryToday: ['Prepare the first cup of the day before checking messages.', 'Leave the charger outside the bedroom tonight.'],
    },
    // gen:articles:start
    'cafe-historia': {
      title: 'From Kaldi to your cup',
      summary: 'An Ethiopian legend, centuries of trade and how coffee reached Brazil.',
      oneLine: 'Coffee has been traveling for over five hundred years. Every cup is the last stretch of a long road.',
      inApp: 'Each cup in the app lasts as long as a real extraction. Waiting is part of coffee\'s story.',
      body: [
        'Legend says an Ethiopian goatherd named Kaldi saw his goats get restless after eating the fruit of a shrub. It is a lovely story with no proof, but coffee really does come from Ethiopia. By the 15th century it was drunk in Yemen, in circles of prayer and conversation that lasted through the night.',
        'From there the bean passed through Mecca, Cairo and Istanbul and reached Europe in the 17th century, where the first coffeehouses became places for debate and business. The Dutch and the French carried seedlings to their colonies, and coffee became one of the most valuable goods in the world.',
        'In Brazil, the first seedlings arrived in Pará in 1727, brought by Francisco de Melo Palheta. Cultivation climbed the Paraíba Valley, then western São Paulo and Minas Gerais. Since the 19th century Brazil has been the world\'s largest producer.',
      ],
      tryToday: ['Drink your next coffee without a screen, just paying attention.', 'Think about how many hands it passed through to reach you.', 'Write down one flavor you noticed.'],
    },
    'cafe-graos': {
      title: 'Arabica and robusta',
      summary: 'The two species that dominate the market and what changes in flavor and caffeine.',
      oneLine: 'Almost all coffee comes from two species. Knowing the difference helps you read the package.',
      inApp: 'In Profile, you can mark the body and acidity you prefer. That already points to one bean or the other.',
      body: [
        'Arabica makes up about 60% of the world\'s coffee. It grows at altitude, likes milder climates and gives a sweeter, more aromatic cup with pleasant acidity. Robusta (or conilon) thrives in hot, low places, resists pests better and has strong body, marked bitterness and about twice the caffeine.',
        'Within each species there are varieties, such as bourbon, typica, catuaí and geisha, each with its own profile of sweetness and acidity. Processing after harvest matters too: natural coffee, dried with the fruit, tends to be sweeter and fruitier. Washed coffee, with the pulp removed, is cleaner and brighter.',
        'Blends mix beans to find balance or lower cost. Single-origin coffees show the character of one place and one harvest. Neither is better in itself: it depends on what you want in the cup.',
      ],
      tryToday: ['Read your coffee\'s label: species, variety and process.', 'Taste a 100% arabica and one with robusta, side by side.', 'Note which has more body and which has more sweetness.'],
    },
    'cafe-regioes': {
      title: 'Growing regions',
      summary: 'Altitude, climate and soil: why a Cerrado coffee does not taste like an Ethiopian one.',
      oneLine: 'Coffee carries the place it was born. Altitude, rain and soil shape the flavor before any method does.',
      inApp: 'Your collection of brewers is a trip: each one highlights a type of bean and region.',
      body: [
        'Coffee grows in the so-called coffee belt, between the tropics of Cancer and Capricorn. The higher the farm, the slower the fruit ripens, and the more complex and acidic the cup tends to be. High-altitude coffees are usually denser and brighter.',
        'In Ethiopia, the birthplace of coffee, floral, tea-like and citrus notes are common. In Colombia, balance, caramel and gentle acidity. In Kenya, intense acidity reminiscent of red fruit. In Central America, such as Costa Rica and Guatemala, medium body and clean sweetness. Vietnam is a major robusta producer.',
        'Brazil has very distinct regions: Cerrado Mineiro, Sul de Minas and Mogiana tend to give sweet coffees with chocolate, nutty notes and medium to full body, great for pour-over and espresso. Each region also has its harvest, between May and September.',
      ],
      tryToday: ['Check which region your coffee at home comes from.', 'Look for the country and altitude on the label.', 'Compare it with a coffee from another region, if you can.'],
    },
    'cafe-torra': {
      title: 'Light, medium and dark roast',
      summary: 'What roasting does to the bean and how it changes what you taste.',
      oneLine: 'Roast is not a quality level. It is a flavor choice: more origin in light, more toast in dark.',
      inApp: 'In Profile, mark the roast you prefer. You can change it whenever you like.',
      body: [
        'Green coffee has almost no aroma. Heat is what develops sugars, acids and aromas. In a light roast the bean keeps more of its origin: lively acidity, floral and fruity notes, lighter body. A medium roast balances sweetness, acidity and caramel and chocolate notes.',
        'In a dark roast the sugar has caramelized and begun to burn. Acidity drops, the body feels bigger and bitterness and toasty notes dominate. Very dark roasts hide the differences between beans, which is why specialty coffees are usually lighter.',
        'After roasting, coffee releases gas for a few days. Waiting a few days to two weeks usually makes the cup more stable. For the best flavor, use it within a month, kept in a closed jar away from light, heat and humidity.',
      ],
      tryToday: ['Check the roast date on your bag.', 'Taste the same coffee on two different days of the week.', 'Note whether you prefer more acidity or more bitterness.'],
    },
    'cafe-moagem': {
      title: 'Grind: size is in charge',
      summary: 'From the extra-fine Turkish grind to the coarse French press one, and why grinding fresh matters.',
      oneLine: 'The finer the powder, the faster the water extracts. The right grind is the one that matches your method\'s time.',
      inApp: 'Each brewer in the Guide has its own time. The grind is what makes that time work.',
      body: [
        'Grind controls extraction speed. Fine powder has a lot of surface and gives up its flavors quickly; coarse powder gives them up slowly. That is why fast methods call for fine powder and slow methods for coarse.',
        'A reference: extra fine, almost talcum powder, for the Turkish cezve. Fine for espresso and moka. Medium for cloth or paper filters, like Melitta and V60, and for the AeroPress, which takes fine to medium. Coarse, like coarse salt, for French press and cold brew.',
        'Ground coffee loses aroma fast, in minutes. A burr grinder gives a more even powder than a blade one. If the coffee comes out sour or watery, grind finer. If it comes out bitter and dry, grind coarser.',
      ],
      tryToday: ['Look up the grind recommended for your brewer.', 'If you have a grinder, adjust it a little and taste the difference.', 'Note the adjustment that gave the best result.'],
    },
    'cafe-proporcao': {
      title: 'Ratio, water and temperature',
      summary: 'How many grams of coffee for how much water, and how hot it should be.',
      oneLine: 'A good coffee starts with simple math: about 60 grams of coffee for every liter of water.',
      inApp: 'The cup\'s time is the same you wait in real life. Use it to brew without rushing.',
      body: [
        'The most common ratio is between 1:15 and 1:17: one gram of coffee for 15 to 17 grams of water. In a 300 ml dripper that is 18 to 20 grams of coffee. More coffee and less water gives a stronger drink; the opposite, a lighter one. Use a scale: measuring in spoons varies a lot.',
        'The ideal water for most methods is between 90 and 96 °C, just after boiling. Light roasts like higher temperatures; dark ones, lower, so they do not turn bitter. Tap water with a lot of chlorine or limescale gets in the way: prefer filtered water.',
        'Contact time matters too: 2 to 4 minutes in filter methods, about 4 in the French press, 25 to 30 seconds in espresso. Rinse the paper filter first, to remove the paper taste and warm the carafe.',
      ],
      tryToday: ['Weigh the coffee and the water on your next brew.', 'Try 1:16 and then 1:14.', 'Note which ratio you preferred.'],
    },
    'cafe-corpo': {
      title: 'Body, acidity and bitterness',
      summary: 'The vocabulary to describe what you feel in your mouth and how to adjust the brew.',
      oneLine: 'Body is the weight of coffee in your mouth. Acidity is brightness, not sourness. Too much bitterness means too much extraction.',
      inApp: 'In Profile, you mark the body, acidity and flavors you like. That makes it easy to remember the coffee that worked.',
      body: [
        'Body is the feeling of weight and texture. A light coffee feels like tea; a full one feels creamy, almost syrupy. Coffee oils reach the cup in methods with a metal or cloth filter, like the press, the cezve and the cloth filter. A paper filter holds those oils back, so the drink comes out cleaner and lighter.',
        'Acidity in coffee is freshness, like that of a citrus fruit or an apple. That is good. The unpleasant sour taste shows up when coffee is under-extracted: too little water, too little time or too coarse a grind. Excessive bitterness and a dry taste point the other way, over-extraction.',
        'A good balance mixes sweetness, acidity and a mild bitterness. If it is sour, grind finer or raise the temperature or time. If it is bitter, grind coarser or lower the temperature or time. Change one thing at a time.',
      ],
      tryToday: ['Taste a coffee and describe the body in one word.', 'Then describe the acidity: bright, soft or absent.', 'If it is sour or bitter, adjust only one variable.'],
    },
    'cafe-metodos': {
      title: 'Each method, a character',
      summary: 'From the cloth filter to the siphon: what each brewer delivers in the cup.',
      oneLine: 'The same bean changes character with the method. Choosing a brewer is choosing the coffee you want today.',
      inApp: 'The Guide has nine brewers. They do not change how many coins you earn, only the time and the mood of the cup.',
      body: [
        'Drip methods (V60, Melitta, Chemex and cloth filter) let water pass through the grounds by gravity. Paper gives a clean, bright cup; cloth gives more body and sweetness, like coffee from grandma\'s kitchen. The Chemex uses thicker paper and gives the cleanest drink of all.',
        'The French press leaves grounds and water in contact, then separates them with a plunger: full, silky body. The AeroPress mixes immersion and pressure, quick and versatile. The moka uses the steam of boiling water to push coffee up: strong, intense, close to espresso. The cezve boils very fine powder with the water: dense, thick, served unfiltered.',
        'The siphon is the most spectacular: steam pushes the water to the upper chamber, mixes with the grounds and, as it cools, the coffee drains down filtered. It gives a clean, aromatic cup and a good show.',
      ],
      tryToday: ['Choose the brewer that matches your mood.', 'Brew the same bean two ways, if you can.', 'Note which one made the coffee more yours.'],
    },
    'cafe-dicas': {
      title: 'Tips for better coffee',
      summary: 'Small habits that improve the cup without buying anything.',
      oneLine: 'Good coffee comes from fresh beans, good water, the right measure and clean gear. The rest is practice.',
      inApp: 'The app\'s cup is a reminder that brewing coffee is a ritual. Put your phone aside while the cup fills.',
      body: [
        'Buy in small amounts, freshly roasted, and grind on the spot. Store coffee in an opaque, closed jar away from the stove and light. The fridge and freezer can bring moisture and smells, so avoid them. Use a scale and take notes: what is not measured cannot be repeated.',
        'Clean your gear. Old oils turn rancid and spoil the coffee, especially in the press, the moka and the grinder. Rinse everything right after use and wash with mild soap from time to time.',
        'Taste with attention. Smell the grounds before and after the water. Take one hot sip and one warm one, because flavor changes with temperature. If you do not like it, do not blame the coffee: adjust grind, ratio and time, one at a time.',
      ],
      tryToday: ['Swap the old coffee for a fresher one.', 'Wash the gear you use most.', 'Take one sip with total attention, no screen.'],
    },
    'cafe-etiopia': {
      title: 'Ethiopia, the cradle of coffee',
      summary: 'Where arabica was born, why there are so many varieties and what the coffee ceremony is.',
      oneLine: 'In Ethiopia coffee is more than a drink. It is a pause for company that can last an hour.',
      inApp: 'When your cup fills up, remember: in many Ethiopian homes coffee is also made without hurry.',
      body: [
        'Arabica comes from the forests of southwestern Ethiopia, where thousands of wild and local varieties still grow. That genetic treasure is why Ethiopian coffees differ so much from one another: floral, tea-like, citrusy and berry-like.',
        'Regions such as Yirgacheffe, Sidamo, Guji and Harrar are known for their profiles. Washed coffees tend to be lighter and more delicate; naturals, dried with the fruit, sweeter and fruitier.',
        'The coffee ceremony is a ritual of togetherness. Beans are roasted on the spot, ground and boiled in a clay pot, the jebena, and served in three rounds. Refusing the first cup is frowned upon: the drink is an invitation to stay.',
      ],
      tryToday: ['Make a coffee without your phone, with the calm of a ceremony.', 'Serve someone, if you can, and talk while you drink.', 'Look for an Ethiopian coffee and note the flavors you found.'],
    },
    'cafe-iemen': {
      title: 'Yemen and the port of Mocha',
      summary: 'The country that turned the bean into a drink and gave a flavor its name.',
      oneLine: 'It was in Yemen that coffee left the plant and entered a people\'s daily life.',
      inApp: 'Every brewer on your shelf descends, in some way, from the pots and jugs that started here.',
      body: [
        'From the 15th century on, Yemen grew coffee on mountain terraces and began roasting and boiling the beans. Sufis used it to stay awake during night prayers, and the drink soon reached homes and squares.',
        'The port of Mocha (Mokha), on the Red Sea, shipped almost all the world\'s coffee. The name stuck: mocha became a synonym for coffee and, later, for chocolate blends. Yemeni coffees today are still grown on small high-altitude farms, with notes of dried fruit, spice and wine.',
        'Yemen guarded its beans and forbade taking seedlings. Only in the 17th century did the first plants manage to leave the country and spread around the world, giving rise to plantations in India, Indonesia and the Americas.',
      ],
      tryToday: ['Notice the aroma of your coffee before the first sip.', 'Try a drink with a hint of spice, like cinnamon.', 'Note the difference between aroma and flavor.'],
    },
    'cafe-casas': {
      title: 'Coffeehouses and conversation',
      summary: 'How old cafés became schools, newsrooms and stock exchanges.',
      oneLine: 'Before apps, there was a place to talk, disagree and learn: the coffeehouse.',
      inApp: 'You can turn your 45-minute cup into a small coffeehouse: no screen, just thought and conversation.',
      body: [
        'The first coffeehouses appeared in Constantinople in the 16th century and soon spread across the Islamic world. They were places of music, games and talk, and rulers sometimes tried to close them, afraid of the debates born there.',
        'In Europe, the fashion arrived in the 17th century. In England they became known as \'penny universities\': for one coin you could drink a coffee and listen to scientists, merchants and poets. Lloyd\'s, the famous London insurer, began in one of these houses.',
        'The model repeated in Paris, Vienna, Venice and later in the Americas. The idea is still current: an unhurried place where the drink is the excuse to be with people and with your own ideas.',
      ],
      tryToday: ['Invite someone for a coffee with no phones on the table.', 'Ask a question you have never asked that person.', 'Note an idea that came from the conversation.'],
    },
    'cafe-brasil-ciclo': {
      title: 'Brazil\'s coffee cycle',
      summary: 'From enslaved labor to the frost that redrew the map: a history that is not only sweet.',
      oneLine: 'Coffee built part of Brazil and cost many people dearly. Knowing that is drinking with more awareness.',
      inApp: 'Every coin you earn in the app comes from time, not exploitation. It is worth remembering the contrast when looking at history.',
      body: [
        'In the 19th century, coffee climbed the Paraíba Valley and became the country\'s main export. That wealth rested on the labor of enslaved people until abolition in 1888. Afterwards, European and Asian immigrants, often in harsh conditions, began to work on the farms.',
        'Cultivation advanced to western São Paulo, northern Paraná and Minas Gerais. In 1975 an intense frost, the \'black frost\', destroyed coffee fields in Paraná and sped the move to warmer regions such as the Cerrado Mineiro, where mechanization is common today.',
        'Today Brazil produces commodity coffee at scale and also award-winning specialty coffee. The current debate is about working conditions, traceability and sustainability, and consumers can take part by choosing with more information.',
      ],
      tryToday: ['Look for the farm or region of your coffee on the label.', 'Check whether it has an origin or good-practice seal.', 'Talk to someone about coffee\'s history in your family or town.'],
    },
    'cafe-colombia': {
      title: 'Colombia: mountains, family and washed',
      summary: 'Why Colombian coffee is associated with balance and small producers.',
      oneLine: 'Almost everything in Colombia happens on mountainsides, at small scale and by hand.',
      inApp: 'When your cup fills up, think of how many hands tend each bean until it reaches you.',
      body: [
        'Colombia is known for a balanced coffee: medium acidity, caramel and fruit sweetness, medium body. Most of it comes from small family farms on mountain slopes, where harvest is done bean by bean, by hand.',
        'The Coffee Axis region, made of Caldas, Risaralda and Quindío, is recognized by UNESCO as a cultural landscape. The most common process is washed: the fruit is pulped and fermented in water, giving clean, bright cups.',
        'The National Federation of Coffee Growers, created in 1927, organizes buying, research and marketing for small producers. Harvest happens twice a year, which keeps coffee fresh all year.',
      ],
      tryToday: ['Taste a Colombian coffee and describe the body in one word.', 'Note the sweetness flavors you found.', 'Compare it with a Brazilian coffee, if you have one.'],
    },
    'cafe-quenia': {
      title: 'Kenya: red-fruit acidity',
      summary: 'Own varieties, double washing and auctions: what makes Kenyan coffee unmistakable.',
      oneLine: 'Kenyan coffee is famous for an intense, fruity acidity, almost blackcurrant.',
      inApp: 'In Wellbeing you can compare intense days and calm days. A Kenyan coffee is an intense day in a cup.',
      body: [
        'Kenya grows arabica in volcanic soil and at altitude, with locally developed varieties such as SL28 and SL34. They give a vibrant cup with striking acidity and notes of red fruit, ripe tomato and blackcurrant.',
        'Processing is usually washed with double fermentation and drying on raised beds. That helps clean the drink and highlight the acidic and sweet notes.',
        'A good part of the coffee is sold at auctions in Nairobi, which rewards the best lots. If you have never tried it, brew with slightly hotter water and a paper filter, to bring out the brightness.',
      ],
      tryToday: ['Taste a Kenyan coffee in a paper-filter method.', 'Describe the acidity as if it were a fruit.', 'Note whether you liked the intensity.'],
    },
    'cafe-centroamerica': {
      title: 'Central America: volcanoes and clean sweetness',
      summary: 'Guatemala, Costa Rica, Honduras and El Salvador on a flavor map.',
      oneLine: 'Volcanic soil, altitude and careful processing give sweet, clean coffees.',
      inApp: 'Your cup collection has a Mountain series. Central America has volcanoes: everything starts at altitude.',
      body: [
        'Guatemala has regions such as Antigua and Huehuetenango, with volcanic soil and high altitude, producing medium to full-bodied coffees with chocolate and spice. Costa Rica is famous for micro-mills and the \'honey\' method, which keeps part of the mucilage during drying.',
        'Honduras and Nicaragua have growing sweet and fruity profiles. El Salvador is known for the pacamara variety, with large beans and elegant acidity.',
        'In general the region favors washed, clean coffees with medium acidity, good for paper drippers. It is a great starting point to explore origins.',
      ],
      tryToday: ['Taste a Guatemalan and a Costa Rican coffee in sequence.', 'Note which one is sweeter.', 'Write down the body of each.'],
    },
    'cafe-vietna': {
      title: 'Vietnam: the robusta powerhouse',
      summary: 'The world\'s second-largest producer, the phin filter and coffee with condensed milk.',
      oneLine: 'In Vietnam coffee is strong, sweet and slow: dripping into the glass, drop by drop.',
      inApp: 'The app\'s cup is slow too. Watching coffee fill is part of the pleasure, in Hanoi or at your table.',
      body: [
        'Vietnam is the world\'s second-largest coffee producer and the first in robusta, grown in the central highlands. Vietnamese coffee is strong, heavy-bodied and markedly bitter, with about twice the caffeine of arabica.',
        'The classic way to drink it is with the phin, a small metal filter that rests on the glass. Hot water falls slowly and the coffee drips for a few minutes, usually over condensed milk: the cà phê sữa đá, served with ice.',
        'Another famous creation is egg coffee, from Hanoi: yolk whipped with sugar and condensed milk, spooned over the coffee. It is dense, sweet and almost a dessert.',
      ],
      tryToday: ['Brew a coffee through a slow filter and watch the drops.', 'Taste a small amount of robusta and note the difference.', 'If you like sweet, try it with a little condensed milk.'],
    },
    'cafe-indonesia': {
      title: 'Indonesia: body, earth and spice',
      summary: 'Sumatra, Java and Sulawesi, and the \'giling basah\' process that changes the bean.',
      oneLine: 'Indonesian coffees have heavy body and notes of earth, herbs and spice.',
      inApp: 'If you like body, mark \'Full\' in your Profile: that is where Indonesian coffees shine.',
      body: [
        'Indonesia has islands with very different coffees. Sumatra is known for heavy body, low acidity and notes of earth, herbs and tobacco. Java has an old tradition and softer coffees. Sulawesi (Toraja) tends to be sweeter and more complex.',
        'Part of Sumatran coffee uses \'giling basah\' (wet-hulling): the parchment is removed while the bean is still wet, and drying finishes without it. That gives the coffee a blue-green color and that earthy character.',
        'Being heavy and low in acidity, Indonesian coffees work very well in the French press and in milk drinks. Ignore the fame of \'kopi luwak\': coffee collected from caged animals involves mistreatment and is not a synonym of quality.',
      ],
      tryToday: ['Brew an Indonesian coffee in the French press.', 'Describe the body and the earthy aroma.', 'Note whether you prefer this profile to an acidic coffee.'],
    },
    'cafe-processos': {
      title: 'Natural, washed and honey',
      summary: 'The three best-known post-harvest processes and what each changes in the cup.',
      oneLine: 'What happens to the fruit after harvest changes flavor as much as origin does.',
      inApp: 'In your Profile, note the flavors you prefer. Many of them come from processing, not only the bean.',
      body: [
        'The coffee fruit is a cherry with pulp, mucilage and the bean inside. In the natural process, the whole cherry dries in the sun: sugar from the pulp migrates into the bean, and the cup turns sweet, fruity and fuller-bodied. In washed, the pulp is removed and the mucilage is fermented and rinsed: the result is cleaner, brighter and more acidic.',
        'Honey sits in the middle. The pulp is removed, but part of the mucilage (the \'honey\') stays on the bean while drying. The more mucilage, the sweeter and fuller the drink tends to be, with higher risk of defects if drying is poorly controlled.',
        'Today there are also experimental processes with controlled fermentations that create very intense flavors. As with everything, the fun is in tasting: the same bean in different processes can seem like another coffee.',
      ],
      tryToday: ['Compare two coffees from the same region with different processes.', 'Describe the sweetness of each.', 'Note which process pleased you most.'],
    },
    'cafe-sustentavel': {
      title: 'Coffee, climate and sustainability',
      summary: 'What global warming changes for the plant and what shade has to do with it.',
      oneLine: 'Coffee is a delicate plant: small changes in temperature and rain already affect the harvest.',
      inApp: 'The app encourages time away from the screen, which uses less energy. Small choices count in coffee too.',
      body: [
        'Arabica likes mild temperatures and well-spread rain. With global warming, studies indicate suitable growing areas should shrink, and frosts and droughts tend to become more unpredictable. Pests such as coffee leaf rust also gain strength in warmer climates.',
        'One response is growing coffee under the shade of other trees, in agroforestry systems. Shade regulates temperature, protects soil, saves water and shelters birds and insects. The bean usually ripens more slowly, which can improve flavor.',
        'Consumers help by buying from transparent producers, avoiding waste (grinding only what you will use) and reusing the grounds, which work as fertilizer for plants and compost bins.',
      ],
      tryToday: ['Save your coffee grounds in a jar and use them on a plant.', 'Grind only the amount you will use today.', 'Note one purchase you can make more consciously.'],
    },
    'cafe-selos': {
      title: 'Seals and certifications: what they mean',
      summary: 'Organic, fair trade, geographical indication and the specialty score.',
      oneLine: 'A seal on the package says something, but not everything. Knowing what each guarantees helps you choose.',
      inApp: 'The app does not sell coffee. Use Profile to note what you like and look for it on labels.',
      body: [
        'Organic indicates production without synthetic pesticides and chemical fertilizers, following certifier rules. Fair trade (such as Fairtrade) guarantees a minimum price and a premium for producing communities. Sustainability seals assess environmental impact and working conditions.',
        'Geographical indication recognizes coffees from a region with its own characteristics, such as Brazil\'s Cerrado Mineiro. \'Specialty coffee\' is a quality classification: usually scores of 80 out of 100 or more in a standardized sensory evaluation by trained tasters.',
        'No seal replaces looking at the roast date, the origin and the producer. Labels that name the farm, variety and process are usually a sign of transparency.',
      ],
      tryToday: ['Pick a coffee bag and identify what its seal guarantees.', 'Look for the roast date and the origin.', 'Note what you value most when buying coffee.'],
    },
    'cafe-tipos': {
      title: 'Extra-strong, traditional, superior, gourmet and specialty',
      summary: 'The coffee categories you see on the bag and what each one means.',
      oneLine: 'The names on the bag help you compare, but each one measures something different.',
      inApp: 'The app\'s five coffee bags follow these categories: the better the coffee, the more coins each cup earns.',
      body: [
        'In Brazil, the market usually groups coffee into categories. Traditional is the most common: it blends beans of varied quality and gives a simple, everyday drink. Superior uses more selected beans with fewer defects and tends to be sweeter and cleaner. Gourmet gathers only good-quality beans, careful roasting and a higher sensory score.',
        'Extra-strong is different: the name usually signals a very dark roast and a bold flavor, with strong body and bitterness, and not necessarily a higher quality grade. It suits people who want an intense, quick coffee, often with milk or sugar.',
        'Specialty sits above: it generally scores 80 points or more out of 100 in a standardized sensory evaluation and comes from a traceable lot with known origin, variety and process. The exact criteria of each seal vary, so read the label and prefer brands that state origin and roast date.',
      ],
      tryToday: ['Check which category your coffee at home is.', 'Taste a traditional and a specialty one back to back.', 'Note what changed: sweetness, acidity and body.'],
    },
    'brew-espresso': {
      title: 'Espresso: pressure, time and ratio',
      summary: 'The numbers behind a short, dense shot.',
      oneLine: 'An espresso is short math: little coffee, lots of pressure and under half a minute.',
      inApp: 'The Guide\'s espresso machine earns the biggest bonus, because it demands the most care.',
      body: [
        'Espresso is coffee extracted under pressure, usually around 9 bar, with water between 90 and 96 °C. The grounds are fine and firmly tamped in the portafilter so the water meets even resistance. The classic dose uses about 18 g of coffee for 36 g of drink, a 1 to 2 ratio.',
        'The normal time is between 25 and 30 seconds. If the shot runs too fast and watery, the grind is too coarse or the tamp too light. If it drips slowly and turns bitter, the grind is too fine. Adjust the grind before changing anything else.',
        'Crema, the golden foam on top, shows fresh coffee and good extraction, but does not guarantee flavor. Always taste. And clean the portafilter and machine every day: old oils turn the coffee rancid.',
      ],
      tryToday: ['Weigh 18 g of coffee and 36 g of drink, if you have a scale.', 'Time the extraction and taste.', 'Change only the grind and compare.'],
    },
    'brew-moka': {
      title: 'Moka pot: how not to burn the coffee',
      summary: 'The Italian stovetop brewer, step by step.',
      oneLine: 'The moka makes a strong, simple coffee, but it is unforgiving with high heat.',
      inApp: 'The app\'s moka is the 30-minute brewer: strong and fast, like on the stove.',
      body: [
        'The moka has three parts: the base with water, the funnel with the grounds and the top chamber. The water heats, steam pushes it through the grounds and the coffee rises. The pressure is much lower than espresso, so the result is strong but different.',
        'Use a medium-fine grind, coarser than espresso, and do not tamp. Fill the base with hot water up to just below the valve, so it heats faster and the grounds do not cook. Low heat, lid open, and keep watching.',
        'When the coffee starts coming out pale and the pot gurgles, take it off the heat and cool the base with a damp cloth. That stops the extraction before bitterness. Wash with water only, without strong soap, and dry well.',
      ],
      tryToday: ['Use hot water in the base and low heat.', 'Take it off the heat when it starts to sputter.', 'Cool the base with a damp cloth and taste.'],
    },
    'brew-v60': {
      title: 'V60: the cone technique',
      summary: 'Pouring water in a spiral and the right timing.',
      oneLine: 'The V60 is simple, but rewards those who pour calmly and steadily.',
      inApp: 'The V60 is on your shelf as a purchase: it fills the cup in 45 minutes, at the pace of someone in no hurry.',
      body: [
        'The V60 is a cone with spiral ridges and one large hole at the bottom. The paper sits inside and water passes through the grounds by gravity. Because the hole is large, contact time is controlled by the grind and the way you pour.',
        'A simple recipe: 15 g of coffee ground medium-fine, 250 g of water at about 93 °C. First wet the grounds with a little water and wait 30 to 45 seconds, the bloom. Then pour in a spiral, from the center out, in two or three stages, without pouring straight onto the paper.',
        'The ideal total time is between 2:30 and 3:30. If it ran too fast and watery, grind finer. If it clogged and turned bitter, grind coarser. Rinse the paper with hot water first to remove the paper taste.',
      ],
      tryToday: ['Rinse the filter with hot water before brewing.', 'Pour in a spiral and time it.', 'Adjust the grind next time and compare.'],
    },
    'brew-chemex': {
      title: 'Chemex: the cleanest cup',
      summary: 'The hourglass glass and the thick paper that filters almost everything.',
      oneLine: 'The Chemex asks for patience and delivers a very clean, bright cup.',
      inApp: 'The Chemex unlocks with a 30-day streak: it is the slowest in the app, 75 minutes per cup.',
      body: [
        'The Chemex is an hourglass-shaped glass with a paper filter thicker than usual. That paper holds back more oils and particles, so the drink comes out very clean, with clear acidity and light body. It also looks lovely on the counter.',
        'Use a medium-coarse grind so the water passes without clogging the thick paper. A ratio of 1 to 16 works well, with water near 93 °C. Rinse the filter first, discard the water and pour in stages, starting with the bloom. Total time is between 4 and 5 minutes.',
        'Because it filters so much, the Chemex highlights fruity and floral origins. If you prefer a fuller body, the cloth filter or the press suit better. Wash the glass only with warm water and a soft sponge, so it does not scratch.',
      ],
      tryToday: ['Rinse the paper and discard the water before starting.', 'Use a fruity coffee and notice the clarity.', 'Compare with the same recipe in the press.'],
    },
    'brew-prensa': {
      title: 'French press: immersion and body',
      summary: 'Why it gives a full-bodied coffee and how to avoid silt at the bottom.',
      oneLine: 'In the press, the coffee sits in the water and you decide when to stop.',
      inApp: 'The French press is one of the app\'s first purchases: full body, 60 minutes per cup.',
      body: [
        'In the French press the grounds stay in direct contact with the water, in immersion, and then a plunger with a metal mesh separates the coffee. The mesh lets oils and fine particles through, so the drink is full-bodied and silky.',
        'Use a coarse grind, like coarse salt, a 1 to 15 ratio and water near 94 °C. Pour all the water, stir slowly once and put the lid on without pressing. Wait about 4 minutes. If the grind is too fine, the coffee turns bitter and the plunger jams.',
        'Press slowly and serve right away. Leaving the coffee in the press after it is done keeps extracting and turns bitter. If there is leftover, move it to a thermos. For a cleaner cup, wait 1 minute after pressing before serving.',
      ],
      tryToday: ['Use a coarse grind and time 4 minutes.', 'Press slowly and serve right away.', 'Feel the body and compare with a paper-filter coffee.'],
    },
    'brew-aeropress': {
      title: 'AeroPress: quick and versatile',
      summary: 'Immersion with pressure, recipes for every taste and easy to carry.',
      oneLine: 'The AeroPress fits in a backpack and takes almost any recipe.',
      inApp: 'The app\'s AeroPress gives a good coin bonus: 35 minutes per cup.',
      body: [
        'The AeroPress is a plastic cylinder with a plunger. The coffee sits in contact with the water for one or two minutes, then the plunger pushes the drink through a small paper filter. The result is clean and intense, between an espresso and a drip coffee.',
        'There are dozens of recipes. A starting point: 15 g of coffee ground medium-fine, 225 g of water at 90 °C, stir for 10 seconds, wait up to a minute and a half and press slowly, for about 30 seconds. You can use the inverted method, with the cylinder upside down, so the water does not drip early.',
        'Being light and tough plastic, it travels well and suits camping. For a stronger coffee, use less water and dilute afterwards. For more clarity, use two paper filters.',
      ],
      tryToday: ['Try a simple recipe and time it.', 'Change only the contact time and compare.', 'Try diluting the concentrate with hot water.'],
    },
    'brew-turca': {
      title: 'Turkish coffee: foam, low heat and patience',
      summary: 'The cezve, the extra-fine powder and how not to let it boil.',
      oneLine: 'In Turkish coffee, the powder goes into cold water, and low heat makes the difference.',
      inApp: 'The Turkish brewer is the fastest in the app after the capsule: 20 minutes per cup.',
      body: [
        'Turkish coffee uses the cezve, a small copper or brass pot with a long handle, and extra-fine ground coffee, almost talcum powder. Put cold water and the powder together, stir once and take it to very low heat. The foam that rises on top is part of the pleasure.',
        'The trick is not letting it boil. When the foam starts to rise, take it off the heat, repeat twice if you want more body and serve right away. Strong boiling burns the coffee and breaks the foam. Sugar, when used, goes in from the start.',
        'It is not strained. Wait about a minute for the powder to settle at the bottom of the cup and drink slowly, without reaching the end. The coffee is dense and strong: it is for a small pause, not a bottle.',
      ],
      tryToday: ['Use cold water and low heat.', 'Take it off the heat when the foam rises.', 'Wait for the powder to settle before drinking.'],
    },
    'brew-sifao': {
      title: 'Siphon: steam, vacuum and spectacle',
      summary: 'How the two-chamber brewer works and why it is so clean.',
      oneLine: 'The siphon mixes science and theater: the water rises, the coffee falls.',
      inApp: 'The siphon is one of the app\'s priciest brewers, and the one that earns the most coins along with the espresso.',
      body: [
        'The siphon has two glass chambers joined by a tube: the lower one with water and the upper one with the grounds. When heated, steam raises the pressure and pushes the water into the upper chamber, where it mixes with the coffee. So contact is an immersion with well-controlled temperature.',
        'When you remove the heat, the lower chamber cools, the pressure drops and creates a vacuum that pulls the coffee back through a cloth or paper filter. Contact usually lasts about a minute, with a gentle stir at the start and another before removing the heat.',
        'The result is clean, aromatic and sweet. It demands care with the flame and hot glass, and takes longer to set up and wash. It is a great choice for a special occasion, with time and no phone.',
      ],
      tryToday: ['Watch the water rise and fall with attention, no screen.', 'Stir gently and time one minute.', 'Taste it still warm and describe the aroma.'],
    },
    'brew-pano': {
      title: 'Cloth filter: the care no one sees',
      summary: 'The Brazilian cloth tradition and how to keep it clean.',
      oneLine: 'The cloth gives body and sweetness, but asks for care before and after each use.',
      inApp: 'The cloth filter is one of the app\'s first purchases, and the cheapest of the brewers.',
      body: [
        'The cloth filter is a Brazilian tradition. The fabric lets part of the coffee\'s oils through, so the cup comes out fuller-bodied and sweeter than a paper one. It is also reusable, which is good for the wallet and for the trash.',
        'To use it, scald the cloth with hot water to remove residue and warm it. Add the grounds, pour the water gradually, without hard boiling, and let it drip. Use water around 92 to 94 °C. Boiling the coffee with the grounds in gives a burnt, bitter taste.',
        'The care is what matters most: after use, wash only with running water, no soap, and keep the cloth submerged in clean water in the fridge, changing the water every day. Replace the cloth every few months, when it darkens or smells.',
      ],
      tryToday: ['Scald the cloth before using it.', 'Wash only with water and keep it in the fridge in clean water.', 'Compare the body with a paper-filter coffee.'],
    },
    'brew-phin': {
      title: 'Phin filter: the Vietnamese drip',
      summary: 'How to use the small metal filter and why it is so slow.',
      oneLine: 'The phin teaches waiting: the coffee falls drop by drop, with no hurry.',
      inApp: 'The app\'s phin filter is slow on purpose: 50 minutes per cup, at the pace of the drip.',
      body: [
        'The phin is a metal filter made of a chamber with tiny holes, a press and a lid. It rests on the glass and hot water passes through the grounds very slowly, because the press keeps them compacted. The coffee that comes out is strong, heavy-bodied and low in acidity.',
        'Basic use: put 2 tablespoons of medium-fine ground coffee in the chamber, press lightly, wet with a little hot water and wait 20 seconds. Then fill with water at about 92 °C, put the lid on and wait 4 to 6 minutes for the drip.',
        'The traditional way is with condensed milk at the bottom of the glass, and ice on a hot day. The phin goes well with robusta and dark roasts. For coffee without sugar, use less powder so it does not turn bitter.',
      ],
      tryToday: ['Wet the grounds first and wait 20 seconds.', 'Watch the drip without touching your phone.', 'Try it with condensed milk and ice.'],
    },
    'brew-capsula': {
      title: 'Capsule machine: convenience with attention',
      summary: 'What the capsule delivers, what it costs and how to get more out of it.',
      oneLine: 'The capsule is the fastest way to make a coffee. Speed also asks for attention.',
      inApp: 'The capsule machine is the app\'s fastest, 15 minutes per cup, and a small shortcut with a coin bonus.',
      body: [
        'The capsule machine makes one dose at a time: hot water passes under pressure through the ground and pre-dosed coffee inside the capsule. It is fast, clean and repeatable, which is why it is so popular in offices and in homes short on time.',
        'For better coffee, use fresh, filtered water, warm the machine before and do not leave water sitting in the tank for days. Pick the right dose: the short dose gives a denser coffee, the long one dilutes and loses flavor.',
        'The cost per cup is higher than ground coffee, and capsules create waste. There are recyclable capsules and collection programs; it is worth checking. Even when it is quick, enjoy the coffee without a screen: it is two minutes of a real pause.',
      ],
      tryToday: ['Make your next coffee with fresh, filtered water.', 'Try the short and long doses and compare.', 'Drink without looking at your phone.'],
    },
    'brew-coldbrew': {
      title: 'Cold brew: coffee made cold',
      summary: 'Why the long, cold extraction gives a sweet, low-acid coffee.',
      oneLine: 'In cold brew, time does the work that heat does in other methods.',
      inApp: 'Cold brew is the app\'s slowest brewer, 90 minutes per cup, and the most patient.',
      body: [
        'In cold brew, ground coffee steeps in cold or room-temperature water for 12 to 18 hours, in the fridge or out. The slow extraction pulls out fewer acids and less bitterness, and the drink comes out sweet, smooth and round-bodied.',
        'A simple recipe: 1 part coffee, coarsely ground, to 8 parts water, in a jar with a lid. Mix, let it rest for about 14 hours and strain through a paper or cloth filter. The concentrate keeps for a few days in the fridge in a closed container.',
        'Serve over ice and dilute to taste, usually half and half with water or milk. With less acidity, it suits medium and dark roasts and coffees with chocolate notes. For people with a sensitive stomach, it can be a good alternative.',
      ],
      tryToday: ['Set up a jar of cold brew for tomorrow.', 'Dilute half and half with water and ice.', 'Compare the sweetness with the same coffee hot.'],
    },
    'brew-agua': {
      title: 'Coffee water: 98% of the cup',
      summary: 'How the quality, hardness and temperature of the water change the flavor.',
      oneLine: 'Coffee is almost all water. Bad water ruins a good bean.',
      inApp: 'Brew with fresh water while the app\'s cup fills. Care matters more than equipment.',
      body: [
        'A cup of coffee is about 98% water, so what is in it matters a lot. Water with a lot of chlorine gives a chemical taste. Very hard water, rich in calcium and magnesium, can leave coffee dull and bitter and build limescale in the brewer. Very soft water, with no minerals, extracts poorly and leaves the flavor empty.',
        'A good rule: filtered water, with no smell and a little mineral content. Low-mineral bottled water usually works well. Do not use pure distilled water or water that has been boiled many times, because it loses oxygen and the coffee turns flat.',
        'Temperature counts too: 90 to 96 °C for most methods. If the water has just boiled, wait 30 to 60 seconds. For dark roasts, a little lower, near 90 °C, prevents bitterness.',
      ],
      tryToday: ['Swap the kettle water for fresh, filtered water.', 'Wait 30 seconds after boiling.', 'Compare the same coffee with tap and filtered water.'],
    },
    'brew-bloom': {
      title: 'Bloom: the first minute that changes everything',
      summary: 'Why wetting the grounds before pouring all the water improves the coffee.',
      oneLine: 'Fresh coffee releases gas. The bloom lets the gas out before you really start.',
      inApp: 'The app\'s cup starts slowly too: the first stage is for preparing, not rushing.',
      body: [
        'Freshly roasted coffee holds carbon dioxide inside the beans. When hot water touches the grounds, the gas escapes in bubbles and the grounds swell, like a small cloud. That is the bloom. If you pour everything at once, the gas gets in the way of the water touching the coffee, and the extraction turns uneven.',
        'The practice is simple: wet all the grounds with twice their weight in water, near 93 °C, and wait 30 to 45 seconds. Then continue with the rest of the water. The fresher the coffee, the more it swells. If it barely swells, the coffee is probably old.',
        'The bloom also works as a freshness thermometer. In coffees more than a month past roasting, there is hardly any foam. And in the ritual, it is a good moment to breathe and notice the aroma, which is strongest then.',
      ],
      tryToday: ['Do a 30-second bloom in your next pour-over.', 'Watch whether the grounds swell a lot.', 'Take a deep breath and notice the aroma then.'],
    },
    'brew-extracao': {
      title: 'Extraction: what comes out of the bean and when',
      summary: 'The compounds water pulls first and why the right point is a middle ground.',
      oneLine: 'Adjusting a coffee is adjusting the extraction. Neither too little nor too much.',
      inApp: 'The cup time in the app is the time of a real extraction: you can feel the difference when you wait.',
      body: [
        'When water passes through coffee, it pulls out compounds in an order: first the acids and lighter aromas, then the sugars and sweetness, and last the bitter ones and those that give dry body. That is why a short extraction is sour and salty, and a long one is bitter and dry.',
        'The ideal point is usually between 18% and 22% of the grounds\' weight dissolved in the drink, but that is measured with instruments. At home, taste is the guide: sour, barely sweet, short and thin flavor means under-extracted. Bitter, dry, with a burnt taste means over-extracted.',
        'Four knobs control extraction: grind, temperature, time and water ratio. Change one at a time. To extract more, grind finer, raise the temperature or lengthen the time. To extract less, do the opposite. Taking notes is what turns trial into learning.',
      ],
      tryToday: ['Brew the same coffee twice, changing only the grind.', 'Describe the flavor difference in one sentence.', 'Note which grind pleased you more.'],
    },
    'brew-moedor': {
      title: 'The grinder: the gear that changes coffee most',
      summary: 'Burr, blade and manual: what matters when choosing.',
      oneLine: 'If you are going to spend on one piece of gear, spend on the grinder.',
      inApp: 'Each brewer in the app asks for its own grind. The grinder is what lets you choose.',
      body: [
        'The grinder decides how even the grounds are. A blade grinder, like a small blender, cuts the bean unevenly: fine powder and large chunks come out at once, and extraction turns uneven. A burr grinder crushes the bean between two pieces and delivers much more similar particles.',
        'Burr grinders come manual and electric. Manual ones are cheap and portable, and give great results, but ask for an arm. Electric ones are faster and easier to adjust. Look for one with grind adjustment in small steps that is easy to clean.',
        'To look after it: grind only what you will use, clean the residue and oils with a brush from time to time and avoid grinding too many oily dark-roast beans, which stick. A good grinder lasts a long time and improves even ordinary coffee.',
      ],
      tryToday: ['Grind only the dose of coffee you will drink now.', 'Clean the grinder with a brush.', 'Note the setting you use most.'],
    },
    'brew-leite': {
      title: 'Coffee with milk: ratio, texture and temperature',
      summary: 'From the little pour to the cappuccino: what changes and how to get the milk right.',
      oneLine: 'Milk changes coffee. Knowing the ratio and temperature puts the cup in place.',
      inApp: 'Your coffee of the day can be black or with milk. The choice of bag and brewer decides the base.',
      body: [
        'There are many milk coffees, and the difference is in the ratio. The pingado is a little milk in a coffee. The Brazilian café com leite is usually half and half. The latte takes lots of milk and little foam. The cappuccino splits in thirds of espresso, hot milk and foam. The macchiato is an espresso with a touch of foam.',
        'Heated milk should stay between 60 and 65 °C. Above 70 °C it loses sweetness and tastes cooked. If you steam it, keep the tip just below the surface at the start to let air in and make foam, then sink it to create a whirl and a creamy texture.',
        'For the coffee to stand up to milk, it needs to be strong: espresso, moka, press or a more concentrated pour-over. Medium to dark roasts and traditional or extra-strong coffee work well. For plant milks, prefer ones made for coffee, which curdle less.',
      ],
      tryToday: ['Make one coffee with half milk and another with a third.', 'Heat the milk without going above 65 °C.', 'Note the ratio you preferred.'],
    },
    'taste-roda': {
      title: 'The coffee flavor wheel',
      summary: 'A map for naming what you feel in the cup.',
      oneLine: 'Saying what you feel is the first step to liking what you drink more.',
      inApp: 'In Profile, you mark the flavors you like. The wheel helps you find the words.',
      body: [
        'The coffee flavor wheel is a map created by professionals to describe what you feel in the cup. It starts from big groups at the center, such as fruity, floral, sweet, roasted and spicy, and opens outward into more specific names, such as citrus, jasmine, caramel or cinnamon.',
        'To use it, start at the center: does the coffee remind you of something sweet, sour, roasted? Then choose the nearest family and move outward, question by question. There is no wrong answer: the goal is to train attention, not to match what the label says.',
        'With practice, you notice that the same coffee changes as it cools: at first more aroma and acidity, later more sweetness and body. Try tasting hot, warm and cold, and note what shows up in each phase.',
      ],
      tryToday: ['Choose a wheel family: fruity, sweet or roasted.', 'Taste and try to find a more specific name.', 'Note in Profile a flavor that suits you.'],
    },
    'taste-acidez': {
      title: 'Acidity: the good brightness of coffee',
      summary: 'What acidity is in coffee and how it differs from sourness.',
      oneLine: 'Good acidity is freshness. Sourness is a flaw. The two get confused.',
      inApp: 'In Profile, you mark low, medium or high acidity. It is one of the preferences that helps most in choosing a coffee.',
      body: [
        'In coffee, acidity is not the same as sourness. It is the brightness that gives the drink life, like that of an apple, a citrus fruit or red berries. In high-altitude coffees, such as those from Kenya or Ethiopia, it is more pronounced. In dark-roast coffees, it is lower.',
        'The unpleasant sourness, tasting of vinegar or unsweetened lemon, shows up when the coffee was under-extracted or is old and fermented. A good test: good acidity comes with sweetness and fades fast. Dry sourness stays in the mouth and makes you want to stop.',
        'If you prefer low acidity, choose medium to dark roasts, coffees from Brazil and Sumatra and methods such as press or cold brew. To highlight acidity, choose light roasts, paper methods and slightly hotter water.',
      ],
      tryToday: ['Taste a Kenyan or Ethiopian coffee and a Brazilian one.', 'Describe the acidity as a fruit.', 'Mark in Profile whether you prefer low, medium or high.'],
    },
    'taste-amargor': {
      title: 'Bitterness: when it is good and when it is a mistake',
      summary: 'Why coffee turns bitter and how to make bitterness pleasant.',
      oneLine: 'A little bitterness is part of coffee. Too much means something went past the mark.',
      inApp: 'If your app cup ran long and the coffee is bitter, it is time to adjust the grind or the time.',
      body: [
        'Bitterness is a natural part of coffee. It comes from caffeine, roast compounds and chlorogenic acids. In small doses, it gives structure and balance, like dark chocolate. Many people learn to like it, and it pairs well with milk and sweets.',
        'Excessive bitterness, harsh and dry, shows up for three main reasons: too much extraction (fine grind, very hot water or long time), a very dark or burnt roast, and dirty gear with old oils. A brewer that is rarely washed makes coffee bitter even with a good bean.',
        'To reduce bitterness, grind coarser, lower the water temperature, shorten the time and use a lighter roast. If the coffee still stays bitter, check the gear and the bean\'s freshness. And remember: sugar masks, but does not fix the extraction.',
      ],
      tryToday: ['Grind coarser and compare the bitterness.', 'Wash the brewer thoroughly and taste again.', 'Note whether the bitterness dropped.'],
    },
    'taste-docura': {
      title: 'Sweetness: what makes a coffee tasty',
      summary: 'Where coffee sweetness comes from, even without sugar.',
      oneLine: 'A good coffee is sweet without sugar. That sweetness is the clue that something was done well.',
      inApp: 'When you mark caramel or chocolate in Profile, you are saying you like natural sweetness.',
      body: [
        'Coffee has natural sugars that roasting turns into caramel, honey, chocolate and cooked fruit. Sweetness appears when extraction is right: after the acids and before the bitters. That is why a well-extracted coffee seems sweet even without sugar.',
        'To bring out sweetness: use fresh, good-quality beans, an even grind and water at the right temperature. Avoid over-extracting. Coffees processed by the natural and honey methods tend to be sweeter, as do medium roasts.',
        'If you add a lot of sugar, try cutting it gradually, for instance half a spoon per week. The palate adapts and, over time, the coffee starts to show its own sweetness. And if the coffee is only sweet with sugar, it is worth swapping the bean for a fresher one.',
      ],
      tryToday: ['Taste the coffee without sugar and look for the sweetness.', 'Cut your sugar in half this week.', 'Compare two coffees and pick the sweeter one.'],
    },
    'taste-aroma': {
      title: 'Aroma: what the nose knows before the mouth',
      summary: 'Why smelling coffee is part of tasting it.',
      oneLine: 'A good part of what we call flavor is, in fact, smell.',
      inApp: 'Smell the grounds before starting the app\'s cup. It is a ten-second pause that changes the rest.',
      body: [
        'The receptors on the tongue sense only sweet, salty, sour, bitter and umami. Everything else we call flavor, like fruit, flowers and chocolate, comes from smell. Part of the smell arrives from the front, through the nose, and another part rises from behind, from the mouth to the nose, as you drink.',
        'That is why a cold makes coffee dull. To train, smell the dry grounds, then the wet grounds (the bloom) and finally the drink. Each phase reveals different notes: dry grounds are sweeter and roasted, wet ones more intense, the drink more complex.',
        'Drink in small sips, with a little air, so the aroma rises through the back of the nose. And look for cups with a wider mouth, which concentrate the smell. The time you take to notice is the time the coffee is worth.',
      ],
      tryToday: ['Smell the dry grounds, the wet ones and the drink.', 'Describe each phase with one word.', 'Drink in small sips, with a little air.'],
    },
    'taste-cupping': {
      title: 'Cupping: the professionals\' tasting',
      summary: 'How the standardized tasting that scores coffee is done.',
      oneLine: 'In cupping, every coffee gets the same treatment, and the difference is only the bean.',
      inApp: 'You can do a simple cupping at home, with identical cups and three coffees. It makes a great afternoon.',
      body: [
        'Cupping is the method tasters use to evaluate coffees. The same dose of each coffee is weighed, ground at the same size, in identical cups. Hot water is poured over the grounds, left for 3 to 5 minutes, the crust is broken with a spoon, the aroma is smelled and the foam is removed.',
        'After about 10 minutes, when the coffee cools a little, it is tasted with a spoon, slurping hard to spread the liquid around the mouth. Aroma, sweetness, acidity, body, balance and aftertaste, what remains after swallowing, are evaluated. Coffees get scores, and those with 80 points or more are considered specialty.',
        'At home you can do something similar: three different coffees, 12 g in each cup with 200 ml of water, equal time. Taste in silence, note what you felt before reading the label and only then find out which is which. You can learn a lot about your own taste.',
      ],
      tryToday: ['Prepare three coffees in identical cups, with the same recipe.', 'Taste without looking at the label and note impressions.', 'Find out which is which and compare with what you wrote.'],
    },
    'taste-defeitos': {
      title: 'Coffee defects: what goes wrong',
      summary: 'The odd tastes that show up in coffee and what they mean.',
      oneLine: 'Not every bad coffee is the brewer\'s fault. Some defects come in the bean.',
      inApp: 'If the app\'s cup came out bad, it was not your fault: it is worth learning to read what the coffee is saying.',
      body: [
        'Defects are beans that harm flavor. The most common are black, sour, green and broken beans, plus moldy and fermented ones. They come from harvesting at the wrong time, poor drying or damp storage. A lot with many defects tastes of earth, mold, medicine or vinegar.',
        'Some odd flavors show up in the cup: a rubber or phenolic taste can come from fermentation; a taste of paper, of old coffee or of an unwashed filter; a burnt taste, of a very strong roast; a stale, rancid tea-like taste, of coffee kept for months.',
        'To avoid them, buy from sellers who state the roast and origin, prefer sealed bags with a valve, store well and use within a month. And remember: if the coffee is always bad, try changing brand before changing the preparation.',
      ],
      tryToday: ['Look for the roast date on your coffee bag.', 'Point out the taste that bothers you most.', 'Try another brand, keeping the preparation the same.'],
    },
    'taste-harmoniza': {
      title: 'Coffee and food: pairings that work',
      summary: 'What goes with coffee and why.',
      oneLine: 'A coffee goes with what it contrasts or with what it echoes.',
      inApp: 'A pause with coffee and something small to eat is a complete ritual, no screen and no hurry.',
      body: [
        'There are two pairing logics. The first is contrast: a bitter, strong coffee with something sweet, like cake or dulce de leche, balances both. The second is similarity: a coffee with chocolate notes with a brownie, or a fruity coffee with a fruit tart, reinforces the same flavors.',
        'Acidic, bright coffees go with fruit, fresh cheese and buttered bread. Full-bodied, chocolatey coffees go with chocolate, almonds, carrot cake and cheese bread. And a short espresso suits the end of a meal, to close it.',
        'Avoid very spicy or very sour foods next to a delicate coffee, because they cover the flavors. And taste in order: first the coffee alone, then with the food, then the coffee again. That is how you notice what changed.',
      ],
      tryToday: ['Pick a coffee and a food that contrast.', 'Taste the coffee alone, with the food and alone again.', 'Note the pairing that worked best.'],
    },
    'taste-fresco': {
      title: 'Fresh coffee: how long it lasts and how to store it',
      summary: 'When coffee is at its best and how not to spoil it.',
      oneLine: 'Coffee loses aroma in weeks. Storing it well is half the taste.',
      inApp: 'The bag you equip in the app is your coffee of the day. In real life, freshness counts most.',
      body: [
        'After roasting, coffee goes through three phases. In the first days it releases a lot of gas and still tastes a bit green. Between one and three weeks it reaches its best point: aromatic, sweet and balanced. After about a month it starts to lose aroma and turn dull. Ground, this happens in minutes, which is why grinding on the spot is ideal.',
        'Four enemies of coffee: air, light, heat and moisture. Store it in an opaque, tightly closed jar, or in its own bag with a valve, away from the stove and the window. The fridge and freezer bring moisture and smells from other foods, and are not for everyday use. If you freeze, split into portions and use without refreezing.',
        'Buy small amounts that last two to four weeks, and look for the roast date, not just the expiry date. A good sign: the grounds give off a lot of aroma and bloom when wetted. Coffee with no smell and no foam is old coffee.',
      ],
      tryToday: ['Look for the roast date on your bag.', 'Swap the container for an opaque, tightly closed one.', 'Buy a smaller amount, to use in three weeks.'],
    },
    'taste-descritores': {
      title: 'Words to describe your coffee',
      summary: 'Simple vocabulary for talking about what you feel.',
      oneLine: 'You do not need to be an expert: three words already say a lot.',
      inApp: 'In Profile, marking body, acidity and flavor is building your coffee vocabulary.',
      body: [
        'People who describe coffee tend to use four axes. The first is aroma: floral, fruity, roasted, chocolatey. The second is acidity: low, medium or high, bright or soft. The third is body: light like tea, medium or full like milk. And the fourth is the finish, what remains in the mouth: short and clean, or long and sweet.',
        'A practical way to start is with three words: one for flavor, one for body and one for feeling. For example: \'chocolate, full, smooth\'. Or: \'citrus, light, bright\'. Over time the words get more specific, and you start to recognize patterns.',
        'Writing helps. Keep a small note with the coffee\'s name, the recipe and your three words. In two weeks you will notice what you like and dislike, and know what to buy next time.',
      ],
      tryToday: ['Describe today\'s coffee in three words.', 'Note the coffee\'s name and the recipe.', 'Compare with yesterday\'s coffee.'],
    },
    'health-cafeina': {
      title: 'Caffeine: how much is too much?',
      summary: 'How much caffeine is in each coffee and the limit considered safe.',
      oneLine: 'The dose makes the effect. Knowing how much you drink already settles half the doubts.',
      inApp: 'Your coffee bag and brewer change the rhythm, but caffeine is the same math: add up what you drank in the day.',
      body: [
        'Caffeine is a stimulant. A 150 ml cup of filter coffee usually has between 80 and 120 mg. A short 30 ml espresso, around 60 to 80 mg. Robusta coffee has about twice that of arabica. Concentrated cold brew and some energy drinks can have far more, so it is worth reading labels.',
        'Health authorities usually consider up to about 400 mg of caffeine a day safe for healthy adults, which is roughly three to four cups of filter coffee, and single doses of up to 200 mg. These limits are averages: people differ a lot, and some feel effects with far less.',
        'Signs of excess include nervousness, a racing heart, tremor, insomnia and stomach discomfort. This text is informational and does not replace medical advice: if you have a health condition, take medication or have doubts, talk to a professional.',
      ],
      tryToday: ['Add up the approximate caffeine of what you drank today.', 'Notice how you feel after each cup.', 'Note your comfortable limit.'],
    },
    'health-meia-vida': {
      title: 'Caffeine half-life: why the afternoon coffee gets in the way',
      summary: 'How long caffeine takes to leave the body and what that changes for sleep.',
      oneLine: 'Caffeine does not vanish when the effect fades. It stays in the body for hours.',
      inApp: 'The energy check-in and sleep go together: watch how your day changes with the time of your last coffee.',
      body: [
        'Caffeine\'s half-life is the time the body takes to eliminate half of it. On average it is around 5 hours, but ranges from about 3 to 7 hours between people. Pregnant women, people on certain medications and those with liver problems tend to clear it more slowly. Smokers, faster.',
        'That means a coffee at 4 pm still leaves half the caffeine in the body at 9 pm. Even if you fall asleep, sleep may become lighter and shorter without you noticing. Many people think the afternoon coffee does not matter, but measurements show it can reduce deep sleep.',
        'A practical rule is to stop drinking coffee 6 to 8 hours before bed. If you wake tired and make up for it with more coffee, the cycle repeats. Try for two weeks leaving your last coffee before 2 pm and watch sleep and energy.',
      ],
      tryToday: ['Note the time of your last coffee for three days.', 'Watch how sleep went on those nights.', 'Try stopping coffee after 2 pm.'],
    },
    'health-ansiedade': {
      title: 'Coffee and anxiety: what science suggests',
      summary: 'Why coffee can speed up the mind and how to adjust.',
      oneLine: 'Caffeine mimics the body\'s alert state. For someone already anxious, it can weigh heavily.',
      inApp: 'The energy check-in helps you see the link between coffee, sleep and mood across the week.',
      body: [
        'Caffeine blocks adenosine, a substance that gives the feeling of tiredness, and makes the body release adrenaline. The result is more alertness and energy, but also a faster heart, sweaty hands and racing thoughts in sensitive people. For those with an anxiety disorder, high doses can worsen symptoms.',
        'That does not mean everyone must cut coffee. Many people tolerate one or two cups well. It is worth observing how the body reacts: whether anxiety rises, whether sleep worsens, whether symptoms show up right after the coffee. Lowering the dose, drinking after eating and avoiding an empty stomach help.',
        'If you suspect coffee worsens your anxiety, try reducing gradually for two weeks, swapping for decaf or a tea, and note how you feel. This text does not replace professional advice. If anxiety gets in the way of daily life, see a health professional.',
      ],
      tryToday: ['Observe whether anxiety rises after coffee.', 'Try reducing one cup a day.', 'Note the effect in the energy check-in.'],
    },
    'health-gestacao': {
      title: 'Coffee in pregnancy and breastfeeding',
      summary: 'What recommendations usually say and why to talk to your doctor.',
      oneLine: 'In pregnancy and breastfeeding, the caffeine math changes.',
      inApp: 'If you use the app during pregnancy, adjust your bag and your daily dose with your doctor.',
      body: [
        'During pregnancy the body eliminates caffeine more slowly, and it crosses the placenta. That is why many health authorities recommend limiting intake to about 200 mg a day, equal to one or two small cups of filter coffee, adding up all sources: coffee, teas, soft drinks and chocolate.',
        'While breastfeeding, a small part of the caffeine passes into the milk. Moderate doses are usually accepted, but very young babies may get more fussy. Watching the baby\'s reaction and avoiding coffee close to feeds can help.',
        'These are general guidelines and vary from one country and professional to another. This text is informational and does not replace medical care: talk to your obstetrician or pediatrician about the right amount for you.',
      ],
      tryToday: ['Add up caffeine from all sources in the day.', 'Swap one cup for decaf.', 'Talk to your doctor about the ideal dose.'],
    },
    'health-hidratacao': {
      title: 'Coffee and hydration: the dehydration myth',
      summary: 'Does coffee count as fluid? What studies show.',
      oneLine: 'Coffee does not dehydrate. But water is still the base.',
      inApp: 'Drink a glass of water while the app\'s cup fills. It is a small habit that looks after the rest.',
      body: [
        'Caffeine has a mild diuretic effect, so many people believe coffee dehydrates. Studies with moderate intake show coffee contributes to fluid intake in a way similar to water, even in people who drink it daily. The diuretic effect is stronger in those who rarely drink coffee or at high doses.',
        'That does not mean coffee replaces water. Plain water has no caffeine, sugar or calories, and is the best way to quench thirst. A good habit is to follow each cup with a glass of water, especially on hot or exercise days.',
        'Watch for the signs: dark urine, dry mouth, headache and tiredness can point to too little water. If you drink a lot of coffee and feel this, raise your water for the day. People with specific health conditions should follow their doctor\'s advice.',
      ],
      tryToday: ['Drink a glass of water with every coffee.', 'Watch your urine color through the day.', 'Carry a water bottle when you go out.'],
    },
    'health-descafeinado': {
      title: 'Decaf: how it is made and what is left',
      summary: 'The methods that remove caffeine and whether flavor suffers.',
      oneLine: 'Decaf is not caffeine-free, but has far less.',
      inApp: 'In the evening, a decaf keeps the coffee ritual without costing sleep.',
      body: [
        'Decaffeinated coffee goes through a process that removes most of the caffeine from the still-green beans, usually about 97% or more. The most common methods use water, an approved solvent or carbon dioxide. The water process, sometimes called Swiss Water, uses no chemical solvents.',
        'Even so, a little caffeine remains: usually 2 to 15 mg per cup, against 80 to 120 mg in regular coffee. People with strict restrictions should take that into account. For flavor, modern methods preserve aroma well, and the difference from regular coffee has shrunk a lot.',
        'For a good decaf, look for fresh beans and a recent roast, as with any coffee. It can be an alternative for the evening, for people sensitive to caffeine, in pregnancy or when you want to cut back without giving up the ritual.',
      ],
      tryToday: ['Taste a fresh, well-brewed decaf.', 'Compare it with regular coffee in a blind tasting.', 'Use a decaf for your evening coffee.'],
    },
    'health-treino': {
      title: 'Coffee and training: help or hindrance?',
      summary: 'What is known about caffeine before exercise.',
      oneLine: 'For many people a coffee before training helps. For others it only gets in the way.',
      inApp: 'Pair coffee with your day: the energy check-in shows whether it helps your training.',
      body: [
        'Caffeine is one of the most studied substances in sport. At doses of about 3 to 6 mg per kg of body weight, taken 30 to 60 minutes before exercise, it can improve endurance, reduce the sense of effort and raise performance, mainly in long activities.',
        'But responses vary a lot. Some people feel tremor, a racing heart or stomach discomfort, and for them it can worsen training. Test the dose in light sessions, never on race or competition day, and avoid taking it late, so as not to hurt sleep, which is the base of recovery.',
        'Coffee itself, with water, is also a simple way to get caffeine. If you train early, a small cup before usually suffices. This text is informational: people with heart problems, high blood pressure or other conditions should talk to a doctor first.',
      ],
      tryToday: ['Test a small cup before a light workout.', 'Compare with a workout without coffee.', 'Note how your stomach and heart reacted.'],
    },
    'health-estomago': {
      title: 'Coffee and a sensitive stomach',
      summary: 'Why coffee bothers some people and what can help.',
      oneLine: 'Coffee can stimulate the stomach. Those who feel it should listen to the body.',
      inApp: 'The app\'s cold brew is the brewer of patience, and is usually gentler on the stomach.',
      body: [
        'Coffee stimulates stomach acid production and can relax the valve between the esophagus and the stomach, which contributes to heartburn and reflux in some people. It also stimulates the bowel, and many people notice urgency after the first morning coffee.',
        'Some strategies that help: drink it after eating rather than fasting, choose medium to dark roasts and low-acidity coffees, prefer cold brew or press, shrink the cup and drink slowly. Some people tolerate coffee with milk better.',
        'If the discomfort is frequent, strong or comes with pain, vomiting or weight loss, see a health professional. This text is informational and does not replace a diagnosis: coffee may only be a trigger of a condition that needs treatment.',
      ],
      tryToday: ['Drink your coffee after eating, not on an empty stomach.', 'Try a cold brew or a dark-roast coffee.', 'If the discomfort continues, talk to a doctor.'],
    },
    'health-tolerancia': {
      title: 'Caffeine tolerance and withdrawal',
      summary: 'Why the body gets used to it and how to cut back without a headache.',
      oneLine: 'Those who drink coffee daily need more to feel the same. Stopping all at once costs.',
      inApp: 'Reducing caffeine is a good challenge for the app: the ritual stays, the dose drops.',
      body: [
        'With daily use the body adapts to caffeine: it builds more adenosine receptors and needs a bigger dose to feel the same effect. That is tolerance. So the coffee that gave energy at first becomes, over time, just what brings you back to normal.',
        'Stopping suddenly can cause withdrawal: headache, tiredness, irritability and trouble concentrating, which usually appear 12 to 24 hours after the last dose and last two to nine days. It is not dangerous for most people, but it is uncomfortable and makes many give up.',
        'To cut down with fewer symptoms, reduce gradually: 10% to 25% each week, or swap one of the cups for decaf. Keep the ritual, with hot water, tea or a decaf. Drink water, sleep well and be patient with the first days.',
      ],
      tryToday: ['Swap one cup of the day for decaf.', 'Note what your day is like without that cup.', 'Reduce gradually, one week at a time.'],
    },
    'health-quando': {
      title: 'What is the best time for coffee?',
      summary: 'What is said about coffee right after waking and what really matters.',
      oneLine: 'There is no magic time. There is the time that does not hurt your sleep.',
      inApp: 'The daily check-in shows how your day is going: use it to find your best time.',
      body: [
        'The idea circulates that it is best to wait one to two hours after waking before coffee, because of cortisol, which rises in the morning. The evidence is limited, and the difference, if any, is small. If coffee right after waking works for you and causes no discomfort, there is no strong reason to change.',
        'What really matters is the time of your last coffee, because of caffeine\'s half-life, and what you feel. Drink when the body thanks you: after a light meal, mid-morning, or before an activity that needs focus. And avoid drinking by habit, without noticing.',
        'A good plan is two or three well-chosen coffees, spaced out, with the last before mid-afternoon. Paying attention to each one makes the ritual better than drinking without noticing through the day.',
      ],
      tryToday: ['Try having your first coffee after breakfast.', 'Set the time of your last coffee.', 'Watch your energy in the check-in for a week.'],
    },
    'ritual-sem-celular': {
      title: 'A coffee without the phone',
      summary: 'What changes when the cup has your whole attention.',
      oneLine: 'Coffee is one of the few moments when you can do nothing but drink.',
      inApp: 'That is exactly what Flip & Brew proposes: turn the phone over and let the coffee brew.',
      body: [
        'Drinking coffee while looking at a screen is a way of being neither in the coffee nor in the screen. Attention splits, the flavor passes unnoticed and the pause does not rest you. A coffee without the phone is short and gives back far more than a coffee accompanied by scrolling.',
        'To try it, leave the phone face down, out of reach, or on another table. Prepare the coffee calmly, smell it, look at the color and drink in small sips. If the urge to grab the phone appears, notice it and let it pass: it usually lasts under a minute.',
        'A coffee without the phone does not need to be long. Five minutes of full attention are worth more than half an hour divided. And when it ends, you go back to what you need to do with a slightly tidier head.',
      ],
      tryToday: ['Have your next coffee with the phone face down.', 'Notice three things: aroma, color and first sip.', 'Notice the urge to grab the phone and let it pass.'],
    },
    'ritual-pausa': {
      title: 'The pause that recharges',
      summary: 'Why short, well-made breaks improve focus.',
      oneLine: 'Resting is not wasting time. It is what keeps time good.',
      inApp: 'Each cup in the app is a real pause. The 5 to 10 minutes of a coffee count too.',
      body: [
        'Working non-stop seems productive, but attention drops over time. Short, regular breaks help the brain recover, and people who take breaks usually perform better afterwards. What matters is that the break really rests you, and looking at another screen does not.',
        'A good break has three ingredients: leaving the task, moving the body a little and letting the mind wander. Standing up, looking out the window, making a coffee and drinking it calmly brings all three. Ten minutes every hour or two already makes a difference.',
        'Plan the break before you need it. A fixed time for coffee, away from the desk, becomes a reference point in the day. And do not make up for it with work later: the break is part of the work, not a detour from it.',
      ],
      tryToday: ['Set two coffee breaks in your day.', 'Take each one away from the desk and without a screen.', 'Notice the difference in focus afterwards.'],
    },
    'ritual-conversa': {
      title: 'Really talking, over coffee',
      summary: 'Why the table with coffee invites listening.',
      oneLine: 'A cup in hand and the phone far away make a conversation easier.',
      inApp: 'The app\'s community will be born from this: people who brew coffee and really talk.',
      body: [
        'Studies on conversations show that the mere presence of a phone on the table, even switched off, lowers the sense of connection and the quality of what is said. A coffee works the opposite way: it gives the hands something to do, a calm rhythm and a reason to stay.',
        'For a good coffee conversation, leave the phones off the table, ask and listen without preparing the answer, and accept the silences. A short, real coffee is worth more than a dinner with everyone looking at the screen.',
        'Invite someone you like and have not seen in a while. Set a short time, half an hour, and a quiet place. The simple act of calling, with no pretext, is often what the person thanks you for most.',
      ],
      tryToday: ['Invite someone for coffee this week.', 'Keep the phones off the table.', 'Ask a question and listen to the end.'],
    },
    'ritual-manha': {
      title: 'The coffee morning: a starting ritual',
      summary: 'How the first minutes of the day change the rest.',
      oneLine: 'How you start the morning often says how it will go.',
      inApp: 'If the first thing in the morning is coffee, not the phone, the day already starts on your side.',
      body: [
        'The first minutes of the day carry special weight. Grabbing the phone right after waking fills the head with news, messages and comparisons before you have really woken up. A simple morning ritual, like making coffee, gives the day a start chosen by you.',
        'A good ritual has few steps and is easy to repeat: wake up, drink a glass of water, open the window, grind the coffee, wait for the water, brew and drink without a screen. In ten to fifteen minutes you start the day calmly and have already done something for yourself.',
        'If the phone is usually the first thing you pick up, leave it charging outside the bedroom. And if the day starts rushed, shrink the ritual to two minutes, but keep it. What matters is repetition, not duration.',
      ],
      tryToday: ['Leave your phone away from the bed tonight.', 'Make the morning coffee without a screen.', 'Note how the day started.'],
    },
    'ritual-trabalho': {
      title: 'Coffee as the start of focus',
      summary: 'Using coffee preparation as the signal that deep work is about to begin.',
      oneLine: 'A repeated gesture tells the mind it is time to concentrate.',
      inApp: 'Make the coffee, flip the phone and start: it is the same gesture the app proposes.',
      body: [
        'Short rituals help the brain switch modes. The same gesture, repeated before a task, becomes a signal. Grinding the coffee, waiting for the water and making a cup before starting work creates a passage between what came before and what comes now.',
        'A focus ritual can be simple: choose the day\'s most important task, make the coffee, close tabs and alerts, flip the phone face down and start. The fewer decisions after the coffee, the better: the goal is that the first thing to do is already ready.',
        'Define the end too: when the coffee is done, take a short pause. The rhythm of one cup per work block, 40 to 50 minutes, gives a natural structure. And use the app\'s cup to mark time without looking at the clock.',
      ],
      tryToday: ['Choose the most important task before making the coffee.', 'Flip the phone and work until the cup is done.', 'Take a short break and start again.'],
    },
    'ritual-atencao': {
      title: 'Mindfulness in a cup',
      summary: 'A five-minute exercise using coffee as an anchor.',
      oneLine: 'Paying attention to one thing is already a way of resting.',
      inApp: 'The app\'s cup fills while you practice: it is the anchor, and the phone is just a clock.',
      body: [
        'Mindfulness is noticing what is happening now, without judging. A coffee is a good anchor, because it has smell, warmth, color and taste, and lasts a few minutes. It needs no incense or perfect silence: only five minutes and the intention to be there.',
        'The exercise: hold the cup with both hands and feel the warmth. Smell slowly. Look at the color and the steam. Take the first sip and let the coffee rest a moment in the mouth before swallowing. Notice the taste change and what remains afterwards. When the mind wanders, and it will, return to the coffee without scolding yourself.',
        'Practicing this once a day helps you notice body tension and the thoughts that spin. It does not solve everything, but it trains returning to the present, which serves the rest of the day. If difficult thoughts come up, that is normal; if they are frequent, talk to a professional.',
      ],
      tryToday: ['Do the exercise with today\'s coffee.', 'Return to the coffee each time the mind wanders.', 'Note what you noticed.'],
    },
    'ritual-solitude': {
      title: 'Coffee alone: good solitude',
      summary: 'The difference between being alone and lonely, and how coffee helps.',
      oneLine: 'Being with yourself is a skill you can train.',
      inApp: 'The app\'s cup is a coffee alone: you, the cup and time.',
      body: [
        'Solitude and isolation are not the same. Isolation is being alone unwillingly, and it weighs. Solitude is choosing to be alone, and it can be a rest. People who learn to be well with themselves also tend to relate better, because they do not seek company to escape silence.',
        'Coffee is a good pretext for solitude. A corner table, a cup and nothing else. No phone, no required reading, no plan. Let thoughts come and go. Sometimes they bring a good idea, sometimes just tiredness, and both are useful.',
        'Start with ten minutes, once a week. If it is uncomfortable, that is normal: discomfort tends to ease with practice. If loneliness is heavy and constant, do not face it alone: reach out to people you trust or a professional.',
      ],
      tryToday: ['Have a coffee alone, without the phone, for ten minutes.', 'Let thoughts come without chasing them.', 'Note how you felt at the end.'],
    },
    'ritual-presente': {
      title: 'Being present: one cup at a time',
      summary: 'Why time only exists now and what coffee teaches about it.',
      oneLine: 'The cup in your hand is the only one that exists right now.',
      inApp: 'The app\'s cup only advances in the present: each offline minute is worth a minute.',
      body: [
        'Most everyday suffering comes from the past, which is gone, or the future, which has not come. The present, the instant in which you breathe, is the only one in which you can act. The Stoic tradition and many others repeat this idea: what is in your hands is this moment.',
        'Coffee teaches this simply. A cup is made, drunk and finished. You cannot drink yesterday\'s or tomorrow\'s. When we drink with attention, time seems to stretch: five minutes become a small whole interval.',
        'To practice, choose one activity a day and do only that: drinking coffee, walking, listening to someone. If the mind goes elsewhere, come back, without guilt. It is a muscle that strengthens little by little, and it improves how you feel about your own time.',
      ],
      tryToday: ['Choose one activity of the day to do fully.', 'Return to it whenever the mind leaves.', 'Note when time seemed to stretch.'],
    },
    'ritual-lento': {
      title: 'Slow coffee: the pleasure of waiting',
      summary: 'Why drawn-out methods are part of the taste.',
      oneLine: 'Some good things only exist when you are not in a hurry.',
      inApp: 'The app\'s cup takes its time on purpose. The wait is part of the coffee.',
      body: [
        'There is a slow-food movement, a slow-fashion one, and also slow coffee. The idea is simple: choose methods that take time, like the drip of the phin, the cloth filter or cold brew, and enjoy the wait instead of trying to shorten it. The result is usually better, and the preparation is also good for you.',
        'Hurry trains impatience. Waiting for water to cool a bit, watching coffee drip, not touching the phone between steps, all of it teaches you to tolerate the gap. It is a small training for a skill that serves in queues, traffic and difficult conversations.',
        'You do not need to be slow all day. Choose one coffee a day to be slow: the morning one, the afternoon one, the weekend one. And use the wait to look out the window, breathe or just stand still, without a task.',
      ],
      tryToday: ['Choose a slow method for today\'s coffee.', 'Use the wait without picking up the phone.', 'Notice how time passes.'],
    },
    'est-amor-fati': {
      title: 'Amor fati: loving what happens',
      summary: 'Accepting what happened is not giving in, it is ending the fight with the fact.',
      oneLine: 'You do not choose what happens. You choose what you do next.',
      inApp: 'An interrupted cup is not a failure: it is what happened, and the app records it so you can learn.',
      body: [
        'Amor fati, or love of fate, is a phrase Nietzsche popularized, but the idea is at the heart of Stoicism. Epictetus says not to ask for events to be as we want, but to want them as they are. It is not passive resignation: it is stopping spending energy on what already happened so you can use it on what comes next.',
        'In practice, when something goes wrong, the question changes. Instead of \'why me\', you ask \'what can I do with this\'. The obstacle becomes the path, as Marcus Aurelius says. This applies to a burned coffee, a lost day and much bigger problems.',
        'One way to train is, at the end of the day, to pick a setback and write what it allowed: a pause, a lesson, a conversation. Not everything has a bright side, and it does not need to. The goal is just to lessen how much we suffer over something we cannot change.',
      ],
      tryToday: ['Pick one setback from today.', 'Write what it allowed or taught.', 'Decide the next step in one sentence.'],
    },
    'est-memento': {
      title: 'Memento mori: remembering time ends',
      summary: 'Why thinking about finitude makes life lighter and clearer.',
      oneLine: 'Remembering that time is finite helps you choose better what to do with it.',
      inApp: 'Each offline minute that turns into a coin is time chosen, not lost.',
      body: [
        'Memento mori, \'remember you will die\', was a Stoic practice. It is not meant to sadden, but to clarify. Seneca said we do not have little time, we waste a lot. Marcus Aurelius reminded himself that life is short so as not to spend it on pettiness.',
        'Finitude works as a filter. Facing a deadline, small worries lose weight and important things become clear: people, meaningful work, free time. Many people report that after a health scare or a loss they started to live with more attention.',
        'You can practice without drama. Once a week, ask: if this year were the last, what would I keep and what would I drop? It is not to decide everything at once, only to notice what no longer deserves your time. And then, have a coffee, calmly.',
      ],
      tryToday: ['Ask yourself what you would keep and what you would drop.', 'Pick one small thing to drop this week.', 'Do something worth your time today.'],
    },
    'est-premeditatio': {
      title: 'Premeditatio malorum: rehearsing what can go wrong',
      summary: 'Imagining the worst beforehand helps you act more calmly.',
      oneLine: 'We suffer more in imagination. So it is worth using imagination in our favor.',
      inApp: 'Before starting a cup, think about what could pull you to the phone, and decide what to do.',
      body: [
        'Premeditatio malorum, the premeditation of evils, is a Stoic exercise: before starting something, imagine what could go wrong. It is neither pessimism nor fixation on the worst. It is preparation. Seneca said that what was foreseen hurts less, because it loses the power of surprise.',
        'The exercise has three steps. Imagine what could fail in a plan, for example a hard meeting, a trip, a day without the phone. Think about what is within your reach to do if it happens. Then move on, without brooding. The rehearsal takes the anxiety out of uncertainty.',
        'In the app, you can use it before each cup: \'what could take me out of here?\'. Notification, boredom, habit. Have an answer ready: breathe, take a sip, look out the window. When the urge comes, you will have already rehearsed what to do.',
      ],
      tryToday: ['Pick a plan for tomorrow and imagine what could fail.', 'Set a response for each risk.', 'Move on without brooding.'],
    },
    'est-visao-alto': {
      title: 'The view from above',
      summary: 'Looking at your life from afar to see things at the right size.',
      oneLine: 'From above, almost every problem shrinks and almost everyone gets closer.',
      inApp: 'In Wellbeing, the weekly summary is a view from above of your time.',
      body: [
        'The view from above is an exercise that appears in Marcus Aurelius: imagining yourself rising and looking from there at the world, cities, people, eras. Seen from above, the problem that seemed huge becomes a tiny dot, and the person who irritated you becomes just another, with their own fears.',
        'To practice, close your eyes for a minute. Imagine your body in the chair, then the room, the building, the street, the city, the country, the planet. Then bring back the question that worries you and ask: from here, at a bigger scale, how much does it weigh? Often, less than it seemed.',
        'This does not diminish what matters: what is important stays important, and the exercise helps tell the difference. A simple version is to look at a whole week at once rather than each day. The app does this for you in Wellbeing.',
      ],
      tryToday: ['Do the view from above for one minute.', 'Bring a worry and see its size from there.', 'Look at your whole week in Wellbeing.'],
    },
    'est-diario': {
      title: 'Stoic journal: morning and night',
      summary: 'A short record morning and night, in the style of Seneca and Marcus Aurelius.',
      oneLine: 'Writing three lines a day makes the day less loose.',
      inApp: 'The energy check-in is a mini diary: one answer a day, with history in Wellbeing.',
      body: [
        'The Stoics wrote. Marcus Aurelius left the \'Meditations\', notes to himself. Seneca described a habit: at night, reviewing the day without punishing yourself, asking what you did well, where you erred and what can improve. Writing gives shape to what is loose in the head, and seeing things on paper lifts the fog.',
        'A simple journal has two parts. In the morning: what is my intention today, and what could take me off course? At night: what did I do well, where did I err and what will I do differently tomorrow? Three lines are enough. Consistency matters more than quantity.',
        'Over weeks, the journal shows patterns: what repeats, what improves, what tires. Pair it with coffee: a cup, a notebook and five minutes. And once in a while reread what you wrote a month ago: it tends to be instructive.',
      ],
      tryToday: ['Write an intention for tomorrow morning.', 'At night, review the day in three lines.', 'Reread the week\'s notes.'],
    },
    'est-raiva': {
      title: 'Anger: the gap before the reply',
      summary: 'What Seneca taught about waiting before reacting.',
      oneLine: 'Anger grows in the impulse. The gap takes it apart.',
      inApp: 'A coffee is a natural gap: make it before answering that message.',
      body: [
        'Seneca wrote a whole treatise on anger. For him, anger is not a lightning bolt from outside: it is born from a judgment, from thinking we were offended and must react now. The first movement, the heat in the chest, is involuntary. What comes next, accepting anger or not, is still a choice.',
        'The best remedy, he said, is delay. Give time time. Breathe, drink water, leave the room, count to ten. Almost always anger fades with the minutes, and the reply that comes after is clearer and fairer. Messages written in anger and never sent spare a lot of grief.',
        'Make a coffee when you feel anger rise. The gesture of grinding, waiting for the water and pouring occupies the hands and gives the head the minutes it needs. Then ask: what do I really want from this reply? And answer that.',
      ],
      tryToday: ['When anger rises, make a coffee before replying.', 'Write the reply but only send it after half an hour.', 'Ask what you really want.'],
    },
    'est-virtudes': {
      title: 'The four virtues and the cup of each day',
      summary: 'Wisdom, courage, justice and moderation in small gestures.',
      oneLine: 'Virtue is not something big. It is what you do with small things.',
      inApp: 'Each cup is a chance to train moderation: it does not need more, only attention.',
      body: [
        'For the Stoics, the good life is the life of virtue, and the main virtues are four: wisdom, knowing what is good and what is not; courage, acting well even when afraid; justice, treating others as they deserve; and moderation, not being carried away by excess. They are trained in daily life, not in grand gestures.',
        'In everyday life with coffee, moderation shows in knowing when to stop. Wisdom, in noticing what the body asks. Courage, in choosing a coffee without the phone and feeling the discomfort of sitting still. Justice, in serving the other first, or paying a fair price for the bean and the people who grew it.',
        'Choose one virtue a week and look for a small practice of it each day. At night, ask: where did I act with this virtue today? Where not? It is not blame, it is attention. Over time, character forms this way, one cup at a time.',
      ],
      tryToday: ['Choose a virtue for this week.', 'Look for a small gesture that practices it.', 'At night, note where you lived it.'],
    },
    'est-impressoes': {
      title: 'Impressions: the space between fact and reaction',
      summary: 'Epictetus and the pause that changes what we feel.',
      oneLine: 'Between what happens and what we do, there is a gap. Freedom lives there.',
      inApp: 'The urge to grab the phone is a reaction. The app\'s cup is the gap.',
      body: [
        'Epictetus taught that it is not things that disturb us, but the judgments we make about them. When something happens, we receive an impression: \'this is terrible\', \'this is an insult\'. The impression arrives by itself. What we can do is examine it before accepting it.',
        'The practice is a short pause, with a question: \'this is an impression, not necessarily reality. What actually happened? What is just my interpretation?\' Separating fact from judgment tends to lower the intensity of the reaction and opens space to choose a response.',
        'Train on small things: a stalled traffic jam, a curt message, a notification. Feel the urge and name it: \'I am having the impression that...\'. Then decide. The more you do it, the more the gap grows, and life is less steered by triggers.',
      ],
      tryToday: ['Name one impression from today: \'I am having the impression that...\'.', 'Separate the fact from the interpretation.', 'Decide your response after the pause.'],
    },
    'est-tempo': {
      title: 'Your time is your only possession',
      summary: 'Seneca and the inventory of hours.',
      oneLine: 'No one can give your time back. That is why it is what you should protect first.',
      inApp: 'Every offline minute is a minute reclaimed. The app only counts time you chose.',
      body: [
        'In the first of his letters, Seneca asks Lucilius to claim his time for himself. He notes that people guard money and possessions carefully, but hand out time uncounted, to whoever asks and for whatever. Time, he said, is the only thing that truly belongs to us, and the only one that cannot be returned.',
        'One exercise is to take an inventory: at the end of the day, note where time went. Work, rest, people, screens. No guilt, just observation. Many discover, with surprise, hours they did not choose, endless scrolling, meetings without agenda, other people\'s urgencies.',
        'Then protect what is yours: a block of time a day without screens, a gentle refusal of something that does not matter, a coffee without hurry. What you give to time, it returns in attention, and that is what the app measures: chosen minutes, one by one.',
      ],
      tryToday: ['Take an inventory of your day, without guilt.', 'Choose a block of time to protect.', 'Say a gentle no to something that does not matter.'],
    },
    'anti-hormese': {
      title: 'Hormesis: stress in the right dose',
      summary: 'Why a little discomfort strengthens and too much breaks.',
      oneLine: 'A small dose of stress makes body and mind stronger.',
      inApp: 'The app\'s long cups are a small, voluntary discomfort: going without the phone and growing from it.',
      body: [
        'Hormesis is the phenomenon where a small dose of something that would be harmful in excess brings benefit. Exercise is the clearest example: lifting weights stresses the muscle, which recovers stronger. Short fasting, brief cold and intellectual effort follow the same logic: a one-off stress triggers a response that leaves the system better.',
        'The central point is the dose. Too little does not stimulate, too much hurts. The useful zone sits a bit above comfort and well below the limit. And rest is part of it: strength shows up in recovery, not during effort. Someone who trains every day without rest does not improve, only wears down.',
        'For a wellbeing routine, the idea is to apply small voluntary stresses: ten minutes without the phone, a whole cup without opening the app, a walk in light rain. Increase gradually and rest. Antifragility is built in doses.',
      ],
      tryToday: ['Choose a small, voluntary discomfort for today.', 'Increase it a little next week.', 'Make sure you rest after the effort.'],
    },
    'anti-halteres': {
      title: 'The barbell strategy',
      summary: 'Safety on one side, small risk on the other, nothing in the middle.',
      oneLine: 'Protect the essential and risk a little on things with big upside.',
      inApp: 'The app protects your basic time and leaves room to try new brewers and routines.',
      body: [
        'Taleb\'s barbell strategy splits resources into two extremes: most in something very safe and a small part in high-risk, high-reward bets. The middle is avoided, where you risk a lot for a modest return. The worst that can happen is losing the small part, and the best has no ceiling.',
        'Applied to time and routine, it can look like this: a stable core, such as sleep schedule, a walk and a coffee without screens, which you do not negotiate; and a slice of experimentation, such as a strange course, a new method, a conversation with someone you do not know. Most fail, and that is fine. One or two change something.',
        'For coffee, the equivalent is keeping your everyday coffee and, once a week, trying something very different. The risk is losing a cup. The possible gain is finding a new favorite. Few cheap bets, and lots of curiosity.',
      ],
      tryToday: ['Define your stable core for the week.', 'Reserve a small slice to experiment.', 'Try a coffee very different from your usual.'],
    },
    'anti-opcoes': {
      title: 'Optionality: the right to choose later',
      summary: 'Keeping doors open costs little and is worth a lot.',
      oneLine: 'An option is the freedom to act without the obligation to act.',
      inApp: 'Having several brewers and cups is a form of optionality: you choose as the day asks.',
      body: [
        'An option gives the right, but not the obligation, to do something in the future. In finance it is a contract; in life it is any situation where you can take a gain if it shows up and ignore it if not. Taleb treats optionality as one of the sources of antifragility: those with options gain from variation and uncertainty.',
        'In practice, options are things like having reserve money, learning an extra skill, keeping contacts, having more than one way to solve the same problem. The cost is small and regular, and the benefit appears when things change. That is why people with diversified skills tend to cope better in uncertain times.',
        'In daily life, keep doors open when the cost is low: a short course, one more conversation, a new method. Avoid long, irreversible commitments with little information. And when an option is worth it, exercise it without regret.',
      ],
      tryToday: ['List two cheap options you can open.', 'Postpone an irreversible commitment for a week.', 'Learn something small outside your field.'],
    },
    'anti-redundancia': {
      title: 'Redundancy: the slack that saves',
      summary: 'Why having a little spare makes everything more resilient.',
      oneLine: 'Total efficiency is fragile. A little slack is safe.',
      inApp: 'The brewer discount rewards consistency, and slack in the day leaves room for it.',
      body: [
        'Redundancy is having more than strictly necessary: two kidneys, a spare tire, a cash reserve. From an efficiency viewpoint it looks like waste. But it is what lets you carry on when something fails. Systems with no slack, optimized to the limit, break at the first surprise.',
        'In routine, redundancy is leaving margin. Leaving with more time than the trip needs, having a simple meal ready, two possible times for the same task, a plan B for the bad day. A 100% full calendar cannot absorb a delay, and turns into stress.',
        'For the offline coffee habit, the same holds: have an alternative time if the first fails and accept the short cup as a win on a rushed day. Slack is not weakness, it is what keeps the habit standing when life squeezes.',
      ],
      tryToday: ['Leave 20% slack in tomorrow\'s calendar.', 'Have an alternative time for your offline coffee.', 'Prepare a plan B for the bad day.'],
    },
    'anti-erros': {
      title: 'Failing cheap and learning fast',
      summary: 'Small mistakes as information, not defeat.',
      oneLine: 'Small, frequent errors teach more than one lucky success.',
      inApp: 'The interrupted cup earns proportionally and becomes data: it is failing cheap.',
      body: [
        'In antifragile systems, small mistakes are fuel. People who try many small things and learn from each failure advance faster than those waiting to get it right the first time. It is the logic of trial and error: each cheap mistake eliminates a path and shows the next.',
        'The condition is that the mistake is small and reversible. Erring on a coffee is cheap. Erring on a huge, irreversible decision is not. So the trick is to turn big decisions into a series of small steps that give feedback before you have committed too much.',
        'Change your relationship with error: instead of \'I failed\', ask \'what did this teach me?\'. Note what you tried and what you saw. Over time you accumulate a set of useful mistakes nobody else has, and that is what becomes experience.',
      ],
      tryToday: ['Try one small new thing this week.', 'Note what went wrong and what it taught.', 'Swap \'I failed\' for \'what I learned\'.'],
    },
    'anti-treino': {
      title: 'Progressive overload: growing gradually',
      summary: 'How to raise the challenge without breaking.',
      oneLine: 'Those who raise a little at a time go further than those who try everything at once.',
      inApp: 'The app\'s goals grow with you: from half an hour to four hours offline, at your pace.',
      body: [
        'Progressive overload is the principle of training: raise the load a little beyond what the body already does, wait for adaptation and repeat. It applies to muscles, to running, to study and to habits. What keeps the process safe is the small step and the rest between stairs.',
        'Applied to offline time: if today you stay half an hour away from the phone, do not jump to four hours. Go up to forty minutes, then an hour, and only then advance. If a week goes badly, go back a step without guilt. The goal is to build a base that holds up in real life.',
        'Use the app\'s daily goal as the stair: choose a goal that is a little uncomfortable, not impossible. When it gets easy for two weeks, raise it. That is how a fragile habit becomes a robust one and, with luck, an antifragile one.',
      ],
      tryToday: ['Set an offline goal a little above the current one.', 'Hold it for two weeks before raising.', 'If you fail, go back a step, without guilt.'],
    },
    'dig-tela': {
      title: 'Screen time: how much is too much?',
      summary: 'What matters more than the number of hours.',
      oneLine: 'Less important than how long is what you do with it and what you stop doing.',
      inApp: 'Wellbeing shows your screen time, so you can look at the number without judgment.',
      body: [
        'There is no magic number of screen hours that fits everyone. What research points to is that what weighs most is the type of use and what it replaces. Using the screen to talk to someone dear or learn something differs from endless scrolling. And the bigger problem is usually what the screen takes: sleep, movement and conversations.',
        'Signs that use has gone too far: picking up the phone without deciding to, feeling anxious when it is far, losing track of time, sleeping worse, giving up things you like. Signs of healthy use: you decide when to use it and for what, and you can stop without effort.',
        'Start by observing, without blaming yourself. See in Wellbeing how many times you unlock a day and at what hours. Then choose one small change, like leaving the phone outside the bedroom at night, and track the effect. Small, sustained changes beat big promises.',
      ],
      tryToday: ['Look at your screen time and unlocks, without judging.', 'Choose one small change for this week.', 'Compare the number seven days from now.'],
    },
    'dig-rolagem': {
      title: 'Infinite scroll: why it is so hard to stop',
      summary: 'How feeds were designed to have no end.',
      oneLine: 'An endless feed does not give the signal to stop. You have to create your own.',
      inApp: 'The app\'s cup has a visible end: when it fills, it is over. The opposite of a feed.',
      body: [
        'Many apps are made to last. There is no page end, new content appears by itself and rewards, like likes and news, arrive at unpredictable intervals. This kind of variable reward is known to hold attention, which is why it is hard to stop even when you want to.',
        'Stopping is not a matter of weakness. It is resisting something designed to be resistant. The way out is to create friction and artificial endings: set a time before opening, use a timer, take the app off the home screen, turn off autoplay and log out when finished.',
        'Another strategy is to substitute: when the urge to scroll appears, have an alternative ready, like drinking a coffee, looking out the window or reading two pages. The urge passes in a few minutes if you do not feed it. With practice, the gap between impulse and action grows.',
      ],
      tryToday: ['Take the app you scroll most off the home screen.', 'Set a timer before opening.', 'Have an alternative ready for the urge.'],
    },
    'dig-multitarefa': {
      title: 'Multitasking: the myth of the brain that does everything',
      summary: 'Why switching between tasks has a price.',
      oneLine: 'The brain does not do two demanding things at once. It switches, and every switch costs.',
      inApp: 'The app\'s cup is a single task: staying offline. One thing at a time.',
      body: [
        'When we think we are doing two things at once, we are almost always switching quickly between them. Each switch costs time and energy, and leaves a residue of attention on the previous task. Studies show multitasking on demanding activities raises errors and takes longer than doing one at a time.',
        'Interruptions make it worse. After a notification, it can take several minutes to return to the previous level of concentration. A workday with dozens of interruptions leaves little time of real focus, and the feeling of tiredness without having done the important.',
        'To change, group similar tasks, leave blocks without interruption, turn off notifications and close what you will not use. Pair it with coffee: a 40-minute block, one task, phone face down. And use the break for what is urgent instead of letting things invade the block.',
      ],
      tryToday: ['Choose a single task for the next 40-minute block.', 'Close tabs and turn off notifications.', 'Handle messages only during the break.'],
    },
    'dig-fronteiras': {
      title: 'Digital boundaries: where the phone does not go',
      summary: 'Creating places and hours without screens, without relying on willpower.',
      oneLine: 'It is easier to change the environment than yourself.',
      inApp: 'The app was made to create a phone-free time. Pair it with a place.',
      body: [
        'Willpower tires. What works better is changing the environment so the right behavior gets easier. Digital boundaries are simple rules of place and hour: the phone does not go to the dinner table, to bed, to the bathroom, to the first hour of the morning.',
        'Start with one. The most common and effective is charging the phone outside the bedroom and using an ordinary alarm clock. Others: a basket at the entrance to put the phone in when you arrive, a fixed time for social media, notifications only from people.',
        'Pair the rule with your coffee: the morning and afternoon coffee without the phone. Tell the people you live with, so the agreement is everyone\'s, not just yours. Boundaries last longer when others respect them too.',
      ],
      tryToday: ['Choose a place in the house without the phone.', 'Charge the phone outside the bedroom tonight.', 'Agree on the rule with the people you live with.'],
    },
    'dig-fome': {
      title: 'Novelty hunger: the habit of checking',
      summary: 'Why we look at the phone without wanting anything.',
      oneLine: 'Checking the phone is often a small relief from boredom, and boredom is the trigger.',
      inApp: 'Recording what interrupts the cup, in Result, shows how much boredom pulls.',
      body: [
        'Many people pick up the phone with no reason. It is an automatic gesture to fill an empty moment. The brain likes novelty, and each check has a chance of bringing something new. Over time it becomes a habit: a trigger (boredom, waiting, discomfort), an action (picking up the phone) and a small reward.',
        'To change, the first step is noticing the trigger. When the hand goes to the phone, ask: what am I feeling right now? Tiredness, boredom, anxiety, loneliness? Naming helps you choose. The second step is having an alternative response, like taking a deep breath, stretching or drinking water.',
        'Boredom, by the way, is useful: it is the space where the mind organizes itself and ideas appear. Learning to stay in boredom for a minute, without filling it, is valuable training. A coffee without a screen is a good place for it. In the app\'s Result, note what interrupted the cup: it is the clue to your trigger.',
      ],
      tryToday: ['Notice what you feel before picking up the phone.', 'Have an alternative: breathe, stretch or drink water.', 'Stay a minute in boredom, without filling it.'],
    },
    'sleep-rotina': {
      title: 'Sleep routine: what helps most',
      summary: 'A fixed schedule, setting and simple habits that improve the night.',
      oneLine: 'Sleep responds to regularity more than to any trick.',
      inApp: 'Wellbeing shows your offline time at night. A good night starts with the screen far away.',
      body: [
        'The body runs on rhythms. Going to sleep and waking at similar times every day, weekends included, is one of the measures that helps sleep most. The internal clock learns the time to get sleepy and the time to wake, and sleep gets deeper and more continuous.',
        'Small adjustments help: a dark, quiet, cool bedroom; the bed only for sleeping; dimmer light in the last hour; avoiding heavy meals, alcohol and caffeine late; and keeping the phone out of reach. A short routine before bed, like a shower, light reading and slow breathing, tells the body it is going to slow down.',
        'If you do not fall asleep in about 20 minutes, get up, do something calm in low light and return when sleep comes. Frequent insomnia, loud snoring or constant tiredness may have causes needing medical evaluation. This text is informational and does not replace professional care.',
      ],
      tryToday: ['Set a bedtime and wake time for the week.', 'Leave the phone away from the bed tonight.', 'Create a short ten-minute routine before bed.'],
    },
    'sleep-luz': {
      title: 'Light: the body\'s clock',
      summary: 'How daylight and night light regulate sleep.',
      oneLine: 'Light is the main signal the body uses to know what time it is.',
      inApp: 'Each offline hour at night spares your sleep from the screen\'s blue light.',
      body: [
        'The body uses light to set the internal clock. Strong morning light says the day has started, and helps make you sleepy at the right time at night. That is why five to fifteen minutes outdoors soon after waking is one of the simplest measures to improve sleep. Even on a cloudy day, light outside is much stronger than indoors.',
        'At night the opposite happens: strong, bluish light, like that of screens and some bulbs, can delay melatonin release and the feeling of sleepiness. Lowering light in the last hour and using warm, dim light in the bedroom helps. Screens with a filter help a little, but the content also keeps the mind active.',
        'A simple plan: go out into natural light in the morning, and at night switch off strong lights, put the phone aside an hour before and sleep in the dark. For people who work nights, the adjustment is harder, and it is worth talking to a professional about the best way.',
      ],
      tryToday: ['Spend 10 minutes outdoors this morning.', 'Dim the house lights in the last hour.', 'Put your phone aside an hour before sleep.'],
    },
    'sleep-cochilo': {
      title: 'Naps and coffee: the caffeine nap',
      summary: 'When a short nap helps and the trick of drinking coffee before it.',
      oneLine: 'A short nap, at the right time, recharges without hurting the night.',
      inApp: 'If the afternoon drags, a nap and a short coffee can save the day, as long as it is before 3 pm.',
      body: [
        'A 10 to 20 minute nap in the early afternoon, usually between 1 and 3 pm, tends to improve alertness without leaving that heavy feeling of having slept too much. Long naps, over 30 minutes, can cause sleep inertia: drowsiness and confusion on waking. Naps too late hurt the night\'s sleep.',
        'There is a trick known as the caffeine nap: drinking a short coffee right before lying down for a nap of about 20 minutes. Caffeine takes about 20 to 30 minutes to take effect, so it starts to act as you wake, adding to the rest. It works for some people and not for others.',
        'To nap well: a dark, quiet place, an alarm ringing at 20 minutes, the phone out of sight. If you need long naps every day, or feel too sleepy even when sleeping well, it is worth talking to a health professional. This text is informational and does not replace medical advice.',
      ],
      tryToday: ['Try a 20-minute nap, with an alarm.', 'Try a short coffee before it.', 'Avoid napping after 3 pm.'],
    },
    // gen:articles:end
  },
  practices: {
    tedio: { title: 'Accept boredom for ten minutes, without a screen.', text: 'Small chosen discomforts train the calm you need when the day gets tough.' },
    janela: { title: 'Look out the window for five minutes.', text: 'No phone, no music. Just see what is out there and notice what the mind does.' },
    caminhada: { title: 'Walk for fifteen minutes without headphones.', text: 'Listen to what is around you. Walking without stimulation is one of the simplest attention workouts.' },
    carta: { title: 'Write three lines by hand about your day.', text: 'Seneca wrote letters to think. Three lines already separate what happened from what you told yourself.' },
    refeicao: { title: 'Have a meal without a screen.', text: 'Chew slowly and notice the taste. The meal stops being a gap between videos.' },
    agua: { title: 'Drink a glass of water before picking up your phone.', text: 'The gesture creates a pause between the impulse and the action.' },
    controle: { title: 'List what is and is not up to you.', text: 'Two columns on a sheet of paper. Spend your energy only on the first.' },
    respirar: { title: 'Breathe deeply ten times before answering a message.', text: 'If it still feels urgent, answer. Often the urgency fades.' },
  },
  items: {
    v60: { name: 'V60 pour-over', blurb: 'Clean and light. Fills the cup in 45 minutes.' },
    press: { name: 'French press', blurb: 'Full body. Asks for a whole hour.' },
    moka: { name: 'Moka pot', blurb: 'Strong and quick. 30 minutes.' },
    chemex: { name: 'Chemex', blurb: 'For those who can last 75 minutes.' },
    cloth: { name: 'Cloth filter', blurb: 'The classic from grandma’s kitchen. 55 minutes.' },
    melitta: { name: 'Melitta dripper', blurb: 'Simple and reliable. 40 minutes.' },
    aeropress: { name: 'AeroPress', blurb: 'Pressure and a short wait. 35 minutes.' },
    turkish: { name: 'Turkish cezve', blurb: 'Short, dense coffee on a slow boil. 20 minutes.' },
    siphon: { name: 'Siphon', blurb: 'Glass, steam and patience. 50 minutes.' },
    mugg: { name: 'Moss green mug', blurb: 'Enameled, trail-colored.' },
    mugr: { name: 'Terracotta mug', blurb: 'Fired clay, warm in the hand.' },
    mugk: { name: 'Matte black mug', blurb: 'Understated, for the early-morning coffee.' },
    cupb: { name: 'Cobalt cup', blurb: 'Porcelain with a blue band.' },
    cupg: { name: 'Olive cup', blurb: 'Porcelain with an olive band.' },
    cupo: { name: 'Ochre cup', blurb: 'Porcelain with a matte gold band.' },
    camp: { name: 'Camp mug', blurb: 'Mountain series. White enamel, blue rim, wear marks.' },
    peak: { name: 'Peak cup', blurb: 'Mountain series. A ridge on the horizon of the cup.' },
    summit: { name: 'Summit mug', blurb: 'Mountain series. Dark as the night before the climb.' },
    phin: { name: 'Phin filter', blurb: 'Vietnamese, drop by drop. 50 minutes.' },
    drip: { name: 'Electric drip maker', blurb: 'Press and go. 40 minutes.' },
    coldbrew: { name: 'Cold brew', blurb: 'Cold and patient. 90 minutes.' },
    capsule: { name: 'Capsule machine', blurb: 'Easy and fast, no ceremony. 15 minutes.' },
    espresso: { name: 'Espresso machine', blurb: 'Bar-level pressure. 25 minutes.' },
    paper: { name: 'Paper cup', blurb: 'To go. Simple and honest.' },
    americano: { name: 'Classic straight glass', blurb: 'The clear counter glass, a classic of the little coffee.' },
    bowl: { name: 'Café au lait bowl', blurb: 'To hold with both hands.' },
    irish: { name: 'Glass mug', blurb: 'With a handle, to see the coffee inside.' },
    double: { name: 'Double-wall glass', blurb: 'Barely warms your hand and shows the coffee.' },
    travel: { name: 'Travel tumbler', blurb: 'Keeps it hot on the road.' },
    "night-moon": { name: 'Moon cup', blurb: 'Night series. For coffee after midnight.' },
    "night-star": { name: 'Star mug', blurb: 'Night series. Dark, with a single star.' },
    "night-comet": { name: 'Comet glass', blurb: 'Night series. Glass with a band of sky.' },
    "bot-americano": { name: 'Corner-bar glass', blurb: 'Corner-bar series. Red band, street-corner counter.' },
    "bot-xicara": { name: 'Corner-bar cup', blurb: 'Corner-bar series. The counter coffee cup.' },
    "bot-esmaltada": { name: 'Corner-bar enamel mug', blurb: 'Corner-bar series. White enamel, red rim.' },
    "gold-cup": { name: 'Gold cup', blurb: 'Gold series. A truly golden band.' },
    "gold-mug": { name: 'Gold mug', blurb: 'Gold series. Holiday shine.' },
    "gold-glass": { name: 'Gold glass', blurb: 'Gold series. Glass with a golden rim.' },
    "pack-extraforte": { name: 'Extra-strong coffee', blurb: 'Very dark roast and bold taste. Earns few coins.' },
    "pack-tradicional": { name: 'Traditional coffee', blurb: 'The everyday bag. Earns a little more.' },
    "pack-superior": { name: 'Superior coffee', blurb: 'More selected beans, sweeter and cleaner.' },
    "pack-gourmet": { name: 'Gourmet coffee', blurb: 'Only quality beans and careful roasting. Earns much more.' },
    "pack-especial": { name: 'Specialty coffee', blurb: 'The best there is: high score and traceable origin. Earns far more.' },
    "club-cor": { name: 'Black-and-white mug', blurb: 'Fan colors. Black, with white bands.' },
    "club-spfc": { name: 'Red, white and black mug', blurb: 'Fan colors. Three colors in bands.' },
    "club-pal": { name: 'Green-and-white mug', blurb: 'Fan colors. Green, with a white line.' },
    "club-san": { name: 'White-and-black mug', blurb: 'Fan colors. White, with a black band.' },
    "club-fla": { name: 'Red-and-black striped mug', blurb: 'Fan colors. Red and black stripes.' },
    "club-xv": { name: 'Black-and-white pinstripe mug', blurb: 'Fan colors. Vertical stripes.' },
    "uni-galaxy": { name: 'Galaxy mug', blurb: 'Universe series. A swirl of stars.' },
    "uni-saturn": { name: 'Saturn mug', blurb: 'Universe series. Rings and all.' },
    "uni-eclipse": { name: 'Eclipse mug', blurb: 'Universe series. The shadow and the crown of light.' },
    "uni-nebula": { name: 'Nebula mug', blurb: 'Universe series. Pink and blue, where stars are born.' },
    cup: { name: 'Porcelain cup', blurb: 'The first one on the shelf.' },
    tiny: { name: 'Espresso cup', blurb: 'Small, for the short coffee.' },
    mug: { name: 'Amber mug', blurb: 'Enameled, caramel-colored.' },
    mugb: { name: 'Teal mug', blurb: 'Blue-green, nice and cool in the hand.' },
    glass: { name: 'Latte glass', blurb: 'Glass with layers of milk.' },
    'stoic-ep': { name: 'Epictetus cup', blurb: 'Moss green, to remind you: some things are up to us.' },
    'stoic-sq': { name: 'Seneca cup', blurb: 'Burgundy, to remind you: while we postpone, life passes by.' },
    'stoic-ma': { name: 'Marcus Aurelius cup', blurb: 'Navy blue, to remind you: what stands in the way becomes the way.' },
  },
};
