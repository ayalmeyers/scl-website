// Strategic Communication Lab — team roster, single source of truth.
// Rendered into both index.html's homepage teaser grid and
// who-we-are.html's full roster grid + bio dialogs by renderTeam()
// in main.js. Edit a person here once; both pages pick it up.
//
// Fields:
//   id    — used to build the dialog id "dlg-<id>" and deep links
//           (who-we-are.html#dlg-<id>), unchanged from the existing markup.
//   name, role, photo — unchanged from current site text/files.
//   photoWidth/photoHeight — the normalized photo's actual pixel
//           dimensions (see scripts/normalize-headshot.sh), set as
//           width/height attributes on the rendered <img> so the
//           browser reserves the right space before it loads and
//           nothing shifts. Re-run the script and update these two
//           numbers if a person's photo is ever replaced.
//   core  — true for the core team (Farhad, Jen, SJ, Ayal). Only core
//           members show in index.html's homepage teaser; everyone shows
//           on who-we-are.html.
//   bio   — array of bio paragraphs (HTML allowed for the rare <em>/&amp;),
//           shown only on who-we-are.html. Omit (or leave empty) for
//           roster members who appear in the grid but have no bio copy yet.
window.SCL_TEAM = [
  {
    id: "farhad",
    core: true,
    name: "Farhad Motiwalla",
    role: "Founder",
    photo: "farhad-motiwalla.jpg",
    photoWidth: 480,
    photoHeight: 600,
    bio: [
      "Farhad Motiwalla is a senior leadership, communication, and strategy specialist. He works with business leaders on the skills and strategies required to drive results. He specializes in helping C-suite executives and company board members lead, grow, and manage their organizations through complexities and times of change. He also works with leaders to clearly think through intended and unintended consequences, and to develop their authentic brand while leading in complex times.",
      "In addition, Farhad effectively coaches leaders in areas that involve persuasive communication skills for a variety of high-stakes situations, such as business development, negotiations, and ethical decision making. Clients value Farhad's insightful advice and his ability to execute dramatic change. Both clients and colleagues have expressed that Farhad challenges them to think beyond what is currently known to ascertain the right direction and strategies needed to achieve desired results: \"He gives you the clarity with which to help you better know, understand, and lead yourself.\"",
      "A graduate of Cornell University, Farhad speaks English, Hindi, Arabic, French, as well as some Italian. He has worked with companies ranging widely in size, market, and geography, from the Middle East to the Far East, Europe, South America, and North America.",
      "Farhad has served as a well-regarded coaching faculty member for Harvard University's Advanced Management Program within the Harvard Business School. He resides in the New York City metro area with his two children."
    ]
  },
  {
    id: "sarah-jane",
    core: true,
    name: "Sarah-Jane Campbell",
    role: "Communication Specialist",
    photo: "sarah-jane-campbell.jpg",
    photoWidth: 600,
    photoHeight: 600,
    bio: [
      "Sarah-Jane Campbell is a senior communications consultant and executive coach, recognized for helping leaders communicate with clarity, confidence, and authority. She brings a distinctive combination of strategic insight, facilitation expertise, and executive presence to her work, partnering with senior leaders to refine their leadership style, sharpen high-stakes messaging, elevate delivery, and build high-performing teams.",
      "With deep experience coaching executives through mission-critical moments, Sarah-Jane is especially skilled at preparing C-suite leaders for high-profile events such as investor days, board meetings, and crisis communications. Her clients value her calm, analytical approach and ability to distill complex ideas into clear, compelling narratives tailored for internal and external stakeholders.",
      "From investor presentations and keynote speeches to high-stakes pitches, negotiations, and media appearances, Sarah-Jane equips leaders to deliver with authenticity, presence, and measurable impact — coaching that is tailored, strategic, and results-driven.",
      "Prior to her work in executive communications, Sarah-Jane was a civil litigator and partner at George Brown Professional Corporation. She holds a Bachelor of Arts in Political Science from Queen's University and is a member of the Law Society of Ontario. She lives in the Greater Toronto Area, Canada."
    ]
  },
  {
    id: "jennifer",
    core: true,
    name: "Jennifer Tarsitano",
    role: "Senior Communications Consultant",
    photo: "jennifer-tarsitano.jpg",
    photoWidth: 1024,
    photoHeight: 1027,
    bio: [
      "Jennifer Tarsitano is a seasoned business advisor and senior communications consultant. She has extensive experience helping business leaders be more strategic and thoughtful in their approach, allowing them to communicate more effectively and deliver meaningful results in fast-paced, high-pressure environments.",
      "Jennifer thrives in fast-paced environments and is recognized by clients for her practical approach and her ability to quickly understand client objectives, anticipate challenges, and identify solutions that balance competing priorities. Her combination of business acumen, communications approach, and client-centric thinking enables leaders to respond effectively to evolving opportunities and challenges.",
      "Having worked with leaders across the globe, Jennifer brings deep cross-industry experience helping professionals navigate high-stakes communication situations — from media training and skill development to strategic counsel and pitch consulting. Her clients span financial services, education, insurance, retail, telecommunications, healthcare, advertising, and the nonprofit sector.",
      "Prior to joining SCL, Jennifer served as Vice President of Customer Experience at VEIL Global Technologies, and was Vice President of Marketing for Digitas, one of the world's leading digital marketing and media agencies. Jennifer holds a Bachelor's in Communication Studies from the University of Rhode Island. A Rhode Island native, she resides there with her children."
    ]
  },
  {
    // TODO: real headshot and title (placeholders until supplied).
    id: "ayal",
    core: true,
    name: "Ayal Meyers",
    role: "Title TBD",
    photo: "ayal-meyers.jpg",
    photoWidth: 800,
    photoHeight: 800
  },
  {
    id: "jeff",
    name: "Jeff Penney",
    role: "Consultant",
    photo: "JeffPenny.jpg",
    photoWidth: 880,
    photoHeight: 1100,
    bio: [
      "Jeff Penney is an experienced management consultant and executive coach. Jeff specializes in advising C-suite executives on critical leadership, communication, and business issues. His practical insights help clients navigate complex corporate dynamics, develop strategy, and lead teams through successful execution.",
      "Through his 35-year career, Jeff has led global organizations and managed teams in investment banking and capital markets at Merrill Lynch, Morgan Stanley, and Credit Suisse — augmented by his recent roles as Chief Strategy Officer for Two Sigma Investments, Global Head of Strategy for the Corporate and Investment Bank of JP Morgan, and Senior Advisor to McKinsey &amp; Company. An engineer by training, his familiarity with the latest innovations makes him a unique partner and wise counsel.",
      "As an advisor, Jeff has served banks, broker-dealers, data and information companies, private equity firms, regulators, and exchange groups on issues such as business portfolio and resource optimization, organization, governance, and acquisitions. He is well-versed in strategy, risk management, operations, technology, client management, and product marketing.",
      "Jeff is a graduate of Princeton University, where he serves on the Advisory Council for the Department of Operations Research and Financial Engineering, and is co-founder of Wealth Technologies Inc., acquired by Money Lion, Inc. in 2020. A drummer, ice hockey fan and home cook, Jeff resides with his wife in New York City's West Village."
    ]
  },
  {
    id: "jim",
    name: "Jim Zarvos",
    role: "Leadership Counsel",
    photo: "JimZarvos.jpg",
    photoWidth: 576,
    photoHeight: 864,
    bio: [
      "Jim Zarvos is a senior consultant specializing in executive coaching and shaping high performance teams. Jim has an extensive background in dramatically improving people's ability to lead effectively, communicate, coach, and produce unprecedented results.",
      "Jim has a keen ability to understand complex business issues, interpersonal dynamics, and underlying drivers in decision making — guiding leaders to be more impactful in their management of these issues and decisions. Jim uses a rigorous approach to help leaders challenge their own current thinking and biases to create exceptional results.",
      "His work has evoked personal and organizational breakthroughs with both established and emerging companies such as AlixPartners, Citigroup, Ubisoft, JP Morgan Chase &amp; Co, Careerbuilder.com, American Express, Eli Lilly, and Southwest Airlines. He is currently involved in consulting and training projects across North America, Europe, and Asia.",
      "Jim is featured in the movie <em>The Absolute Answer to Everything</em> and has written <em>The Absolutes of Leadership</em>. When he isn't writing or facilitating, he enjoys spending time with his four children and his wife, Nora."
    ]
  },
  {
    id: "neil",
    name: "Neil Johnson",
    role: "Consultant",
    photo: "NeilJohnson.jpg",
    photoWidth: 1080,
    photoHeight: 864,
    bio: [
      "Neil Johnson, CFA, brings over 40 years of business experience to SCL from some of the most prestigious asset management firms. He is uniquely qualified to provide pitch consulting, executive coaching, and leadership counsel given his real-life experience as an institutional asset management sales producer, leader, and executive.",
      "Neil is widely recognized for his discipline, rigor, and persistence — the hallmarks of winning complex and challenging opportunities.",
      "Neil has worked with closely knit teams at small and large firms: SEI, Hamilton &amp; Co., Neuberger Berman, AIG, Credit Suisse, Sustainable Asset Management (a Robeco company), and BNP Paribas. His investment strategy experience spans traditional equity and fixed income, hedge funds, private equity and debt, quantitative, real estate, infrastructure, commodities, currencies, and sustainability/ESG/impact/clean tech investing, including extensive knowledge of ESG factors and integration."
    ]
  },
  {
    id: "megan",
    name: "Megan Broker",
    role: "Consultant",
    photo: "MeganBroker.jpg",
    photoWidth: 380,
    photoHeight: 475,
    bio: [
      "Megan Broker is a seasoned management consultant, executive coach, and organizational facilitator. She expands the potential for high performing individuals and teams by leveraging her experiences in leadership, executive development program design, and delivery expertise. Megan has a keen ability to actively listen, align to organizational goals, consider diverse perspectives, and establish a framework for sustainable outcomes. Her vision is to build the next generation of transformational, inclusive thought leaders.",
      "Throughout Megan’s career, she has observed firsthand the hardships of conflicting leadership approaches, as well as the rewards of clarity and collaboration in strategic direction setting. As a former senior Director at an industry-leading global consulting firm, Megan has the practical skills, insights, and exposure to world-class leaders and industry leading businesses. This enables her to be highly valuable in guiding seasoned executives to navigate sensitive environments and issues, while delivering critical results.",
      "After serving hundreds of individuals throughout the decades, Megan has learned the value of being assertive and compassionate in her approach to coaching, consulting, and facilitating. This versatility is the hallmark of her success, as she supports leaders and organizations in transforming their communications and culture to reach their next level of success.",
      "Megan earned her bachelor's in psychology from Colorado College, and Leadership Coaching Certificate from Georgetown University. She also has multiple certificates in Leadership Development and Facilitation from the Center for Creative Leadership, and is certified in “Diversity, Equity & Inclusion in the Workplace” from the University of South Florida. She is a credentialed member of the International Coaching Federation (ICF), and is qualified to administer most industry assessments.",
      "A fan of the outdoors and quick with a laugh, Megan lives with her husband and their pandemic puppy, Oki, in their empty nest in Colorado Springs."
    ]
  },
  {
    id: "stephanie",
    name: "Stephanie Dua",
    role: "Consultant",
    photo: "stephanie-dua.jpg",
    photoWidth: 800,
    photoHeight: 800,
    bio: [
      "Stephanie advises CEOs, Boards, and executive clients on ways to get strong results and develop followership. She specializes in coaching business executives to lead, grow, and manage their companies through times of growth, uncertainty, and change. She advises on leadership development, CEO transitions, communications, team performance, and high-stakes decision making.",
      "With over 25 years of professional experience, Stephanie has worked with leaders in companies ranging widely in size, market, and geography, including financial services, PE-owned companies, industrials, healthcare and life sciences, and technology companies. She has held executive roles as a leadership advisor, CEO, entrepreneur, and board member.",
      "She co-founded and served as CEO, President &amp; COO of BEGiN, a leading global early learning brand, and was CEO of the NYC Fund for Public Schools (FPS) under Mike Bloomberg. At BEGiN, she grew revenues from $0 to over $75M, expanded the team to over 250 employees, acquired four companies, and secured $200M in capital. At FPS, she raised $175M for NYC education reforms and developed a playbook now emulated in cities like Los Angeles and Chicago. She was also a consultant at McKinsey &amp; Company in the financial services practice.",
      "Stephanie is skilled in creating strong cultures, building high-performing teams, effective board governance, and delivering stakeholder value. Under her leadership, BEGiN was ranked among the Best Places to Work.",
      "Stephanie was a Kennedy Fellow at the Harvard Kennedy School of Government where she earned an MPP. She holds a BS in geophysics from UCLA\u2019s Earth, Planetary, and Space Science. She is a featured speaker and writer, including guest speaker on Morning Joe, Yahoo Finance, Bloomberg International, and Aspen Ideas. She is featured in the New York Times, Forbes, Financial Times and honored in Crain\u2019s 40 under 40. She is a member of YPO and a trustee of several boards."
    ]
  },
  {
    id: "hunter",
    name: "Hunter Torres",
    role: "Consultant",
    photo: "HunterTorres.jpg",
    photoWidth: 1096,
    photoHeight: 954,
    bio: [
      "Hunter Torres is a business communication strategist, executive coach, and leadership development expert who has spent more than two decades helping senior leaders excel. She brings deep experience and rigor to helping corporate and nonprofit executives communicate with confidence, clarity, and influence; build a strong personal brand; lead transformational change; win more business; and develop emerging talent.",
      "Hunter provides communication strategy and hands-on counsel for some of the highest-stakes situations leaders face: high-value pitches and road shows, major organizational addresses, complex change initiatives, critical negotiations, and career transitions. Her clients span financial services, professional services, biotech, fintech, healthcare, human services, and beyond.",
      "Hunter attended Northwestern University\u2019s Master of Science in Communication program and studied nonprofit management through Northwestern\u2019s Kellogg School and The Allstate Foundation. She is a published author of creative nonfiction and a committed civic leader. Her past roles include service on the auxiliary board of Northwestern Memorial Hospital in Chicago and the board of the International Institute of St. Louis, and as co-chair of the Episcopal Diocese of Michigan\u2019s Commission on Ministry. She now leads a community partnership initiative for the Diocese and is a member of Leadership Oakland Class XXXVII. Hunter lives in Metro Detroit."
    ]
  },
  {
    id: "toni",
    name: "Toni Cortese",
    role: "Consultant",
    photo: "ToniCortese.jpg",
    photoWidth: 358,
    photoHeight: 396,
    bio: [
      "Toni Cortese is a seasoned senior leadership and communications consultant who is passionate about developing leaders and teams to achieve their professional goals. She guides leaders to greater success by increasing employee engagement, improving processes and culture, as well as impacting the bottom line.",
      "Prior to becoming a coach, Toni led global technology teams during her 25-year tenure in investment banking. During this time, Toni co-founded and led a highly successful employee engagement program that delivered a novel approach to driving tangible firm-wide cultural change. She also ran a training company whose clients included a number of Fortune 500 companies. These experiences provide her with a keen ability to provide practical solutions in navigating complex issues and interpersonal dynamics.",
      "Toni is well regarded for her work in diversity and employee engagement. She received a number of awards including Woman of the Year Award and the honor of ringing the opening and closing bells at the NYSE and NASDAQ. Toni has also partnered with the YWCA for over 17 years and was inducted into the YWCA\u2019s Academy of Women Leaders for coaching, training, and mentoring battered women of all ages.",
      "She also holds several certifications, including: Hogan Leadership Assessment, Certified Professional Co-Active Coach (CPCC), Professional Certified Coach (PCC) by the International Coach Federation (ICF), and The Leadership Circle. Toni resides in the NYC-metro area with her family."
    ]
  }
];
