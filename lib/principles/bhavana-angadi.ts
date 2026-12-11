import type { Feature } from "./types";

// Every quote below is Bhavana Angadi's own wording from her completed questionnaire.
// The "What this means / Why it matters / Reflect" text is Stated's editorial note and is labelled as such on the page.
// Flip `approved` to true only after she has reviewed the page and confirmed it (and the third-party names she mentions).
export const BHAVANA: Feature = {
  slug: "bhavana-angadi",
  approved: true,
  name: "Bhavana Angadi",
  shortName: "Bhavana",
  headline: "Make the Eco-Friendly Choice the Default",
  roleLine: "Founder, Kraanthi · Author, Only Peace · Engineer & London MBA · Climate Action Advocate",
  portrait: "/bhavana-portrait.jpg",
  portraitAlt: "Bhavana Angadi, Founder of Kraanthi",
  issue: "029",
  date: "December 2026",
  readTime: 18,
  tags: ["Sustainability", "Climate Action", "Conscious Living", "Parenthood", "Peace & Wellbeing"],
  heroQuote: "Let’s lead by example by embracing slow living, making eco-friendly choices our default rather than prioritising convenience.",
  description:
    "Make eco-friendly choices the default, not the exception. Nineteen principles from the founder of Kraanthi and author of Only Peace, on conscious consumption, climate action, parenthood, health and leading by example.",
  about: [
    "Bhavana Angadi is the founder of Kraanthi and the author of Only Peace – A Gratitude Journal. She is an engineer with an MBA from London, a public speaker and a climate action advocate. She describes her London MBA course on Responsible Management as the turning point after which she decided her everyday work should align with climate action. Her corporate experience includes BigBasket, followed by six years in content writing and a three-month Coconut Thinking course in climate communication.",
    "Kraanthi, her first startup, is built around good health and well-being and around millets, particularly ragi (finger millet), as food that is good for people and for the Earth.",
    "What follows is not a Q&A. It is a record of what she stands for, stated publicly, in her own words. We asked twenty questions; two overlapped on the same answer, so her responses form nineteen principles.",
  ],
  facts: [
    { label: "Founder", value: "Kraanthi" },
    { label: "Author", value: "Only Peace – A Gratitude Journal" },
    { label: "Education", value: "Engineering; MBA, London" },
    { label: "Focus", value: "Sustainability, climate action, conscious living" },
  ],
  principles: [
    {
      number: "01",
      topic: "The Beginning",
      title: "Let Your Everyday Work Align With Your Values",
      question:
        "What first made you personally care about sustainability and climate action? Was there a particular experience, realisation or moment that changed the way you looked at our relationship with the environment?",
      quote: [
        "My husband, Praveen, ignited my passion for sustainability. Seeing him use bamboo toothbrushes, choose organic groceries, maintain a minimal wardrobe, love and care for nature, and be an early adopter of EVs made me rethink my own choices.",
        "The final trigger came during my MBA in London, when I took a course called ‘Responsible Management’. My lecturer, Ana, made me realise that as managers, we can influence business decisions by keeping People, Planet and Profit in mind. That’s when I decided that my everyday work should align with climate action.",
        "Praveen and Ana, in their own ways, encouraged me to consciously think about how our everyday decisions impact the world around us.",
      ],
      whatThisMeans:
        "She credits two kinds of influence: someone whose daily habits showed her another way to live, and a teacher who showed her that management decisions carry consequences for people and the planet.",
      whyItMatters:
        "Values rarely change through lectures alone. They shift when we see them lived by someone close to us, and when we learn that our own role gives us real influence.",
      reflect: "Whose everyday choices have quietly changed how you live, and have you told them?",
    },
    {
      number: "02",
      topic: "Beyond Awareness",
      title: "Make the Sustainable Choice the Convenient One",
      question:
        "We hear a great deal about climate change today. What do you believe people understand about sustainability intellectually, but struggle to translate into their everyday lives?",
      quote: [
        "People feel the heatwaves and experience disasters like floods and avalanches more frequently. They are aware of climate change, but the important thing is to understand how human activities are driving these changes and making extreme weather events more frequent and intense.",
        "In one line, as Chethan Singh Solanki, the Solar Man of India, suggests: Limited consumption of resources is the only way to take climate action.",
        "While many people intend to make eco-friendly choices, convenience often takes priority. This is where communities and corporations need to come together to make eco-friendly choices both economical and convenient.",
        "For example, imagine EV cabs being more readily available and cheaper than petrol or diesel cabs. More people would naturally choose them!",
      ],
      whatThisMeans:
        "Awareness is not the gap. The gap is between intending to choose well and finding it easy to do so. She asks communities and corporations to close it by making the better option cheaper and more available.",
      whyItMatters:
        "If the responsible choice is always the harder one, only the most determined will make it. Systems that make it the easy default change behaviour at scale.",
      reflect: "Which good choice would you make every day if it were just a little cheaper or easier?",
    },
    {
      number: "03",
      topic: "Small Choices",
      title: "Bring Your Own Stuff",
      question:
        "What is one small change you believe almost anyone can make that, if adopted by millions of people, could create meaningful impact? And if you could change one collective behaviour in society, what would it be?",
      quote: [
        "BYOS – Bring Your Own Stuff!",
        "If I could change one collective behaviour, it would be to make carrying our own reusables a habit rather than an exception.",
        "I would encourage everyone to carry these three essentials whenever they step out:",
        "A stainless steel water bottle: To avoid buying single-use plastic water bottles.",
        "A cloth bag: To carry shopping instead of relying on disposable plastic bags.",
        "A kerchief or cloth napkin: To reduce the use of disposable tissues.",
        "One person carrying these essentials may seem insignificant. But imagine millions of people doing this consistently. We could prevent enormous amounts of single-use waste from entering our landfills, rivers and oceans.",
        "Sustainability doesn’t always require extraordinary actions. Sometimes, it just requires remembering to carry our own stuff!",
      ],
      whatThisMeans:
        "Her answer to both the “small change” and the “one collective behaviour” questions was the same: a three-item kit of a bottle, a bag and a kerchief that removes the need for disposables.",
      whyItMatters:
        "A habit that costs almost nothing, repeated by millions of people every day, adds up to far less single-use waste than any one dramatic gesture.",
      reflect: "Which of the three could you start carrying tomorrow, and what would help you remember?",
    },
    {
      number: "04",
      topic: "From Individual to Collective",
      title: "Each Part of Society Has Its Own Part to Play",
      question:
        "Where do you see the balance between individual responsibility, community action, business responsibility and government policy in addressing environmental challenges?",
      quote: [
        "Waste segregation is a classic example.",
        "Individuals need to segregate wet and dry waste properly.",
        "Communities and municipalities need to ensure that waste is handled responsibly, without mixing or burning it and creating pollution. They also need to conduct more awareness campaigns.",
        "Waste to Wealth is a big business opportunity today – be it upcycling clothes, recycling plastics or converting wet waste into biogas.",
        "Government policies should support and incentivise such businesses.",
      ],
      whatThisMeans:
        "She uses waste segregation to show how responsibility is shared: households separate, municipalities handle it properly, businesses turn it into value and policy supports them.",
      whyItMatters:
        "No single actor can fix a system alone. If any link fails, such as segregated waste being mixed again at collection, the others’ effort is wasted.",
      reflect: "Which link in your own local waste chain is weakest, and what could you do about it?",
    },
    {
      number: "05",
      topic: "The Meaning of Sustainability",
      title: "Know Where Your Waste Ends Up",
      question:
        "The word sustainability is used everywhere today. What does sustainability genuinely mean to you, beyond policies, campaigns and corporate terminology?",
      quote: [
        "Being conscious about our everyday choices.",
        "For example, whenever we throw something into the dustbin, do we stop to think about where it will end up? Will it end up in the ocean, a recycling facility or a landfill? Or can it be composted and returned to the soil?",
      ],
      whatThisMeans:
        "For her, sustainability is not a slogan but a moment of attention: the pause at the dustbin when you ask where something goes next.",
      whyItMatters:
        "Most waste is invisible to us once it leaves our hands. Making it visible, even in thought, changes what we buy and what we throw.",
      reflect: "Think of the last three things you threw away. Where did each one actually go?",
    },
    {
      number: "06",
      topic: "Building Kraanthi",
      title: "Choose Food That Is Good for People and the Earth",
      question:
        "You founded Kraanthi around ideas connected with positive change. What was the thought or purpose behind starting Kraanthi, and what change did you hope to create through it?",
      quote: [
        "If there’s one industry I have strong reservations about, it’s the pharma industry.",
        "There are two reasons behind starting Kraanthi.",
        "Firstly, I wanted people, especially women, to explore food-based ways of meeting their calcium requirements rather than depending on daily calcium supplements. Ragi (finger millet) is an excellent natural source of calcium, and it has been part of Indian diet since ancient times!",
        "Secondly, I wanted people to embrace millets because they are good for both us and the Earth. Millets require less water than rice and wheat, and are often less dependent on pesticides. They are also drought-resistant, making them a more sustainable choice for our food systems.",
      ],
      whatThisMeans:
        "Kraanthi began from two ideas: that food can do more of the work people expect from supplements, and that millets are a gentler crop for water and soil. These are her views as a founder, stated in her own words.",
      whyItMatters:
        "Her answer links personal health and planetary health in one choice: what is on the plate. This page records her view and is not medical advice.",
      reflect: "What is one traditional food in your own region that is good for you and light on the land?",
    },
    {
      number: "07",
      topic: "Peace and Sustainability",
      title: "Peace Begins With Conscious Consumption",
      question:
        "Your work also connects with peace and human values. How do you see the relationship between peace, environmental responsibility and the wellbeing of communities?",
      quote: [
        "I believe peace begins with conscious consumption. It starts with being grateful for what we already have.",
        "When we are happy and satisfied with our lives, there is less need to show off materialistic possessions. This leads to wanting less and shopping less, which is better for the environment.",
        "When more people embrace minimalism, I believe there is more room for peace and well-being in communities.",
      ],
      whatThisMeans:
        "She draws a line from gratitude to contentment to buying less, and from buying less to a calmer, kinder community and a lighter footprint.",
      whyItMatters:
        "It reframes sustainability as something that can feel like relief, not sacrifice: wanting less can be a source of peace as well as a benefit to the Earth.",
      reflect: "What do you already have that you are grateful for and no longer need to replace?",
    },
    {
      number: "08",
      topic: "Engineering to Advocacy",
      title: "Let Your Skills Serve a Purpose You Believe In",
      question:
        "You come from an engineering background and have also pursued an MBA in London. How have your education and professional experiences shaped the way you approach climate action and social change?",
      quote: [
        "My engineering background gave me the technical skills. My MBA in London was the turning point that made me decide: My next workplace should be 100% aligned with climate action.",
        "My experience in the corporate world, especially at BigBasket, gave me the confidence and essential skills to influence business decisions as a leader and build responsible businesses.",
        "My six-year journey in content writing has given me hope that my words can bring about positive change in society. A special thanks to the ‘Coconut Thinking – Climate Communication’ course, which helped me fine-tune my approach further.",
        "My former manager, Tanu, put it beautifully in one line: I’m trying to marry Technology / Software Product Management with Sustainability. :)",
      ],
      whatThisMeans:
        "She describes a path where each stage added a tool: technical skill, business leadership, and the craft of communication, all pointed at one purpose.",
      whyItMatters:
        "Climate action needs engineers, managers and writers, not only activists. Skills from any field can be redirected towards the problem.",
      reflect: "Which skill you already have could you point at a problem you care about?",
    },
    {
      number: "09",
      topic: "The Role of Business",
      title: "Businesses Should Lead, Not Merely Comply",
      question:
        "What responsibility do you believe businesses have towards people, communities and the planet, beyond simply complying with regulations?",
      quote: [
        "I strongly believe businesses have a responsibility to go beyond compliance and actively become part of the solution.",
        "Firstly, new-age startups are driving innovation and creating practical solutions for sustainability. Some of my favourites are Akshayakalpa Organic, FluxGen and Tooused.",
        "Secondly, NGOs are driving meaningful change on the ground by working closely with communities. Three organisations whose work I deeply value are Amulya Boondh Foundation by Dr. Aarati, The Better Human Life Foundation by Saket Sambhav, and Food Box Foundation by Sudhir Singh.",
        "However, large corporations, particularly MNCs, have much greater potential to accelerate climate action at scale. Many still seem to treat sustainability primarily as a compliance requirement rather than a responsibility and an opportunity to lead.",
        "I believe businesses must use their scale, resources and influence to create a positive impact on people, communities and the planet.",
      ],
      whatThisMeans:
        "She points to startups and NGOs already doing the work, and challenges large companies to use their scale to lead rather than treat sustainability as a box to tick.",
      whyItMatters:
        "Scale is power. A change made by a large company reaches more people and more supply chains than any number of individual choices.",
      reflect: "If you work in or buy from a large company, what is one sustainability question you could ask it?",
    },
    {
      number: "10",
      topic: "Young People",
      title: "Teach Young People to Question What They Consume",
      question:
        "Young people will inherit many of the consequences of today’s environmental decisions. What do you believe young people should learn today about sustainability that traditional education may not adequately teach them?",
      quote: [
        "In my school days, I remember learning the term ‘global warming’, but very little about why it happens, its consequences, or what we could do to limit it.",
        "Perhaps the education system has evolved since then. Today, I see schoolchildren participating in tree plantation drives, waste segregation activities and various environmental awareness initiatives, which is encouraging.",
        "When I look at Gen Z, I see an interesting contrast. On one hand, there are young climate champions advocating zero-waste living, conscious consumption and sustainable lifestyles. On the other, there is a growing culture of fast fashion, excessive consumption and the constant desire to keep up with trends.",
        "It is important to develop a mindset that questions what we consume, where it comes from, how it is made, and where it ends up.",
        "More importantly, they should learn that individual choices matter, but so do collective action, responsible businesses and policy changes. They should be empowered to question existing systems and become part of the solutions rather than just being aware of the problems.",
        "There is a popular saying: ‘We do not inherit the Earth from our ancestors; we borrow it from future generations.’",
        "I believe our education system should nurture this sense of responsibility, so that sustainability becomes second nature rather than just another subject in the curriculum.",
      ],
      whatThisMeans:
        "She wants education to go beyond naming the problem to teaching young people to ask where things come from, how they are made and where they end up, and to feel empowered to change systems.",
      whyItMatters:
        "Knowing about a problem is not the same as being able to act. A generation taught to question what it consumes will make different choices as customers, workers and citizens.",
      reflect: "What did school teach you about the environment, and what do you wish it had?",
    },
    {
      number: "11",
      topic: "Raising Conscious Citizens",
      title: "Children Learn More From What They See Us Do",
      question:
        "As a parent, what values do you hope the next generation develops in its relationship with nature, consumption and responsibility?",
      quote: [
        "As a parent myself, I believe we have a profound responsibility in shaping the kind of citizens our children grow up to become — compassionate and responsible citizens rather than negligent and indifferent ones.",
        [
          "The most important value I want to instil in my child is ",
          { b: "empathy for all living species on Earth, not just humans and pets." },
          " Every living being has a place in our ecosystem, and children should learn to respect and coexist with nature.",
        ],
        "Some other values I consider equally important are:",
        [{ b: "Honesty and Integrity:" }, " Doing the right thing, even when nobody is watching."],
        [{ b: "Conscious Consumption:" }, " Understanding the difference between needs and wants, avoiding unnecessary purchases and valuing what we already have."],
        [{ b: "Respect for Nature:" }, " Understanding that natural resources are finite and that we are custodians, not owners, of this planet."],
        [{ b: "Accountability:" }, " Taking responsibility for our actions and understanding their consequences on others and the environment."],
        "Most importantly, I believe children learn more from what they see us practise than from what we teach them. If we want them to respect nature, consume responsibly and live consciously, we must demonstrate those values in our own everyday lives.",
        "I want my children to grow up believing that being kind to the planet is not an extraordinary act; it is simply the right way to live.",
      ],
      whatThisMeans:
        "Her list of values for the next generation begins with empathy for all living beings, and ends with the reminder that the most effective teaching is example.",
      whyItMatters:
        "Values taught in words but not practised do not last. Children copy what they see at home far more than what they are told.",
      reflect: "Which one habit of yours would you be happy for a child to copy?",
    },
    {
      number: "12",
      topic: "Motherhood and Perspective",
      title: "Human Health and Planetary Health Are Inseparable",
      question:
        "Has becoming a mother changed the way you think about the future, sustainability or the world we are leaving behind?",
      quote: [
        "Absolutely. Motherhood has made the future feel much more personal to me.",
        "When my friend and I discuss the realities of the world we are heading towards, we often wonder: How will our children stay healthy 50 years from now if the quality of the air they breathe, the water they drink and the soil that grows their food continues to deteriorate?",
        "I strongly believe that human health and the health of our planet are inseparable. Any damage we inflict on nature eventually finds its way back to us, directly or indirectly.",
        "This makes it critical for us to stop exploiting natural resources and learn to live in balance with nature. We need to think beyond immediate convenience and economic gains and consider the long-term consequences of our choices.",
        "Motherhood has certainly strengthened my conviction towards climate action. Earlier, sustainability was a cause I believed in. Today, it is also about the world I want my children and future generations to inherit.",
        "I don’t just want to leave behind a better world for my children; I want to help create one while they are growing up.",
      ],
      whatThisMeans:
        "For her, the future stopped being abstract when she became a mother. Air, water and soil became questions about her children’s health.",
      whyItMatters:
        "Long-term risks feel distant until they are tied to someone we love. Naming that link is often what moves people from concern to action.",
      reflect: "Who is the person whose future makes the environment feel personal to you?",
    },
    {
      number: "13",
      topic: "Climate Fatigue",
      title: "Encourage Small Steps; Do Not Shame",
      question: "Climate conversations can sometimes leave people feeling overwhelmed or powerless. How can we turn climate anxiety into constructive action and hope?",
      quote: [
        "I recently completed a three-month course with ‘Coconut Thinking’ to understand how we can bring climate conversations into our everyday lives and eventually translate awareness into eco-friendly actions.",
        "One of my biggest learnings was that while negative headlines and criticism may grab people’s attention, positive reinforcement and encouragement are what inspire lasting behavioural change.",
        "Many people genuinely want to make more sustainable choices, whether it is switching to public transport, adopting an EV, reducing waste or making conscious purchases. However, they may have practical constraints that prevent them from making these changes immediately. Instead of judging or discouraging them, we need to keep the conversation going, educate them and encourage small, achievable steps.",
        "I also believe we need to focus particularly on the educated sections of society, who often have greater access to information, resources and the ability to influence others. The idea is to gradually shift our mindset from convenience-driven consumption to conscious consumption, choosing eco-friendly alternatives wherever practically possible.",
        "Most importantly, we should make climate action feel achievable rather than overwhelming. Every small step, when adopted by millions of people, can create meaningful change.",
        "We don’t need everyone to become a climate champion overnight. We need more people to start making conscious choices, one everyday decision at a time.",
      ],
      whatThisMeans:
        "Her answer to climate anxiety is encouragement rather than alarm: keep talking, keep teaching and keep the next step small enough to take.",
      whyItMatters:
        "People who feel judged tend to withdraw. People who feel capable tend to act, and then act again.",
      reflect: "When did encouragement, not criticism, last help you change something?",
    },
    {
      number: "14",
      topic: "Progress vs. Convenience",
      title: "True Progress Is Living Better With Less Harm",
      question: "Modern life often rewards convenience, consumption and speed. What do you think we need to reconsider about our definition of progress?",
      quote: [
        "I once came across a statement by Gus Speth that deeply resonated with me. He highlighted that the biggest environmental problems are not just scientific challenges, but human ones — greed, selfishness and apathy, which ultimately lead to overconsumption.",
        "This made me think about the relationship between sustainability and spirituality. While science and technology are essential in developing solutions, we also need a deeper spiritual and cultural transformation to address the root causes of our environmental problems.",
        "I believe we need to reconsider whether progress should be measured by how much we consume, how fast we grow or how conveniently we live.",
        "As Indians, we have a rich heritage of living in harmony with nature. Perhaps it is time to revisit some of those traditional practices — mindful consumption, simple living, eating seasonal and local food, respecting natural resources and being content with what we have.",
        "Slow and mindful living is not a step backwards; it is a step towards better physical health, mental well-being and a healthier planet. This philosophy also inspired me to write my first book, Only Peace – A Gratitude Journal, encouraging people to pause, practise gratitude and find contentment in everyday life.",
        "To me, true progress is not about having more; it is about living better, with less harm to ourselves and the planet.",
      ],
      whatThisMeans:
        "She asks whether progress should be measured by consumption, speed and convenience, and points instead to older traditions of simple, seasonal, local living.",
      whyItMatters:
        "What a society counts as progress shapes what it builds and buys. Changing the definition changes the direction.",
      reflect: "What would your life look like if you measured progress by how little harm you did?",
    },
    {
      number: "15",
      topic: "What Gives You Hope?",
      title: "Do Your Duty Without Attachment to the Fruits",
      question: "Despite the scale of environmental challenges, what gives you hope about humanity’s ability to create a more sustainable and compassionate future?",
      quote: [
        "As a believer in Karma — the idea that our actions have consequences — and one of the most profound teachings of the Bhagavad Gita, ‘Do your duty without attachment to the fruits of your actions’, I believe it is important for all of us, especially climate champions, to keep doing our bit without constantly worrying about immediate results.",
        "What gives me hope is the growing number of individuals, startups, NGOs and communities working towards a more sustainable future. Every conscious choice, every small initiative and every person who inspires another to live more responsibly adds to this collective movement.",
        "I also recognise that climate action is a long-term challenge because it involves changing deeply ingrained habits, mindsets and behaviours. We cannot expect transformation overnight.",
        "My belief is that we must continue educating, inspiring and leading by example, without losing optimism or expecting quick wins.",
        "We may not see the fruits of every action today, but that should never stop us from doing what is right. After all, meaningful change begins with individual actions and grows through collective effort.",
      ],
      whatThisMeans:
        "She finds hope in the growing number of people doing the work, and steadiness in doing it without demanding quick results.",
      whyItMatters:
        "Long-term change takes patience. People who need immediate proof often give up before it arrives.",
      reflect: "What action would you keep taking even if you never saw its result?",
    },
    {
      number: "16",
      topic: "A Principle You Live By",
      title: "Do the Right Thing, Even When It Is Inconvenient",
      question: "What is one principle you personally try to live by, especially when making difficult choices?",
      quote: [
        "Always do the right thing, even when it is difficult or inconvenient. I believe there are no shortcuts to building something meaningful.",
        "For example, driving a petrol vehicle may sometimes be more convenient than an EV. But I will continue choosing an EV because it gives me peace of mind that I am making a more responsible choice, rather than simply the easier one.",
        "I strongly believe in leading by example — practising what we preach. If I advocate sustainable living, I must make a conscious effort to practise it in my own life.",
        "Whether in personal life or professional decisions, integrity is non-negotiable.",
        "I would rather take the longer, harder route and stay true to my values than achieve something through compromises I cannot stand by.",
      ],
      whatThisMeans:
        "Her personal rule is consistency: if she speaks for sustainable living, she lives it, even when it costs her convenience.",
      whyItMatters:
        "Advocacy is only credible when it matches conduct. Choosing the harder, right option is how a belief becomes a reputation.",
      reflect: "Where is the gap between what you say you value and what is easy for you?",
    },
    {
      number: "17",
      topic: "A Lesson From Your Journey",
      title: "Health Is the True Wealth; Question the Root Cause",
      question: "Looking back at your journey so far, what is one lesson about people, leadership or life that experience has taught you that no classroom could have taught you?",
      quote: [
        "Health is the true wealth. This is one of the most important lessons life has taught me. It is also the philosophy behind my first startup, Kraanthi, which is dedicated to good health and well-being.",
        "Our experiences often make us realise that the world we live in is largely structured around a rat race — productivity, consumption, speed and financial growth. But are these systems necessarily designed around our long-term well-being? Unfortunately, no.",
        "Many industries and business models thrive on excessive consumption, exploit natural resources and sometimes prioritise profits over people’s health and the planet.",
        "One important lesson I have learnt is to pause, question and look beyond the obvious.",
        "For instance, when we encounter a health problem, we often focus on treating it through medicines or surgery. While these interventions are sometimes necessary, how often do we also stop to ask why the problem occurred in the first place? What lifestyle choices, environmental factors or systemic issues contributed to it?",
        "I believe the same approach applies to leadership, business and sustainability. We need to develop the ability to think critically, understand interconnectedness and address root causes rather than merely treating the symptoms.",
        "Don’t just accept the way things are. Pause, question why they are that way, and have the courage to challenge them.",
      ],
      whatThisMeans:
        "She says the lesson no classroom taught her was to pause and ask why: why a problem arose, and who benefits from the way things are. She notes that medical treatment is sometimes necessary.",
      whyItMatters:
        "Treating symptoms is faster than treating causes, but only causes make problems stay solved. This habit of mind applies to health, business and the environment alike.",
      reflect: "What problem in your life or work have you been treating without asking why it keeps coming back?",
    },
    {
      number: "18",
      topic: "A Message to the Next Generation",
      title: "Start by Questioning Your Everyday Choices",
      question: "If you could speak directly to a young person who wants to make a difference but doesn’t know where to begin, what would you tell them?",
      quote: [
        "I would tell them to start with something very simple: Question your everyday choices.",
        "Every time you throw something into a dustbin, pause and ask yourself three questions:",
        "Where will this end up, and what happens to it? For example, could it end up in a landfill or our oceans, contributing to plastic pollution and microplastics?",
        "Is its impact safe for our fellow species on Earth? E.g., Could its disposal harm aquatic life?",
        "Could I have avoided generating this waste in the first place? For example, by carrying my own water bottle instead of buying a disposable plastic one.",
        "Start becoming more conscious of what you consume, what you waste and the impact your choices have on the environment.",
        "You don’t have to change the world overnight or become a climate activist to make a difference. Start making more responsible choices in your own life, lead by example and inspire the people around you.",
        "Don’t underestimate the power of small, consistent actions. Start where you are, with what you have.",
      ],
      whatThisMeans:
        "Her advice to a young person is a three-question habit at the dustbin: where does it go, who does it affect, and could I have avoided it.",
      whyItMatters:
        "It removes the barrier of not knowing where to begin. The starting point is the next thing you throw away.",
      reflect: "Try the three questions with the next item you discard. What changes?",
    },
    {
      number: "19",
      topic: "Your Principle",
      title: "Lead by Example; Make Eco-Friendly the Default",
      question: "If you had to express the central principle you would like young people and future generations to carry forward from your journey in one sentence, what would it be?",
      quote: [
        "Let’s lead by example by embracing slow living, making eco-friendly choices our default rather than prioritising convenience, and helping create a better world for ourselves and future generations.",
      ],
      whatThisMeans:
        "In one sentence she gathers the themes of her answers: example over instruction, slowness over speed and responsible choices as the starting point rather than the exception.",
      whyItMatters:
        "A default is what we do when we are not thinking. If the responsible choice becomes the default, sustainability stops needing willpower.",
      reflect: "What is one thing you could turn from an occasional effort into your default?",
    },
  ],
  pullQuotes: [
    { afterIndex: 2, text: "Sometimes, it just requires remembering to carry our own stuff!", cite: "Bhavana Angadi — Principle III, Stated" },
    { afterIndex: 11, text: "I don’t just want to leave behind a better world for my children; I want to help create one while they are growing up.", cite: "Bhavana Angadi — Principle XII, Stated" },
  ],
  takeaways: [
    { title: "Align your everyday work with your values.", body: "Examples and teachers can change how we live; our role gives us influence." },
    { title: "Make the sustainable choice convenient.", body: "Awareness is not the gap; ease and cost are." },
    { title: "Bring your own stuff.", body: "A bottle, a cloth bag and a kerchief prevent a great deal of single-use waste." },
    { title: "Everyone has a part.", body: "Households, municipalities, businesses and government each carry a link in the chain." },
    { title: "Know where your waste ends up.", body: "Sustainability begins with attention to everyday choices." },
    { title: "Choose food that is good for people and the Earth.", body: "Millets use less water and are often less dependent on pesticides." },
    { title: "Peace begins with conscious consumption.", body: "Gratitude leads to wanting less, which is kinder to communities and the planet." },
    { title: "Point your skills at a purpose.", body: "Engineers, managers and writers can all contribute to climate action." },
    { title: "Businesses should lead, not merely comply.", body: "Scale and influence carry responsibility." },
    { title: "Teach young people to question what they consume.", body: "Awareness should grow into the ability to question systems." },
    { title: "Children learn from what we practise.", body: "Empathy, honesty, conscious consumption, respect for nature and accountability." },
    { title: "Human and planetary health are inseparable.", body: "Damage to nature eventually returns to us." },
    { title: "Encourage; do not shame.", body: "Positive reinforcement inspires lasting change." },
    { title: "Measure progress by living better with less harm.", body: "Revisit slow, seasonal, local living." },
    { title: "Do your duty without attachment to the fruits.", body: "Keep doing your bit without waiting for quick wins." },
    { title: "Do the right thing, even when inconvenient.", body: "Integrity is non-negotiable." },
    { title: "Health is the true wealth; ask why.", body: "Address root causes rather than symptoms." },
    { title: "Start by questioning your everyday choices.", body: "Small, consistent actions, where you are, with what you have." },
    { title: "Lead by example.", body: "Make eco-friendly choices the default." },
  ],
  closingQuote: {
    text: "To me, true progress is not about having more; it is about living better, with less harm to ourselves and the planet.",
    cite: "Bhavana Angadi — Principle XIV, Stated",
  },
};
