// Builtin concept library. Ships offline, no network calls.
window.TinyTutor = window.TinyTutor || {};

window.TinyTutor.BUILTIN_CONCEPTS = [
  {
    id: "inflation",
    emoji: "🎈",
    title: "Inflation",
    category: "Everyday life",
    oneLiner: "Inflation is when the same money buys fewer things.",
    analogy: "It's like a balloon getting bigger: the balloon is prices, and your coins can buy less space inside it.",
    story: "Imagine you have 2 coins. Last year, 2 coins could buy 2 candies. This year, each candy costs more, so your 2 coins can only buy 1 candy. The coins didn't change — the prices grew, like a balloon blowing up.",
    visualType: "balloon",
    misconception: "Money didn't disappear — prices just grew bigger, like the balloon.",
    question: {
      prompt: "If a candy used to cost 1 coin and now costs 2 coins, how many candies can 2 coins buy?",
      choices: ["1 candy", "2 candies", "4 candies"],
      correctIndex: 0,
      feedbackCorrect: "Yes! The balloon of prices grew, so your coins buy less.",
      feedbackIncorrect: "Not quite. Remember: if each candy now costs 2 coins, 2 coins can only buy 1 candy. Try again!"
    },
    whyFollowup: {
      prompt: "Why do prices grow bigger like a balloon?",
      answer: "Sometimes everyone wants to buy more things than there are to go around, or it costs more to make things — so sellers raise prices, like air filling up the balloon."
    },
    isCustom: false
  },
  {
    id: "gravity",
    emoji: "🍎",
    title: "Gravity",
    category: "Science",
    oneLiner: "Gravity is an invisible pull that tugs things toward the ground.",
    analogy: "It's like a giant, invisible magnet hiding inside the Earth, always pulling you down toward it.",
    story: "When you jump up, the Earth's invisible pull tugs you right back down. Drop a ball, and the same pull tugs it down too. The bigger something is, like Earth, the stronger its pull.",
    visualType: "falling-ball",
    misconception: "Things don't fall because they're 'heavy' — they fall because Earth is always pulling everything toward it.",
    question: {
      prompt: "If you drop a ball, what pulls it down to the ground?",
      choices: ["The wind", "Gravity", "Magic"],
      correctIndex: 1,
      feedbackCorrect: "Exactly! Gravity is always pulling things toward the Earth.",
      feedbackIncorrect: "Not quite. It's gravity — Earth's invisible pull — that tugs the ball down. Try again!"
    },
    whyFollowup: {
      prompt: "Why doesn't the Moon fall down to Earth too?",
      answer: "The Moon IS falling toward Earth, but it's also moving sideways so fast that it keeps missing — so it just circles around us forever!"
    },
    isCustom: false
  },
  {
    id: "photosynthesis",
    emoji: "🌱",
    title: "Photosynthesis",
    category: "Science",
    oneLiner: "Photosynthesis is how plants turn sunlight into food.",
    analogy: "A leaf is like a tiny kitchen that cooks sunlight, water, and air into plant food.",
    story: "A leaf catches sunlight like a little solar panel. It mixes that sunlight with water from the roots and air from around it. Inside the leaf's tiny kitchen, these ingredients turn into food that helps the plant grow tall and strong.",
    visualType: "sun-leaf",
    misconception: "Plants don't eat soil — soil just holds them up and gives water. Their real food is made from sunlight!",
    question: {
      prompt: "What three ingredients does a leaf use to make plant food?",
      choices: ["Sunlight, water, air", "Sunlight, rocks, sand", "Water, soil, wind"],
      correctIndex: 0,
      feedbackCorrect: "Right! Sunlight, water, and air team up to make plant food.",
      feedbackIncorrect: "Not quite. The leaf's kitchen uses sunlight, water, and air. Try again!"
    },
    whyFollowup: {
      prompt: "Why do leaves look green?",
      answer: "Leaves have a special green ingredient called chlorophyll that helps them catch sunlight — like a tiny green solar panel!"
    },
    isCustom: false
  },
  {
    id: "money",
    emoji: "🪙",
    title: "Money",
    category: "Everyday life",
    oneLiner: "Money is something people trade for things they want.",
    analogy: "Money is like tokens at an arcade — you trade them for the things you want to play with.",
    story: "People used to trade things directly, like swapping an apple for an egg. That was tricky because not everyone wanted the same things. So people agreed to use coins and bills instead — now everyone can trade with everyone else, easily.",
    visualType: "coins-trade",
    misconception: "Money isn't valuable because it's paper or metal — it's valuable because everyone agrees to trust it.",
    question: {
      prompt: "Why do people use money instead of just swapping things directly?",
      choices: ["It's prettier", "It makes trading easier for everyone", "It's required by law"],
      correctIndex: 1,
      feedbackCorrect: "Yes! Money makes it easy to trade with anyone, for anything.",
      feedbackIncorrect: "Not quite. Money makes trading simple because everyone agrees it has value. Try again!"
    },
    whyFollowup: {
      prompt: "Why can't everyone just print their own money?",
      answer: "If everyone could print money, it wouldn't be special or trusted anymore — so only certain trusted groups, like governments, are allowed to make it."
    },
    isCustom: false
  },
  {
    id: "recycling",
    emoji: "♻️",
    title: "Recycling",
    category: "Everyday life",
    oneLiner: "Recycling turns old things into new things instead of throwing them away.",
    analogy: "Recycling is like a toy that gets rebuilt into a new toy instead of going in the trash.",
    story: "When you finish a can or bottle, it can go to a special factory. The factory breaks it down and uses the pieces to build something new, like another can or even a park bench. Nothing good goes to waste.",
    visualType: "recycle-loop",
    misconception: "Not everything can be recycled — some things, like greasy pizza boxes, still have to go in the trash.",
    question: {
      prompt: "What happens to a can when it gets recycled?",
      choices: ["It disappears", "It's broken down and made into something new", "It's buried forever"],
      correctIndex: 1,
      feedbackCorrect: "That's right! Recycling turns old things into new things.",
      feedbackIncorrect: "Not quite. Recycling breaks things down to build something new. Try again!"
    },
    whyFollowup: {
      prompt: "Why is recycling good for the Earth?",
      answer: "Recycling means we don't need to dig up or cut down as many new materials, so the Earth's resources last longer."
    },
    isCustom: false
  },
  {
    id: "germs",
    emoji: "🦠",
    title: "Germs",
    category: "Everyday life",
    oneLiner: "Germs are tiny living things that can make you sick.",
    analogy: "Germs are like tiny invisible bugs so small you need a microscope to see them.",
    story: "Germs float in the air or sit on things you touch, like doorknobs. If they get inside your body, they can make you feel sick. Washing your hands with soap washes the germs away before they can get in.",
    visualType: "microscope",
    misconception: "Not all germs are bad — some germs actually help your body, like ones that help you digest food.",
    question: {
      prompt: "What's the best way to wash germs off your hands?",
      choices: ["Wipe them on your shirt", "Wash with soap and water", "Blow on them"],
      correctIndex: 1,
      feedbackCorrect: "Exactly! Soap and water wash germs away.",
      feedbackIncorrect: "Not quite. Soap and water is the best way to wash germs off. Try again!"
    },
    whyFollowup: {
      prompt: "Why does soap work so well on germs?",
      answer: "Soap breaks apart the tiny outer layer of germs, like popping a bubble, so they fall apart and wash down the drain."
    },
    isCustom: false
  },
  {
    id: "time-zones",
    emoji: "🕰️",
    title: "Time Zones",
    category: "Everyday life",
    oneLiner: "Time zones mean it's a different time in different parts of the world at once.",
    analogy: "The Earth is like a ball slowly spinning in sunlight — the side facing the Sun has day, and the side facing away has night, all at the same time.",
    story: "As the Earth spins, the Sun shines on different parts of it. When it's morning where you live, it might be nighttime for someone on the other side of the world. That's why people split the world into time zones.",
    visualType: "day-night",
    misconception: "The Sun doesn't move around the Earth — the Earth spins, which makes it look like the Sun is moving.",
    question: {
      prompt: "Why is it daytime in one place and nighttime in another at the same moment?",
      choices: ["The Earth is spinning, so different sides face the Sun", "The Sun turns off sometimes", "Clocks are set wrong"],
      correctIndex: 0,
      feedbackCorrect: "Right! The spinning Earth means different places face the Sun at different times.",
      feedbackIncorrect: "Not quite. It's because the Earth spins, so only part of it faces the Sun at once. Try again!"
    },
    whyFollowup: {
      prompt: "Why doesn't the whole world have the same time?",
      answer: "If everyone used the same clock time, it would be dark at 'noon' in some places — so each region sets its clock to match when the Sun is actually up."
    },
    isCustom: false
  },
  {
    id: "passwords",
    emoji: "🔑",
    title: "Passwords",
    category: "Everyday life",
    oneLiner: "A password is a secret code that keeps your stuff safe from others.",
    analogy: "A password is like a secret knock on a clubhouse door — only people who know it can get in.",
    story: "When you make an account, you pick a secret password. Every time you want to get in, you type the password to prove it's really you. If you keep it secret, no one else can pretend to be you.",
    visualType: "lock-code",
    misconception: "A password isn't safe just because it's long — it also needs to be something others can't easily guess.",
    question: {
      prompt: "Why should you keep your password secret?",
      choices: ["So no one else can pretend to be you", "Because it's a rule for no reason", "So you remember it better"],
      correctIndex: 0,
      feedbackCorrect: "Yes! Keeping it secret stops others from pretending to be you.",
      feedbackIncorrect: "Not quite. A secret password keeps other people from getting into your stuff. Try again!"
    },
    whyFollowup: {
      prompt: "Why shouldn't you use the same password everywhere?",
      answer: "If one place loses your password, and you used it everywhere, someone could get into all of your other accounts too."
    },
    isCustom: false
  },
  {
    id: "internet",
    emoji: "🌐",
    title: "The Internet",
    category: "Technology",
    oneLiner: "The internet is a giant invisible web that lets computers talk to each other.",
    analogy: "The internet is like a huge network of pipes connecting every computer, carrying messages instead of water.",
    story: "When you watch a video or send a message, your computer sends tiny pieces of information through invisible cables and signals to another computer far away. That computer sends pieces back. It all happens in a blink.",
    visualType: "network",
    misconception: "The internet isn't one single thing in one place — it's millions of connected computers all over the world.",
    question: {
      prompt: "What does the internet let computers do?",
      choices: ["Talk to each other and share information", "Turn into robots", "Make electricity"],
      correctIndex: 0,
      feedbackCorrect: "That's right! The internet connects computers so they can share information.",
      feedbackIncorrect: "Not quite. The internet lets computers talk and share information. Try again!"
    },
    whyFollowup: {
      prompt: "Why does the internet sometimes feel slow?",
      answer: "Information has to travel a long way through cables and signals, and if lots of people are sending messages at once, it can get crowded, like traffic on a road."
    },
    isCustom: false
  },
  {
    id: "coding",
    emoji: "💻",
    title: "Coding",
    category: "Technology",
    oneLiner: "Coding is giving a computer step-by-step instructions to follow.",
    analogy: "Coding is like writing a recipe — the computer follows your steps exactly, in order, to make something happen.",
    story: "A computer doesn't know what to do by itself. A coder writes instructions, like 'move forward' or 'show this picture.' The computer reads each instruction, one at a time, and does exactly what it's told.",
    visualType: "code-steps",
    misconception: "Computers don't 'think' on their own — they only do exactly what their instructions tell them to do.",
    question: {
      prompt: "What is coding?",
      choices: ["Giving a computer step-by-step instructions", "Fixing broken computers", "Drawing pictures on a screen"],
      correctIndex: 0,
      feedbackCorrect: "Exactly! Coding means writing instructions for a computer to follow.",
      feedbackIncorrect: "Not quite. Coding is writing step-by-step instructions for a computer. Try again!"
    },
    whyFollowup: {
      prompt: "Why do coders need to be very exact with instructions?",
      answer: "Computers follow instructions exactly, with no guessing — so if a step is missing or wrong, the computer will get stuck or do the wrong thing."
    },
    isCustom: false
  },
  {
    id: "artificial-intelligence",
    emoji: "🤖",
    title: "Artificial Intelligence",
    category: "Technology",
    oneLiner: "Artificial intelligence, or AI, is a computer program that learns to do tasks by studying lots of examples.",
    analogy: "AI is like a student who gets really good at something by looking at thousands of examples, instead of being told the exact rules.",
    story: "To teach an AI to recognize cats, you show it thousands of cat pictures. Over time, it notices patterns, like pointy ears and whiskers. Soon it can spot a cat in a brand new picture it's never seen before.",
    visualType: "learn-examples",
    misconception: "AI doesn't actually 'think' or 'feel' like a person — it finds patterns in examples it has studied.",
    question: {
      prompt: "How does AI learn to recognize something, like a cat?",
      choices: ["By studying lots of examples and finding patterns", "By magic", "By asking a person every time"],
      correctIndex: 0,
      feedbackCorrect: "Right! AI studies many examples to find patterns.",
      feedbackIncorrect: "Not quite. AI learns by studying lots of examples. Try again!"
    },
    whyFollowup: {
      prompt: "Why can AI sometimes make mistakes?",
      answer: "If the examples it studied were missing something or unusual, AI might guess wrong — just like a student who only studied part of the material."
    },
    isCustom: false
  },
  {
    id: "apps",
    emoji: "📱",
    title: "Apps",
    category: "Technology",
    oneLiner: "An app is a small program on a phone or tablet that helps you do one job.",
    analogy: "Apps are like tools in a toolbox — each one is built to do a specific job, like a hammer or a screwdriver.",
    story: "One app might help you draw pictures. Another might let you talk to a friend far away. Each app is coded by people to do its own special job, and you can open the one you need whenever you want.",
    visualType: "phone-apps",
    misconception: "Apps don't just appear — real people write code to build every single app you use.",
    question: {
      prompt: "What is an app built to do?",
      choices: ["One specific job", "Everything at once", "Nothing, it just looks nice"],
      correctIndex: 0,
      feedbackCorrect: "Yes! Each app is built to do one specific job well.",
      feedbackIncorrect: "Not quite. Apps are built to do one specific job. Try again!"
    },
    whyFollowup: {
      prompt: "Why do we need lots of different apps instead of just one big one?",
      answer: "Smaller apps that do one job well are easier to use and easier to fix than one giant app trying to do everything at once."
    },
    isCustom: false
  },
  {
    id: "democracy",
    emoji: "🗳️",
    title: "Democracy",
    category: "Society",
    oneLiner: "Democracy is when everyone gets to vote to help decide what happens.",
    analogy: "Democracy is like picking a class game by voting — whichever game gets the most votes is the one everyone plays.",
    story: "Instead of one person deciding everything for the group, in a democracy everyone gets a voice. People vote, and the idea or person with the most votes wins. That way, decisions reflect what most people want.",
    visualType: "vote-bars",
    misconception: "Democracy doesn't mean everyone always gets exactly what they want — it means the majority's choice is followed.",
    question: {
      prompt: "In a democracy, how do groups decide what to do?",
      choices: ["Everyone votes, and the most votes wins", "The tallest person decides", "No one decides anything"],
      correctIndex: 0,
      feedbackCorrect: "That's right! Voting lets everyone have a say.",
      feedbackIncorrect: "Not quite. In a democracy, people vote and the most votes wins. Try again!"
    },
    whyFollowup: {
      prompt: "Why is voting important in a democracy?",
      answer: "Voting lets every single person's opinion count, so decisions are made together instead of by just one person."
    },
    isCustom: false
  },
  {
    id: "rules",
    emoji: "📏",
    title: "Rules",
    category: "Society",
    oneLiner: "Rules are agreements that help everyone stay safe and get along.",
    analogy: "Rules are like the lines on a road — they help everyone move around safely without bumping into each other.",
    story: "Imagine a game with no rules — everyone would do whatever they wanted, and it would get confusing and unfair fast. Rules tell everyone what's okay and what's not, so games, classrooms, and communities run smoothly.",
    visualType: "road-lines",
    misconception: "Rules aren't meant to stop fun — they're meant to keep everyone safe and treated fairly.",
    question: {
      prompt: "Why do games and classrooms have rules?",
      choices: ["To keep things fair and safe for everyone", "To make things boring", "Rules don't actually help"],
      correctIndex: 0,
      feedbackCorrect: "Exactly! Rules keep things fair and safe.",
      feedbackIncorrect: "Not quite. Rules help keep things fair and safe. Try again!"
    },
    whyFollowup: {
      prompt: "What happens if everyone ignores the rules?",
      answer: "Without rules, things become unfair and unsafe — like a game where no one knows whose turn it is, so everyone gets upset."
    },
    isCustom: false
  },
  {
    id: "fairness",
    emoji: "⚖️",
    title: "Fairness",
    category: "Society",
    oneLiner: "Fairness means treating people in a way that gives everyone a real chance.",
    analogy: "Fairness is like splitting a cake evenly so everyone gets a slice, instead of one person taking it all.",
    story: "Imagine three friends want to use one swing. Taking turns, with everyone getting equal time, is fair. If one friend always gets to go first and stays the longest, that's not fair — the others don't get a real chance.",
    visualType: "cake-share",
    misconception: "Fair doesn't always mean 'exactly the same' — sometimes fairness means giving people what they each need.",
    question: {
      prompt: "What does fairness mean?",
      choices: ["Giving everyone a real chance", "One person always winning", "Ignoring everyone's turn"],
      correctIndex: 0,
      feedbackCorrect: "Right! Fairness means everyone gets a real chance.",
      feedbackIncorrect: "Not quite. Fairness means giving everyone a real chance. Try again!"
    },
    whyFollowup: {
      prompt: "Why can fairness sometimes look different for different people?",
      answer: "Someone who needs a little extra help, like a boost to reach a shelf, might need something different to have the same fair chance as everyone else."
    },
    isCustom: false
  },
  {
    id: "fractions",
    emoji: "🍕",
    title: "Fractions",
    category: "Math",
    oneLiner: "A fraction shows a part of a whole thing.",
    analogy: "A fraction is like a pizza cut into slices — each slice is a fraction of the whole pizza.",
    story: "If you cut a pizza into 4 equal slices and eat 1, you ate 1 out of 4 slices — written as 1/4. The bottom number says how many slices the whole pizza was cut into, and the top number says how many you have.",
    visualType: "pizza-fraction",
    misconception: "The slices in a fraction need to be equal size — if they're not, it's not a true fraction of the whole.",
    question: {
      prompt: "If a pizza is cut into 4 equal slices and you eat 1, what fraction did you eat?",
      choices: ["1/4", "4/1", "1/1"],
      correctIndex: 0,
      feedbackCorrect: "Yes! Eating 1 out of 4 equal slices is 1/4.",
      feedbackIncorrect: "Not quite. 1 slice out of 4 total slices is 1/4. Try again!"
    },
    whyFollowup: {
      prompt: "Why is 1/2 bigger than 1/4?",
      answer: "When a pizza is cut into fewer, bigger slices, like 2 instead of 4, each slice is bigger — so 1/2 is a bigger piece than 1/4."
    },
    isCustom: false
  },
  {
    id: "shapes",
    emoji: "🔺",
    title: "Shapes",
    category: "Math",
    oneLiner: "A shape is the outline or form something has, like a circle or square.",
    analogy: "Shapes are like the silhouettes of objects around you — a plate is round, a book is a rectangle.",
    story: "Look around any room and you'll see shapes everywhere. A window might be a square. A clock might be a circle. Shapes have their own number of sides and corners, which is how we tell them apart.",
    visualType: "shape-row",
    misconception: "A square is actually a special kind of rectangle — one where all four sides are the same length.",
    question: {
      prompt: "How many sides does a triangle have?",
      choices: ["2", "3", "4"],
      correctIndex: 1,
      feedbackCorrect: "That's right! A triangle has 3 sides.",
      feedbackIncorrect: "Not quite. A triangle has 3 sides. Try again!"
    },
    whyFollowup: {
      prompt: "Why do shapes have different numbers of sides?",
      answer: "Each shape is defined by how many straight sides it has — a triangle always has 3, a square always has 4, and so on."
    },
    isCustom: false
  },
  {
    id: "patterns",
    emoji: "🧩",
    title: "Patterns",
    category: "Math",
    oneLiner: "A pattern is something that repeats in a predictable way.",
    analogy: "A pattern is like a song's chorus — it repeats the same part again and again so you can guess what comes next.",
    story: "If you see red, blue, red, blue, red — you can guess the next color is blue, because the pattern repeats. Patterns show up in music, in art, and even in how days of the week repeat every 7 days.",
    visualType: "pattern-next",
    misconception: "A pattern must repeat in a predictable way — random colors with no order aren't a pattern.",
    question: {
      prompt: "In the pattern red, blue, red, blue, red, what comes next?",
      choices: ["Red", "Blue", "Green"],
      correctIndex: 1,
      feedbackCorrect: "Exactly! The pattern repeats, so blue comes next.",
      feedbackIncorrect: "Not quite. Following the repeat, blue comes next. Try again!"
    },
    whyFollowup: {
      prompt: "Why are patterns useful?",
      answer: "Patterns help us predict what happens next, like knowing winter follows fall every single year."
    },
    isCustom: false
  },
  {
    id: "sleep",
    emoji: "😴",
    title: "Sleep",
    category: "Health",
    oneLiner: "Sleep is how your body and brain rest and recharge.",
    analogy: "Sleep is like plugging your body in to recharge, just like a tablet charges overnight.",
    story: "While you're awake, your brain and body work hard all day. At night, sleep lets your brain sort through everything it learned and lets your body repair itself, so you wake up ready for a new day.",
    visualType: "sleep-charge",
    misconception: "Sleep isn't just 'doing nothing' — your brain and body are busy working while you rest.",
    question: {
      prompt: "What does sleep do for your body?",
      choices: ["Lets it rest and recharge", "Makes you weaker", "Nothing important"],
      correctIndex: 0,
      feedbackCorrect: "Right! Sleep lets your body and brain rest and recharge.",
      feedbackIncorrect: "Not quite. Sleep helps your body rest and recharge. Try again!"
    },
    whyFollowup: {
      prompt: "Why do you feel grumpy when you don't get enough sleep?",
      answer: "Without enough rest, your brain doesn't get to fully recharge, so it has a harder time staying calm and focused."
    },
    isCustom: false
  },
  {
    id: "feelings",
    emoji: "💛",
    title: "Feelings",
    category: "Health",
    oneLiner: "Feelings are signals inside you that tell you how you're reacting to things.",
    analogy: "Feelings are like weather inside you — sometimes sunny and happy, sometimes stormy and upset, and that's all okay.",
    story: "When something good happens, you might feel joy, like sunshine. When something hard happens, you might feel sad, like rain. Feelings come and go, just like weather, and noticing them helps you understand yourself.",
    visualType: "feelings-weather",
    misconception: "There's no such thing as a 'bad' feeling to have — every feeling is okay, it's what you do with it that matters.",
    question: {
      prompt: "What are feelings?",
      choices: ["Signals that tell you how you're reacting", "Something to always hide", "Mistakes you made"],
      correctIndex: 0,
      feedbackCorrect: "Yes! Feelings are signals about how you're reacting to things.",
      feedbackIncorrect: "Not quite. Feelings are signals that tell you how you're reacting. Try again!"
    },
    whyFollowup: {
      prompt: "Why is it okay to feel sad sometimes?",
      answer: "Every feeling, even sad ones, helps you understand what's happening around you — and feelings always pass, like weather changing."
    },
    isCustom: false
  },
  {
    id: "the-moon",
    emoji: "🌙",
    title: "The Moon",
    category: "Space",
    oneLiner: "The Moon is a giant rock that circles around the Earth.",
    analogy: "The Moon is like a ball slowly circling you while you spin in place — always going around, never floating away.",
    story: "The Moon doesn't make its own light. It looks bright because it reflects sunlight, like a mirror. Every night it moves a little along its path around Earth, which is why it looks like a different shape throughout the month.",
    visualType: "moon-orbit",
    misconception: "The Moon doesn't glow on its own — it only looks bright because it's reflecting light from the Sun.",
    question: {
      prompt: "Why does the Moon look bright at night?",
      choices: ["It reflects sunlight", "It makes its own fire", "It's actually a light bulb"],
      correctIndex: 0,
      feedbackCorrect: "That's right! The Moon reflects sunlight, like a mirror.",
      feedbackIncorrect: "Not quite. The Moon reflects sunlight, it doesn't glow on its own. Try again!"
    },
    whyFollowup: {
      prompt: "Why does the Moon look like a different shape some nights?",
      answer: "As the Moon circles Earth, we see different amounts of its sunlit side — that changing view is called its phases."
    },
    isCustom: false
  },
  {
    id: "stars",
    emoji: "⭐",
    title: "Stars",
    category: "Space",
    oneLiner: "A star is a giant, glowing ball of hot gas, far away in space.",
    analogy: "A star is like a giant campfire in the sky, so huge and hot that it glows and gives off light.",
    story: "Stars are so far away that they look like tiny twinkling dots, but they're actually enormous — much bigger than Earth. Our own Sun is a star too, just much closer to us than all the others.",
    visualType: "star-glow",
    misconception: "Stars don't actually 'twinkle' — they only look like they flicker because their light travels through our moving air.",
    question: {
      prompt: "What is a star?",
      choices: ["A giant, glowing ball of hot gas", "A piece of ice", "A tiny light bulb"],
      correctIndex: 0,
      feedbackCorrect: "Exactly! A star is a giant, glowing ball of hot gas.",
      feedbackIncorrect: "Not quite. A star is a giant glowing ball of hot gas. Try again!"
    },
    whyFollowup: {
      prompt: "Is the Sun a star?",
      answer: "Yes! The Sun is a star too — it just looks much bigger and brighter because it's so much closer to Earth than any other star."
    },
    isCustom: false
  }
];
