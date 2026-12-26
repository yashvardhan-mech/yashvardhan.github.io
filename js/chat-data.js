/* Shift: the chat box's question-and-answer database.
   To teach the chat something new, copy one { ... } block, change it and save.

     id      a short unique name
     q       the question, as shown on the suggestion buttons
     keys    words or phrases that point to this answer (phrases count for more)
     a       your answer. {1.rpm}, {2.ratio}, {3.teeth} etc. are filled in from
             the gearbox data in cockpit.js, so those numbers live in one place.
     link    optional: [button text, address]
     next    optional: ids of questions to suggest afterwards */
window.SHIFT_CHAT = {
  start: ['about', 'gearbox', 'watch', 'tokyo', 'joke'],
  // little prompts beside the button, one at a time
  nudges: ['Ask me how a gear ratio works', 'Ask me about the battery barrier', 'Ask me for a joke'],
  faq: [
    { id: 'hello', q: 'Hi!', keys: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'],
      a: 'Hi! Ask me about my gearbox, the Mercedes-Benz hackathon, my photography or how to reach me.', next: ['about', 'gearbox', 'mercedes'] },
    { id: 'thanks', q: 'Thanks!', keys: ['thanks', 'thank you', 'thank', 'bye', 'goodbye'],
      a: 'Thanks for stopping by. If you want to talk about a project, email me.', next: ['contact'] },
    { id: 'about', q: 'Who are you?', keys: ['who are you', 'about you', 'about yourself', 'introduce', 'yashvardhan', 'your name'],
      a: 'I\'m Yashvardhan Sonegara, a student at Vidyashilp Academy in Bangalore. I build things to find out how they work.', next: ['hobbies', 'gearbox', 'contact'] },
    { id: 'school', q: 'Where do you study?', keys: ['school', 'study', 'student', 'vidyashilp', 'academy', 'education'],
      a: 'I\'m a student at Vidyashilp Academy in Bangalore.', next: ['about', 'leadership'] },
    { id: 'where', q: 'Where are you based?', keys: ['where are you', 'where do you live', 'based', 'location', 'city', 'bangalore', 'bengaluru', 'country'],
      a: 'I\'m based in Bangalore, India.', next: ['school', 'contact'] },
    { id: 'projects', q: 'What have you built?', keys: ['projects', 'portfolio', 'what have you built', 'what have you made', 'your work', 'coursework'],
      a: 'A 3D-printed four-speed gearbox, a barrier against battery thermal runaway with its own heated test rig, an engine downsizing simulation, and this website. The logbook lists them all.', link: ['Open the logbook', '#logbook'], next: ['gearbox', 'mercedes', 'site'] },

    { id: 'gearbox', q: 'Tell me about the gearbox', keys: ['gearbox', 'gear box', 'transmission', 'manual', 'physics project'],
      a: 'It\'s a four-speed manual gearbox, 3D-printed and driven by a small electric motor. It shows how gear ratio sets output speed.', link: ['Drive it in the cockpit', '#cockpit'], next: ['ratios', 'rpm', 'measure'] },
    { id: 'ratios', q: 'What are the gear ratios?', keys: ['ratio', 'gear ratio', 'teeth', 'tooth', 'tooth count'],
      a: '1st: {1.ratio} ({1.teeth} teeth)\n2nd: {2.ratio} ({2.teeth} teeth)\n3rd: {3.ratio} ({3.teeth} teeth)\n4th: {4.ratio} ({4.teeth} teeth)', next: ['rpm', 'overdrive'] },
    { id: 'rpm', q: 'How fast does each gear turn?', keys: ['rpm', 'speed', 'how fast', 'fastest gear', 'slowest gear', 'rotation', 'output speed'],
      a: 'The output shaft speeds I measured:\n1st: {1.rpm} rpm\n2nd: {2.rpm} rpm\n3rd: {3.rpm} rpm\n4th: {4.rpm} rpm', next: ['measure', 'ratios'] },
    { id: 'measure', q: 'How did you measure the speeds?', keys: ['measure', 'measured', 'how did you measure', 'count', 'tested the gearbox', 'accurate', 'accuracy', 'predicted', 'prediction', 'theory', 'motor speed', 'input speed'],
      a: 'I counted the output rotations for a minute in every gear. With an average input speed of 76.5 rpm, all four gears match the speeds predicted by their ratios within 5%. The same numbers became my maths project on ratio and proportion.', next: ['rpm', 'ratios'] },
    { id: 'overdrive', q: 'What is overdrive?', keys: ['overdrive'],
      a: 'Overdrive is when the output gear turns faster than the gear driving it. In my gearbox that\'s 4th, with a ratio of {4.ratio}.', next: ['ratios', 'rpm'] },

    { id: 'whatratio', q: 'What is a gear ratio?', keys: ['what is a gear ratio', 'what is gear ratio', 'explain gear ratio', 'what does ratio mean', 'gear ratio mean', 'how do gears work', 'how does a gearbox work'],
      a: 'It\'s the teeth on the output gear divided by the teeth on the drive gear. In my 1st gear that\'s {1.output} ÷ {1.drive}, so the drive gear turns four times for every turn of the output. Low gears are slow but strong, high gears are fast.', next: ['ratios', 'overdrive'] },
    { id: 'direct', q: 'What is direct drive?', keys: ['direct drive', 'why is 3rd gear 1 1', 'why is third gear', '1 1', 'one to one', 'same teeth', 'same number of teeth'],
      a: 'It\'s when the output turns as fast as the input. My 3rd gear does that: both gears have the same number of teeth ({3.teeth}).', next: ['overdrive', 'ratios'] },
    { id: 'maths', q: 'What was your maths project?', keys: ['math', 'maths project', 'proportion', 'ratio and proportion'],
      a: 'It was on ratio and proportion, using this gearbox. I predicted each gear\'s speed from its tooth counts and compared it with what I measured. All four gears matched within 5%.', next: ['measure', 'ratios'] },
    { id: 'chemistry', q: 'What is your chemistry project?', keys: ['chemistry', 'chemical', 'isc'],
      a: 'It\'s called "The chemistry of the automobile", for ISC Chemistry.', link: ['Open the logbook', '#logbook'], next: ['maths', 'projects'] },

    { id: 'mercedes', q: 'What is the Mercedes hackathon?', keys: ['mercedes', 'benz', 'hackathon', 'mbrdi', 'future mobility', 'science in motion', 'competition'],
      a: 'It\'s the Future Mobility Hackathon, Science in Motion, run by Mercedes-Benz Research and Development India. I\'ve been shortlisted for Round 2 with a passive barrier that stops one overheating battery cell from setting off the next.', link: ['Read the case study', 'case-study.html'], next: ['barrier', 'results', 'engine'] },
    { id: 'runaway', q: 'What is thermal runaway?', keys: ['what is thermal runaway', 'thermal runaway mean', 'explain thermal runaway', 'battery fire', 'catch fire', 'why do batteries'],
      a: 'It\'s when a battery cell gets so hot that it keeps heating itself. That heat can spread to the cell beside it, then the next, until the whole pack fails. My barrier is there to break that chain.', next: ['barrier', 'watch'] },
    { id: 'watch', q: 'Can I see the rig working?', keys: ['see the rig', 'watch', 'see it work', 'demo', 'demonstration', 'video', 'replay', 'heat up'],
      a: 'Yes. You can replay the run I recorded on 22 October, using the real temperatures.', link: ['Replay the rig', 'rig-dashboard.html'], next: ['results', 'rig'] },
    { id: 'nextstep', q: 'What happens next with the barrier?', keys: ['next step', 'what next', 'whats next', 'future', 'production', 'credit card', 'thin', 'plan', 'planning next', 'what are you planning'],
      a: 'The next step is a production barrier thinner than a credit card, made of graphite and mica, with a wax tray at the module edge.', link: ['Read the case study', 'case-study.html'], next: ['barrier', 'mercedes'] },
    { id: 'barrier', q: 'How does the battery barrier work?', keys: ['barrier', 'battery', 'thermal runaway', 'thermal', 'cell', 'graphite', 'mica', 'wax', 'material'],
      a: 'It sits between battery cells and blocks heat from spreading, with no electronics and no power. The next step is a production version thinner than a credit card, made of graphite and mica, with a wax tray at the module edge.', link: ['Read the case study', 'case-study.html'], next: ['results', 'rig'] },
    { id: 'results', q: 'Did the barrier work?', keys: ['result', 'did it work', 'barrier work', 'temperature', 'how hot', 'peak', 'pass line'],
      a: 'Yes, on the test rig. With the barrier, the next cell peaked at 39.75 °C. Without it, the next cell reached 175.5 °C. The pass line is 130 °C.', link: ['Replay the rig dashboard', 'rig-dashboard.html'], next: ['rig', 'barrier'] },
    { id: 'rig', q: 'How did you test it safely?', keys: ['rig', 'test rig', 'safe', 'safely', 'lithium', 'heater', 'test the barrier', 'dashboard'],
      a: 'The rig is lithium-free. Two 40 W heaters stand in for the failing cell, so the barrier can be tested without real lithium cells.', link: ['Replay the rig dashboard', 'rig-dashboard.html'], next: ['results'] },
    { id: 'engine', q: 'What was the engine simulation?', keys: ['engine', 'simulation', 'turbo', 'turbocharged', 'downsizing', 'petrol', 'naturally aspirated'],
      a: 'It was my first hackathon idea: a physics-based simulation comparing a 1.5 L naturally aspirated petrol engine with a 1.0 L turbocharged one, for the Indian market.', next: ['mercedes', 'barrier'] },

    { id: 'photo', q: 'What do you photograph?', keys: ['photo', 'photography', 'photograph', 'picture', 'moon', 'bmw', 'drift', 'car'],
      a: 'The moon, BMWs at a drift event, and street cars in Tokyo.', link: ['See the photos', '#photos'], next: ['camera', 'contact'] },
    { id: 'moon', q: 'How did you shoot the moon?', keys: ['shoot the moon', 'moon photo', 'moon picture', 'photograph the moon', 'moon setting', 'orange moon', 'iso', 'iso for the moon', 'settings for the moon'],
      a: 'With my Canon EOS 600D and a long lens. One of my shots is at 250 mm, f/11, 1/125 s and ISO 100.', link: ['See the moon', '#photos'], next: ['camera', 'tokyo'] },
    { id: 'tokyo', q: 'What did you see in Tokyo?', keys: ['tokyo', 'japan', 'shibuya', 'gtr', 'gt r', 'skyline', 'porsche', '911'],
      a: 'Lots of cars! I photographed a widebody GT-R in Shibuya, an anime-wrapped Skyline, a lime green Porsche 911, a classic Mercedes SL and the Imperial Palace.', link: ['See the photos', '#photos'], next: ['photo', 'moon'] },
    { id: 'camera', q: 'Which camera do you use?', keys: ['camera', 'canon', 'lens', '600d', 'which camera', 'what lens', 'which lens', 'photography gear'],
      a: 'A Canon EOS 600D. The moon shots are on an EF-S 55–250 mm lens.', link: ['See the photos', '#photos'], next: ['photo'] },

    { id: 'site', q: 'How was this site made?', keys: ['website', 'site', 'this page', 'html', 'css', 'javascript', 'code', 'github', 'hosted'],
      a: 'I designed it with agentic AI, then built it in plain HTML, CSS and JavaScript. The gears use my real tooth counts, and it runs on GitHub Pages.', next: ['bot', 'gearbox'] },
    { id: 'track', q: 'What is the race track on this page?', keys: ['track', 'circuit', 'spa', 'francorchamps', 'map', 'race', 'lap', 'f1', 'formula 1'],
      a: 'That\'s Spa-Francorchamps in Belgium, 7.004 km long. The little map in the corner shows how far around the lap you\'ve scrolled.', next: ['site', 'joke'] },
    { id: 'joke', q: 'Tell me a joke', keys: ['joke', 'funny', 'make me laugh', 'bored'],
      a: 'Why did the gearbox get invited to every party? It always knows when to shift the mood.', next: ['hobbies', 'gearbox'] },
    { id: 'bot', q: 'Am I talking to a real person?', keys: ['bot', 'robot', 'are you real', 'real person', 'chatgpt', 'ai', 'human', 'chat'],
      a: 'No, this is an automatic chat. It picks from answers saved on this site, and your questions aren\'t sent anywhere. To reach me in person, email me.', next: ['contact', 'site'] },

    { id: 'hobbies', q: 'What do you do for fun?', keys: ['hobby', 'hobbies', 'fun', 'free time', 'interests', 'outside school'],
      a: 'Photography, nine years of chess, slam poetry, scuba diving and trekking.', next: ['chess', 'scuba', 'photo'] },
    { id: 'chess', q: 'Do you play chess?', keys: ['chess', 'cisce'],
      a: 'Yes, for nine years. My team won first place at CISCE.', next: ['hobbies', 'poetry'] },
    { id: 'poetry', q: 'Tell me about slam poetry', keys: ['poetry', 'poem', 'slam'],
      a: 'I won first place in slam poetry, school-wide.', next: ['hobbies', 'leadership'] },
    { id: 'scuba', q: 'Where have you dived and trekked?', keys: ['scuba', 'dive', 'dived', 'diving', 'andaman', 'trek', 'trekking', 'kedarkantha', 'mountain', 'summit'],
      a: 'I\'m an SSI Scuba Diver and have been down to 12 m in the Andamans. I\'ve also stood on top of Kedarkantha, at 12,500 ft.', next: ['hobbies', 'chess'] },
    { id: 'leadership', q: 'Any leadership roles?', keys: ['leadership', 'leader', 'leadership roles', 'steps for smiles', 'social media', 'volunteer', 'ngo'],
      a: 'Two. I\'m head of operations for Lakshya, my school\'s commerce event, and I\'ve been head of social media at Steps for Smiles for two years.', next: ['lakshya', 'about'] },
    { id: 'lakshya', q: 'What is Lakshya?', keys: ['lakshya', 'commerce', 'commerce event', 'head of operations', 'operations', 'school event'],
      a: 'Lakshya is my school\'s commerce event. I\'m the head of operations.', next: ['leadership', 'school'] },
    { id: 'pitstop', q: 'What is a pit stop?', keys: ['pit stop', 'pitstop', 'change the tyre', 'tyre'],
      a: 'It\'s when a race car stops for fresh tyres. The fastest one ever took 1.80 seconds, by McLaren in Qatar in 2023. You can try one yourself at the start of this site.', next: ['track', 'joke'] },
    { id: 'contact', q: 'How can I contact you?', keys: ['contact', 'email', 'mail', 'reach', 'instagram', 'message you', 'talk to you', 'work with you', 'collaborate', 'hire'],
      a: 'Email me at yashvardhansonegara2009@gmail.com, or find me on Instagram at @vardhans.album.', link: ['Go to contact', '#contact'], next: ['projects'] }
  ]
};
