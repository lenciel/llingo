// llingo — UK Year 8 English EAL Course: Irregular Verbs, Narrative Tenses, Punctuation & Proofreading
// Built directly from teacher feedback:
// "Review the tenses in English, with special focus on the narrative tenses.
//  Review punctuation rules & irregular verbs. Proofread your writing for grammar mistakes and punctuation."
window.ENGLISH_CURRICULUM = (() => {
  const UNITS = [
    {
      id: 'en_u1',
      num: 1,
      title: 'Irregular Verbs: Past Simple',
      subtitle: 'Master tricky past forms (began, caught, taught, swam)',
      color: '#1cb0f6',
      darkColor: '#1185c4',
      icon: '⚡',
      tip: 'In English stories, you NEVER write "catched", "teached", or "goed". Drill these high-frequency irregular Past Simple verbs until they are automatic!',
      vocab: [
        { fr: 'begin → began', en: 'start (Past Simple)' },
        { fr: 'catch → caught', en: 'grab / catch (Past Simple)' },
        { fr: 'teach → taught', en: 'teach (Past Simple)' },
        { fr: 'bring → brought', en: 'bring (Past Simple)' },
        { fr: 'buy → bought', en: 'buy (Past Simple)' },
        { fr: 'think → thought', en: 'think (Past Simple)' },
        { fr: 'choose → chose', en: 'choose (Past Simple)' },
        { fr: 'swim → swam', en: 'swim (Past Simple)' },
        { fr: 'run → ran', en: 'run (Past Simple)' },
        { fr: 'throw → threw', en: 'throw (Past Simple)' },
        { fr: 'write → wrote', en: 'write (Past Simple)' },
        { fr: 'fall → fell', en: 'fall (Past Simple)' }
      ],
      lessons: [
        {
          id: 'en_u1_l1',
          title: 'Caught, Taught, Brought & More',
          xp: 25,
          questions: [
            { type: 'choice', prompt: 'Pick the correct Past Simple sentence', en: 'Fix: "He catched the rugby ball and runned fast."', answer: 'He caught the rugby ball and ran fast.', options: ['He caught the rugby ball and ran fast.', 'He catched the rugby ball and ran fast.', 'He caught the rugby ball and runned fast.', 'He catch the rugby ball and ran fast.'], explain: 'catch → caught; run → ran (never "catched" or "runned").' },
            { type: 'choice', prompt: 'What is the Past Simple of "bring" vs "buy"?', en: 'Choose the accurate pair', answer: 'bring → brought, buy → bought', options: ['bring → brought, buy → bought', 'bring → bought, buy → brought', 'bring → brang, buy → buyed', 'bring → bringed, buy → bought'], explain: 'Easy memory trick: BRing has an R → BRought; Buy has no R → Bought!' },
            { type: 'type', prompt: 'Type the Past Simple of "teach"', en: 'Yesterday, Mr Moore ___ us about pressure.', answer: 'taught', accept: ['taught'], hint: 't_____ (rhymes with caught)', explain: 'teach → taught (Past Simple & Past Participle).' },
            { type: 'type', prompt: 'Type the Past Simple of "begin"', en: 'The match ___ at three o\'clock.', answer: 'began', accept: ['began'], hint: 'b____ (not begun!)', explain: 'begin → began (Past Simple) → begun (Past Participle).' },
            { type: 'match', prompt: 'Match Base Verb → Past Simple', pairs: [
              ['throw', 'threw'], ['choose', 'chose'], ['swim', 'swam'], ['write', 'wrote'], ['fall', 'fell']
            ]},
            { type: 'build', prompt: 'Build the correct Past Simple sentence', en: 'Yesterday we swam in the relay and won the race.', answer: ['Yesterday,', 'we', 'swam', 'in', 'the', 'relay', 'and', 'won', 'the', 'race.'], bank: ['Yesterday,', 'we', 'swam', 'in', 'the', 'relay', 'and', 'won', 'the', 'race.', 'swimmed', 'winned'], fr: 'Yesterday, we swam in the relay and won the race.', explain: 'swim → swam; win → won.' },
            { type: 'speak', prompt: 'Read aloud clearly in British English', fr: 'He caught the ball, threw a quick pass, and ran down the wing.', en: 'Practice irregular past verbs: caught, threw, ran', explain: 'Great rhythm! Notice how all three verbs stay cleanly in Past Simple.' }
          ]
        },
        {
          id: 'en_u1_l2',
          title: 'Tricky Look-Alikes (Fell/Felt, Found/Founded)',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Spot the right verb: "feel" vs "fall"', en: 'After the match, Matt ___ very tired.', answer: 'felt', options: ['felt', 'fell', 'feeled', 'fallen'], explain: 'feel → felt (emotion/sensation); fall → fell (drop to the ground).' },
            { type: 'choice', prompt: 'Choose the right Past Simple of "find"', en: 'She ___ the hidden key under the mat.', answer: 'found', options: ['found', 'finded', 'founded', 'fought'], explain: 'find → found; fight → fought.' },
            { type: 'match', prompt: 'Match these tricky irregular verbs', pairs: [
              ['feel', 'felt'], ['fall', 'fell'], ['keep', 'kept'], ['leave', 'left'], ['hear', 'heard']
            ]},
            { type: 'type', prompt: 'Type the Past Simple of "speak"', en: 'The captain ___ to the team before kick-off.', answer: 'spoke', accept: ['spoke'], hint: 'sp___', explain: 'speak → spoke → spoken.' },
            { type: 'type', prompt: 'Type the Past Simple of "break"', en: 'The wind ___ a branch off the tree.', answer: 'broke', accept: ['broke'], hint: 'br___', explain: 'break → broke → broken.' },
            { type: 'build', prompt: 'Fix and build the sentence', en: 'He thought carefully and chose the best answer.', answer: ['He', 'thought', 'carefully', 'and', 'chose', 'the', 'best', 'answer.'], bank: ['He', 'thought', 'carefully', 'and', 'chose', 'the', 'best', 'answer.', 'thinked', 'choosed'], fr: 'He thought carefully and chose the best answer.', explain: 'think → thought; choose → chose.' }
          ]
        }
      ]
    },
    {
      id: 'en_u2',
      num: 2,
      title: 'Irregular Verbs: Past Participles',
      subtitle: 'Essential for Past Perfect (had written, had begun, had taken)',
      color: '#58cc02',
      darkColor: '#46a302',
      icon: '🧩',
      tip: 'Never put Past Simple after "had / have / has"! Say "had written" (NOT "had wrote"), "had gone" (NOT "had went"), "had swum" (NOT "had swam")!',
      vocab: [
        { fr: 'go → went → gone', en: 'had gone (NOT had went)' },
        { fr: 'write → wrote → written', en: 'had written (NOT had wrote)' },
        { fr: 'take → took → taken', en: 'had taken (NOT had took)' },
        { fr: 'see → saw → seen', en: 'had seen (NOT had saw)' },
        { fr: 'give → gave → given', en: 'had given (NOT had gave)' },
        { fr: 'forget → forgot → forgotten', en: 'had forgotten' },
        { fr: 'begin → began → begun', en: 'had begun' },
        { fr: 'swim → swam → swum', en: 'had swum' },
        { fr: 'eat → ate → eaten', en: 'had eaten' },
        { fr: 'know → knew → known', en: 'had known' }
      ],
      lessons: [
        {
          id: 'en_u2_l1',
          title: 'Had + Past Participle Mastery',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Which sentence is grammatically CORRECT?', en: 'Spot the right Past Participle after "had"', answer: 'By the time we arrived, the match had already begun.', options: ['By the time we arrived, the match had already begun.', 'By the time we arrived, the match had already began.', 'By the time we arrived, the match had already begin.', 'By the time we arrived, the match has already began.'], explain: 'After "had", ALWAYS use the 3rd form (Past Participle): begin → began → begun.' },
            { type: 'choice', prompt: 'Fix the classic error: "He had went home early."', en: 'Choose the correct version', answer: 'He had gone home early.', options: ['He had gone home early.', 'He had went home early.', 'He has went home early.', 'He was went home early.'], explain: 'go → went → gone. Never write "had went"!' },
            { type: 'type', prompt: 'Type the Past Participle of "write"', en: 'She checked the essay she had ___.', answer: 'written', accept: ['written'], hint: 'wr_____ (double t!)', explain: 'write → wrote → written (with double "t").' },
            { type: 'type', prompt: 'Type the Past Participle of "forget"', en: 'Matt realised he had ___ his gumshield.', answer: 'forgotten', accept: ['forgotten'], hint: 'forg_____ (double t!)', explain: 'forget → forgot → forgotten.' },
            { type: 'match', prompt: 'Match Past Simple → Past Participle', pairs: [
              ['saw', 'seen'], ['took', 'taken'], ['ate', 'eaten'], ['gave', 'given'], ['knew', 'known']
            ]},
            { type: 'build', prompt: 'Build the Past Perfect sentence', en: 'He had never seen such a huge crowd before.', answer: ['He', 'had', 'never', 'seen', 'such', 'a', 'huge', 'crowd', 'before.'], bank: ['He', 'had', 'never', 'seen', 'such', 'a', 'huge', 'crowd', 'before.', 'saw'], fr: 'He had never seen such a huge crowd before.', explain: 'had + seen (Past Participle, not "saw").' }
          ]
        }
      ]
    },
    {
      id: 'en_u3',
      num: 3,
      title: 'Tense Consistency Patrol',
      subtitle: 'Stop accidentally jumping between Past & Present!',
      color: '#ff9600',
      darkColor: '#cc7800',
      icon: '🚦',
      tip: 'One of the easiest ways to lose marks in English essays is slipping from Past Tense into Present Tense halfway through a paragraph. Always check every verb!',
      vocab: [
        { fr: 'Past Simple', en: 'Finished actions (walked, saw, scored)' },
        { fr: 'Present Simple', en: 'Habits & facts (walks, sees, scores)' },
        { fr: '3rd Person -s', en: 'he/she/it takes -s in Present (he runs)' },
        { fr: 'Tense Shift Error', en: 'Mixing "walked" and "sees" in the same story sentence' }
      ],
      lessons: [
        {
          id: 'en_u3_l1',
          title: 'Keep Your Story in One Tense',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Spot & fix the tense shift error!', en: 'Buggy: "Tom opened the door and sees a dark shadow."', answer: 'Tom opened the door and saw a dark shadow.', options: ['Tom opened the door and saw a dark shadow.', 'Tom opened the door and sees a dark shadow.', 'Tom opens the door and saw a dark shadow.', 'Tom opening the door and saw a dark shadow.'], explain: 'Both actions are in the past: opened + saw.' },
            { type: 'choice', prompt: 'Which sentence has NO tense mistake?', en: 'Read every verb carefully', answer: 'The storm raged outside while the lamp flickered.', options: ['The storm raged outside while the lamp flickered.', 'The storm raged outside while the lamp flickers.', 'The storm rages outside while the lamp flickered.', 'The storm was rage outside while the lamp flickered.'], explain: 'Both "raged" and "flickered" stay consistently in the past.' },
            { type: 'choice', prompt: 'Check subject-verb agreement (Present Simple)', en: 'Non-fiction fact: "Water ___ at 100 degrees Celsius."', answer: 'boils', options: ['boils', 'boil', 'boiled', 'boiling'], explain: 'Scientific facts use Present Simple, and singular "Water" takes -s: boils.' },
            { type: 'type', prompt: 'Fix the underlined verb to match Past Tense: "She picked up the letter and READS it quietly."', en: 'Type the corrected Past Simple verb', answer: 'read', accept: ['read'], hint: 'Same spelling as present, pronounced "red"!', explain: 'read → read → read (pronounced "red" in the past).' },
            { type: 'build', prompt: 'Build the consistent Past Tense sentence', en: 'I heard a strange noise and turned around quickly.', answer: ['I', 'heard', 'a', 'strange', 'noise', 'and', 'turned', 'around', 'quickly.'], bank: ['I', 'heard', 'a', 'strange', 'noise', 'and', 'turned', 'around', 'quickly.', 'hear', 'turns'], fr: 'I heard a strange noise and turned around quickly.', explain: 'Both verbs in Past Simple: heard + turned.' }
          ]
        }
      ]
    },
    {
      id: 'en_u4',
      num: 4,
      title: 'Narrative Tenses I: Setting the Scene',
      subtitle: 'Past Continuous (background) + Past Simple (interruption)',
      color: '#ce82ff',
      darkColor: '#a355d9',
      icon: '🎬',
      tip: 'Use PAST CONTINUOUS (was/were + -ing) for the ongoing background scene, and PAST SIMPLE for the sudden action that interrupts it: "Rain was pouring when the door slammed."',
      vocab: [
        { fr: 'was / were + -ing', en: 'Past Continuous (ongoing background action)' },
        { fr: 'while + Past Continuous', en: 'While he was running...' },
        { fr: 'when + Past Simple', en: '...when the whistle blew.' },
        { fr: 'was (I/he/she/it) vs were (we/you/they)', en: 'Watch was vs were agreement!' }
      ],
      lessons: [
        {
          id: 'en_u4_l1',
          title: 'Background vs Sudden Action',
          xp: 35,
          questions: [
            { type: 'choice', prompt: 'Choose the best narrative tense combination', en: 'The crowd ___ loudly when Matt ___ the winning try.', answer: 'was cheering / scored', options: ['was cheering / scored', 'cheered / was scoring', 'were cheer / scored', 'cheering / scores'], explain: 'Ongoing background = "was cheering" (Past Continuous); sudden main event = "scored" (Past Simple).' },
            { type: 'choice', prompt: 'Watch WAS vs WERE!', en: 'We ___ walking home when it suddenly started to snow.', answer: 'were', options: ['were', 'was', 'are', 'been'], explain: 'Plural subject "We" ALWAYS takes "were" (never "we was"!).' },
            { type: 'type', prompt: 'Fill in Past Continuous: "While the wind ___ (howl), the candles went out."', en: 'Type the two-word Past Continuous verb', answer: 'was howling', accept: ['was howling'], hint: 'was h______', explain: 'singular "the wind" + was howling.' },
            { type: 'match', prompt: 'Match the narrative tense role', pairs: [
              ['The sun was setting', 'Background atmosphere'],
              ['Suddenly, a dog barked', 'Sudden interrupting action'],
              ['While we were training', 'Ongoing action in progress'],
              ['He sprinted past the defender', 'Completed main event'],
              ['Birds were singing', 'Scene-setting detail']
            ]},
            { type: 'build', prompt: 'Build a dramatic narrative sentence', en: 'I was reading in the library when the fire alarm rang.', answer: ['I', 'was', 'reading', 'in', 'the', 'library', 'when', 'the', 'fire', 'alarm', 'rang.'], bank: ['I', 'was', 'reading', 'in', 'the', 'library', 'when', 'the', 'fire', 'alarm', 'rang.', 'ringed', 'were'], fr: 'I was reading in the library when the fire alarm rang.', explain: 'Background (was reading) + sudden irregular Past Simple (ring → rang).' },
            { type: 'speak', prompt: 'Read this narrative opener aloud with expression!', fr: 'Dark clouds were gathering overhead when the referee blew the whistle.', en: 'Past Continuous (were gathering) + Past Simple (blew)', explain: 'Excellent storytelling flow! Notice irregular "blow → blew".' }
          ]
        }
      ]
    },
    {
      id: 'en_u5',
      num: 5,
      title: 'Narrative Tenses II: Past Perfect & 3-Tense Stories',
      subtitle: 'Flashbacks with "had + past participle" + full narrative control',
      color: '#00c2a8',
      darkColor: '#009681',
      icon: '⏳',
      tip: 'Use PAST PERFECT (had + past participle) to look BACK to an event that happened BEFORE your main past event: "He opened his bag, but someone had stolen his lunch!"',
      vocab: [
        { fr: 'had + past participle', en: 'Past Perfect (the "past before the past")' },
        { fr: 'by the time...', en: 'Signal phrase for Past Perfect' },
        { fr: 'realised that he had...', en: 'Classic narrative flashback structure' },
        { fr: 'already / never / before', en: 'Common adverbs with Past Perfect' }
      ],
      lessons: [
        {
          id: 'en_u5_l1',
          title: 'The Past Before the Past',
          xp: 40,
          questions: [
            { type: 'choice', prompt: 'Which action happened FIRST in time?', en: '"When Leo reached the station, the train had already left."', answer: 'The train left first; Leo reached the station second.', options: ['The train left first; Leo reached the station second.', 'Leo reached the station first; then the train left.', 'Both happened at the exact same second.', 'The train is still at the station.'], explain: '"had already left" (Past Perfect) shows the train left BEFORE Leo arrived!' },
            { type: 'choice', prompt: 'Complete the 3-tense narrative sentence!', en: 'Snow ___ outside. Tom shivered because he ___ his coat.', answer: 'was falling / had forgotten', options: ['was falling / had forgotten', 'fell / forgot', 'was falling / had forgot', 'falls / has forgotten'], explain: 'Atmosphere = Past Continuous (was falling); main event = Past Simple (shivered); earlier cause = Past Perfect (had forgotten).' },
            { type: 'type', prompt: 'Fill in Past Perfect: "She smiled because she ___ (win) the race."', en: 'Type the two-word Past Perfect verb', answer: 'had won', accept: ['had won'], hint: 'had w__', explain: 'win → won → won → had won.' },
            { type: 'build', prompt: 'Build the Past Perfect flashback sentence', en: 'He knew the map well because he had studied it for hours.', answer: ['He', 'knew', 'the', 'map', 'well', 'because', 'he', 'had', 'studied', 'it', 'for', 'hours.'], bank: ['He', 'knew', 'the', 'map', 'well', 'because', 'he', 'had', 'studied', 'it', 'for', 'hours.', 'has', 'knowed'], fr: 'He knew the map well because he had studied it for hours.', explain: 'Main past (knew) + earlier action (had studied).' },
            { type: 'speak', prompt: 'Speak this 3-tense narrative sentence aloud!', fr: 'The rain was hammering on the roof because a storm had arrived during the night.', en: 'Past Continuous + Past Perfect combo', explain: 'Top-band English narrative structure!' }
          ]
        }
      ]
    },
    {
      id: 'en_u6',
      num: 6,
      title: 'Punctuation I: Apostrophes & Comma Splices',
      subtitle: 'Fix it\'s vs its, possession, and run-on sentences',
      color: '#ff4b4b',
      darkColor: '#cc2f2f',
      icon: '✒️',
      tip: 'Rule 1: "it\'s" ONLY means "it is" or "it has" — NEVER possession ("the dog wagged its tail"). Rule 2: NEVER join two full sentences with just a comma — use a full stop, semicolon (;), or connective (and/but/because)!',
      vocab: [
        { fr: "it's = it is / it has", en: 'Contraction (apostrophe = missing letter)' },
        { fr: 'its (no apostrophe)', en: 'Belonging to it (its wings, its tail)' },
        { fr: "Matt's boots", en: 'Singular possession (\'s)' },
        { fr: "the players' kit", en: 'Plural possession ending in -s (s\')' },
        { fr: 'Comma Splice ❌', en: 'Joining 2 full sentences with only a comma' }
      ],
      lessons: [
        {
          id: 'en_u6_l1',
          title: 'Apostrophes & Stopping Comma Splices',
          xp: 35,
          questions: [
            { type: 'choice', prompt: 'Pick the sentence with PERFECT apostrophes', en: 'Watch "it\'s" vs "its"!', answer: "It's raining, so the dog shook its wet coat.", options: ["It's raining, so the dog shook its wet coat.", "Its raining, so the dog shook it's wet coat.", "It's raining, so the dog shook it's wet coat.", "Its' raining, so the dog shook its wet coat."], explain: '"It\'s" = It is; "its wet coat" = possessive (NO apostrophe!).' },
            { type: 'choice', prompt: 'Fix the COMMA SPLICE!', en: 'Buggy: "The whistle blew, the players ran onto the pitch."', answer: 'The whistle blew, and the players ran onto the pitch.', options: ['The whistle blew, and the players ran onto the pitch.', 'The whistle blew, the players ran onto the pitch.', 'The whistle blew the players ran onto the pitch.', 'The whistle, blew the players ran onto the pitch.'], explain: 'Two complete sentences cannot be glued with just a comma! Add a connective (, and / because), a full stop (.), or a semicolon (;).' },
            { type: 'choice', prompt: 'Singular vs Plural possession', en: 'The changing room belonging to ALL the boys (plural):', answer: "the boys' changing room", options: ["the boys' changing room", "the boy's changing room", "the boys changing room", "the boy's' changing room"], explain: 'Plural noun already ending in -s → put the apostrophe AFTER the s: boys\'.' },
            { type: 'type', prompt: 'Fix the missing apostrophe: "He couldnt believe his eyes."', en: 'Type the corrected contraction', answer: "couldn't", accept: ["couldn't"], hint: "couldn't", explain: 'could not → couldn\'t (apostrophe replaces the missing "o").' },
            { type: 'match', prompt: 'Match the punctuation fix', pairs: [
              ["it's cold", 'it is cold (contraction)'],
              ['its sharp claws', 'belonging to it (possessive)'],
              ["there's a problem", 'there is a problem'],
              ['their helmets', 'belonging to them'],
              ["they're ready", 'they are ready']
            ]},
            { type: 'build', prompt: 'Build the cleanly punctuated sentence', en: "Although it was freezing, Sam's team didn't give up.", answer: ['Although', 'it', 'was', 'freezing,', "Sam's", 'team', "didn't", 'give', 'up.'], bank: ['Although', 'it', 'was', 'freezing,', "Sam's", 'team', "didn't", 'give', 'up.', 'Sams', 'didnt'], fr: "Although it was freezing, Sam's team didn't give up.", explain: 'Comma after the fronted subordinate clause + possession (Sam\'s) + contraction (didn\'t)!' }
          ]
        }
      ]
    },
    {
      id: 'en_u7',
      num: 7,
      title: 'Punctuation II: Dialogue & Fronted Adverbials',
      subtitle: 'Inverted commas ("...") and commas that make stories shine',
      color: '#ff6b9d',
      darkColor: '#d94879',
      icon: '💬',
      tip: 'Dialogue Golden Rule: Put punctuation (, ! ?) INSIDE the closing speech marks, and use a lowercase letter for "said / shouted / whispered" after it!',
      vocab: [
        { fr: '"Watch out!" shouted Sam.', en: 'Exclamation mark INSIDE quotes + lowercase "shouted"' },
        { fr: '"We won," Matt grinned.', en: 'Comma INSIDE quotes before reporting clause' },
        { fr: 'Suddenly, ...', en: 'Always put a comma after a fronted adverbial!' },
        { fr: 'New speaker, new line', en: 'Start a fresh paragraph each time someone else speaks' }
      ],
      lessons: [
        {
          id: 'en_u7_l1',
          title: 'Speech Marks & Fronted Adverbials',
          xp: 35,
          questions: [
            { type: 'choice', prompt: 'Pick the CORRECTLY punctuated dialogue!', en: 'Check where the comma & capital letters go', answer: '"Pass the ball to the wing," shouted the captain.', options: ['"Pass the ball to the wing," shouted the captain.', '"Pass the ball to the wing", Shouted the captain.', '"Pass the ball to the wing." shouted the captain.', 'Pass the ball to the wing, "shouted the captain."'], explain: 'Comma goes INSIDE the speech marks, and "shouted" stays lowercase!' },
            { type: 'choice', prompt: 'Which dialogue with a question mark is right?', en: 'Check capitalisation after "?" inside quotes', answer: '"Did you hear that?" whispered Maya.', options: ['"Did you hear that?" whispered Maya.', '"Did you hear that?" Whispered Maya.', '"Did you hear that"? whispered Maya.', '"Did you hear that," whispered Maya.'], explain: 'Even after "?" or "!", the reporting verb ("whispered") starts with a lowercase letter unless it\'s a name (Maya).' },
            { type: 'choice', prompt: 'Fronted Adverbial Comma Check', en: 'Which sentence uses the comma properly?', answer: 'Without warning, the lights flickered and died.', options: ['Without warning, the lights flickered and died.', 'Without, warning the lights flickered and died.', 'Without warning the lights, flickered and died.', 'Without warning the lights flickered, and died.'], explain: 'Always place a comma right after a fronted adverbial ("Without warning," / "Later that evening,").' },
            { type: 'build', prompt: 'Build the perfectly punctuated dialogue', en: '"We have almost reached the top!" gasped Leo.', answer: ['"We', 'have', 'almost', 'reached', 'the', 'top!"', 'gasped', 'Leo.'], bank: ['"We', 'have', 'almost', 'reached', 'the', 'top!"', 'gasped', 'Leo.', 'Gasped', 'top"!'], fr: '"We have almost reached the top!" gasped Leo.', explain: 'Exclamation mark stays INSIDE the closing speech marks, followed by lowercase "gasped".' },
            { type: 'speak', prompt: 'Read the dialogue aloud with clear pauses!', fr: 'Without warning, the lights went out. "Stay calm!" shouted the teacher.', en: 'Practice pausing cleanly at commas and exclamation marks', explain: 'Reading your writing aloud is the #1 fastest way to hear missing punctuation!' }
          ]
        }
      ]
    },
    {
      id: 'en_u8',
      num: 8,
      title: 'Proofreading Detective Boss',
      subtitle: 'Spot & fix real Year 8 grammar, tense & punctuation traps!',
      color: '#ffc800',
      darkColor: '#d9a600',
      icon: '🔍',
      tip: 'Matt\'s 3-Minute Proofread Routine before handing in ANY essay or exam: 1) Check every verb tense & irregular spelling, 2) Check apostrophes & capital letters, 3) Hunt down comma splices & speech marks!',
      vocab: [
        { fr: 'Check 1: Verb Tenses', en: 'Consistent past? Correct irregulars (caught, written)?' },
        { fr: 'Check 2: Sentences', en: 'Full stops at ends? No comma splices?' },
        { fr: 'Check 3: Apostrophes', en: "it's vs its, couldn't, Matt's" },
        { fr: 'Check 4: Speech & Commas', en: 'Punctuation inside "...", comma after fronted adverbials' }
      ],
      lessons: [
        {
          id: 'en_u8_l1',
          title: 'Final Proofreading Challenge',
          xp: 45,
          questions: [
            { type: 'choice', prompt: 'PROOFREAD: Find the sentence with ZERO errors!', en: 'Original buggy draft: "Yesterday i runned to school, it was raining."', answer: 'Yesterday, I ran to school because it was raining.', options: ['Yesterday, I ran to school because it was raining.', 'Yesterday, i ran to school because it was raining.', 'Yesterday, I runned to school, it was raining.', 'Yesterday I ran to school, it was raining.'], explain: 'Fixed 4 bugs at once: comma after "Yesterday,", capital "I", irregular "ran", and replaced comma splice with "because"!' },
            { type: 'choice', prompt: 'PROOFREAD: Spot the hidden Past Perfect + Apostrophe bugs!', en: 'Draft: "The team was tired because they had swam for an hour, they didnt stop."', answer: "The team was tired because they had swum for an hour, yet they didn't stop.", options: ["The team was tired because they had swum for an hour, yet they didn't stop.", "The team was tired because they had swam for an hour, yet they didn't stop.", "The team was tired because they had swum for an hour, they didn't stop.", "The team was tired because they had swum for an hour, yet they didnt stop."], explain: 'Fixed: had SWUM (not swam), added connective "yet" (no comma splice), and apostrophe in "didn\'t"!' },
            { type: 'choice', prompt: 'PROOFREAD: Fix the dialogue & tense slip!', en: 'Draft: "Look out"! yells Ben as the ball flyed past.', answer: '"Look out!" yelled Ben as the ball flew past.', options: ['"Look out!" yelled Ben as the ball flew past.', '"Look out"! yelled Ben as the ball flew past.', '"Look out!" Yelled Ben as the ball flyed past.', '"Look out!" yells Ben as the ball flew past.'], explain: 'Fixed: "!" inside quotes, Past Simple "yelled" (consistent), and irregular "fly → flew"!' },
            { type: 'type', prompt: 'PROOFREAD: Fix the 1 wrong verb in "Before the bell rang, Matt had ALREADY WROTE two pages."', en: 'Type the corrected Past Participle', answer: 'written', accept: ['written', 'had already written'], hint: 'wr_____', explain: 'had + written (Past Participle, never "had wrote")!' },
            { type: 'build', prompt: 'PROOFREAD & REBUILD cleanly', en: "Suddenly, the fox darted into its burrow before the dogs had seen it.", answer: ['Suddenly,', 'the', 'fox', 'darted', 'into', 'its', 'burrow', 'before', 'the', 'dogs', 'had', 'seen', 'it.'], bank: ['Suddenly,', 'the', 'fox', 'darted', 'into', 'its', 'burrow', 'before', 'the', 'dogs', 'had', 'seen', 'it.', "it's", 'saw'], fr: 'Suddenly, the fox darted into its burrow before the dogs had seen it.', explain: 'Gold-standard Year 8 sentence: fronted adverbial comma + possessive "its" + Past Simple + Past Perfect ("had seen")!' },
            { type: 'speak', prompt: 'Read your polished Year 8 story aloud!', fr: 'Suddenly, the fox darted into its burrow before the dogs had seen it.', en: 'Check pace, clarity & natural pause after "Suddenly,"', explain: 'Superb! Reading aloud catches 80% of grammar and punctuation slips.' }
          ]
        }
      ]
    }
  ];

  const GRAMMAR_GUIDE = [
    {
      title: '🎬 The 3 Narrative Tenses Formula (Storytelling Toolkit)',
      bullets: [
        '<b>1. Past Simple (Main Events):</b> <code>Matt caught the ball and sprinted down the wing.</code> — Drives the plot forward.',
        '<b>2. Past Continuous (Background Atmosphere / Ongoing Action):</b> <code>Rain was pouring and the crowd was cheering...</code> — Sets the scene; often interrupted by <code>when + Past Simple</code>.',
        '<b>3. Past Perfect (The Past Before the Past):</b> <code>...because he had trained all week and had never dropped a pass.</code> — Always use <code>had + Past Participle</code> (3rd column, NEVER 2nd column!).'
      ]
    },
    {
      title: '⚡ High-Frequency Irregular Verbs (Click to hear UK English)',
      headers: ['Base Verb', 'Past Simple (2nd)', 'Past Participle (after had/have)'],
      rows: [
        ['begin', 'began', 'had begun'],
        ['break', 'broke', 'had broken'],
        ['bring', 'brought', 'had brought'],
        ['buy', 'bought', 'had bought'],
        ['catch', 'caught', 'had caught'],
        ['choose', 'chose', 'had chosen'],
        ['fall', 'fell', 'had fallen'],
        ['feel', 'felt', 'had felt'],
        ['fly', 'flew', 'had flown'],
        ['forget', 'forgot', 'had forgotten'],
        ['go', 'went', 'had gone'],
        ['know', 'knew', 'had known'],
        ['run', 'ran', 'had run'],
        ['see', 'saw', 'had seen'],
        ['speak', 'spoke', 'had spoken'],
        ['swim', 'swam', 'had swum'],
        ['take', 'took', 'had taken'],
        ['teach', 'taught', 'had taught'],
        ['throw', 'threw', 'had thrown'],
        ['write', 'wrote', 'had written']
      ]
    },
    {
      title: '🔍 Matt\'s 3-Minute Proofreading Checklist (Before Handing In!)',
      bullets: [
        '<b>1. Verb Tenses:</b> Did I stay in Past Tense the whole story? Did I avoid fake past forms like <code>catched / runned / had went / had wrote</code>?',
        '<b>2. Comma Splices:</b> Did I glue two full sentences with only a comma? Fix with a full stop (<code>.</code>), semicolon (<code>;</code>), or connective (<code>and / but / because / although</code>).',
        '<b>3. Apostrophes:</b> <code>it\'s</code> = it is / it has; <code>its</code> = belonging to it; <code>couldn\'t / didn\'t</code>; singular <code>Matt\'s</code> vs plural <code>boys\'</code>.',
        '<b>4. Speech Marks & Commas:</b> Put <code>, ! ?</code> INSIDE the closing quotes (<code>"Watch out!" shouted Tom.</code>), lowercase reporting verb, and add a comma after fronted adverbials (<code>Suddenly, ...</code>).'
      ]
    }
  ];

  return { UNITS, GRAMMAR_GUIDE };
})();
