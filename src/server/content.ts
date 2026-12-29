import type { ChapterSummary, QuizQuestion } from '../types.ts';

export const chaptersData: ChapterSummary[] = [
  {
    id: 1,
    title: 'Chapter 1: Reality Check',
    pages: 'Pages 4–11',
    summary:
      "The novel opens in a hospital's Accident and Emergency Unit as Uncle Deji screams, 'He's choking, please!' It is a Monday morning meant to celebrate Ade Deji's remarkable WAEC result (eight A's and one B out of nine subjects) with a trip to the zoo. Instead, Ade's father suffers a sudden seizure while driving. Uncle Deji grabs the steering wheel and rushes him to the hospital. While anxiously waiting outside, Ade flashes back to a Saturday conversation with his secondary school friend Jerry (whom he met at the canteen after paying for Jerry's doughnut when Jerry's money fell through a leaky pocket). They discussed integrity, passion versus chasing money, and Jerry's fear of failing an upcoming talent hunt. Ade's father joined them and told the parable of Ara and Agbara—showing that consistent, disciplined effort (one block a day) beats last-minute desperation and self-sabotage.",
    keyPoints: [
      "Ade scored 8 A's and 1 B in WAEC.",
      'The tragic trip to the zoo happened on a Monday morning.',
      'Jerry and Ade met over a doughnut at the school canteen.',
      'Parable of Ara (consistent) vs. Agbara (procrastinated and carried 5 blocks at once).',
    ],
  },
  {
    id: 2,
    title: 'Chapter 2: Fragility',
    pages: 'Pages 12–15',
    summary:
      "Uncle Deji walks back into the waiting room and breaks the devastating news: 'The doctors tried. They could not save him.' Ade watches his father's covered body wheeled to the morgue. Later at home, visitors gather and Ade recalls his dream of becoming an ophthalmologist—a passion sparked when he and his father attended a company talent hunt and met a brilliant blind drummer whose blindness came from an undiagnosed eye illness. Because Ade's mother was an orphan who died after giving birth, family friends agree Ade must live with Uncle Deji (his father's only sibling), who has two children: David (15) and Simi (11, just finished JSS2). An autopsy reveals Ade's father died of Asphyxia due to laryngospasm-induced airway obstruction.",
    keyPoints: [
      'Cause of death: Asphyxia due to laryngospasm-induced airway obstruction.',
      "Ade's dream to become an ophthalmologist was inspired by a blind drummer.",
      "Uncle Deji's children: David (15) and Simi (11, JSS2).",
    ],
  },
  {
    id: 3,
    title: 'Chapter 3: The Tides',
    pages: 'Pages 16–22',
    summary:
      "Ade arrives at Uncle Deji's house and is welcomed in Yoruba ('Ekabo, baba okomi') by Mrs Deji, a lawyer who also runs a drink business and earns more than her husband. After a year of doing house chores, Uncle Deji announces a nine-month business trip abroad and asks Ade to either work to save or learn a skill. Ade chooses to learn a skill—graphic design—under a kind boss, Mr Gideon. However, Mrs Deji soon begins to resent the cost of caring for Ade. When Ade works for her and expects his ₦30,000 pay, she deducts it against a ₦46,000 foodstuff receipt. Eventually, Ade is forced to quit his graphic design training and become a full-time street hawker, while Simi secretly brings him a Medicine book every Friday from school.",
    keyPoints: [
      "Mrs Deji is a lawyer and runs a drink business; she boasts of paying 70% of the children's fees.",
      'Ade chooses graphic design training under Mr Gideon.',
      "Mrs Deji withholds Ade's ₦30,000 salary, claiming a ₦46,000 foodstuff receipt covers it.",
      'Simi brings Ade a Medicine book every Friday.',
    ],
  },
  {
    id: 4,
    title: 'Chapter 4: Reasons and Reality',
    pages: 'Pages 23–30',
    summary:
      "Exhausted from daily street hawking, Ade struggles to read Simi's books. Simi introduces him to her school counsellor, Mr Fredrick, who mentors Ade on daily consistency, using the analogy of a wet bucket that dries if not replenished and a drop of water filling a tank. Mr Fredrick also shows Ade a drawing of a scarred hunter who defeated a wolf menacing a village—teaching that people who share wounds win pity, while those who show scars inspire. Later, back at the house, Mrs Deji searches everyone's bags and pulls a small wrap of white powder from Ade's bag. David exclaims, 'Mom, it's cocaine!' Furious, Uncle Deji threatens to call the NDLEA, while Mrs Deji insists they throw Ade out immediately so he doesn't corrupt David and Simi.",
    keyPoints: [
      "Mr Fredrick uses the 'wet bucket' analogy and the story of the scarred hunter vs. the wolf.",
      "A wrap of cocaine is planted/found in Ade's bag.",
      'Uncle Deji threatens to call the NDLEA; Mrs Deji kicks Ade out.',
    ],
  },
  {
    id: 5,
    title: 'Chapter 5: Through the Milestone',
    pages: 'Pages 31–36',
    summary:
      "Homeless and rejected, Ade walks to Mr Fredrick's rented apartment only to find strangers living there. He searches cafes, hotels, and restaurants for work without luck. As night falls, he rests on a bench outside The Pathfinder Orphanage. A tinted car pulls up—it is Jerry, now wealthy and accompanied by three armed men. Jerry takes Ade to his lavish house, feeds him spaghetti, and tries to recruit him into his criminal gang, praising Ade's secondary school javelin skills as useful for handling a gun. When Ade refuses and rebukes him, quoting Norman Cousins ('The tragedy of life is not death but what we let die inside of us while we live'), one of Jerry's men presses a gun to Ade's head. Jerry orders him released, and Ade runs through the night until he stops outside a three-storey hotel.",
    keyPoints: [
      'Ade rests outside The Pathfinder Orphanage before meeting Jerry.',
      'Jerry tries to recruit Ade into armed robbery, referencing his javelin accuracy.',
      "Quote: Norman Cousins — 'The tragedy of life is not death but what we let die inside of us while we live.'",
      'Ade escapes and reaches a three-storey hotel.',
    ],
  },
  {
    id: 6,
    title: 'Chapter 6: Gratitude',
    pages: 'Pages 37–40',
    summary:
      "Outside the hotel, Ade meets the kind, jovial gateman, Nagoma Maikasua, a 36-year-old man from Katsina State. Nagoma explains his name means 'the tenth child' and Maikasua means 'a child born on a market day.' Ade opens up about his eviction and encounter with Jerry. Nagoma comforts him, saying 'Some things don't happen by coincidence,' and quotes John Lennon: 'Everything will be okay in the end, and if it's not okay yet, it's not the end.' He also notes that someone died inside the hotel two weeks earlier, reminding Ade to be grateful for surviving safely outside.",
    keyPoints: [
      "Mr Nagoma Maikasua is from Katsina State; Nagoma = 'tenth child', Maikasua = 'born on a market day'.",
      'Quotes John Lennon on things being okay in the end.',
      'Teaches Ade the power of gratitude amidst hardship.',
    ],
  },
  {
    id: 7,
    title: 'Chapter 7: The Verdict',
    pages: 'Pages 41–44',
    summary:
      'Ade accompanies Mr Nagoma to court, where Mrs Bunmi Akintunde—a widow in her mid-40s whose two children live in the UK and Canada—is on trial for allegedly poisoning and murdering her friend and business partner. Barrister Tony Otche prosecutes on behalf of the complainant, Mr Dominic, while Barrister Jide Bode defends Mrs Bunmi. Just as the case seems lost for Mrs Bunmi, the judge asks if anyone has anything to say. Summoning courage, Ade steps forward to the witness stand and plays a clear audio recording he captured of Mr Dominic and his friend conspiring. Mr Dominic is exposed, the judge delivers her verdict, and Mrs Bunmi is vindicated.',
    keyPoints: [
      'Barrister Tony Otche (prosecution) vs. Barrister Jide Bode (defence).',
      'Complainant: Mr Dominic; Defendant: Mrs Bunmi Akintunde.',
      'Ade saves Mrs Bunmi with an audio recording played in court.',
    ],
  },
  {
    id: 8,
    title: 'Chapter 8: The Written Words',
    pages: 'Pages 45–48',
    summary:
      "Days after the trial, Mrs Bunmi hosts a thanksgiving meeting with Ade, Mr Nagoma, Barrister Jide, and five loyal hotel staff. We learn the full story: Mrs Bunmi, Miss Clara, and Mr Dominic were partners in De-Classic Group, a conglomerate that had just won a multimillion-dollar contract. Dominic framed Mrs Bunmi for poisoning Miss Clara during a celebration meeting to take over her shares. Barrister Jide praises Ade for fighting corruption and explains that saving one soul saves many unborn dreams. Deeply moved by Ade's life story, Mrs Bunmi offers to adopt Ade as her son.",
    keyPoints: [
      'Company name: De-Classic Group.',
      'Deceased partner: Miss Clara.',
      "Mrs Bunmi adopts Ade as her son; Mr Nagoma exclaims 'Mun gode Allah' (Hausa for 'We thank God').",
    ],
  },
  {
    id: 9,
    title: "Chapter 9: The Four Letters of 'Love'",
    pages: 'Pages 49–54',
    summary:
      'Years later, Ade is now a qualified medical doctor (ophthalmologist), and together with Mrs Bunmi and the now 50-year-old Mr Nagoma, they have completed a hospital for people with visual impairments. On a Saturday morning drive to visit a prison, Mrs Bunmi asks Ade when he will get married. They discuss intentional preparation during singlehood, choosing love beyond fleeting emotions, and environmental influence (as Ade confesses he once had a brief SS3 girlfriend due to peer pressure). At a traffic light, a young orange hawker impresses Ade with his pitch, and then Ade spots a cold-drink hawker—it is his cousin Simi!',
    keyPoints: [
      'Ade and Mrs Bunmi build a hospital for visually impaired people.',
      'Mr Nagoma is now 50 years old.',
      "Yoruba adage cited: 'If we pound yam in a leaf and cook soup in a nutshell, those that will get filled will certainly do.'",
      'Ade reunites with Simi, who is now hawking cold drinks in traffic.',
    ],
  },
  {
    id: 10,
    title: 'Chapter 10: The Cost of Freedom',
    pages: 'Pages 55–60',
    summary:
      "Ade (Dr Ade), Mrs Bunmi, Mr Nagoma, and Simi arrive at the prison yard, welcomed by Officer Otche and Officer Duke. After scanning their gift items (removing tins and cans that could be used as weapons), they visit a cell holding four inmates: Tope (towering, gentle), Jimmy (quiet), Emeka (humorous), and Bayo (reserved). Dr Ade counsels Jimmy on overcoming cocaine addiction, teaching him that habits are not fought by repeating negative words ('I don't want cocaine anymore') but replaced by positive affirmations and actions—such as replacing cocaine's dopamine trigger with regular exercise.",
    keyPoints: [
      'Prison officers: Officer Otche and Officer Duke.',
      'Four inmates: Tope, Jimmy, Emeka, and Bayo.',
      'Addiction lesson: Replace bad habits with positive habits (e.g., exercise instead of fighting cocaine negatively).',
    ],
  },
  {
    id: 11,
    title: 'Chapter 11: Collision',
    pages: 'Pages 61–64',
    summary:
      "Simi reveals her family's collapse: Mrs Deji (now 62) suffered Endophthalmitis and a complicated surgery caused bilateral retinal detachment, leaving her blind; her drink business went bankrupt after staff duped her; Uncle Deji fell into addiction; and David travelled abroad on a scholarship and never called. Though another doctor said Mrs Deji's blindness was irreversible, Dr Ade conducts a B-scan ultrasound and assembles a team (Dr Eze, Dr Ahmad, Dr Amaka, and Dr John Kayode) to perform a five-hour surgery—keeping his identity secret from Mrs Deji until after recovery. When her sight returns and she recognizes 'Brother Ade,' she begs for forgiveness. Ade graciously forgives her, thanking her for contributing to his growth. The novel ends with a text from Jimmy thanking Dr Ade for helping him stay clean.",
    keyPoints: [
      'Mrs Deji (62) suffers bilateral retinal detachment following Endophthalmitis surgery.',
      'Surgical team: Dr Ade, Dr Eze, Dr Ahmad (anesthesiologist), Dr Amaka (retina specialist), Dr John Kayode (nurse practitioner).',
      'Ade forgives both Mrs Deji and Uncle Deji.',
      'Ending: Jimmy texts Dr Ade to thank him for his transformation.',
    ],
  },
];

const rawQuestionsList: Array<Omit<QuizQuestion, 'id'>> = [
  // CHAPTER 1 (14)
  { c: 1, q: 'What were the very first words shouted at the Accident and Emergency Unit in Chapter 1?', o: ['Call the doctor now!', "He's choking, please!", 'Save my brother!', 'He is having a heart attack!'], a: 1, e: "Chapter 1 opens with Uncle Deji shouting, 'He's choking, please!' at the hospital." },
  { c: 1, q: 'What day of the week did Ade, his father, and Uncle Deji embark on the trip to the zoo?', o: ['Saturday', 'Sunday', 'Monday', 'Friday'], a: 2, e: 'It was on a Monday morning when they set out for the zoo.' },
  { c: 1, q: 'What academic achievement was the trip to the zoo meant to celebrate?', o: ["Ade's JAMB score", "Ade's WAEC result of eight A's and one B", "Ade's university admission", "Ade's scholarship award"], a: 1, e: "Ade had scored eight A's and one B out of nine subjects in his WAEC exams." },
  { c: 1, q: "Who took control of the steering wheel when Ade's father had a seizure while driving?", o: ['Ade', 'A passerby', 'Uncle Deji', 'A police officer'], a: 2, e: 'Uncle Deji, sitting beside him, grabbed the steering wheel, switched seats, and drove to the hospital.' },
  { c: 1, q: "What first-aid procedure did a nurse perform on Ade's father from behind?", o: ['Mouth-to-mouth only', 'Abdominal upthrust above the navel', 'Bandaging his chest', 'Putting him in an ice bath'], a: 1, e: 'She wrapped her arms around his waist from behind and performed a quick upthrust above his navel.' },
  { c: 1, q: 'How did Ade first become friends with Jerry in secondary school?', o: ['They sat together in Mathematics class', "Ade paid for Jerry's doughnut when Jerry's money fell through a leaky pocket", 'They ran the same relay race', 'Jerry lent Ade a Biology textbook'], a: 1, e: 'At the canteen, Jerry had already bitten a doughnut before realizing his money fell out, so Ade paid for it.' },
  { c: 1, q: 'What event was Jerry secretly scared about when he visited Ade on Saturday?', o: ['His WAEC result', 'The talent hunt competition', 'Moving to another city', "Meeting Ade's father"], a: 1, e: 'Jerry confessed he was scared of the pressure surrounding the talent hunt competition.' },
  { c: 1, q: 'According to Ade, why should we not treat money as our primary source of motivation?', o: ['Money is evil', 'It leads to limited success and complacency without passion and zeal', 'Wealthy people are always arrested', 'It stops us from having friends'], a: 1, e: 'Ade argued that history makers saw wealth as a by-product of passion, zeal, and impact.' },
  { c: 1, q: "In Ade's analogy, what does the athlete who focuses on food instead of running lose?", o: ['His appetite', 'His teammates', 'The great medal ahead', 'His running shoes'], a: 2, e: "Eating just for food's sake slows him down and makes him miss the medal." },
  { c: 1, q: "In Ade's father's parable, how many blocks did Ara carry each day?", o: ['One block', 'Two blocks', 'Five blocks', 'Ten blocks'], a: 0, e: 'Ara moved one block each day consistently and finished on the tenth day.' },
  { c: 1, q: 'Why did Agbara fail to get rewarded by the consultant?', o: ['He stole the blocks', 'His strength failed him halfway while trying to carry five blocks at once, and he arrived after the consultant left', 'He refused to work', 'He carried the blocks to the wrong town'], a: 1, e: 'Agbara procrastinated, carried five blocks at once, collapsed halfway, and arrived too late.' },
  { c: 1, q: "What did the blocks represent in Ade's father's parable?", o: ['Money', 'Our goals, broken down into their simplest units', 'School subjects', 'Family members'], a: 1, e: "Dad explained: 'The blocks represent our goals and a piece of it represents the simplest unit we can break them into.'" },
  { c: 1, q: "What was Ade's classmate's doctor father quoted as saying about hospitals?", o: ['Hospitals never save anyone', 'Anyone brought into a hospital either leaves healthier or dies peacefully', 'Doctors are magicians', 'Hospitals are only for the rich'], a: 1, e: "That quote crossed Ade's mind while sitting anxiously in the waiting room." },
  { c: 1, q: 'What narrative point of view is used in Wounds to Wings?', o: ['First-person', 'Second-person', 'Third-person omniscient', 'Epistolary'], a: 0, e: 'The story is narrated in the first person by Ade Deji.' },

  // CHAPTER 2 (14)
  { c: 2, q: "How did Uncle Deji break the news of Ade's father's death?", o: ['He shouted loudly across the room', "He whispered, 'The doctors tried. They could not save him.'", 'He sent Ade a text message', 'He asked the nurse to tell Ade'], a: 1, e: "Uncle Deji placed his arm on Ade's shoulder and whispered the heartbreaking news." },
  { c: 2, q: 'Why did Ade stop Uncle Deji from calling his wife immediately?', o: ['Ade had no airtime', "Ade felt calling her would make the death 'become true'", "Uncle Deji's phone was dead", 'The hospital banned calls'], a: 1, e: "Ade wept, 'If you do, then everything becomes true.'" },
  { c: 2, q: "What nickname did Ade's father affectionately call him?", o: ['Professor', 'Doctor', 'Chief', 'Engineer'], a: 1, e: "His father often called him 'Doctor' to get his attention." },
  { c: 2, q: "What was Ade's father's occupation at the company that hosted the talent hunt?", o: ['Managing Director', 'Secretary', 'Security Officer', 'Driver'], a: 1, e: 'Ade noted the talent hunt was hosted by the company where his father worked as a secretary.' },
  { c: 2, q: 'What specific medical career did Ade dream of pursuing?', o: ['Neurosurgeon', 'Ophthalmologist', 'Dentist', 'Cardiologist'], a: 1, e: 'Ade developed a deep passion for ophthalmology (eye medicine).' },
  { c: 2, q: "Which talent-hunt participant deeply stirred Ade's passion for ophthalmology?", o: ['A blind singer', 'A blind drummer', 'A deaf painter', 'A lame dancer'], a: 1, e: 'He met a skilled drummer who was blind due to an undiagnosed eye illness.' },
  { c: 2, q: "Why was Ade forced to live with Uncle Deji after his father's burial?", o: ["Ade's mother lived abroad", "Ade's mother was an orphan who passed away after childbirth, and Uncle Deji was his father's only sibling", 'Ade wanted to live in a mansion', "Ade's school was beside Uncle Deji's house"], a: 1, e: 'Ade had no other relatives in the world except Uncle Deji.' },
  { c: 2, q: "How old was Uncle Deji's son, David, when Ade moved in?", o: ['11 years old', '13 years old', '15 years old', '18 years old'], a: 2, e: 'David was about fifteen years old; Ade was two years older (17).' },
  { c: 2, q: 'How old was Simi, and what class had she just completed?', o: ['11 years old, JSS2', '13 years old, JSS3', '9 years old, Primary 5', '15 years old, SS1'], a: 0, e: 'Simi was 11 years old and had just completed Junior Secondary School Two (JSS2).' },
  { c: 2, q: "What did the autopsy reveal as the cause of Ade's father's death?", o: ['Malaria', 'Stroke', 'Asphyxia due to laryngospasm-induced airway obstruction', 'Food poisoning'], a: 2, e: 'The autopsy stated Asphyxia due to laryngospasm-induced airway obstruction.' },
  { c: 2, q: 'Within what critical time window did the autopsy note medical attention was needed?', o: ['5 minutes', '15 minutes', '30 minutes', '2 hours'], a: 2, e: 'Lack of immediate medical attention within 30 minutes led to his death.' },
  { c: 2, q: "What did Ade's father say he would sell to afford Ade's education?", o: ['His house', 'His car', 'His clothes', 'His wristwatch'], a: 1, e: 'He said he would sell his car and trek so Ade could achieve his dreams.' },
  { c: 2, q: "Which Yoruba/English expression did Ade use to praise the blind drummer's timing?", o: ['No pain, no gain', 'Best dancers know when to leave the stage', 'Still waters run deep', 'Early to bed, early to rise'], a: 1, e: "Ade applauded him, saying, 'Best dancers know when to leave the stage.'" },
  { c: 2, q: "What did the narrator mean by 'three men left home, but only two returned'?", o: ['Uncle Deji got lost', 'Ade, his dad, and Uncle Deji left for the zoo, but dad died and stayed in the mortuary', 'David moved out', 'They gave someone a ride'], a: 1, e: "His father's body remained in the mortuary while Ade and Uncle Deji returned home." },

  // CHAPTER 3 (14)
  { c: 3, q: 'What Yoruba greeting did Mrs Deji use to welcome Ade?', o: ['E ku ise', 'Ekabo, baba okomi', 'E kaaro o', 'O daboo'], a: 1, e: "Mrs Deji warmly greeted him with 'Ekabo, baba okomi.'" },
  { c: 3, q: "What was Mrs Deji's primary profession besides her drink business?", o: ['Accountant', 'Lawyer', 'Pharmacist', 'Teacher'], a: 1, e: 'Mrs Deji earned more than her husband from her profession as a lawyer and her drink business.' },
  { c: 3, q: "During an argument, what percentage of the children's school fees did Mrs Deji say Uncle Deji contributed?", o: ['Ten percent', 'Thirty percent', 'Fifty percent', 'Seventy percent'], a: 1, e: "She shouted that his contribution in the last school fees was 'just thirty percent.'" },
  { c: 3, q: 'How long did Uncle Deji say his upcoming business trip abroad would last?', o: ['Three months', 'Six months', 'Nine months', 'Two years'], a: 2, e: 'Uncle Deji said he would be away for about nine months.' },
  { c: 3, q: 'What two options did Uncle Deji and Mrs Deji offer Ade before the trip?', o: ['Go abroad or stay home', 'Work to save for school, or learn a skill', 'Join the army or become a teacher', 'Sell drinks or drive a taxi'], a: 1, e: 'They asked Ade to choose between working to save for school or learning a skill.' },
  { c: 3, q: 'Which skill did Ade decide to learn?', o: ['Carpentry', 'Tailoring', 'Graphic design', 'Auto mechanics'], a: 2, e: 'Ade chose graphic design because of his interest in colours and the light spectrum.' },
  { c: 3, q: "Who was Ade's supportive boss at the graphic design training?", o: ['Mr Fredrick', 'Mr Gideon', 'Mr Nagoma', 'Mr Dominic'], a: 1, e: 'Mr Gideon led a team of seven members including Ade and rarely ignored any question.' },
  { c: 3, q: "How much was Ade's agreed monthly pay when he worked for Mrs Deji?", o: ['₦15,000', '₦20,000', '₦30,000', '₦50,000'], a: 2, e: 'Ade confirmed his pay was thirty thousand naira (₦30,000).' },
  { c: 3, q: 'How much was on the foodstuff receipt Mrs Deji used to deny Ade his salary?', o: ['₦30,000', '₦46,000', '₦50,000', '₦60,000'], a: 1, e: 'The receipt read forty-six thousand naira (₦46,000).' },
  { c: 3, q: "Who expressed shock ('What? Mummy!') when Mrs Deji withheld Ade's pay?", o: ['David', 'Simi', 'Uncle Deji', 'Mr Gideon'], a: 1, e: 'Simi was shocked and glanced at Ade and her mother.' },
  { c: 3, q: 'What did Mrs Deji force Ade to become instead of continuing his skill training?', o: ['A full-time street hawker', 'A security guard', 'A bricklayer', 'A conductor'], a: 0, e: 'Ade became a full-time street hawker, controlled by every colour of the street lights.' },
  { c: 3, q: "How did Simi keep Ade's medical dream alive while he hawked?", o: ['She paid his tuition', 'She brought home a Medicine book from her school every Friday', 'She gave him a stethoscope', 'She secretly drove him to a hospital'], a: 1, e: 'Every Friday, Simi kept her promise to bring a Medicine book home from school.' },
  { c: 3, q: "Why did Uncle Deji initially reject Ade's supermarket attendant application letter?", o: ['The pay was too small', "He said, 'This will not happen under my roof'", 'The supermarket was too far', 'Ade was too young'], a: 1, e: 'He collected the letter, squeezed it into his jeans pocket, and refused.' },
  { c: 3, q: 'Why did Ade prefer learning a skill over simply working to save money?', o: ['A skill takes no effort', 'A skill makes him independent and less easily replaceable', 'He hated supermarkets', 'His friends forced him'], a: 1, e: 'Ade analyzed that with a skill he could build a reputation and earn without limitation.' },

  // CHAPTER 4 (14)
  { c: 4, q: 'Who was Mr Fredrick?', o: ["Ade's uncle", "Simi's school counsellor", "Mrs Deji's lawyer", 'The hotel gateman'], a: 1, e: "Mr Fredrick was Simi's school counsellor who mentored Ade." },
  { c: 4, q: "According to Mr Fredrick's analogy, what happens to a wet bucket when not replenished?", o: ['It overflows', 'It gets dry', 'It rusts immediately', 'It freezes'], a: 1, e: 'He used the wet bucket analogy to show that knowledge decreases if we stop learning.' },
  { c: 4, q: 'What can consistent drops of water fill, according to Mr Fredrick?', o: ['A spoon', 'A tank that quenches helpless souls', 'An ocean', 'A teacup'], a: 1, e: 'A drop of water, dropped consistently, can fill a tank.' },
  { c: 4, q: 'What image did Mr Fredrick show Ade from his bookshelf?', o: ['A sailing ship', 'A weary, scarred hunter', 'A soaring eagle', 'A doctor in surgery'], a: 1, e: 'He showed Ade an artwork of a fearless hunter covered in scars and wounds.' },
  { c: 4, q: "What animal terrorized the village in Mr Fredrick's hunter story?", o: ['A lion', 'A strange wolf', 'A giant snake', 'A leopard'], a: 1, e: 'A strange wolf scared farmers out of their farmlands.' },
  { c: 4, q: 'Why did the other hunters withdraw from fighting the wolf?', o: ['The king stopped paying them', 'They were all wounded and discouraged', 'They moved to another country', 'The wolf died'], a: 1, e: 'Every hunter returned with wounds and eventually withdrew.' },
  { c: 4, q: 'What core life lesson does the scarred hunter represent?', o: ['Avoid danger at all costs', "Having reasons greater than one's reality", 'Hunting is better than farming', 'Never trust a king'], a: 1, e: "Mr Fredrick said the hunter showed 'the impact of having reasons being greater than the reality.'" },
  { c: 4, q: "What illegal substance was pulled from Ade's bag by Mrs Deji?", o: ['Heroin', 'Cocaine', 'Marijuana', 'Tramadol'], a: 1, e: "A small wrapped paper with white powder fell out, and David cried, 'Mom, it's cocaine!'" },
  { c: 4, q: 'Who immediately identified the white powder as cocaine?', o: ['Simi', 'David', 'Uncle Deji', 'Ade'], a: 1, e: "David exclaimed, 'Mom, it's cocaine!'" },
  { c: 4, q: 'Which law enforcement agency did Uncle Deji threaten to call?', o: ['EFCC', 'NDLEA', 'FRSC', 'ICPC'], a: 1, e: "Uncle Deji shouted, 'NDLEA people would be here right away!'" },
  { c: 4, q: 'Why did Mrs Deji snatch the phone from Uncle Deji?', o: ['She wanted to call the police herself', 'She said calling NDLEA might be brutal and suggested throwing Ade out instead', 'She believed Ade was innocent', 'She wanted to sell the drugs'], a: 1, e: "She insisted they send Ade out immediately before he 'initiates' their children." },
  { c: 4, q: 'How did Mrs Deji react when Ade wrapped his arms around her foot begging?', o: ['She forgave him', 'She kicked his hand off her leg and walked away in anger', 'She wept with him', 'She gave him money'], a: 1, e: 'She kicked his hand off her leg and ordered him to leave before Uncle Deji returned.' },
  { c: 4, q: "According to Mr Fredrick, what is the worst day in a man's life?", o: ['The day he loses money', 'The day he wakes, breathes well, and sleeps without learning anything', 'The day he fails an exam', 'The day he is sick'], a: 1, e: 'He warned against going through an entire day without learning anything.' },
  { c: 4, q: 'What did Ade do with his jotter during his meeting with Mr Fredrick?', o: ['He tore it up', "He wrote down Mr Fredrick's wise words", 'He drew a wolf', 'He gave it to Simi'], a: 1, e: "Ade brought out his jotter and began writing down Mr Fredrick's lessons." },

  // CHAPTER 5 (14)
  { c: 5, q: "What happened when Ade went to Mr Fredrick's house for shelter after being evicted?", o: ['Mr Fredrick welcomed him in', 'Strangers now occupied the rented apartment', 'The house was burnt down', 'Uncle Deji was waiting there'], a: 1, e: "A stranger told Ade they got the apartment through an agent and didn't know Mr Fredrick." },
  { c: 5, q: 'What was the name of the big building where Ade stopped to rest at night?', o: ['Hope Foundation', 'The Pathfinder Orphanage', "Grace Children's Home", 'De-Classic Orphanage'], a: 1, e: "The golden sign read 'The Pathfinder Orphanage.'" },
  { c: 5, q: 'Who pulled up in a car with tinted windows and picked Ade up?', o: ['Uncle Deji', 'Jerry', 'Mr Nagoma', 'Barrister Jide'], a: 1, e: 'It was his old secondary school friend, Jerry.' },
  { c: 5, q: "How many men were sitting in the backseat of Jerry's car?", o: ['One', 'Two', 'Three', 'Four'], a: 2, e: "Ade noticed there were three men in the backseat whom Jerry called his 'loyal guys.'" },
  { c: 5, q: 'What meal did Jerry serve Ade at his house?', o: ['Jollof rice', 'Spaghetti', 'Pounded yam', 'Fried plantain'], a: 1, e: "They laughed over spaghetti, referencing when Jerry once cooked it at Ade's house." },
  { c: 5, q: "What did Jerry mean by 'why water your plant for long when you have a mature tree offering sweet fruits'?", o: ['Farming is hard', 'Why struggle honestly when you can join crime for quick wealth', 'Eat more fruits', 'Leave Nigeria'], a: 1, e: 'Jerry was tempting Ade to abandon honest hard work for quick criminal riches.' },
  { c: 5, q: 'Which journalist did Ade quote to rebuke Jerry?', o: ['Norman Cousins', 'Walter Lippmann', 'Dele Giwa', 'Chinua Achebe'], a: 0, e: "Ade quoted Norman Cousins: 'The tragedy of life is not death but what we let die inside of us while we live.'" },
  { c: 5, q: 'Which secondary school sport did Jerry mention to claim Ade would be good with a gun?', o: ['High jump', 'Javelin', 'Shot put', 'Football'], a: 1, e: 'Jerry reminded Ade he always came first in throwing javelin and might not miss a target.' },
  { c: 5, q: "What happened when Ade tried to escape from Jerry's house?", o: ['The door was locked electronically', 'A gun was pressed against the back of his head', 'Jerry tackled him', 'He fainted'], a: 1, e: 'Two guys blocked his path and one pressed a gun firmly against the back of his skull.' },
  { c: 5, q: "How did Ade finally get out of Jerry's house alive?", o: ['He fought all three men', "Jerry ordered, 'Set him free. Let him go.'", 'The police raided the house', 'He jumped from a balcony'], a: 1, e: 'Jerry told his men to set Ade free and let him go.' },
  { c: 5, q: 'What kind of building did Ade stop in front of after running for miles?', o: ['A church', 'A three-storey hotel', 'A police station', 'A hospital'], a: 1, e: 'It was a massive three-storey hotel with a large black gate and flickering light.' },
  { c: 5, q: "How did Ade describe Jerry's sympathy when Ade mentioned being called a cocaine dealer?", o: ['Genuine', 'Faux sympathy hiding a smile', 'Angry', 'Indifferent'], a: 1, e: 'Ade sensed Jerry was hiding a smile to express faux sympathy.' },
  { c: 5, q: "What did Ade say about 'whatever I'm being called'?", o: ['It ruins my life', 'It does not change the real me or my direction in life', 'I will prove them right', 'I will sue my uncle'], a: 1, e: 'Ade stood firm on his integrity despite the false label.' },
  { c: 5, q: 'What proverb did Jerry twist to encourage Ade to join his gang?', o: ['A stitch in time saves nine', 'The journey of a thousand miles begins with a step', 'Better late than never', 'Actions speak louder than words'], a: 1, e: "Jerry claimed joining crime might be the first step of Ade's journey." },

  // CHAPTER 6 (14)
  { c: 6, q: 'What is the full name of the hotel gateman Ade met?', o: ['Nagoma Maikasua', 'Ibrahim Bello', 'Tunde Balogun', 'Musa Danjuma'], a: 0, e: 'He introduced himself as Nagoma Maikasua.' },
  { c: 6, q: 'Which Nigerian state is Mr Nagoma from?', o: ['Kano State', 'Katsina State', 'Kaduna State', 'Sokoto State'], a: 1, e: 'He proudly stated he is from Katsina State.' },
  { c: 6, q: "What does the name 'Nagoma' mean in his culture?", o: ['First son', 'The tenth child', 'Peaceful warrior', 'Born at night'], a: 1, e: "Nagoma means 'the tenth child.'" },
  { c: 6, q: "What does his father's name 'Maikasua' mean?", o: ['Farmer', 'A child born on a market day', 'Traveler', 'Strong man'], a: 1, e: 'Maikasua refers to a child born on a market day.' },
  { c: 6, q: 'How old was Mr Nagoma when Ade first met him (confirmed in Ch. 7)?', o: ['28 years old', '36 years old', '45 years old', '50 years old'], a: 1, e: 'He was 36 years old at the time of the trial.' },
  { c: 6, q: 'Which speech habit did Ade notice in Mr Nagoma?', o: ["He stuttered on 'm'", "He pronounced the 's' in 'yes' almost like a faint 't'", 'He spoke very softly', "He rolled his 'r' heavily"], a: 1, e: "Ade noticed 'yes' sounded almost like 'yet.'" },
  { c: 6, q: "What saying from Mr Nagoma's father comforted Ade?", o: ['Hard work pays', "Some things don't happen by coincidence", 'Never trust strangers', 'Time heals all wounds'], a: 1, e: "His father used to say, 'Some things don't happen by coincidence.'" },
  { c: 6, q: 'What tragedy had occurred at the hotel about two weeks earlier?', o: ['A fire outbreak', 'Someone died in one of the hotel rooms', 'A robbery', 'The roof collapsed'], a: 1, e: 'Nagoma reminded Ade to be grateful he slept safely outside while someone had died inside.' },
  { c: 6, q: 'Which English guitarist and songwriter did Mr Nagoma quote?', o: ['Paul McCartney', 'John Lennon', 'Eric Clapton', 'George Harrison'], a: 1, e: "He quoted John Lennon: 'Everything will be okay in the end, and if it's not okay yet, it's not the end.'" },
  { c: 6, q: 'According to Mr Nagoma, what does suffering do to us?', o: ['It guarantees success automatically', 'It equips us to maintain success when it comes', 'It destroys all hope', 'It makes us bitter'], a: 1, e: "He said suffering doesn't guarantee success, 'but it equips us to maintain it.'" },
  { c: 6, q: "Who did Mr Nagoma's face remind Ade of?", o: ["Ade's father", 'Mr Fredrick (except for the moustache and accent)', 'Uncle Deji', 'Mr Gideon'], a: 1, e: 'His face reminded Ade of his mentor, Mr Fredrick.' },
  { c: 6, q: 'What was the title of Chapter 6?', o: ['Fragility', 'Gratitude', 'The Verdict', 'Collision'], a: 1, e: "Chapter 6 is titled 'Gratitude.'" },
  { c: 6, q: 'What quality did Ade first admire about Mr Nagoma as a gateman?', o: ['His wealth', 'He was jovial and accommodating to a stranger', 'His height', 'His fancy uniform'], a: 1, e: 'Ade found it strange and heartwarming for a gateman to be so jovial and kind.' },
  { c: 6, q: "What did Ade whisper after reflecting on Mr Nagoma's words?", o: ['I will leave tomorrow', 'Lord, I am grateful', 'I miss my dad', 'Where is Jerry?'], a: 1, e: "After a deep breath, Ade bowed his head and whispered, 'Lord, I am grateful.'" },

  // CHAPTER 7 (14)
  { c: 7, q: 'Who is the defendant standing trial in Chapter 7?', o: ['Mrs Deji', 'Mrs Bunmi Akintunde', 'Miss Clara', 'Mrs Ade'], a: 1, e: 'Mrs Bunmi Akintunde was wrongly accused of murder.' },
  { c: 7, q: 'Who was the prosecuting lawyer?', o: ['Barrister Jide Bode', 'Barrister Tony Otche', 'Barrister Dominic', 'Barrister Eze'], a: 1, e: 'Barrister Tony Otche appeared for the prosecution.' },
  { c: 7, q: 'Who was the defence lawyer for Mrs Bunmi?', o: ['Barrister Tony Otche', 'Barrister Jide Bode', 'Barrister Ahmad', 'Barrister Kayode'], a: 1, e: 'Barrister Jide Bode appeared for Mrs Bunmi Akintunde.' },
  { c: 7, q: 'Who was the complainant who accused Mrs Bunmi of poisoning their friend?', o: ['Mr Nagoma', 'Mr Dominic', 'Mr Gideon', 'Mr Fredrick'], a: 1, e: 'Mr Dominic was the complainant.' },
  { c: 7, q: "Where did Mrs Bunmi's two children live?", o: ['USA and Germany', 'United Kingdom and Canada', 'South Africa and Ghana', 'Lagos and Abuja'], a: 1, e: 'One lived in the UK and the other in Canada.' },
  { c: 7, q: 'What age bracket was Mrs Bunmi in?', o: ['Late 20s', 'Mid-30s', 'Mid-40s', 'Early 60s'], a: 2, e: 'Mrs Bunmi was in her mid-40s.' },
  { c: 7, q: 'How long after her marriage did Mrs Bunmi lose her husband?', o: ['5 years', '10 years', '20 years', '25 years'], a: 2, e: 'She lost her husband twenty years after her marriage.' },
  { c: 7, q: 'What crucial piece of evidence did Ade present in court?', o: ['A photograph', 'An audio voice recording', 'A handwritten letter', 'A video clip'], a: 1, e: 'Ade presented a voice recording of the conversation between Mr Dominic and his friend.' },
  { c: 7, q: "Why did Barrister Jide object to Barrister Otche's close-ended questions?", o: ['He was tired', "He said they might be manipulative and limit his client's expression", 'The judge told him to', "He didn't understand them"], a: 1, e: 'He objected that close-ended questions might be manipulative.' },
  { c: 7, q: "How did the judge rule on Barrister Jide's objection?", o: ['Objection sustained', 'Objection overruled', 'Case dismissed', 'Trial adjourned'], a: 1, e: "The judge fiercely declared, 'Objection overruled.'" },
  { c: 7, q: 'What prompted Ade to suddenly stand up and speak in court?', o: ['The judge called his name', 'The judge asked if anyone from relatives or friends had anything to say', 'Mr Dominic insulted him', 'Mrs Bunmi fainted'], a: 1, e: 'Ade sprung up with courage when the judge asked if anyone had anything to say.' },
  { c: 7, q: 'What did Ade say would hurt him more than taking the risk in court?', o: ['Losing his job', "The guilt his conscience would inflict if he didn't try", 'Being arrested', 'Angering Jerry'], a: 1, e: 'He chose to speak because silence would inflict painful guilt on his conscience.' },
  { c: 7, q: "What was the judge's gender?", o: ['Male', 'Female', 'Not stated', 'Panel of three men'], a: 1, e: "The novel describes 'a female judge, dressed in a black robe.'" },
  { c: 7, q: "What was the outcome of Ade's testimony?", o: ['It was rejected', 'Mrs Bunmi was vindicated and they won victory at last', 'The audio failed to play', 'Ade was jailed'], a: 1, e: 'The bailiff played the audio clearly, shaming Mr Dominic and securing victory.' },

  // CHAPTER 8 (14)
  { c: 8, q: 'What is the name of the conglomerate to which Mrs Bunmi, Miss Clara, and Mr Dominic belonged?', o: ['Apex Group', 'De-Classic Group', 'Pathfinder Holdings', 'Unity Corp'], a: 1, e: 'They were all members of De-Classic Group.' },
  { c: 8, q: 'What was the name of the friend and business partner who died of poisoning?', o: ['Miss Grace', 'Miss Clara', 'Mrs Deji', 'Miss Joy'], a: 1, e: 'The deceased partner was Miss Clara.' },
  { c: 8, q: 'What role did Mrs Bunmi hold at De-Classic Group?', o: ['Secretary', 'Largest shareholder and chairperson', 'Accountant', 'Legal adviser'], a: 1, e: 'Being the largest shareholder, she served as chairperson.' },
  { c: 8, q: 'What Hausa phrase did Mr Nagoma use to express gratitude at the meeting?', o: ['Sannu', 'Mun gode Allah', 'Nagode sosai', 'Ina kwana'], a: 1, e: "He smiled and said, 'Mun gode Allah' (We thank God)." },
  { c: 8, q: "How many of Mrs Bunmi's hotel staff attended the thanksgiving meeting?", o: ['Two', 'Three', 'Five', 'Ten'], a: 2, e: 'About five of her hotel staff who stood by her were present.' },
  { c: 8, q: 'What did Mrs Bunmi learn to appreciate the most during her detention?', o: ['Her money', 'Her liberty', 'Her cars', 'Her hotel'], a: 1, e: "She said, 'I learned to appreciate my liberty the most.'" },
  { c: 8, q: 'According to Barrister Jide, what do we actually fight when fighting corruption?', o: ["A bad person's family", 'The bad mind of the corrupt person', 'The government', 'The police'], a: 1, e: "He said, 'we do not fight a bad person, but his mind.'" },
  { c: 8, q: 'What bird analogy did Barrister Jide use for allowing corruption to continue?', o: ['One eagle scattering a peaceful gathering of chicks', 'A hawk in a tree', 'An owl at night', 'A parrot repeating lies'], a: 0, e: "He said, 'It takes just one eagle to scatter the peaceful gathering of chicks.'" },
  { c: 8, q: 'Why did Mr Dominic allegedly frame Mrs Bunmi?', o: ['Out of romantic jealousy', 'To claim she wanted to increase her shares and gain a larger portion of a new contract', 'To steal her house', 'Because she fired him'], a: 1, e: 'He alleged she killed Miss Clara for more shares in a multimillion-dollar contract.' },
  { c: 8, q: "Who pronounces the two vowels of 'Deji' as 'do-do'?", o: ['Mr Nagoma', 'Barrister Jide', 'Mrs Bunmi', 'Ade'], a: 1, e: "Barrister Jide's typical Yoruba intonation pronounced it accurately." },
  { c: 8, q: 'What life-changing offer did Mrs Bunmi make to Ade at the end of Chapter 8?', o: ['A car', 'To adopt him as her son', 'A free hotel room', 'A flight abroad'], a: 1, e: "She embraced him and said, 'if you don't mind, Ade, I would love to adopt you as my son.'" },
  { c: 8, q: "Whose quote opens Chapter 8: 'Don't give up on your dreams, you might just be the blessing the next generation of stars need to shine'?", o: ['John Lennon', 'Samuel Adekoya', 'Norman Cousins', 'Steve Jobs'], a: 1, e: 'The epigraph is attributed to the author, Samuel Adekoya.' },
  { c: 8, q: "Why couldn't Mrs Bunmi serve the celebration wine she originally brought?", o: ['It was stolen', 'She could not refrigerate it, so she ordered chilled ones', 'It broke', 'Mr Dominic spilled it'], a: 1, e: 'She ordered chilled wine from the hotel to replace the unrefrigerated ones.' },
  { c: 8, q: 'What happened to the first trial of Mrs Bunmi?', o: ['She was acquitted immediately', 'It was adjourned because they found no valid evidence', 'Mr Dominic withdrew', 'The judge fell ill'], a: 1, e: 'The first trial was adjourned due to lack of valid evidence or witnesses.' },

  // CHAPTER 9 (14)
  { c: 9, q: 'What major institution did Ade and Mrs Bunmi newly complete in Chapter 9?', o: ['A secondary school', 'A hospital for people with visual impairments', 'A hotel chain', 'An orphanage'], a: 1, e: 'It was a hospital founded to serve as a beacon of hope for people with visual impairments.' },
  { c: 9, q: 'Where were Ade, Mrs Bunmi, and Mr Nagoma travelling to on that Saturday morning?', o: ['The airport', 'The prison', 'The zoo', 'Katsina State'], a: 1, e: 'They were visiting the prison to extend love and care to inmates.' },
  { c: 9, q: 'How old is Mr Nagoma in Chapter 9?', o: ['36 years old', '45 years old', '50 years old', '62 years old'], a: 2, e: 'His salt-and-pepper hair showed he was already 50 years old.' },
  { c: 9, q: 'Why does Mr Nagoma refuse to let Ade drive him?', o: ["He doesn't trust Ade", 'He jokes that if he stops driving, his muscles will relax and reveal his age', 'He loves speeding', 'Ade has no license'], a: 1, e: 'He wanted to stay physically active.' },
  { c: 9, q: 'What question did Mrs Bunmi playfully ask Ade in the car?', o: ['When are you retiring?', 'When are you getting married?', 'When are you travelling?', 'How much is in your account?'], a: 1, e: "She teased him, paraphrasing 'when will you make me a grandmother?'" },
  { c: 9, q: "What did Mrs Bunmi call 'the mantle in the hands of a single person which only the married ones can see'?", o: ['Wealth', 'Singlehood', 'Education', 'Youth'], a: 1, e: 'She advised using singlehood to prepare for marriage.' },
  { c: 9, q: "In Mrs Bunmi's orange-and-apple analogy, what does the water represent?", o: ['Money', 'Love', 'Anger', 'Beauty'], a: 1, e: "Water depicts love; pouring love on an apple seed won't turn it into an orange." },
  { c: 9, q: "Whose quote hung on the supermarket ceiling: 'Eat your food like medicine, so you don't eat medicines as food'?", o: ['Bill Gates', 'Steve Jobs', 'Elon Musk', 'Warren Buffett'], a: 1, e: 'It was attributed to Steve Jobs, co-founder of Apple.' },
  { c: 9, q: 'Which Yoruba adage did Ade recall at the supermarket?', o: ['If we pound yam in a leaf and cook soup in a nutshell, those that will get filled will certainly do', 'A child who washes his hands eats with kings', 'Do not bite the hand that feeds you', 'Patience is a virtue'], a: 0, e: 'He marvelled at how simple truths are often neglected.' },
  { c: 9, q: 'What secret from secondary school (SS3) did Ade confess in the car?', o: ['He cheated in an exam', "He briefly had a girlfriend due to friends' influence", 'He stole a book', 'He fought a teacher'], a: 1, e: 'He confessed to having a girlfriend for less than a month in SS3.' },
  { c: 9, q: 'What fruit was the intelligent young boy hawking at the traffic light?', o: ['Apples', 'Bananas', 'Oranges', 'Mangoes'], a: 2, e: 'He advertised oranges containing vitamin C for easy digestion.' },
  { c: 9, q: 'Who did Ade unexpectedly reunite with at the traffic light?', o: ['Jerry', 'Simi', 'David', 'Mr Gideon'], a: 1, e: 'It was his cousin Simi, now hawking cold drinks in traffic.' },
  { c: 9, q: 'What did Simi do when she recognized Ade?', o: ['She ran away', "She shouted 'Brother Ade!' and dropped her bowl of drinks", 'She ignored him', 'She asked for a phone'], a: 1, e: 'Overwhelmed with shock and joy, she dropped her bowl of drinks.' },
  { c: 9, q: 'What did Mr Nagoma call the stage where young people are easily influenced?', o: ['The Golden Age', 'Initial exposure / The Formative Phase', 'The Dark Era', 'Adulthood'], a: 1, e: "Mum called it 'The Formative Phase' and Mr Nagoma added 'Initial exposure.'" },

  // CHAPTER 10 (14)
  { c: 10, q: "Who were the two prison officers who welcomed Dr Ade's family?", o: ['Officer Otche and Officer Duke', 'Officer Bello and Officer Adamu', 'Officer Eze and Officer Kayode', 'Officer John and Officer Paul'], a: 0, e: 'Officer Otche and Officer Duke guided them through the prison.' },
  { c: 10, q: 'What were visitors strictly forbidden from doing inside the prison?', o: ['Speaking to inmates', 'Taking videos or pictures', 'Bringing food', 'Shaking hands'], a: 1, e: "Officer Duke stated, 'We don't allow videos or pictures, please.'" },
  { c: 10, q: 'Why were tins and cans removed from the gift items at the metal detector?', o: ['They were too heavy', 'Inmates could use them as weapons to injure one another', 'They were expired', 'Prison rules banned metal'], a: 1, e: 'Tins and cans could be fashioned into weapons.' },
  { c: 10, q: 'How many inmates occupied the first cell room Dr Ade visited?', o: ['Two', 'Three', 'Four', 'Six'], a: 2, e: 'The cell held four guys in light blue shorts and shirts.' },
  { c: 10, q: "Which of the four inmates was described as a 'towering figure with a gentle smile'?", o: ['Tope', 'Jimmy', 'Emeka', 'Bayo'], a: 0, e: 'Tope was the towering figure with a gentle smile.' },
  { c: 10, q: "Which inmate was described as 'the quiet one among them'?", o: ['Tope', 'Jimmy', 'Emeka', 'Bayo'], a: 1, e: 'Jimmy was quiet and struggled with cocaine addiction.' },
  { c: 10, q: 'Which inmate had a great sense of humour?', o: ['Tope', 'Jimmy', 'Emeka', 'Bayo'], a: 2, e: 'Emeka had a great sense of humour.' },
  { c: 10, q: 'Which inmate was described as reserved with a strong sense of introspection?', o: ['Tope', 'Jimmy', 'Emeka', 'Bayo'], a: 3, e: 'Bayo was reserved and introspective.' },
  { c: 10, q: 'What addiction was Jimmy struggling to break free from?', o: ['Alcohol', 'Cocaine', 'Gambling', 'Smoking'], a: 1, e: "Jimmy confessed he kept saying, 'I don't want to be addicted to cocaine anymore.'" },
  { c: 10, q: 'According to Dr Ade, where do habits/addictions truly exist?', o: ['In our hands', 'In our eyes', 'In our minds / brains', 'In our pockets'], a: 2, e: 'Addiction is seated in our minds and brains, not just in external triggers.' },
  { c: 10, q: "What happens when Jimmy keeps repeating, 'I don't want cocaine anymore'?", o: ['His brain ignores it', "His brain still processes the word 'cocaine' and stimulates the urge", 'He gets cured instantly', 'He forgets how to speak'], a: 1, e: 'Repeating negative words keeps feeding the subconscious impulse.' },
  { c: 10, q: "What healthy activity did Dr Ade suggest Jimmy use to replace cocaine's dopamine effect?", o: ['Sleeping', 'Exercise', 'Watching TV', 'Eating sweets'], a: 1, e: 'Exercise stimulates dopamine production naturally.' },
  { c: 10, q: "Instead of saying 'I don't want cocaine anymore,' what did Dr Ade advise Jimmy to say?", o: ['I hate drugs', 'I want to do more exercise', 'I am free', 'I am strong'], a: 1, e: 'Dr Ade advised replacing the negative statement with a positive action affirmation.' },
  { c: 10, q: 'What core principle about habits did Dr Ade teach?', o: ['Fight habits with anger', 'Habits are meant to be replaced, not merely fought', 'Only medicine can cure habits', 'Ignore bad habits'], a: 1, e: "Dr Ade stated clearly: 'don't fight your habit. Because habits are meant to be replaced.'" },

  // CHAPTER 11 (14)
  { c: 11, q: "What eye infection had led to Mrs Deji's complicated surgery and retinal detachment?", o: ['Cataract', 'Endophthalmitis', 'Glaucoma', 'Conjunctivitis'], a: 1, e: 'She suffered from Endophthalmitis, a sight-threatening eye infection.' },
  { c: 11, q: 'How old was Mrs Deji when Dr Ade examined her?', o: ['50 years old', '56 years old', '62 years old', '70 years old'], a: 2, e: "The novel describes 'the 62-year-old mother' lying in a deep sleep." },
  { c: 11, q: "What happened to Mrs Deji's drink business?", o: ['It expanded nationwide', 'It went bankrupt after management duped her', 'She sold it to Mrs Bunmi', 'It was burnt down'], a: 1, e: 'Her firm was kept afloat by loans after management duped her.' },
  { c: 11, q: 'What was Uncle Deji struggling with by Chapter 11?', o: ['Old age', 'Addiction', 'Heart disease', 'Imprisonment'], a: 1, e: "Simi cried, 'Dad is now struggling with addiction. He must have gone to the streets by now.'" },
  { c: 11, q: 'What had happened to David?', o: ['He became a doctor', 'He went abroad on a scholarship and never called or texted', 'He moved in with Mrs Bunmi', 'He became a lawyer'], a: 1, e: 'Simi said David had not sent a single call or text since travelling on scholarship.' },
  { c: 11, q: "What diagnostic test did Dr Ade perform on Mrs Deji's eyes?", o: ['MRI', 'X-ray', 'B-scan ultrasound test', 'Blood pressure test'], a: 2, e: 'He conducted a B-scan ultrasound test revealing complete bilateral retinal detachment.' },
  { c: 11, q: 'What percentage chance of vision restoration did Dr Ade present to the surgical team?', o: ['10%', '30%', '60%', '90%'], a: 1, e: 'He told the team they were looking at a 30% chance of vision restoration.' },
  { c: 11, q: "Who was the anesthesiologist on Dr Ade's surgical team?", o: ['Dr Eze', 'Dr Ahmad', 'Dr Amaka', 'Dr John Kayode'], a: 1, e: 'Dr Ahmad was the anesthesiologist.' },
  { c: 11, q: 'Who was the renowned retina specialist on the team?', o: ['Dr Eze', 'Dr Ahmad', 'Dr Amaka', 'Dr John Kayode'], a: 2, e: 'Dr Amaka was the renowned retina specialist.' },
  { c: 11, q: 'Who was the surgical nurse practitioner on the team?', o: ['Dr Eze', 'Dr Ahmad', 'Dr Amaka', 'Dr John Kayode'], a: 3, e: 'Dr John Kayode was the surgical nurse practitioner.' },
  { c: 11, q: "How long did Mrs Deji's surgery actually take?", o: ['2 hours', '3 hours', '5 hours (one extra hour beyond the 4-hour plan)', '8 hours'], a: 2, e: 'It took an extra hour beyond the planned four hours.' },
  { c: 11, q: 'Whom did Mrs Deji initially think was her main surgeon because Ade kept his identity secret?', o: ['Dr Ahmad', 'Dr Eze', 'Dr Amaka', 'Mr Nagoma'], a: 1, e: 'Dr Ade had Dr Eze handle patient education so the family thought Dr Eze was their angel.' },
  { c: 11, q: 'How did Ade respond when Mrs Deji wept and apologized for the pain she caused him?', o: ['He asked her to pay him', 'He forgave her and thanked her for the pain as a contribution to his growth', 'He walked out angrily', 'He told her to apologize to Mrs Bunmi'], a: 1, e: "He knelt beside her, held her hand, and said, 'Thank you for the pain. They were your contributions to my growth.'" },
  { c: 11, q: 'Who sent Dr Ade a grateful text message at the very end of the novel?', o: ['Jerry', 'David', 'Jimmy', 'Barrister Jide'], a: 2, e: 'Jimmy texted Dr Ade to say he remained consistent with his new habits and felt blessed.' },
];

export const questionsData: QuizQuestion[] = rawQuestionsList.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));

export const questionsById = new Map<number, QuizQuestion>(questionsData.map((q) => [q.id, q]));
