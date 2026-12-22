// Dragon French Quest — UK Year 8 / ISEB 13+ Common Entrance Level 1 Core Curriculum
// Tailored for Matt (8FCW): High-frequency vocab (with gender), Big 4 verbs, Present / Futur Proche / Passé Composé
window.FRENCH_CURRICULUM = (() => {
  const UNITS = [
    {
      id: 'u1',
      num: 1,
      title: 'Moi et ma famille',
      subtitle: 'About Me, Family & Articles (le / la / un / une)',
      color: '#58cc02',
      darkColor: '#46a302',
      icon: '👋',
      tip: 'Always memorise French nouns WITH their article (le/un = masculine, la/une = feminine). That wins easy marks in 13+ CE!',
      vocab: [
        { fr: 'le père', en: 'the father' },
        { fr: 'la mère', en: 'the mother' },
        { fr: 'le frère', en: 'the brother' },
        { fr: 'la sœur', en: 'the sister' },
        { fr: 'les parents', en: 'the parents' },
        { fr: 'le chien', en: 'the dog' },
        { fr: 'le chat', en: 'the cat' },
        { fr: 'la maison', en: 'the house' },
        { fr: 'sympa', en: 'nice / friendly' },
        { fr: 'drôle', en: 'funny' },
        { fr: 'sportif', en: 'sporty (m.)' },
        { fr: 'grand', en: 'tall / big (m.)' }
      ],
      lessons: [
        {
          id: 'u1_l1',
          title: 'Family & Gender Basics',
          xp: 25,
          questions: [
            { type: 'choice', prompt: 'Translate to English', fr: 'le frère', answer: 'the brother', options: ['the brother', 'the father', 'the sister', 'the dog'], explain: '"le frère" is masculine (le) = the brother.' },
            { type: 'choice', prompt: 'Pick the correct French (mind le/la!)', en: 'the house', answer: 'la maison', options: ['la maison', 'le maison', 'un maison', 'les maison'], explain: '"maison" is feminine → la maison / une maison.' },
            { type: 'listen', prompt: 'Listen and choose what you hear', fr: 'la sœur', answer: 'the sister', options: ['the sister', 'the mother', 'the dog', 'the house'], explain: 'la sœur = the sister (feminine).' },
            { type: 'match', prompt: 'Match the French & English pairs', pairs: [
              ['le père', 'the father'], ['la mère', 'the mother'], ['le chien', 'the dog'], ['le chat', 'the cat'], ['sympa', 'friendly']
            ]},
            { type: 'build', prompt: 'Build the French sentence', en: 'My name is Matt.', answer: ["Je", "m'appelle", "Matt."], bank: ["Je", "m'appelle", "Matt.", "suis", "ai"], fr: "Je m'appelle Matt.", explain: 'Use "Je m\'appelle..." for "My name is...".' },
            { type: 'build', prompt: 'Build the French sentence', en: 'I am thirteen years old.', answer: ["J'ai", "treize", "ans."], bank: ["J'ai", "treize", "ans.", "Je", "suis"], fr: "J'ai treize ans.", explain: 'In French, age uses AVOIR (to have): "J\'ai treize ans" (literally: I have 13 years).' },
            { type: 'type', prompt: 'Type the French for "the mother" (include la)', en: 'the mother', answer: 'la mère', accept: ['la mère', 'la mere'], hint: 'la m___', explain: 'la mère = the mother (with grave accent è).' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: "Je m'appelle Matt et j'ai treize ans.", en: 'My name is Matt and I am thirteen years old.', explain: 'Classic CE oral opener! Remember "j\'ai" sounds like "zhay".' }
          ]
        },
        {
          id: 'u1_l2',
          title: 'Describing People',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Translate to English', fr: 'Mon frère est drôle et sportif.', answer: 'My brother is funny and sporty.', options: ['My brother is funny and sporty.', 'My father is tall and friendly.', 'My sister is funny and kind.', 'My dog is big and fast.'], explain: 'drôle = funny, sportif = sporty.' },
            { type: 'listen', prompt: 'Listen and pick the meaning', fr: "J'habite en Angleterre.", answer: 'I live in England.', options: ['I live in England.', 'I live in France.', 'I go to England.', 'I like England.'], explain: "J'habite en Angleterre = I live in England." },
            { type: 'build', prompt: 'Build the French sentence', en: 'I have a brother and a sister.', answer: ["J'ai", "un", "frère", "et", "une", "sœur."], bank: ["J'ai", "un", "frère", "et", "une", "sœur.", "le", "suis"], fr: "J'ai un frère et une sœur.", explain: 'un frère (m.) + une sœur (f.).' },
            { type: 'choice', prompt: 'How do you say "I do not have a dog"?', en: 'I do not have a dog.', answer: "Je n'ai pas de chien.", options: ["Je n'ai pas de chien.", "Je ne suis pas chien.", "J'ai pas un chien.", "Je n'ai pas le chien."], explain: 'After "ne ... pas", "un/une" changes to "de": Je n\'ai pas de chien.' },
            { type: 'match', prompt: 'Match the adjectives & phrases', pairs: [
              ['drôle', 'funny'], ['sportif', 'sporty'], ['grand', 'tall / big'], ['petit', 'small / short'], ['intelligent', 'clever']
            ]},
            { type: 'build', prompt: 'Build the French sentence', en: 'My parents are very friendly.', answer: ['Mes', 'parents', 'sont', 'très', 'sympas.'], bank: ['Mes', 'parents', 'sont', 'très', 'sympas.', 'est', 'Mon'], fr: 'Mes parents sont très sympas.', explain: 'Plural: Mes parents + sont (they are) + sympas.' },
            { type: 'type', prompt: 'Fill in the blank: "Je ___ à Oxford." (I live)', en: 'I live in Oxford.', answer: 'habite', accept: ['habite', "j'habite"], hint: 'h_____ (from habiter)', explain: "J'habite à Oxford = I live in Oxford." },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: "J'habite en Angleterre avec ma famille.", en: 'I live in England with my family.', explain: 'Remember the H in "habite" is silent!' }
          ]
        }
      ]
    },
    {
      id: 'u2',
      num: 2,
      title: 'Les 4 Géants (Présent)',
      subtitle: 'The Big 4 Verbs: être, avoir, aller, faire',
      color: '#1cb0f6',
      darkColor: '#1185c4',
      icon: '⚡',
      tip: 'être (to be), avoir (to have), aller (to go), faire (to do/make) appear in almost EVERY CE exam question. Master these 4 first!',
      vocab: [
        { fr: 'je suis / tu es / il est', en: 'I am / you are / he is (être)' },
        { fr: 'nous sommes / ils sont', en: 'we are / they are (être)' },
        { fr: "j'ai / tu as / il a", en: 'I have / you have / he has (avoir)' },
        { fr: 'nous avons / ils ont', en: 'we have / they have (avoir)' },
        { fr: 'je vais / tu vas / il va', en: 'I go / you go / he goes (aller)' },
        { fr: 'nous allons / ils vont', en: 'we go / they go (aller)' },
        { fr: 'je fais / tu fais / il fait', en: 'I do / you do / he does (faire)' },
        { fr: 'nous faisons / ils font', en: 'we do / they do (faire)' }
      ],
      lessons: [
        {
          id: 'u2_l1',
          title: 'Être & Avoir (Be & Have)',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Conjugate ÊTRE (to be): "We are"', en: 'We are', answer: 'nous sommes', options: ['nous sommes', 'nous avons', 'nous allons', 'ils sont'], explain: 'être → je suis, tu es, il est, nous sommes, vous êtes, ils sont.' },
            { type: 'choice', prompt: 'Conjugate AVOIR (to have): "They have"', en: 'They have', answer: 'ils ont', options: ['ils ont', 'ils sont', 'ils vont', 'ils font'], explain: 'Classic CE trap! ils ont = they have; ils sont = they are.' },
            { type: 'type', prompt: 'Type French: "he is" (être)', en: 'he is', answer: 'il est', accept: ['il est'], hint: 'il ___', explain: 'il est = he is.' },
            { type: 'type', prompt: 'Type French: "we have" (avoir)', en: 'we have', answer: 'nous avons', accept: ['nous avons'], hint: 'nous a____', explain: 'nous avons = we have.' },
            { type: 'match', prompt: 'Match ÊTRE & AVOIR forms', pairs: [
              ['je suis', 'I am'], ["j'ai", 'I have'], ['nous sommes', 'we are'], ['nous avons', 'we have'], ['ils ont', 'they have']
            ]},
            { type: 'listen', prompt: 'Listen and translate', fr: "J'ai faim et j'ai soif.", answer: 'I am hungry and thirsty.', options: ['I am hungry and thirsty.', 'I am tired and cold.', 'I have a dog and a cat.', 'I am happy and sporty.'], explain: 'French uses AVOIR for hunger/thirst: avoir faim (be hungry), avoir soif (be thirsty).' },
            { type: 'build', prompt: 'Build the French sentence', en: 'We are in Year 8.', answer: ['Nous', 'sommes', 'en', 'quatrième.'], bank: ['Nous', 'sommes', 'en', 'quatrième.', 'avons', 'est'], fr: 'Nous sommes en quatrième.', explain: 'Nous sommes = we are.' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: "J'ai faim et nous sommes prêts.", en: 'I am hungry and we are ready.', explain: 'Clear contrast between AVOIR (j\'ai) and ÊTRE (nous sommes).' }
          ]
        },
        {
          id: 'u2_l2',
          title: 'Aller & Faire (Go & Do)',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Conjugate ALLER (to go): "I go"', en: 'I go', answer: 'je vais', options: ['je vais', 'je fais', 'je suis', 'tu vas'], explain: 'aller → je vais, tu vas, il va, nous allons, vous allez, ils vont.' },
            { type: 'choice', prompt: 'Conjugate FAIRE (to do): "They do"', en: 'They do', answer: 'ils font', options: ['ils font', 'ils vont', 'ils sont', 'ils ont'], explain: 'Watch the 4 look-alikes: sont (are), ont (have), vont (go), font (do)!' },
            { type: 'type', prompt: 'Type French: "we go" (aller)', en: 'we go', answer: 'nous allons', accept: ['nous allons'], hint: 'nous a_____', explain: 'nous allons = we go (also used for Near Future!).' },
            { type: 'type', prompt: 'Type French: "I do" (faire)', en: 'I do', answer: 'je fais', accept: ['je fais'], hint: 'je f___', explain: 'je fais = I do / I make.' },
            { type: 'match', prompt: 'Beat the 4 Look-Alikes!', pairs: [
              ['ils sont', 'they are'], ['ils ont', 'they have'], ['ils vont', 'they go'], ['ils font', 'they do'], ['je vais', 'I go']
            ]},
            { type: 'build', prompt: 'Build the French sentence', en: 'I go to school every day.', answer: ['Je', 'vais', 'au', 'collège', 'tous', 'les', 'jours.'], bank: ['Je', 'vais', 'au', 'collège', 'tous', 'les', 'jours.', 'fais'], fr: 'Je vais au collège tous les jours.', explain: 'aller au collège = go to school; tous les jours = every day.' },
            { type: 'listen', prompt: 'Listen and choose', fr: 'Je fais mes devoirs le soir.', answer: 'I do my homework in the evening.', options: ['I do my homework in the evening.', 'I go to school in the morning.', 'I play rugby in the afternoon.', 'I watch TV at night.'], explain: 'faire mes devoirs = do my homework; le soir = in the evening.' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: 'Je vais au collège tous les jours.', en: 'I go to school every day.', explain: '"Je vais" = I go; "tous les jours" = every day.' }
          ]
        }
      ]
    },
    {
      id: 'u3',
      num: 3,
      title: 'Le collège et les matières',
      subtitle: 'School Subjects & Giving Opinions',
      color: '#ff9600',
      darkColor: '#cc7800',
      icon: '📚',
      tip: 'In CE writing & speaking, ALWAYS give a reason with "parce que c\'est..." (because it is...). Opinion + Reason = instant higher grade!',
      vocab: [
        { fr: 'les maths', en: 'maths' },
        { fr: 'les sciences', en: 'science' },
        { fr: "l'histoire", en: 'history' },
        { fr: 'la géographie', en: 'geography' },
        { fr: 'le français', en: 'French' },
        { fr: "l'anglais", en: 'English' },
        { fr: 'le professeur', en: 'the teacher' },
        { fr: "j'adore", en: 'I love' },
        { fr: 'je déteste', en: 'I hate' },
        { fr: 'intéressant', en: 'interesting' },
        { fr: 'difficile', en: 'difficult' },
        { fr: 'utile', en: 'useful' }
      ],
      lessons: [
        {
          id: 'u3_l1',
          title: 'Subjects & Opinions',
          xp: 25,
          questions: [
            { type: 'choice', prompt: 'Translate to English', fr: "J'adore les sciences parce que c'est fascinant.", answer: 'I love science because it is fascinating.', options: ['I love science because it is fascinating.', 'I hate science because it is boring.', 'I like history because it is easy.', 'I study maths because it is useful.'], explain: "parce que c'est = because it is." },
            { type: 'choice', prompt: 'What does "ennuyeux" mean?', fr: 'ennuyeux', answer: 'boring', options: ['boring', 'useful', 'easy', 'fun'], explain: 'ennuyeux = boring; amusant = fun; utile = useful; facile = easy.' },
            { type: 'match', prompt: 'Match subjects & opinions', pairs: [
              ['les sciences', 'science'], ["l'histoire", 'history'], ['utile', 'useful'], ['difficile', 'difficult'], ['facile', 'easy']
            ]},
            { type: 'listen', prompt: 'Listen and choose', fr: "J'aime les maths et la géographie.", answer: 'I like maths and geography.', options: ['I like maths and geography.', 'I hate maths and French.', 'I love English and history.', 'I study science and sport.'], explain: "J'aime = I like; les maths = maths; la géographie = geography." },
            { type: 'build', prompt: 'Build the French sentence', en: 'French is difficult but useful.', answer: ['Le', 'français', 'est', 'difficile', 'mais', 'utile.'], bank: ['Le', 'français', 'est', 'difficile', 'mais', 'utile.', 'et', 'sont'], fr: 'Le français est difficile mais utile.', explain: 'mais = but! Connectives like "mais" and "parce que" boost your CE score.' },
            { type: 'type', prompt: 'Type French for "because"', en: 'because', answer: 'parce que', accept: ['parce que', 'car'], hint: 'p____ q__', explain: 'parce que = because (or "car").' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: "J'adore les sciences parce que c'est intéressant.", en: 'I love science because it is interesting.', explain: 'Opinion + "parce que c\'est..." is a guaranteed CE oral winner!' }
          ]
        }
      ]
    },
    {
      id: 'u4',
      num: 4,
      title: 'Le sport et les loisirs',
      subtitle: 'Rugby, Swimming & Hobbies (jouer à vs faire de)',
      color: '#ce82ff',
      darkColor: '#a355d9',
      icon: '🏉',
      tip: 'Rule to remember: JOUER AU / À LA for ball & video games (jouer au rugby); FAIRE DU / DE LA for other sports (faire de la natation)!',
      vocab: [
        { fr: 'jouer au rugby', en: 'to play rugby' },
        { fr: 'faire de la natation', en: 'to go swimming' },
        { fr: 'courir vite', en: 'to run fast' },
        { fr: "l'équipe", en: 'the team' },
        { fr: 'le match', en: 'the match' },
        { fr: 'gagner', en: 'to win' },
        { fr: 'perdre', en: 'to lose' },
        { fr: 'lire un livre', en: 'to read a book' },
        { fr: 'jouer aux jeux vidéo', en: 'to play video games' },
        { fr: 'le week-end', en: 'at the weekend' }
      ],
      lessons: [
        {
          id: 'u4_l1',
          title: 'Rugby, Swimming & Hobbies',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Choose the right preposition for rugby!', en: 'I play rugby.', answer: 'Je joue au rugby.', options: ['Je joue au rugby.', 'Je joue du rugby.', 'Je fais au rugby.', 'Je suis au rugby.'], explain: 'Ball sports use "jouer au" (m.): Je joue au rugby / au foot.' },
            { type: 'choice', prompt: 'Choose the right phrase for swimming!', en: 'I go swimming.', answer: 'Je fais de la natation.', options: ['Je fais de la natation.', 'Je joue à la natation.', 'Je vais natation.', 'Je fais le natation.'], explain: 'Swimming uses "faire de la natation" (la natation is feminine).' },
            { type: 'listen', prompt: 'Listen and choose', fr: "Mon équipe joue bien au rugby.", answer: 'My team plays rugby well.', options: ['My team plays rugby well.', 'My team won the match.', 'I like watching rugby.', 'My brother plays football.'], explain: "Mon équipe = my team; joue bien = plays well." },
            { type: 'match', prompt: 'Match sports & hobby vocab', pairs: [
              ['jouer au rugby', 'play rugby'], ['faire de la natation', 'go swimming'], ['gagner', 'to win'], ['lire', 'to read'], ["l'équipe", 'the team']
            ]},
            { type: 'build', prompt: 'Build the French sentence', en: 'At the weekend I play video games.', answer: ['Le', 'week-end,', 'je', 'joue', 'aux', 'jeux', 'vidéo.'], bank: ['Le', 'week-end,', 'je', 'joue', 'aux', 'jeux', 'vidéo.', 'fais'], fr: 'Le week-end, je joue aux jeux vidéo.', explain: 'Plural games use "aux": jouer aux jeux vidéo.' },
            { type: 'type', prompt: 'Type French: "I play" (from jouer)', en: 'I play', answer: 'je joue', accept: ['je joue'], hint: 'je j___', explain: 'Regular -er verb: je joue, tu joues, il joue, nous jouons.' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: 'Je joue au rugby et je fais de la natation.', en: 'I play rugby and I go swimming.', explain: 'Nailing "jouer au" + "faire de la" aloud builds instant fluency!' }
          ]
        }
      ]
    },
    {
      id: 'u5',
      num: 5,
      title: 'La nourriture et ma journée',
      subtitle: 'Food, Meals & Daily Routine',
      color: '#ff4b4b',
      darkColor: '#cc2f2f',
      icon: '🥐',
      tip: 'Use "du" (m.), "de la" (f.), "de l\'" (vowel), "des" (plural) for "some": je mange du poulet, je bois de l\'eau.',
      vocab: [
        { fr: 'le petit déjeuner', en: 'breakfast' },
        { fr: 'le déjeuner', en: 'lunch' },
        { fr: 'le dîner', en: 'dinner' },
        { fr: 'du pain', en: 'some bread' },
        { fr: 'du poulet', en: 'some chicken' },
        { fr: 'des pâtes', en: 'some pasta' },
        { fr: "de l'eau", en: 'some water' },
        { fr: 'le fromage', en: 'cheese' },
        { fr: 'manger', en: 'to eat' },
        { fr: 'boire', en: 'to drink' }
      ],
      lessons: [
        {
          id: 'u5_l1',
          title: 'Meals, Food & Time',
          xp: 30,
          questions: [
            { type: 'choice', prompt: 'Translate to English', fr: "Pour le petit déjeuner, je mange du pain.", answer: 'For breakfast, I eat bread.', options: ['For breakfast, I eat bread.', 'For dinner, I eat chicken.', 'For lunch, I eat cheese.', 'For breakfast, I drink water.'], explain: 'le petit déjeuner = breakfast; du pain = (some) bread.' },
            { type: 'choice', prompt: 'How do you say "I drink water"?', en: 'I drink water.', answer: "Je bois de l'eau.", options: ["Je bois de l'eau.", "Je mange de l'eau.", "Je bois du eau.", "Je buvais eau."], explain: 'boire → je bois; "eau" starts with a vowel so use "de l\'eau".' },
            { type: 'listen', prompt: 'Listen and choose', fr: 'Je mange du poulet et des frites.', answer: 'I eat chicken and chips.', options: ['I eat chicken and chips.', 'I eat pasta and cheese.', 'I drink milk and water.', 'I like bread and butter.'], explain: 'du poulet = chicken; des frites = chips/fries.' },
            { type: 'match', prompt: 'Match the food & meals', pairs: [
              ['le petit déjeuner', 'breakfast'], ['le déjeuner', 'lunch'], ['le dîner', 'dinner'], ['le fromage', 'cheese'], ["de l'eau", 'water']
            ]},
            { type: 'build', prompt: 'Build the French sentence', en: 'I get up at seven o\'clock.', answer: ['Je', 'me', 'lève', 'à', 'sept', 'heures.'], bank: ['Je', 'me', 'lève', 'à', 'sept', 'heures.', 'mange'], fr: 'Je me lève à sept heures.', explain: 'se lever (reflexive) → je me lève; à sept heures = at 7 o\'clock.' },
            { type: 'type', prompt: 'Type French: "I eat" (from manger)', en: 'I eat', answer: 'je mange', accept: ['je mange'], hint: 'je m____', explain: 'manger → je mange.' },
            { type: 'speak', prompt: 'Speak this sentence in French', fr: "Je mange du poulet et je bois de l'eau.", en: 'I eat chicken and I drink water.', explain: 'Great practice for "du" and "de l\'eau".' }
          ]
        }
      ]
    },
    {
      id: 'u6',
      num: 6,
      title: 'Le Futur Proche',
      subtitle: 'Near Future: aller + infinitive (Easy CE Marks!)',
      color: '#00c2a8',
      darkColor: '#009681',
      icon: '🚀',
      tip: 'Easiest future tense in French: Present of ALLER (je vais / tu vas / il va / nous allons) + INFINITIVE (jouer / manger / aller)!',
      vocab: [
        { fr: 'demain', en: 'tomorrow' },
        { fr: 'ce soir', en: 'tonight / this evening' },
        { fr: 'la semaine prochaine', en: 'next week' },
        { fr: 'je vais jouer', en: 'I am going to play' },
        { fr: 'je vais manger', en: 'I am going to eat' },
        { fr: 'je vais aller', en: 'I am going to go' },
        { fr: 'nous allons gagner', en: 'we are going to win' },
        { fr: 'il va regarder', en: 'he is going to watch' }
      ],
      lessons: [
        {
          id: 'u6_l1',
          title: 'Future Plans (aller + infinitive)',
          xp: 35,
          questions: [
            { type: 'choice', prompt: 'How do you say "I am going to play rugby"?', en: 'I am going to play rugby.', answer: 'Je vais jouer au rugby.', options: ['Je vais jouer au rugby.', 'Je vais joue au rugby.', "J'ai joué au rugby.", 'Je fais jouer au rugby.'], explain: 'After "je vais", keep the second verb in its INFINITIVE (-er/-ir/-re): jouer!' },
            { type: 'choice', prompt: 'Translate to English', fr: 'Demain, nous allons gagner le match.', answer: 'Tomorrow, we are going to win the match.', options: ['Tomorrow, we are going to win the match.', 'Yesterday, we won the match.', 'Today, we are playing a match.', 'Next week, they are going to lose.'], explain: 'demain = tomorrow; nous allons gagner = we are going to win.' },
            { type: 'listen', prompt: 'Listen and choose', fr: 'Ce soir, je vais faire mes devoirs.', answer: 'Tonight, I am going to do my homework.', options: ['Tonight, I am going to do my homework.', 'Yesterday, I did my homework.', 'Tomorrow, I am going to eat pasta.', 'This evening, I am going to swim.'], explain: 'ce soir = tonight; je vais faire = I am going to do.' },
            { type: 'build', prompt: 'Build the Near Future sentence', en: 'Tomorrow I am going to go to London.', answer: ['Demain,', 'je', 'vais', 'aller', 'à', 'Londres.'], bank: ['Demain,', 'je', 'vais', 'aller', 'à', 'Londres.', 'suis', 'allé'], fr: 'Demain, je vais aller à Londres.', explain: 'Yes, "je vais aller" is completely normal French = I am going to go!' },
            { type: 'match', prompt: 'Match Future phrases & time words', pairs: [
              ['demain', 'tomorrow'], ['ce soir', 'tonight'], ['la semaine prochaine', 'next week'], ['je vais manger', 'I am going to eat'], ['nous allons voir', 'we are going to see']
            ]},
            { type: 'type', prompt: 'Complete Near Future: "Je ___ regarder un film." (I am going to)', en: 'I am going to watch a film.', answer: 'vais', accept: ['vais', 'je vais'], hint: 'v___ (from aller)', explain: 'je vais regarder = I am going to watch.' },
            { type: 'type', prompt: 'Complete Near Future: "Nous allons ___." (win)', en: 'We are going to win.', answer: 'gagner', accept: ['gagner', 'nous allons gagner'], hint: 'g_____ (infinitive!)', explain: 'Always use the infinitive after "aller": nous allons gagner.' },
            { type: 'speak', prompt: 'Speak this Near Future sentence', fr: 'Demain, je vais jouer au rugby.', en: 'Tomorrow, I am going to play rugby.', explain: 'Say "je vais jouer" smoothly as one chunk!' }
          ]
        }
      ]
    },
    {
      id: 'u7',
      num: 7,
      title: 'Le Passé Composé',
      subtitle: 'Past Tense: j\'ai joué / je suis allé',
      color: '#ff6b9d',
      darkColor: '#d94879',
      icon: '⏪',
      tip: 'Most verbs use AVOIR + past participle (-er → é, -ir → i, -re → u): j\'ai joué, j\'ai fini. Movement verbs like aller use ÊTRE: je suis allé!',
      vocab: [
        { fr: 'hier', en: 'yesterday' },
        { fr: 'le week-end dernier', en: 'last weekend' },
        { fr: "j'ai joué", en: 'I played' },
        { fr: "j'ai mangé", en: 'I ate' },
        { fr: "j'ai regardé", en: 'I watched' },
        { fr: "j'ai gagné", en: 'I won' },
        { fr: "j'ai fait", en: 'I did (irregular)' },
        { fr: "j'ai vu", en: 'I saw (irregular)' },
        { fr: 'je suis allé', en: 'I went (uses être!)' },
        { fr: "c'était super", en: 'it was great' }
      ],
      lessons: [
        {
          id: 'u7_l1',
          title: 'Past Tense with Avoir & Être',
          xp: 40,
          questions: [
            { type: 'choice', prompt: 'How do you say "Yesterday I played rugby"?', en: 'Yesterday I played rugby.', answer: "Hier, j'ai joué au rugby.", options: ["Hier, j'ai joué au rugby.", "Hier, je joue au rugby.", "Hier, je vais jouer au rugby.", "Hier, je suis joué au rugby."], explain: 'jouer uses AVOIR: j\'ai joué (with é!).' },
            { type: 'choice', prompt: 'CE Classic Trap! How do you say "I went to France"?', en: 'I went to France.', answer: 'Je suis allé en France.', options: ['Je suis allé en France.', "J'ai allé en France.", 'Je vais allé en France.', 'Je suis aller en France.'], explain: 'ALLER uses ÊTRE in the past: Je suis allé (never "j\'ai allé")!' },
            { type: 'choice', prompt: 'What does "j\'ai fait" mean?', fr: "J'ai fait de la natation.", answer: 'I went swimming / I did swimming.', options: ['I went swimming / I did swimming.', 'I am going to swim.', 'I like swimming.', 'I will win at swimming.'], explain: 'faire has an irregular past participle: fait → j\'ai fait.' },
            { type: 'listen', prompt: 'Listen and translate', fr: "Le week-end dernier, j'ai regardé un film. C'était super !", answer: 'Last weekend, I watched a film. It was great!', options: ['Last weekend, I watched a film. It was great!', 'Next weekend, I will watch a film.', 'Yesterday, I read a book. It was boring.', 'Last night, I played rugby.'], explain: "c'était super = it was great! A golden phrase for CE writing." },
            { type: 'match', prompt: 'Match Past Tense verbs', pairs: [
              ["j'ai joué", 'I played'], ["j'ai mangé", 'I ate'], ["j'ai fait", 'I did'], ['je suis allé', 'I went'], ["c'était", 'it was']
            ]},
            { type: 'build', prompt: 'Build the Past Tense sentence', en: 'Yesterday I ate pasta and I drank water.', answer: ['Hier,', "j'ai", 'mangé', 'des', 'pâtes', 'et', "j'ai", 'bu', "de", "l'eau."], bank: ['Hier,', "j'ai", 'mangé', 'des', 'pâtes', 'et', "j'ai", 'bu', 'de', "l'eau.", 'vais'], fr: "Hier, j'ai mangé des pâtes et j'ai bu de l'eau.", explain: 'manger → j\'ai mangé; boire → j\'ai bu (irregular).' },
            { type: 'type', prompt: 'Type French: "I went" (using être + aller)', en: 'I went', answer: 'je suis allé', accept: ['je suis allé', 'je suis alle'], hint: 'je s___ a___', explain: 'je suis allé = I went (masculine).' },
            { type: 'speak', prompt: 'Speak this Past Tense sentence', fr: "Hier, j'ai joué au rugby. C'était super !", en: 'Yesterday, I played rugby. It was great!', explain: '"Hier" (H is silent!) + "j\'ai joué" + "c\'était super" = top CE oral marks.' }
          ]
        }
      ]
    },
    {
      id: 'u8',
      num: 8,
      title: 'Vacances & Défi CE 13+',
      subtitle: 'Weather, Travel & 3-Tense CE Boss Challenge',
      color: '#ffc800',
      darkColor: '#d9a600',
      icon: '👑',
      tip: 'In UK 13+ Common Entrance, combining Past + Present + Future + Opinion ("c\'était / c\'est / ce sera") is the secret weapon to jump from 40% to 70%+!',
      vocab: [
        { fr: 'il fait beau', en: 'the weather is nice' },
        { fr: 'il pleut', en: 'it is raining' },
        { fr: 'il fait froid', en: 'it is cold' },
        { fr: 'à la mer', en: 'at/to the seaside' },
        { fr: 'à la montagne', en: 'at/to the mountains' },
        { fr: 'en train / en avion', en: 'by train / by plane' },
        { fr: 'en France', en: 'in / to France' },
        { fr: 'ce sera génial', en: 'it will be awesome' }
      ],
      lessons: [
        {
          id: 'u8_l1',
          title: 'Weather & Travel',
          xp: 35,
          questions: [
            { type: 'choice', prompt: 'Translate to English', fr: 'Il pleut et il fait froid.', answer: 'It is raining and it is cold.', options: ['It is raining and it is cold.', 'It is sunny and hot.', 'It is snowing and windy.', 'It is nice weather.'], explain: 'il pleut = it is raining; il fait froid = it is cold.' },
            { type: 'listen', prompt: 'Listen and choose', fr: 'Je suis allé en France en train.', answer: 'I went to France by train.', options: ['I went to France by train.', 'I am going to France by plane.', 'I live in France.', 'I went to the mountains by car.'], explain: 'en France = to/in France; en train = by train.' },
            { type: 'match', prompt: 'Match Weather & Holiday words', pairs: [
              ['il fait beau', 'nice weather'], ['il pleut', 'it is raining'], ['à la mer', 'to the seaside'], ['en avion', 'by plane'], ['ce sera génial', 'it will be awesome']
            ]},
            { type: 'build', prompt: 'Build the 3-Tense CE Boss Sentence!', en: 'Last year I went to France and next year I am going to go to Spain.', answer: ["L'année", 'dernière,', 'je', 'suis', 'allé', 'en', 'France', 'et', "l'année", 'prochaine,', 'je', 'vais', 'aller', 'en', 'Espagne.'], bank: ["L'année", 'dernière,', 'je', 'suis', 'allé', 'en', 'France', 'et', "l'année", 'prochaine,', 'je', 'vais', 'aller', 'en', 'Espagne.'], fr: "L'année dernière, je suis allé en France et l'année prochaine, je vais aller en Espagne.", explain: 'GOLD-STAR CE SENTENCE: Past (je suis allé) + Future (je vais aller) in one clean sentence!' },
            { type: 'type', prompt: 'Type French: "it was great"', en: 'it was great', answer: "c'était super", accept: ["c'était super", "c'etait super", "c'était génial", "c'etait genial"], hint: "c'é____ s____", explain: "c'était super = it was great (imperfect tense — huge CE bonus!)." },
            { type: 'speak', prompt: 'Final Boss Speaking Challenge!', fr: 'Je suis allé en France en train et il fait beau.', en: 'I went to France by train and the weather is nice.', explain: 'Brilliant! Combining travel, past tense, and weather in French!' }
          ]
        }
      ]
    }
  ];

  // Quick Grammar & Verb Reference Sheet for Matt
  const GRAMMAR_GUIDE = [
    {
      title: '⚡ The Big 4 Verbs (Present Tense)',
      headers: ['Pronoun', 'être (be)', 'avoir (have)', 'aller (go)', 'faire (do)'],
      rows: [
        ['je / j\'', 'je suis', 'j\'ai', 'je vais', 'je fais'],
        ['tu', 'tu es', 'tu as', 'tu vas', 'tu fais'],
        ['il / elle', 'il est', 'il a', 'il va', 'il fait'],
        ['nous', 'nous sommes', 'nous avons', 'nous allons', 'nous faisons'],
        ['vous', 'vous êtes', 'vous avez', 'vous allez', 'vous faites'],
        ['ils / elles', 'ils sont', 'ils ont', 'ils vont', 'ils font']
      ]
    },
    {
      title: '🎯 3-Tense CE Level 1 Cheat Formula',
      bullets: [
        '<b>Past (Passé Composé):</b> <code>Hier, j\'ai joué / j\'ai mangé / j\'ai fait</code> · With movement: <code>Je suis allé(e)</code> · Opinion: <code>C\'était super !</code>',
        '<b>Present (Présent):</b> <code>Aujourd\'hui, je joue au rugby / je fais de la natation</code> · Opinion: <code>J\'adore ça parce que c\'est amusant.</code>',
        '<b>Near Future (Futur Proche):</b> <code>Demain, je vais jouer / je vais aller / nous allons gagner</code> · Opinion: <code>Ce sera génial !</code>',
        '<b>Negatives:</b> Wrap the verb in <code>ne ... pas</code> (<code>Je n\'aime pas</code>, <code>Je n\'ai pas de chien</code>).'
      ]
    }
  ];

  return { UNITS, GRAMMAR_GUIDE };
})();
