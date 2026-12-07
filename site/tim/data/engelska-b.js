/* Engelska, Del 5–17 */
(function () {
  var S = window.QUIZDATA.engelska;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var T1 = "Last summer, Maja visited her cousin in Scotland. They walked in the mountains, swam in a cold lake and ate fish and chips every Friday. Maja was nervous about the rain, but it only rained twice. On the last day, they watched the sunset from a hill and promised to meet again next year.";
  var T2 = "Hi Sam,\nThanks for your message! I'd love to come to your party on Saturday. Is it okay if I bring my brother? I can also make a cake if you want. Let me know what time it starts.\nSee you soon,\nLena";
  var T3 = "More and more schools are testing phone-free days. Supporters say students concentrate better and talk to each other more. Critics say phones are useful for learning and that students must learn to use them responsibly. Most schools agree that the rules should be clear.";
  var T4 = "Plastic bottles take hundreds of years to break down. Every year, millions of bottles end up in the ocean, where animals mistake them for food. Recycling one bottle saves enough energy to power a light bulb for several hours. Many cities now use deposit systems to get people to return their bottles.";
  S.varianter.push(
    { namn: "Oregelbundna verb och tempus", beskr: "Past simple, participer, present perfect eller past simple", niva: "E", f: [
      ["What is the past simple of \"swim\"?", "swam", "swimmed", "swum", "swimming", "Swim – swam – swum."],
      ["What is the past participle of \"eat\"?", "eaten", "ate", "eated", "eating", "Eat – ate – eaten."],
      ["Choose the correct form: I ___ my keys yesterday.", "lost", "lose", "losed", "have lose", "Yesterday kräver past simple."],
      ["Choose the correct form: She has ___ in London since 2020.", "lived", "live", "living", "lives", "Since + present perfect: has lived."],
      ["Choose the correct form: We ___ a great film last night.", "saw", "seen", "see", "have saw", "Last night = past simple. See – saw – seen."],
      ["Which sentence is correct?", "I have never been to Japan.", "I never have been to Japan.", "I have never be to Japan.", "I never been to Japan.", "Have + never + particip (been)."],
      ["Choose the correct form: When I was ten, we ___ in a small house.", "lived", "have lived", "live", "living", "Avslutad tid i det förflutna = past simple."],
      ["Choose the correct form: ___ you ever tried sushi?", "Have", "Did", "Do", "Are", "Ever ger present perfect: Have you ever…?"],
      ["What is the past simple of \"teach\"?", "taught", "teached", "tought", "teaches", "Teach – taught – taught."],
      ["Choose the correct form: He ___ breakfast when the phone rang.", "was eating", "is eating", "eats", "has eat", "Past continuous: pågående handling som avbryts."],
      ["Which sentence is in the future?", "They are going to travel to Italy.", "They traveled to Italy last summer by train.", "They have traveled to Italy twice before now.", "They travel to Italy often in the summer.", "Be going to uttrycker en plan för framtiden."],
      ["Choose the correct form: I haven't seen him ___ Monday.", "since", "for", "during", "ago", "Since används med en tidpunkt."]
    ] },
    { namn: "Vardag och skola – ordförråd", beskr: "Ord om skolan, hem, mat, fritid och kroppen", niva: "E", f: [
      ["What do you call the room where you cook?", "kitchen", "bedroom", "garage", "bathroom", "Kitchen = kök."],
      ["Which word means \"lån\" (to borrow from a library)?", "borrow", "lend", "buy", "keep", "Borrow = låna av någon. Lend = låna ut."],
      ["Which word means the opposite of \"early\"?", "late", "soon", "quick", "first", "Early – late."],
      ["What is \"a timetable\" in Swedish?", "ett schema", "en klocka", "ett prov", "en lärare", "Timetable = schema."],
      ["Which word is a fruit?", "pear", "potato", "peas", "pepper", "Pear = päron."],
      ["What does \"homework\" mean?", "läxa", "hemma", "arbete", "uppgift i skolan", "Homework = läxa."],
      ["What do you wear on your feet?", "socks", "gloves", "scarf", "helmet", "Socks = strumpor."],
      ["What is \"to cheat\" in Swedish?", "att fuska", "att fråga", "att svara", "att skratta", "Cheat = fuska."],
      ["Which word describes someone who tells the truth?", "honest", "lazy", "shy", "rude", "Honest = ärlig."],
      ["Which word means \"borta\" (not here)?", "away", "always", "also", "again", "Away = bort/borta."],
      ["Which is a day of the weekend?", "Sunday", "Tuesday", "Thursday", "Friday", "Saturday och Sunday är helg."],
      ["Which word means \"trött\"?", "tired", "tried", "tiny", "tidy", "Tired = trött. Tried = prövade."]
    ] },
    { namn: "Modala verb och villkor", beskr: "can, must, should, may, if-satser (first och second conditional)", niva: "C", f: [
      ["Choose the correct form: You ___ wear a helmet when you ride a bike.", "should", "shoulds", "should to", "shall to", "Should + grundform ger råd."],
      ["Choose the correct form: If it rains tomorrow, we ___ at home.", "will stay", "stay will", "would stay", "stayed", "First conditional: if + present, will + grundform."],
      ["Choose the correct form: If I had a million dollars, I ___ a boat.", "would buy", "will buy", "bought", "buy", "Second conditional: if + past, would + grundform."],
      ["Which sentence expresses a strong obligation?", "You must do your homework.", "You could do your homework.", "You may do your homework.", "You might do your homework.", "Must = måste."],
      ["Which sentence asks for permission politely?", "May I leave the room?", "Can I leaves the room?", "I leave the room?", "Do I may leave?", "May I…? är artigt."],
      ["What does \"mustn't\" mean?", "förbjudet", "inte nödvändigt", "kanske", "vill inte", "Mustn't = får inte. Don't have to = behöver inte."],
      ["Choose the correct form: You ___ come if you don't want to.", "don't have to", "mustn't", "can't", "shouldn't to", "Don't have to = behöver inte."],
      ["Choose the correct form: If I ___ you, I would apologise.", "were", "am", "will be", "be", "I wish/If I were you är en vanlig fras."],
      ["Choose the correct form: He can ___ the piano very well.", "play", "plays", "playing", "to play", "Efter can kommer grundformen."],
      ["Which sentence is correct?", "She could swim when she was five.", "She can swam when she was five.", "She could swam when she was five.", "She is could swim when she was five.", "Could + grundform i det förflutna."],
      ["Choose the correct form: If you heat ice, it ___.", "melts", "will melting", "melt", "would melt", "Zero conditional för fakta: if + presens, presens."],
      ["Which word shows possibility?", "might", "must", "shall", "need", "Might = kanske, möjligt."]
    ] },
    { namn: "Prepositioner och fraser", beskr: "in, on, at, to, phrasal verbs och vanliga uttryck", niva: "C", f: [
      ["Choose the correct preposition: The film starts ___ half past eight.", "at", "in", "on", "by", "At används med klockslag."],
      ["Choose the correct preposition: My birthday is ___ June.", "in", "on", "at", "to", "In används med månader."],
      ["Choose the correct preposition: We met ___ Monday.", "on", "in", "at", "by", "On används med veckodagar."],
      ["Choose the correct preposition: She is good ___ maths.", "at", "in", "on", "with", "Good at = bra på."],
      ["What does \"to look after\" mean?", "ta hand om", "titta efter", "se fram emot", "leta efter", "Look after = ta hand om."],
      ["What does \"to give up\" mean?", "ge upp", "ge bort", "ge tillbaka", "ge vidare", "Give up = ge upp."],
      ["What does \"to look forward to\" mean?", "se fram emot", "se tillbaka på", "titta fram", "leta efter", "Look forward to + -ing."],
      ["Choose the correct preposition: He is afraid ___ spiders.", "of", "from", "at", "with", "Afraid of = rädd för."],
      ["Choose the correct form: I'm looking forward to ___ you.", "seeing", "see", "saw", "to see", "Efter to i look forward to kommer -ing."],
      ["Choose the correct preposition: They arrived ___ the station at noon.", "at", "in", "on", "to", "Arrive at för en plats, arrive in för stad/land."],
      ["Choose the correct word: The book is ___ the table.", "on", "at", "to", "of", "On = på ytan."],
      ["What does \"to turn off\" mean?", "stänga av", "slå på", "vända sig om", "minska", "Turn off = stänga av."]
    ] },
    { namn: "Ordbildning och ordförråd i sammanhang", beskr: "Prefix, suffix, synonymer och ord med flera betydelser", niva: "C", f: [
      ["Which word is the opposite of \"happy\"?", "unhappy", "dishappy", "inhappy", "nonhappy", "Un- är prefix för motsats i många ord."],
      ["Which word is the noun of \"to teach\"?", "teacher", "teaching a", "taughted", "teachment", "Verb + -er = person som gör något."],
      ["What does the suffix -less mean in \"homeless\"?", "utan", "med", "mer", "mindre", "-less = utan."],
      ["Which word means the same as \"big\"?", "large", "tiny", "narrow", "light", "Synonym."],
      ["Which word means the opposite of \"difficult\"?", "easy", "heavy", "hard", "serious", "Difficult – easy."],
      ["Choose the best word: The weather was so ___ that we stayed inside.", "terrible", "sunny", "pleasant", "warm", "Så dåligt väder att vi stannade inne."],
      ["What does \"fair\" mean in \"It's not fair\"?", "rättvist", "ljust", "mässa", "ganska", "Fair har flera betydelser."],
      ["Which word means \"to get better\"?", "improve", "forget", "practise", "explain", "Improve = förbättras."],
      ["Which noun belongs to the verb \"to decide\"?", "decision", "decider", "decide-ness", "decided", "Decide – decision."],
      ["Which word means \"very important\"?", "essential", "ordinary", "common", "simple", "Essential = nödvändig."],
      ["What does \"although\" mean?", "fastän", "därför", "eftersom", "medan", "Although = fastän."],
      ["Which word is an adjective?", "careful", "carefully", "care", "carer", "Careful = försiktig, adjektiv."]
    ] },
    { namn: "Läsförståelse: korta texter", beskr: "Läs en text och svara på frågor, hitta fakta och dra slutsatser", niva: "C", f: [
      ["Where did Maja go last summer?", "To Scotland", "To Sweden", "To England", "To Ireland", "Texten säger Scotland.", T1],
      ["What did they eat every Friday?", "Fish and chips", "Pizza", "Pasta", "Sandwiches", "Se andra meningen.", T1],
      ["How many times did it rain?", "Twice", "Never", "Every day", "Three times", "Texten säger only rained twice.", T1],
      ["How did Maja feel about the weather before the trip?", "Nervous about the rain", "Excited about the sun", "Angry about the cold", "Bored", "Maja was nervous about the rain.", T1],
      ["What did they do on the last day?", "They watched the sunset from a hill", "They swam in the lake near the hill", "They took the train back to the city", "They went shopping in a small town", "Sista meningen.", T1],
      ["What can we conclude about their trip?", "They had a good time and want to meet again", "They disliked the weather and left early", "They planned to move to Scotland", "They never wanted to meet again", "De lovade att ses nästa år.", T1],
      ["Why is Lena writing to Sam?", "To answer an invitation to a party", "To cancel a meeting", "To ask for help with homework", "To apologise", "Hon tackar ja till festen.", T2],
      ["What does Lena offer to do?", "Make a cake", "Buy drinks", "Clean the house", "Bring a game", "I can also make a cake.", T2],
      ["What does Lena ask Sam?", "If she can bring her brother", "If she can sleep over", "If she can borrow a book", "If she can leave early", "Is it okay if I bring my brother?", T2],
      ["How would you describe the tone of Lena's message?", "Friendly and informal", "Formal and distant", "Angry", "Sad", "Hi, thanks, See you soon = informell, vänlig.", T2],
      ["What does Lena still want to know?", "What time the party starts", "Where the party is going to be", "Who else is coming to the party", "What she should wear to the party", "Let me know what time it starts.", T2],
      ["Which word could replace \"I'd love to\" in Lena's message?", "I would really like to", "I would not like to", "I do not want to", "I do not have to", "I'd love to = jag skulle gärna vilja.", T2]
    ] },
    { namn: "Skriva: bindeord och stycken", beskr: "Sammanbindare, styckeindelning och tydlig struktur", niva: "C", f: [
      ["Which word best fills the gap? I like football, ___ my brother prefers tennis.", "but", "so", "because", "or", "But visar motsats."],
      ["Which word best fills the gap? I stayed home ___ I was ill.", "because", "but", "although", "so", "Because visar orsak."],
      ["Which word best fills the gap? ___ it was cold, we went swimming.", "Although", "Because", "So", "Therefore", "Although = fastän."],
      ["Which word shows the result? It rained all day, ___ the match was cancelled.", "so", "but", "although", "or", "So visar följd."],
      ["Which word fits best to give an example?", "for example", "however", "although", "meanwhile", "For example = till exempel."],
      ["Which word introduces a conclusion?", "In conclusion", "For instance", "First of all", "On the other hand", "In conclusion = avslutningsvis."],
      ["Which word starts a list of arguments?", "Firstly", "Finally", "However", "Therefore", "Firstly = för det första."],
      ["Which sentence has correct punctuation?", "I bought apples, bananas and milk.", "I bought apples bananas, and milk.", "I bought, apples bananas and milk.", "I bought apples, bananas. and milk", "Komma mellan uppräknade saker."],
      ["What is the purpose of a paragraph break?", "To show a new idea or topic", "To make the text longer", "To change the language", "To end the story", "Nytt stycke = ny huvudtanke."],
      ["Which word shows contrast?", "However", "Moreover", "Therefore", "Besides", "However = men, dock."],
      ["Which sentence is best as a conclusion?", "To sum up, I think phone-free days help students focus.", "I like pizza more than anything else.", "Next, I will talk about phones in school.", "My name is Anna and I am thirteen.", "Sammanfattar texten."],
      ["Which word means \"dessutom\"?", "moreover", "however", "although", "instead", "Moreover = dessutom."]
    ] },
    { namn: "Vilseledande ord och vanliga fel", beskr: "False friends, svengelska och förväxlingar", niva: "C", f: [
      ["What does \"gift\" mean in English?", "present", "förgiftning", "fest", "pris", "I engelskan betyder gift present. Poison = gift."],
      ["What does \"become\" mean?", "bli", "få", "komma", "vara", "Become = bli. Få = get/receive."],
      ["What does \"actually\" mean?", "egentligen", "aktuellt", "just nu", "ofta", "Actually = faktiskt, egentligen."],
      ["Choose the correct word: I want to ___ a new bike.", "get", "become", "bekom", "gotten", "Want to get = vilja få."],
      ["Choose the correct word: He is ___ than his sister.", "taller", "more tall", "most tall", "tallest", "Komparativ av kort adjektiv: -er."],
      ["Choose the correct word: Their house is ___ than ours.", "more expensive", "expensiver", "expensivest", "most expensive", "Långa adjektiv: more + adjektiv."],
      ["Which is the correct spelling?", "necessary", "neccessary", "necesary", "necessery", "Necessary = nödvändig."],
      ["Which word means \"lära sig\"?", "learn", "teach", "study", "know", "Learn = lära sig. Teach = lära ut."],
      ["Choose the correct word: Please ___ me how to do this.", "teach", "learn", "know", "take", "Teach = lära ut."],
      ["Which word means \"stol\"?", "chair", "chain", "cheer", "chart", "Chair = stol."],
      ["Choose the correct sentence.", "I have two sisters.", "I have two sister.", "I has two sisters.", "I am two sisters.", "Plural kräver -s."],
      ["Choose the correct word: This is ___ best day of my life.", "the", "a", "an", "–", "Superlativ kräver the."]
    ] },
    { namn: "Läsförståelse: sakprosa", beskr: "Fakta, orsak och verkan, huvudtanke och åsikt", niva: "C", f: [
      ["How long do plastic bottles take to break down?", "Hundreds of years", "A few weeks", "About a year", "Ten years", "Första meningen.", T4],
      ["Why are bottles dangerous for animals?", "Animals mistake them for food", "They contain poison that hurts the animals", "They are too heavy for the animals to move", "They make a loud noise that scares animals", "Animals mistake them for food.", T4],
      ["What happens when you recycle one bottle?", "You save enough energy to power a light bulb for hours", "You create a brand new bottle for free at home", "You clean a small part of the ocean directly", "You get money back from the government each time", "Se text.", T4],
      ["What do deposit systems do?", "Encourage people to return bottles", "Make plastic bottles illegal in most cities", "Make bottles bigger so they last longer", "Reduce the price of water in the shops", "Deposit = pant.", T4],
      ["What is the main idea of the text?", "Plastic bottles harm the environment and recycling helps", "Plastic is cheap and therefore good for everybody", "Animals like to play with plastic in the ocean", "Cities are expensive places to live in nowadays", "Huvudtanken sammanfattar texten.", T4],
      ["Which statement is a fact?", "Millions of bottles end up in the ocean every year.", "Plastic bottles are ugly and should be forgotten.", "Recycling is boring so most people do not do it.", "Nobody cares about plastic any more these days.", "Det går att kontrollera.", T4],
      ["What do supporters of phone-free days say?", "Students concentrate better and talk more", "Phones should be banned for everyone forever", "Teachers need phones to teach their classes", "It is too expensive to buy new phones", "Se text.", T3],
      ["What do critics say?", "Phones are useful for learning", "Phones are dangerous", "Schools should have more phones", "Students dislike school", "Se text.", T3],
      ["What do most schools agree on?", "The rules should be clear", "Phones should be forbidden", "Phones should be free", "Teachers should use phones", "Sista meningen.", T3],
      ["What is the writer's attitude?", "Balanced, showing both sides", "Strongly against phone-free days", "Strongly for phone-free days", "Uninterested", "Både supporters och critics beskrivs.", T3],
      ["The word \"critics\" means…", "people who disagree", "people who agree with an idea", "teachers who work at a school", "scientists who work in a lab", "Critics = kritiker.", T3],
      ["What does \"responsibly\" mean?", "på ett ansvarsfullt sätt", "på ett snabbt och effektivt sätt", "på ett tyst och försiktigt sätt", "på ett vanligt och ofta sätt", "Responsibly = ansvarsfullt.", T3]
    ] },
    { namn: "Åsikter och argument", beskr: "Skriva och bedöma åsikter, argument och motargument", niva: "A", f: [
      ["Which sentence gives an opinion?", "I think homework is too long.", "Homework is given in many schools.", "Homework starts at 4 p.m.", "Homework is a noun.", "I think visar åsikt."],
      ["Which phrase introduces an opinion?", "In my opinion", "On Monday", "According to a map", "There are two", "In my opinion = enligt min åsikt."],
      ["Which sentence is the strongest argument?", "School lunches should be free because many students go hungry.", "School lunches are nice and many people like them.", "I like school lunches because I eat them often.", "Lunches exist in many schools around the world.", "Åsikt + orsak."],
      ["Which phrase starts a counter-argument?", "On the other hand", "In addition", "For example", "Firstly", "On the other hand = å andra sidan."],
      ["Which sentence supports the opinion \"Students need more sleep\"?", "Tired students find it harder to learn.", "Some students like to eat pizza at lunch time.", "School starts in the middle of August each year.", "Many students have phones in their pockets today.", "Ett argument som stöder påståendet."],
      ["Which word makes an opinion stronger?", "definitely", "maybe", "perhaps", "sometimes", "Definitely = definitivt."],
      ["Which word makes an opinion weaker?", "perhaps", "certainly", "always", "obviously", "Perhaps = kanske."],
      ["Which sentence is an exaggeration?", "Everyone hates homework.", "Many students dislike homework.", "Some students dislike homework.", "A few students dislike homework.", "Everyone är överdrift."],
      ["What does \"to argue for\" mean?", "att försvara en åsikt", "att bråka högljutt med en annan person", "att glömma bort vad man tänkte säga", "att ge upp när andra tycker annorlunda", "Argue for = argumentera för."],
      ["Choose the best conclusion: To sum up, ___.", "school uniforms have both advantages and disadvantages", "the weather was really good last week", "my name is Karl and I live in Falkenberg", "firstly, the school uniforms are always blue", "En avslutning sammanfattar."],
      ["Which sentence uses a source correctly?", "According to a recent study, teens sleep less than they did ten years ago.", "My friend told me so, and he is usually right.", "Everybody knows it, so there is no need to check.", "I read it somewhere on the internet last week.", "According to + källa."],
      ["Which sentence is both clear and polite?", "I understand your point, but I see it differently.", "You are wrong, and you should know it by now.", "That is a stupid idea and nobody likes it.", "No way, I do not want to hear about it.", "Respektfullt oenigt."]
    ] },
    { namn: "Texttyper och språkstil", beskr: "Formellt och informellt, mejl, recension, insändare", niva: "A", f: [
      ["Which opening is suitable for a formal letter?", "Dear Sir or Madam,", "Hey!", "What's up?", "Hi guys!", "Dear Sir or Madam när man inte vet mottagaren."],
      ["Which closing is formal?", "Yours faithfully,", "Cheers,", "See ya,", "Bye!", "Yours faithfully efter Dear Sir/Madam."],
      ["Which sentence is informal?", "I'm gonna be late.", "I will be late.", "I shall be late.", "I shall arrive late.", "Gonna är talspråk."],
      ["Which is a more formal word for \"get\"?", "receive", "grab", "catch", "pick up", "Receive = erhålla."],
      ["What is a review?", "A text that gives an opinion about a film, book or product", "A news report that tells what happened today", "A recipe that explains how to cook a dish", "A timetable that shows when buses arrive", "Review = recension."],
      ["Which phrase fits a review?", "I would recommend this film because…", "Dear Sir, I am writing to complain about…", "Ingredients: two eggs, flour and milk.", "Breaking news: a fire has started in town.", "Recension innehåller betyg och motivering."],
      ["Which text type usually has a title, a lead and facts?", "A news article", "A diary", "A poem", "A text message", "Nyhetsartikel."],
      ["Which text type is written to persuade readers?", "A letter to the editor", "A weather report for the whole weekend", "A timetable for the buses in the city", "A menu from a restaurant in the centre", "Insändare."],
      ["Which sentence is most suitable for a school presentation?", "Today I'm going to talk about climate change.", "Yo, listen up, because this is so boring!", "OMG, I do not even know what this is about!", "Whatever, I guess you can read it on your own.", "Tydligt och lämpligt."],
      ["Which word is suitable in a formal email?", "regarding", "btw", "lol", "thx", "Regarding = angående."],
      ["Which sentence shows a polite request in a formal email?", "I would be grateful if you could reply by Friday.", "Answer me now, because I need it by Friday.", "Send it, thanks, and do it before Friday please.", "You must reply to me by Friday at the latest.", "Would be grateful if…"],
      ["What is the main purpose of a diary?", "To write personal thoughts and events", "To advertise a product to many customers", "To tell the news to people in a city", "To give instructions on how to build things", "Dagbok = personliga tankar."]
    ] },
    { namn: "Hitta och rätta fel", beskr: "Grammatik, stavning och ordval i sammanhang", niva: "A", f: [
      ["Which sentence is correct?", "She doesn't have any brothers.", "She don't have any brothers.", "She doesn't has any brothers.", "She not has any brothers.", "Does + grundform."],
      ["Which sentence is correct?", "There are three apples on the table.", "There is three apples on the table.", "They are three apples at the table.", "It are three apples on the table.", "There are + plural."],
      ["Which sentence is correct?", "I have been waiting for an hour.", "I have waiting for an hour.", "I am wait for an hour.", "I was waited for an hour.", "Present perfect continuous."],
      ["Which sentence is correct?", "Whose bag is this?", "Who's bag is this?", "Whos bag is this?", "Whose is bag this?", "Whose = vems."],
      ["Which sentence is correct?", "Its colour is red.", "It's colour is red.", "Its' colour is red.", "Its a colour red.", "Its = dess, it's = it is."],
      ["Which sentence is correct?", "I'd rather stay at home.", "I'd rather to stay at home.", "I'd rather staying at home.", "I'd rather stayed at home.", "Would rather + grundform."],
      ["Which sentence is correct?", "He told me that he was tired.", "He said me that he was tired.", "He told that he was tired me.", "He told me that was tired.", "Tell someone vs say."],
      ["Which sentence is correct?", "Neither of them was ready.", "Neither of them were ready, all.", "Neither of them ready was.", "Neither them was ready.", "Neither of + singular verb vanligt."],
      ["Find the mistake: \"She go to school every day.\"", "go should be goes", "school should be School", "every day should be everyday", "There is no mistake", "He/she/it kräver -s."],
      ["Find the mistake: \"I have saw that film.\"", "saw should be seen", "have should be has", "film should be films", "There is no mistake", "Have + particip: seen."],
      ["Find the mistake: \"They is happy.\"", "is should be are", "They should be Them", "happy should be happily", "There is no mistake", "They + are."],
      ["Find the mistake: \"I didn't saw him.\"", "saw should be see", "didn't should be don't", "him should be he", "There is no mistake", "Did + grundform."]
    ] },
    { namn: "Provträning blandat", beskr: "Blandade uppgifter i nationella provets stil", niva: "A", f: [
      ["Choose the correct form: Last week we ___ a visit to the museum.", "paid", "pay", "payed", "have paid", "Last week = past simple, pay – paid."],
      ["Choose the correct form: If I ___ more time, I would help you.", "had", "have", "will have", "has", "Second conditional."],
      ["Choose the correct preposition: He is interested ___ music.", "in", "on", "at", "of", "Interested in."],
      ["Which word means the opposite of \"generous\"?", "mean", "kind", "friendly", "polite", "Generous – mean/stingy."],
      ["Which sentence is correct?", "She has lived here since 2015.", "She lives here since 2015.", "She is living here since 2015.", "She lived here since 2015.", "Since + present perfect."],
      ["Which word best fills the gap? I was late ___ the bus broke down.", "because", "although", "but", "so", "Because = eftersom."],
      ["What does \"to take part in\" mean?", "delta i", "ta del av", "ta bort", "ta med", "Take part in = delta i."],
      ["Which sentence is more formal?", "I would like to apply for the job.", "I wanna apply for the job, if that is okay.", "I am gonna apply for the job next week.", "I have gotta apply for the job before Friday.", "Would like to = artig, formell."],
      ["Choose the correct word: There are ___ students in the room today.", "fewer", "less", "little", "much", "Few/fewer för räknebara."],
      ["Which sentence gives a reason?", "He stayed at home because he was ill.", "He stayed at home but he was ill.", "He stayed at home so he was ill.", "He stayed at home although.", "Because ger orsak."],
      ["What is the plural of \"child\"?", "children", "childs", "childen", "childes", "Oregelbunden plural."],
      ["Which phrase is used to end a formal letter when you know the name?", "Yours sincerely,", "Cheers!", "Bye!", "See ya,", "Yours sincerely efter Dear Mr X."]
    ] }
  );
})();
