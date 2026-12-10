/**
 * Tattvam Knowledge Institute (TKI), Vadodara — Verified Institutional Data
 * Institute information is based on TKI-provided materials and the official
 * TKI website. Student results are maintained in the separate toppers dataset.
 */

window.TKI_DATA = {
  config: {
    instituteName: 'Tattvam Knowledge Institute',
    shortName: 'TKI Vadodara',
    foundedYear: 2004,
    phones: ['+91 81560 04843', '+91 96381 00645'],
    rawPhones: ['+918156004843', '+919638100645'],
    whatsappNumber: '918156004843',
    email: 'tattvamki@gmail.com',

    parakhEndpoint: null,
    social: {
      facebook: 'https://m.facebook.com/tattvamknowledgeinstitute/?tsid=0.933662757874635&source=result',
      twitter: 'https://twitter.com/Tattvamki?s=08',
      linkedin: 'https://www.linkedin.com/company/tattvam-knowledge-institute',
      instagram: 'https://instagram.com/tattvamknowledge?igshid=1nwqg4lagcbl1'
    }
  },

branches: [
    { id: 'diwalipura', name: 'Diwalipura Center', shortName: 'Diwalipura', address: '1-2, 1st Floor, Devraj Complex, Opp. URO Care Hospital, New Court Road, Gadapura, Diwalipura, Vadodara', landmark: 'Opp. URO Care Hospital, New Court Road', mapEmbed: 'https://www.google.com/maps?q=Devraj+Complex+New+Court+Road+Diwalipura+Vadodara&output=embed', directionsUrl: 'https://www.google.com/maps/search/?api=1&query=1-2+First+Floor+Devraj+Complex+URO+Care+Hospital+Diwalipura+Vadodara' },
    { id: 'subhanpura', name: 'Samta / Subhanpura Center', shortName: 'Samta / Subhanpura', address: '2nd Floor, H K Plaza, Samta Chokdi, Behind Suresh Bhajia, Samta / Subhanpura, Vadodara', landmark: 'Behind Suresh Bhajia, Samta Chokdi', mapEmbed: 'https://www.google.com/maps?q=H+K+Plaza+Samta+Chokdi+Subhanpura+Vadodara&output=embed', directionsUrl: 'https://www.google.com/maps/search/?api=1&query=2nd+Floor+H+K+Plaza+Samta+Chokdi+Subhanpura+Vadodara' },
    { id: 'panchvati', name: 'Panchvati Circle Center', shortName: 'Panchvati Circle', address: 'GF-03, Aura Square, Panchvati Circle, Vadodara', landmark: 'Panchvati Circle', mapEmbed: 'https://www.google.com/maps?q=Aura+Square+Panchvati+Circle+Vadodara&output=embed', directionsUrl: 'https://www.google.com/maps/search/?api=1&query=GF-03+Aura+Square+Panchvati+Circle+Vadodara' },
    { id: 'akshar-pavilion', name: 'Priya Takies Cross Road Center', shortName: 'Priya Takies Cross Road', address: 'SF-06, Tower A, Akshar Pavilion, Priya Takies Cross Road, Vadodara', landmark: 'Akshar Pavilion, Priya Takies Cross Road', mapEmbed: 'https://www.google.com/maps?q=Akshar+Pavilion+Priya+Takies+Cross+Road+Vadodara&output=embed', directionsUrl: 'https://www.google.com/maps/search/?api=1&query=SF-06+Tower+A+Akshar+Pavilion+Priya+Takies+Cross+Road+Vadodara' }
  ],

  timeline: [
    {
      year: '2004',
      title: 'Foundation of Tattvam Knowledge Institute',
      description: 'Founded in Vadodara by Jasbir Sir and Neel Sir with a shared intent to elevate both academic performance and a student’s overall personality and thought process.'
    },
    {
      year: '2010–2014',
      title: 'Top School Rankers Across Vadodara',
      description: 'Students from Reliance, Tejas, BHS, St. Kabir, Mother’s, Bright, D.R. Amin, Sabari, and Utkarsh achieved 1st, 2nd, and 3rd ranks in their respective schools.'
    },
    {
      year: '2015–2018',
      title: 'Consistent Board Excellence & Multi-Center Reach',
      description: 'TKI operates four Vadodara centers: Diwalipura, Samta / Subhanpura, Panchvati Circle, and Priya Takies Cross Road.'
    },
    {
      year: 'Present',
      title: 'Holistic Foundation & Career Mentorship',
      description: 'Continuing over two decades of value-driven mentoring for Std. 8th, 9th & 10th (Guj. Board & CBSE), 11th–12th Physics, Parakh assessments, and JEE/NEET career option guidance.'
    }
  ],

  programs: [
    {
      id: 'std-8-foundation',
      category: 'school',
      board: 'Guj. Board & CBSE',
      target: 'Std. 8th Students',
      title: 'Std. 8th Foundation Program',
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      icon: 'compass',
      description: 'Builds strong core fundamentals in Maths and Science alongside structured language mastery and analytical thinking early in middle school.',
      highlights: [
        'Conceptual clarity in Maths & basic Science principles',
        'Interactive English grammar & role-play expression',
        'Regular Parakh-style assessments & personal attention'
      ]
    },
    {
      id: 'std-9-concept',
      category: 'school',
      board: 'Guj. Board & CBSE',
      target: 'Std. 9th Students',
      title: 'Std. 9th Concept Mastery',
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      icon: 'layers',
      description: 'Bridges foundational learning with rigorous secondary-level problem solving, helping students transition confidently toward Board expectations.',
      highlights: [
        'Formula derivation & practical Science demonstrations',
        'Strong command over History, Geography, Civics & Economics',
        'Constant monitoring & one-to-one doubt resolution'
      ]
    },
    {
      id: 'std-10-board',
      category: 'board',
      board: 'Guj. Board & CBSE',
      target: 'Std. 10th Board Aspirants',
      title: 'Std. 10th Board Excellence',
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      icon: 'award',
      description: 'Comprehensive Board examination preparation designed both for school toppers and dramatic mark improvement in core subjects.',
      highlights: [
        'Board paper correction insights & structured answer presentation',
        'Logical grammar mastery & high-scoring Social Studies prep',
        'Performance-oriented testing & individual mentorship'
      ]
    },
    {
      id: 'std-11-12-physics',
      category: 'senior',
      board: 'NCERT / CBSE & State',
      target: 'Std. 11th & 12th Science',
      title: '11th & 12th Std. Physics',
      subjects: ['Physics'],
      icon: 'atom',
      description: 'Specialized senior-secondary Physics led by Neel Sir, offering seamless conceptual continuity from 8th–10th foundation into higher secondary Physics.',
      highlights: [
        'Deep NCERT & conceptual physics foundation',
        'Continuity bridge from Std. 10th to senior secondary rigor'
      ]
    },
    {
      id: 'jee-neet-guidance',
      category: 'guidance',
      board: 'Competitive Orientation',
      target: 'Std. 8th–12th Aspirants',
      title: 'JEE / NEET & Career Guidance',
      subjects: ['Career Option Guidance', 'Competitive Orientation'],
      icon: 'target',
      description: 'Structured in-class orientation and counseling to help students and parents evaluate JEE, NEET, and future academic pathways with clarity.',
      highlights: [
        'Dedicated JEE / NEET and career option guidance',
        'Goal setting built on conviction and self-discipline',
        'Mentorship from IIT, IIM, GATE & Civil Services backgrounds'
      ]
    }
  ],

  faculty: [
    {
      id: 'jasbir-sir',
      roleType: 'founder',
      roleBadge: 'Co-Founder & Senior Faculty',
      name: 'Mr. Jasbir Singh Chauhan',
      shortName: 'Jasbir Sir',
      photo: 'assets/images/jasbir.jpg',
      subjects: ['English', 'Social Studies'],
      filterTags: ['english-ss', 'founders'],
      qualification: 'Civil Services Prep, School Teaching & Board Correction Experience',
      experience: 'Co-Founder Since 2004 (20+ Years Mentoring)',
      shortIntro: 'Synonymous with English and Social Studies in Vadodara, known for role-play, public speaking emphasis, and logical grammar mastery.',
      bio: [
        'Mr. Jasbir Singh Chauhan and the subjects of English and S.S. have become synonymous in common parlance.',
        'His background of excellence in Civil Services exams, school teaching, and Board paper correction experience gives students a strong grip on their subjects.',
        'His methods of teaching English by role play, public speaking emphasis, and a logical way of solving grammar have become a signature part of the classroom experience.',
        'Vast reading and deep observance in politics, economics, and Dharma have shaped his approach as an intellectual mentor.',
        'An "on the go" nature helps him impart experiential knowledge of historical sites as well as flora and fauna, making students fall in love with his subjects.',
        'Passionate about reading Shastras and spreading awareness of the Bhagavad Gita, Vedalakshana cow-based agriculture, and Panchgavya-based medicine and food habits.'
      ]
    },
    {
      id: 'neel-sir',
      roleType: 'founder',
      roleBadge: 'Co-Founder & Senior Faculty',
      name: 'Mr. Neel Ratna Srivastav',
      shortName: 'Neel Sir',
      photo: 'assets/images/neel.jpg',
      subjects: ['Mathematics', 'Science', 'Physics (11th & 12th)'],
      filterTags: ['maths-science', 'physics', 'founders'],
      qualification: 'B.E. Mechanical (Distinction), MBA (IIM-Kozhikode)',
      experience: '20 Years Teaching Experience & Corporate Exposure (Reliance, L&T, Jacobs, BOC)',
      shortIntro: 'Mechanical Engineer and IIM-Kozhikode alumnus building rock-solid fundamentals in 8th–10th Maths/Science and 11th–12th Physics.',
      bio: [
        'A person who himself has done it and stands on the ground with you: a Mechanical Engineer (Distinction Holder) and MBA from the Indian Institute of Management (IIM-Kozhikode).',
        'Extensive corporate exposure across Reliance, L&T, Jacobs, and BOC combined with 20 years of teaching experience ensures structured academic mentorship for every student.',
        'For 8th, 9th & 10th Std. Maths and Science, his clear explanations build strong fundamentals in Mathematics and conceptual clarity in Science—backed by hundreds of top-ranking students.',
        'Well-known in 11th & 12th Std. Physics, where Physics is his forte, providing seamless academic continuity from middle and high school.',
        'Founder member of Six Sigma Academy and Director at Global Discovery Academy, with deep experience managing CBSE schools in the NCERT domain.'
      ]
    },
    {
      id: 'shekhawat-sir',
      roleType: 'associate',
      roleBadge: 'Senior Associate Faculty',
      name: 'Shekhawat Sir',
      shortName: 'Shekhawat Sir',
      photo: null,
      monogram: 'SS',
      subjects: ['Economics', 'History', 'Geography', 'Civics', 'Political Science'],
      filterTags: ['english-ss', 'associates'],
      qualification: 'B.Com (M.S. University), B.Ed. with Distinction (S.P. University)',
      experience: '16 Years School Teaching Experience Across Vadodara • Nationals in Hockey',
      shortIntro: 'Brings 16 years of school teaching mastery, experiential command over History & Geography, and sports-forged self-discipline.',
      bio: [
        'A Commerce Graduate from reputed M.S. University, catalysing conceptual clarity in Economics.',
        'Holds a B.Ed. Degree from S.P. University with Distinction, adding strong class command and expert communication skills.',
        '16 years of teaching experience in various schools across Vadodara builds deep academic know-how alongside friendliness and approachability.',
        'A strong command over facts and passion for visiting historical and natural places brings experiential depth to History and Geography.',
        'Keen observance of politics and experience as General Secretary in college enriches Civics and Political Science.',
        'A sports background with several Nationals in Hockey instills self-discipline and work ethics passed directly to students.'
      ]
    },
    {
      id: 'chintan-sir',
      roleType: 'associate',
      roleBadge: 'Senior Associate Faculty',
      name: 'Chintan Sir',
      shortName: 'Chintan Sir',
      photo: null,
      monogram: 'CS',
      subjects: ['Mathematics', 'Science (8th, 9th & 10th)'],
      filterTags: ['maths-science', 'associates'],
      qualification: 'AIR 350 in GATE • M.Tech. Dissertation at IIT Bombay',
      experience: 'Faculty at Concept School, BLS School, GATE Institute Vidyanagar & Unacademy',
      shortIntro: 'IIT Bombay M.Tech. researcher & GATE AIR-350 holder teaching Maths & Science through derivation, practical demos, and intuitive tricks.',
      bio: [
        'Teaches Mathematics and Science to 8th, 9th, and 10th Std. students.',
        'Secured 3rd rank in Reliance School and 2nd rank in 10th and 12th Std., followed by All India Rank (AIR) 350 in GATE and an M.Tech. dissertation at IIT Bombay.',
        'Has taught Maths and Science at Concept School and BLS School, served as faculty at GATE Institute in Vidyanagar, and conducted online GATE classes on Unacademy.',
        'In Mathematics, clears core concepts first, derives formulas logically, and shares smart memory techniques.',
        'In Science, teaches through practical approaches and real-world examples before formalizing theory for effortless understanding.'
      ]
    }
  ],

  rankers: [
    // 2010
    { name: 'Chirag Gyanani', school: 'Reliance', rank: '1st', year: '2010', category: 'top-ranker' },
    { name: 'Smeet Bhavsar', school: 'Tejas', rank: '1st', year: '2010', category: 'top-ranker' },
    { name: 'Kushagra Shrivastava', school: 'BHS', rank: '1st', year: '2010', category: 'top-ranker' },
    { name: 'Neha Gupte', school: 'St. Kabir', rank: '1st', year: '2010', category: 'top-ranker' },
    { name: 'Ayush Gupta', school: 'Utkarsh', rank: '1st', year: '2010', category: 'top-ranker' },
    { name: 'Panvi', school: "Mother's", rank: '1st', year: '2010', category: 'top-ranker' },
    // 2011
    { name: 'Pankti Bhatt', school: 'Tejas', rank: '1st', year: '2011', category: 'top-ranker' },
    { name: 'Yesha Rushi', school: 'Utkarsh', rank: '1st', year: '2011', category: 'top-ranker' },
    { name: 'Rajvi Shah', school: 'Bright', rank: '1st', year: '2011', category: 'top-ranker' },
    { name: 'Krunal Dave', school: 'St. Kabir', rank: '1st', year: '2011', category: 'top-ranker' },
    { name: 'Yash Gandhi', school: 'St. Kabir', rank: '2nd', year: '2011', category: 'top-ranker' },
    // 2012
    { name: 'Bhaumik Ichhapuria', school: "Mother's", rank: '1st', year: '2012', category: 'top-ranker' },
    { name: 'Dhwani Shah', school: 'BHS', rank: '1st', year: '2012', category: 'top-ranker' },
    { name: 'Jay Patel', school: 'BAPS', rank: '2nd', year: '2012', category: 'top-ranker' },
    { name: 'Vaishvi Shastri', school: 'D.R. Amin', rank: '2nd', year: '2012', category: 'top-ranker' },
    { name: 'Ekta Gavas', school: 'Bright', rank: '3rd', year: '2012', category: 'top-ranker' },
    { name: 'Dhara Thakkar', school: 'Shaishav', rank: '3rd', year: '2012', category: 'top-ranker' },
    // 2013
    { name: 'Krinal Patel', school: 'BHS', rank: '1st', year: '2013', category: 'top-ranker' },
    { name: 'Miraj Shah', school: 'GEB', rank: '1st', year: '2013', category: 'top-ranker' },
    { name: 'Maaeez Malik', school: 'Basil', rank: '1st', year: '2013', category: 'top-ranker' },
    { name: 'Mansi Shah', school: 'D.R. Amin', rank: '1st', year: '2013', category: 'top-ranker' },
    { name: 'Priyal', school: 'Sabari', rank: '2nd', year: '2013', category: 'top-ranker' },
    { name: 'Komal', school: 'Mira', rank: '3rd', year: '2013', category: 'top-ranker' },
    // 2014
    { name: 'Apurva', school: 'Reliance', rank: '1st', year: '2014', category: 'top-ranker' },
    { name: 'Palak', school: 'Vidya Kunj', rank: '2nd', year: '2014', category: 'top-ranker' },
    { name: 'Shivani Pandya', school: 'Tejas', rank: '2nd', year: '2014', category: 'top-ranker' },
    { name: 'Dhruvil', school: 'Vidya Vihar', rank: '3rd', year: '2014', category: 'top-ranker' },
    { name: 'Kaveri', school: 'Convent', rank: '3rd', year: '2014', category: 'top-ranker' },
    { name: 'Janvi', school: 'GREMS', rank: '3rd', year: '2014', category: 'top-ranker' },
    // 2015
    { name: 'Shivam Bhatt', school: 'Vidya Vihar', rank: '1st', year: '2015', category: 'top-ranker' },
    { name: 'Meet A Patel', school: 'BLS', rank: '1st', year: '2015', category: 'top-ranker' },
    { name: 'Rithik Zaveri', school: 'D.R. Amin', rank: '2nd', year: '2015', category: 'top-ranker' },
    { name: 'Janki Thakkar', school: 'Bright', rank: '2nd', year: '2015', category: 'top-ranker' },
    { name: 'Hitarth Shah', school: 'BHS', rank: '3rd', year: '2015', category: 'top-ranker' },
    { name: 'Niti Gandhi', school: 'Tejas', rank: '6th', year: '2015', category: 'top-ranker' },
    // 2016
    { name: 'Daksh Shah', school: 'BHS', rank: '1st', year: '2016', category: 'top-ranker' },
    { name: 'Dharmit Pryani', school: 'Sabari', rank: '1st', year: '2016', category: 'top-ranker' },
    { name: 'Keya Shah', school: 'St. Kabir', rank: '3rd', year: '2016', category: 'top-ranker' },
    { name: 'Vrushti Sanghvi', school: 'Rosary', rank: '6th', year: '2016', category: 'top-ranker' },
    { name: 'Mehreen Bhavnagri', school: 'Basil', rank: '7th', year: '2016', category: 'top-ranker' },
    { name: 'Pushti Parikh', school: 'D.R. Amin', rank: '8th', year: '2016', category: 'top-ranker' },
    // 2017
    { name: 'Vishesh Patel', school: 'BHS', rank: '1st', year: '2017', category: 'top-ranker' },
    { name: 'Prapti Doshi', school: 'Sabari', rank: '1st', year: '2017', category: 'top-ranker' },
    { name: 'Vishwa Shah', school: 'Tejas', rank: '3rd', year: '2017', category: 'top-ranker' },
    { name: 'Dhruv Shah', school: 'St. Kabir', rank: '3rd', year: '2017', category: 'top-ranker' },
    { name: 'Devesh Patel', school: 'D.R. Amin', rank: '3rd', year: '2017', category: 'top-ranker' },
    { name: 'Vishwa Patel', school: 'GPS', rank: '4th', year: '2017', category: 'top-ranker' },
    // 2018
    { name: 'Riddhi Shah', school: 'Sabari', rank: '1st', year: '2018', category: 'top-ranker' },
    { name: 'Shivani Pandey', school: 'Reliance', rank: '1st', year: '2018', category: 'top-ranker' },
    { name: 'Marmik Shah', school: 'BHS', rank: '2nd', year: '2018', category: 'top-ranker' },
    { name: 'Aneri Shah', school: "Mother's", rank: '2nd', year: '2018', category: 'top-ranker' },
    { name: 'Vishwa Shah', school: 'Bright', rank: '4th', year: '2018', category: 'top-ranker' },
    { name: 'Vishwa Desai', school: 'Tejas', rank: '4th', year: '2018', category: 'top-ranker' }
  ],

  gallery: [
    {
      id: 'gal-1',
      src: 'assets/images/slider4.jpg',
      category: 'classroom',
      categoryLabel: 'Classroom Activities',
      title: 'Interactive Classroom Session with Neel Sir',
      caption: 'Engaged students during an interactive Maths & Science session at Tattvam Knowledge Institute.'
    },
    {
      id: 'gal-2',
      src: 'assets/images/portfolio2.jpg',
      category: 'classroom',
      categoryLabel: 'Classroom Activities',
      title: 'Jasbir Sir Mentoring Students',
      caption: 'Jasbir Sir inspiring students through dialogue, character guidance, and interactive teaching.'
    },
    {
      id: 'gal-3',
      src: 'assets/images/portfolio3.jpg',
      category: 'educational',
      categoryLabel: 'Educational Activities',
      title: 'Concept Clarity at the Whiteboard',
      caption: 'Step-by-step grammar and concept breakdown on the classroom whiteboard with attentive learners.'
    },
    {
      id: 'gal-4',
      src: 'assets/images/portfolio5.jpg',
      category: 'classroom',
      categoryLabel: 'Classroom Activities',
      title: 'Joint Mentorship Session',
      caption: 'Neel Sir explaining mathematical derivations with Jasbir Sir observing and guiding the batch.'
    },
    {
      id: 'gal-5',
      src: 'assets/images/portfolio6.jpg',
      category: 'celebrations',
      categoryLabel: 'Celebrations',
      title: 'Students & Green Campus Spirit',
      caption: 'Smiling students outside the TKI Subhanpura office holding potted plants and Tattvam study booklets.'
    },
    {
      id: 'gal-6',
      src: 'assets/images/portfolio4.jpg',
      category: 'events',
      categoryLabel: 'Institute Events',
      title: 'Founders, Team & Students at TKI Office',
      caption: 'Jasbir Sir, Neel Sir, faculty colleagues, and students gathered outside the Tattvam Knowledge Institute office.'
    },
    {
      id: 'gal-7',
      src: 'assets/images/slider1.jpg',
      category: 'events',
      categoryLabel: 'Institute Events',
      title: 'Founders — Jasbir Sir & Neel Sir',
      caption: 'Co-founders Mr. Jasbir Singh Chauhan and Mr. Neel Ratna Srivastav, leading TKI since 2004.'
    },
    {
      id: 'gal-8',
      src: 'assets/images/results.jpeg',
      category: 'achievements',
      categoryLabel: 'Student Achievements',
      title: 'Official Roll of Honour (2010–2018 & Present)',
      caption: 'Published record of TKI school toppers across Vadodara and present Std. 9 & Std. 10 high scorers.'
    },
    {
      id: 'gal-9',
      src: 'assets/images/jasbir.jpg',
      category: 'educational',
      categoryLabel: 'Educational Activities',
      title: 'Mr. Jasbir Singh Chauhan',
      caption: 'Co-Founder & Senior Faculty for English and Social Studies at Tattvam Knowledge Institute.'
    },
    {
      id: 'gal-10',
      src: 'assets/images/portfolio1.jpg',
      category: 'educational',
      categoryLabel: 'Educational Activities',
      title: 'Mr. Neel Ratna Srivastav',
      caption: 'Co-Founder & Senior Faculty for Mathematics, Science, and 11th–12th Physics.'
    }
  ],

  testimonials: [
  {
    "quote": "Tattvam is not just a class; it is like a family where everyone loves to study with Jasbir Sir and Neel Sir. Along with studies, we also gain knowledge of the outside world.",
    "name": "Shlok Bhatt",
    "school": "Tejas",
    "color": "#F5ADAD"
  },
  {
    "quote": "Jasbir Sir is a very funny teacher and always gives real-life examples to help us understand. Neel Sir is a great mathematician; he can find a running car’s velocity and speed. If you want to make your future bright, definitely join Tattvam Knowledge.",
    "name": "Smit Mistry",
    "school": "V.V. R.F.",
    "color": "#F5C1AD"
  },
  {
    "quote": "Jasbir Sir behaves like a friend and teaches us life lessons. Neel Sir teaches in a very friendly way and helps us understand every part clearly. Both teachers are very strict while teaching.",
    "name": "Daksh Patel",
    "school": "St. Paul’s",
    "color": "#F5D4AD"
  },
  {
    "quote": "Jasbir Sir is the best one I have ever seen. His teaching is the best, and he is very supportive in studies. Neel Sir is the best in Maths and Science and teaches the best Maths tricks.",
    "name": "Dev K. Suthar",
    "school": "BHS",
    "color": "#F5E8AD"
  },
  {
    "quote": "Hello! I am Charmi Solanki, a TKI student, sharing my experience of studying at TKI. Jasbir Sir’s guidance boosted my confidence and taught us how to live life in the right way. Neel Sir always helped us and taught every topic. TKI’s frequent exams help students feel fearless during boards. Thank you, TKI!",
    "name": "Charmi Solanki",
    "school": "Reliance",
    "color": "#EEF5AD"
  },
  {
    "quote": "Tattvam is the best place for ‘study + fun’. It feels more like a home than a tuition class. Jasbir Sir teaches from textbooks and shares advice about important life concepts. Neel Sir teaches Maths and Science perfectly.",
    "name": "Dhyan Patel",
    "school": "BHS",
    "color": "#DBF5AD"
  },
  {
    "quote": "Jasbir Sir is the king of English and S.S.; Neel Sir is the king of Science and Maths; Ravi Sir is full of comedy. These three have made Tattvam number one!",
    "name": "Ritvi Bhavsar",
    "school": "Bright",
    "color": "#C7F5AD"
  },
  {
    "quote": "Tattvam is more than study and tuition for me. Jasbir Sir teaches textbook facts as well as moral values. Neel Sir is the best Maths and Science teacher because he makes sure every student’s doubts are cleared. Tattvam is the best tuition ever.",
    "name": "Darsh Patel",
    "school": "St. Kabir",
    "color": "#B4F5AD"
  },
  {
    "quote": "I have been studying at Tattvam Knowledge Institute for three years, and it is fun to study here. Jasbir Sir made Social Science and English easy for me, and I enjoy learning. Neel Sir is the best Science teacher I have ever seen; he makes concepts easy to understand.",
    "name": "Vacha Patel",
    "school": "Tejas",
    "color": "#ADF5BA"
  },
  {
    "quote": "Jasbir Sir teaches us like a friend, giving real-life examples. No other teacher can teach in such a funny and effective way. He is like a coconut: hard from the outside and soft from the inside.",
    "name": "Niraj Saindane",
    "school": "BHS",
    "color": "#ADF5CE"
  },
  {
    "quote": "Neel Sir’s way of teaching is the most unique and crazy I have experienced. He is our Maths magician and makes us confident in Maths.",
    "name": "Ayush Rana",
    "school": "Tejas",
    "color": "#ADF5E1"
  },
  {
    "quote": "Tattvam is not just a tuition class; it is our second home. It is not only fun learning Grammar, Science, English and Maths, but also learning life lessons and moral values, and bonding through picnics and Sports Day.",
    "name": "Shaurya Bhatt",
    "school": "Tejas",
    "color": "#ADF5F5"
  },
  {
    "quote": "The perfect example of a Guru is our Jasbir Sir. He made S.S. easy to learn, and his fun teaching style keeps learning enjoyable. Neel Sir’s Science and Maths teaching helps improve our marks. TKI’s repeated tests give us revision that helps us learn and remember for a long time.",
    "name": "Gracy Mekwan",
    "school": "Bright",
    "color": "#ADE1F5"
  },
  {
    "quote": "The atmosphere feels like home—a relaxed environment. Jasbir Sir is known for his grammar teaching method and spiritual knowledge. Neel Sir has great teaching skills in Science, Maths and Physics; he is an all-rounder.",
    "name": "Jainil Gurum",
    "school": "",
    "color": "#ADCEF5"
  },
  {
    "quote": "Jasbir Sir teaches us in a fun way. His stories entertain us and keep us active in class. Neel Sir teaches so calmly and clearly that we understand concepts instantly. He is the best. I have enjoyed my journey of studying at Tattvam.",
    "name": "Hiya Pandya",
    "school": "St. Kabir",
    "color": "#ADBAF5"
  },
  {
    "quote": "The best two years I had were as a student in TKI classes. I am thankful to both teachers for supporting me whenever I needed it. Jasbir Sir’s way of teaching touched my heart. Neel Sir’s way of motivating students is the best thing about him.",
    "name": "Shrusti Prajapati",
    "school": "Sabari",
    "color": "#B4ADF5"
  },
  {
    "quote": "I am TKI student Prapti, and it has been a great experience in this class. I learned many things. Jasbir Sir teaches S.S. and English very well, so we understand quickly. Neel Sir explains Maths and Science topics as many times as needed. We have had lots of fun and picnics. The teachers and staff are good.",
    "name": "Prapti Joshi",
    "school": "St. Kabir",
    "color": "#C7ADF5"
  },
  {
    "quote": "Neel Sir teaches Science and Maths with live examples and clears topics calmly. Jasbir Sir teaches English and S.S. in a funny way that helps us understand. Tattvam Knowledge is the best knowledge institute.",
    "name": "Vedanshi Bhavsar",
    "school": "BHS",
    "color": "#DBADF5"
  },
  {
    "quote": "Tattvam Knowledge Institute has given us unforgettable memories. The story sessions with Jasbir Sir and Neel Sir are unforgettable. Neel Sir taught topics so clearly and made them easier to understand. I once wondered what memories a tuition class could create; this one has a special place in my heart.",
    "name": "Naisargi Patel",
    "school": "St. Kabir",
    "color": "#EEADF5"
  },
  {
    "quote": "Jasbir Sir’s teaching style is unique. Practical knowledge and real-life examples make S.S. interesting. Neel Sir is friendly and calm, and explains everything simply and logically. Tattvam not only teaches us; it makes us real students.",
    "name": "Vishwa Patel",
    "school": "St. Kabir",
    "color": "#F5ADE8"
  },
  {
    "quote": "Tattvam Knowledge Institute is a place to remember. Both teachers have excellent teaching skills, build conceptual understanding with great real-life examples, and create a wonderful bond between teacher and student.",
    "name": "Varun Mishra",
    "school": "V.V.",
    "color": "#F5ADD4"
  },
  {
    "quote": "At Tattvam Knowledge Institution, both teachers teach very well and clear every doubt, helping us understand each concept easily. The duo of Neel Sir and Jasbir Sir makes every difficult concept easy.",
    "name": "Manya Shah",
    "school": "Bright",
    "color": "#F5ADC1"
  }
],

  faqs: [
    {
      q: 'Which classes and boards does Tattvam Knowledge Institute teach?',
      a: 'Tattvam Knowledge Institute offers focused academic coaching for Std. 8th, 9th, and 10th across both Gujarat Board (GSEB) and CBSE, covering Mathematics, Science, English, and Social Studies.'
    },
    {
      q: 'How does TKI approach both school toppers and students needing improvement?',
      a: 'As stated in our official results philosophy, we take pride not only in producing school toppers across Vadodara, but also in achieving dramatic improvement in the marks of students who previously scored low in Maths, Science, English, and Social Studies.'
    },
    {
      q: 'Where are Tattvam Knowledge Institute centers located in Vadodara?',
      a: 'TKI has four centers: Diwalipura (Devraj Complex), Samta / Subhanpura (H K Plaza), Panchvati Circle (Aura Square), and Priya Takies Cross Road (Akshar Pavilion).'
    },
    {
      q: 'How can students check Parakh examination results or register for admission?',
      a: 'Students can access the Parakh Result lookup on the Results or Examinations page using their Roll Number (format B-xxxx) and Date of Birth once connected to TKI’s live examination portal, or contact the Subhanpura office directly at +91 81560 04843 / +91 96381 00645.'
    }
  ]
};
