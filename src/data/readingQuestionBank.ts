import type { ReadingPassage, ReadingQuestion } from './types';

// Reading Passages
export const READING_PASSAGES: ReadingPassage[] = [
    // Passage 1: Technology & Social Media (4 questions)
    {
        id: 'P1',
        title: 'The Impact of Social Media on Modern Communication',
        content: [
            'Social media platforms have fundamentally transformed how people communicate in the 21st century. What began as simple networking sites has evolved into complex ecosystems that influence everything from personal relationships to political movements. Platforms like Facebook, Twitter, and Instagram have created new forms of social interaction that transcend geographical boundaries, allowing people to maintain connections across vast distances.',
            'However, this digital revolution has not come without consequences. Critics argue that social media has led to a decline in face-to-face communication skills and has contributed to increased feelings of isolation and depression, particularly among younger users. The constant comparison with others\' curated online personas can lead to decreased self-esteem and anxiety. Additionally, the spread of misinformation and fake news through these platforms has become a significant concern for society.',
            'Despite these challenges, social media continues to offer unprecedented opportunities for community building, social activism, and global awareness. Movements such as #MeToo and Black Lives Matter have demonstrated the power of social media to mobilize people around important social issues. Furthermore, these platforms have democratized content creation, allowing individuals to share their voices and perspectives with a global audience without traditional gatekeepers.'
        ]
    },

    // Passage 2: Environmental Science (4 questions)
    {
        id: 'P2',
        title: 'The Great Pacific Garbage Patch',
        content: [
            'The Great Pacific Garbage Patch is a massive accumulation of ocean debris located in the North Pacific Ocean. Contrary to popular belief, it is not a solid island of trash but rather a diffuse area where plastic particles are more concentrated than in surrounding waters. The patch is estimated to cover an area approximately twice the size of Texas, though its exact dimensions are difficult to measure due to its constantly shifting nature.',
            'The formation of this garbage patch is primarily due to ocean currents known as gyres, which create circular patterns that trap floating debris. Approximately 80% of the plastic in the patch originates from land-based sources, including litter from coastal cities and waste from rivers. The remaining 20% comes from marine sources such as fishing nets and shipping containers. Once in the ocean, these plastics break down into smaller pieces called microplastics, which can remain in the marine environment for hundreds of years.',
            'The environmental impact of the Great Pacific Garbage Patch is severe and far-reaching. Marine animals often mistake plastic debris for food, leading to ingestion that can cause starvation, poisoning, and death. Microplastics have been found in the digestive systems of fish and other sea creatures, potentially entering the human food chain. Scientists and environmental organizations have proposed various cleanup strategies, including deploying specialized vessels to collect debris and implementing policies to reduce plastic consumption at the source.'
        ]
    },

    // Passage 3: History & Archaeology (3 questions)
    {
        id: 'P3',
        title: 'The Discovery of the Rosetta Stone',
        content: [
            'In 1799, during Napoleon\'s Egyptian campaign, French soldiers discovered one of the most important archaeological artifacts in history: the Rosetta Stone. Found in the town of Rosetta (modern-day Rashid) in the Nile Delta, this granodiorite stele contained a decree issued in 196 BCE during the Ptolemaic dynasty. What made this discovery revolutionary was that the same text was inscribed in three different scripts: Ancient Egyptian hieroglyphics, Demotic script, and Ancient Greek.',
            'The significance of the Rosetta Stone lay in its potential to unlock the mysteries of Egyptian hieroglyphics, which had been undecipherable for centuries. Since scholars could read Ancient Greek, they had a key to understanding the other two scripts. The decipherment process was a competitive race between several scholars, most notably Thomas Young and Jean-François Champollion. It was Champollion who ultimately succeeded in 1822, demonstrating that hieroglyphics were not merely symbolic but represented sounds and had phonetic elements.',
            'This breakthrough opened an entirely new field of study and allowed historians to access thousands of years of Egyptian history, literature, and culture that had been locked away. The Rosetta Stone remains one of the most visited objects in the British Museum, where it has been displayed since 1802, though Egypt has repeatedly requested its return.'
        ]
    },

    // Passage 4: Psychology (4 questions)
    {
        id: 'P4',
        title: 'The Power of Habit Formation',
        content: [
            'Habits are powerful forces in our lives, influencing approximately 40% of our daily behaviors according to research by Duke University. These automatic behaviors are formed through a neurological loop consisting of three components: a cue, a routine, and a reward. Understanding this habit loop is crucial for both forming beneficial habits and breaking detrimental ones.',
            'The formation of habits occurs in a part of the brain called the basal ganglia, which plays a key role in pattern recognition and routine development. When we repeat a behavior in response to a specific cue and receive a reward, our brain begins to anticipate that reward, creating a craving that drives the behavior. Over time, this process becomes so automatic that we perform the behavior without conscious thought. This is why habits can be difficult to change – they become deeply embedded neural pathways.',
            'Charles Duhigg, author of "The Power of Habit," suggests that the key to changing habits is not to resist cravings but to redirect them. By keeping the same cue and reward but changing the routine, individuals can reshape their behaviors more effectively. For example, if someone has a habit of eating unhealthy snacks when stressed (cue: stress, routine: eating snacks, reward: comfort), they might replace the routine by taking a short walk instead, which can provide a similar sense of relief and comfort. This approach has been successfully applied in various contexts, from personal development to organizational change.'
        ]
    },

    // Passage 5: Astronomy (3 questions)
    {
        id: 'P5',
        title: 'The Search for Exoplanets',
        content: [
            'The discovery of planets outside our solar system, known as exoplanets, has revolutionized our understanding of the universe. Before 1992, when the first confirmed exoplanets were discovered, scientists could only theorize about the existence of planets orbiting other stars. Today, over 5,000 exoplanets have been confirmed, with thousands more candidates awaiting verification.',
            'Several methods are used to detect these distant worlds. The transit method, which accounts for the majority of discoveries, involves observing the slight dimming of a star\'s light as a planet passes in front of it. The radial velocity method detects the wobble in a star\'s motion caused by the gravitational pull of orbiting planets. More recently, direct imaging has allowed astronomers to capture actual pictures of exoplanets, though this remains challenging due to the overwhelming brightness of their host stars.',
            'The search for exoplanets is driven by one of humanity\'s most profound questions: Are we alone in the universe? Scientists are particularly interested in finding Earth-like planets in the "habitable zone" – the region around a star where conditions might be suitable for liquid water and potentially life. The James Webb Space Telescope, launched in 2021, represents a major advancement in this quest, with the capability to analyze the atmospheric composition of exoplanets and search for biosignatures that might indicate the presence of life.'
        ]
    },

    // Passage 6: Economics (4 questions)
    {
        id: 'P6',
        title: 'The Gig Economy Revolution',
        content: [
            'The gig economy, characterized by short-term contracts and freelance work rather than permanent employment, has experienced explosive growth in recent years. Enabled by digital platforms like Uber, Airbnb, and TaskRabbit, this economic model has fundamentally altered traditional employment relationships. Estimates suggest that by 2027, more than 50% of the U.S. workforce will participate in gig work in some capacity.',
            'Proponents of the gig economy highlight its flexibility and accessibility. Workers can choose their own hours, work for multiple platforms simultaneously, and enter the workforce with minimal barriers. For companies, the gig model reduces overhead costs associated with full-time employees, such as benefits, office space, and equipment. Consumers benefit from increased competition and often lower prices for services.',
            'However, critics point to significant drawbacks, including lack of employment protections, inconsistent income, and absence of benefits like health insurance and retirement plans. Gig workers are typically classified as independent contractors rather than employees, which excludes them from many labor protections. This classification has sparked legal battles worldwide, with some jurisdictions implementing new regulations to provide gig workers with greater protections. The debate continues about whether the gig economy represents a liberating evolution of work or a regression to precarious employment conditions.',
            'The long-term implications of the gig economy extend beyond individual workers to affect entire economic systems, social safety nets, and community structures. As this model continues to evolve, policymakers face the challenge of balancing innovation and flexibility with worker protections and economic stability.'
        ]
    },

    // Passage 7: Biology (3 questions)
    {
        id: 'P7',
        title: 'CRISPR: Revolutionizing Genetic Engineering',
        content: [
            'CRISPR-Cas9, often simply called CRISPR, is a revolutionary gene-editing technology that allows scientists to precisely modify DNA sequences and alter gene function. Discovered by studying the immune systems of bacteria, CRISPR has rapidly become the most important tool in genetic engineering. The technology works like molecular scissors, cutting DNA at specific locations and allowing researchers to remove, add, or replace genetic material with unprecedented precision and efficiency.',
            'The potential applications of CRISPR are vast and transformative. In medicine, it offers hope for treating genetic diseases such as sickle cell anemia, cystic fibrosis, and certain forms of cancer. Agricultural scientists are using CRISPR to develop crops that are more nutritious, drought-resistant, and resilient to pests. The technology has even been proposed for conservation efforts, potentially helping to save endangered species or eliminate invasive ones.',
            'Despite its promise, CRISPR raises significant ethical concerns. The technology\'s ability to edit human embryos has sparked intense debate about designer babies and the long-term consequences of altering the human germline. Questions about equity of access, unintended consequences, and the moral boundaries of genetic modification remain hotly contested. International scientific communities continue to grapple with establishing appropriate guidelines and regulations for this powerful technology.'
        ]
    },

    // Passage 8: Art History (4 questions)
    {
        id: 'P8',
        title: 'The Renaissance: A Cultural Rebirth',
        content: [
            'The Renaissance, meaning "rebirth" in French, was a cultural movement that began in Italy in the 14th century and spread throughout Europe over the next two centuries. This period marked a renewed interest in the classical art, literature, and philosophy of ancient Greece and Rome. The movement represented not just an artistic revolution but a fundamental shift in how people viewed themselves and the world around them, emphasizing humanism, individualism, and secular thought alongside religious themes.',
            'Florence, Italy, served as the epicenter of the early Renaissance, thanks in large part to the patronage of wealthy families like the Medici. These patrons commissioned works from artists such as Leonardo da Vinci, Michelangelo, and Raphael, who pushed the boundaries of artistic technique. They developed linear perspective, creating the illusion of three-dimensional space on flat surfaces. They studied human anatomy to depict the human form with unprecedented realism and employed techniques like chiaroscuro (the use of light and shadow) to add depth and drama to their works.',
            'The Renaissance also witnessed significant advances in science and intellectual thought. Figures like Galileo Galilei challenged traditional astronomical views, while Nicolaus Copernicus proposed the heliocentric model of the solar system. The invention of the printing press by Johannes Gutenberg around 1440 accelerated the spread of Renaissance ideas, making books more accessible and facilitating the exchange of knowledge across Europe.',
            'The legacy of the Renaissance extends far beyond art and architecture. It laid the groundwork for the Scientific Revolution, promoted the value of critical thinking and empirical observation, and established many principles that continue to influence Western culture and education today. The period\'s emphasis on human potential and achievement remains a defining characteristic of modern Western civilization.'
        ]
    },

    // Passage 9: Education (3 questions)
    {
        id: 'P9',
        title: 'Online Learning and the Future of Education',
        content: [
            'The COVID-19 pandemic accelerated a transformation in education that had been slowly developing for years: the widespread adoption of online learning. What began as an emergency measure quickly revealed both the potential and the limitations of digital education. Universities, schools, and training programs worldwide were forced to rapidly develop online curricula, leading to innovations in educational technology and pedagogical approaches.',
            'Online learning offers several distinct advantages. It provides unprecedented access to education for people who face geographical, physical, or time constraints that would otherwise prevent them from attending traditional classes. Students can learn at their own pace, review difficult material multiple times, and access resources from leading institutions regardless of their location. Additionally, online platforms can collect detailed data on student performance, enabling personalized learning experiences and early intervention when students struggle.',
            'However, significant challenges remain. The lack of face-to-face interaction can reduce engagement and make it difficult to build the social connections that are an important part of the educational experience. Not all students have equal access to the technology and internet connectivity required for online learning, potentially exacerbating educational inequalities. Furthermore, online formats may not be equally effective for all subjects – hands-on disciplines like laboratory sciences, performing arts, and clinical training often require in-person instruction. As education continues to evolve, many institutions are exploring hybrid models that combine the best elements of online and traditional classroom learning.'
        ]
    },

    // Passage 10: Anthropology (4 questions)
    {
        id: 'P10',
        title: 'The Neolithic Revolution',
        content: [
            'The Neolithic Revolution, which occurred approximately 12,000 years ago, represents one of the most significant transitions in human history. This period marked the shift from nomadic hunter-gatherer societies to settled agricultural communities. The term was coined by archaeologist V. Gordon Childe in the 1920s to describe this fundamental transformation in human subsistence strategies.',
            'The revolution began independently in several regions around the world, including the Fertile Crescent in the Middle East, the Yangtze and Yellow River valleys in China, and Mesoamerica. In these areas, humans began to domesticate plants and animals, developing agriculture and animal husbandry. Key domesticated crops included wheat and barley in the Middle East, rice in Asia, and maize in the Americas. This transition allowed for more reliable food sources and the ability to generate food surpluses.',
            'The consequences of the Neolithic Revolution were far-reaching and complex. Permanent settlements grew into villages, towns, and eventually cities. Population densities increased dramatically as agriculture could support more people per square mile than hunting and gathering. Social hierarchies became more pronounced, with the emergence of specialized occupations such as craftsmen, traders, and religious leaders. Property ownership and inheritance became important concepts, fundamentally changing social relationships.',
            'However, the shift to agriculture also brought challenges. Archaeological evidence suggests that early agricultural populations often experienced poorer health than their hunter-gatherer ancestors, with increased instances of malnutrition, diseases, and dental problems due to less diverse diets. Additionally, the concentration of population in settlements facilitated the spread of infectious diseases. Despite these drawbacks, the Neolithic Revolution set humanity on an irreversible path toward civilization as we know it today.'
        ]
    },

    // Passage 11: Climate Science (4 questions)
    {
        id: 'P11',
        title: 'Understanding El Niño and La Niña',
        content: [
            'El Niño and La Niña are complex weather patterns that result from variations in ocean temperatures in the Equatorial Pacific. Together, they form what is known as the El Niño-Southern Oscillation (ENSO), one of the most important climate phenomena affecting global weather patterns. These events occur irregularly, typically every two to seven years, and can last from nine months to two years.',
            'During an El Niño event, sea surface temperatures in the central and eastern Equatorial Pacific become warmer than average. This warming disrupts normal atmospheric circulation patterns, affecting weather worldwide. The western Pacific and Indonesia often experience drought conditions, while the western coast of South America typically receives increased rainfall. El Niño events are also associated with warmer winters in Canada and the northern United States, and can suppress Atlantic hurricane activity while increasing Pacific hurricane activity.',
            'La Niña represents the opposite phase, characterized by cooler-than-average sea surface temperatures in the Equatorial Pacific. La Niña tends to bring wetter conditions to Indonesia and Australia while causing drought in the southern United States and South America. It is often associated with more active Atlantic hurricane seasons and colder winters in the northern United States and Canada.',
            'Understanding and predicting ENSO events has significant implications for agriculture, water resource management, disaster preparedness, and economic planning. Scientists use sophisticated computer models and ocean monitoring systems to forecast these events months in advance. However, climate change is adding complexity to these predictions, as warming global temperatures may be affecting the frequency and intensity of ENSO events, though the exact relationship remains an active area of research.'
        ]
    },

    // Passage 12: Technology (3 questions)
    {
        id: 'P12',
        title: 'Artificial Intelligence and Machine Learning',
        content: [
            'Artificial Intelligence (AI) and machine learning have transitioned from science fiction concepts to everyday reality, fundamentally transforming numerous industries and aspects of daily life. Machine learning, a subset of AI, enables computers to learn from data and improve their performance without being explicitly programmed for each task. This capability has led to breakthroughs in fields ranging from healthcare diagnostics to autonomous vehicles.',
            'The power of modern machine learning lies in neural networks, particularly deep learning systems that can process vast amounts of data to identify complex patterns. These systems have achieved remarkable results in tasks such as image recognition, natural language processing, and game playing. For instance, AI systems can now detect certain diseases in medical images with accuracy rivaling or exceeding human experts, translate between languages in real-time, and compose music or generate artwork.',
            'However, the rapid advancement of AI technology has raised important concerns. Issues of bias in AI systems, privacy implications of data collection, and the potential displacement of human workers are subjects of intense debate. The "black box" nature of some AI systems – where even their creators cannot fully explain how they arrive at specific decisions – poses challenges for accountability and trust. As AI continues to evolve, society faces critical questions about regulation, ethics, and the role of human judgment in an increasingly automated world.'
        ]
    },

    // Passage 13: Urban Planning (4 questions)
    {
        id: 'P13',
        title: 'The Rise of Smart Cities',
        content: [
            'Smart cities represent an ambitious vision for urban development that leverages technology, data, and connectivity to improve the quality of life for residents while promoting sustainability. These cities utilize Internet of Things (IoT) sensors, data analytics, and integrated systems to optimize everything from traffic flow to energy consumption. Cities like Singapore, Barcelona, and Copenhagen have emerged as leaders in implementing smart city technologies.',
            'The infrastructure of a smart city includes intelligent transportation systems that reduce congestion through real-time traffic monitoring and adaptive signal control. Smart grids manage electricity distribution more efficiently, integrating renewable energy sources and reducing waste. Sensor networks monitor air quality, water usage, and waste management, enabling city administrators to respond quickly to problems and plan more effectively for the future. Mobile applications provide citizens with real-time information about public transportation, parking availability, and city services.',
            'Despite their promise, smart cities face significant challenges. The initial investment required for smart infrastructure is substantial, potentially limiting implementation to wealthy cities and creating a digital divide. Privacy concerns arise from the extensive data collection necessary for these systems to function. Who has access to this data, how it is used, and how it is protected are critical questions that cities must address. Additionally, there is a risk that focusing on technological solutions might overshadow fundamental urban challenges such as affordable housing, social inequality, and community engagement.',
            'The concept of smart cities continues to evolve, with increasing emphasis on citizen participation and inclusive design. Rather than viewing technology as an end in itself, many urban planners now advocate for a human-centered approach to smart city development, ensuring that technological innovations serve the broader goals of livability, sustainability, and social equity.'
        ]
    },

    // Passage 14: Medicine (4 questions)
    {
        id: 'P14',
        title: 'The History and Impact of Vaccines',
        content: [
            'Vaccination represents one of the greatest achievements in medical history, saving millions of lives annually. The concept originated in 1796 when Edward Jenner successfully demonstrated that inoculation with cowpox could protect against smallpox. This revolutionary discovery led to the eventual eradication of smallpox in 1980, the only human disease to be completely eliminated through vaccination.',
            'Modern vaccines work by training the immune system to recognize and fight specific pathogens without causing the disease itself. They contain weakened or inactivated forms of viruses or bacteria, or pieces of these pathogens that trigger an immune response. This allows the body to build immunity and respond rapidly if exposed to the actual disease in the future. Common childhood vaccines have dramatically reduced or eliminated diseases such as polio, measles, mumps, and rubella in many parts of the world.',
            'Despite overwhelming scientific evidence of their safety and effectiveness, vaccines continue to face opposition from some groups. The modern anti-vaccine movement has led to outbreaks of preventable diseases in communities with low vaccination rates. Public health officials stress that widespread vaccination creates \"herd immunity,\" protecting vulnerable individuals who cannot be vaccinated due to medical conditions. Ongoing research continues to develop new vaccines for diseases including malaria, HIV, and various forms of cancer.'
        ]
    },

    // Passage 15: Literature (3 questions)
    {
        id: 'P15',
        title: 'The Evolution of the Novel',
        content: [
            'The novel, as we recognize it today, is a relatively recent literary form that emerged in the 18th century. While narrative fiction has existed since ancient times, the long-form prose narrative focusing on individual characters and psychological development distinguishes the modern novel from earlier forms. Daniel Defoe\'s \"Robinson Crusoe\" (1719) and Samuel Richardson\'s \"Pamela\" (1740) are often cited as early examples of the English novel.',
            'The 19th century witnessed an explosion of novel writing across Europe and America. Writers like Charles Dickens, Jane Austen, and Leo Tolstoy created works that explored social issues, class structures, and human relationships with unprecedented depth. The Victorian era particularly embraced the novel as a form of entertainment and social commentary, with serialized novels published in magazines reaching wide audiences. This period established many conventions of the novel that persist today: complex character development, detailed settings, and intricate plots.',
            'The 20th century brought revolutionary changes to the novel form. Modernist writers like James Joyce and Virginia Woolf experimented with stream-of-consciousness narration and fragmented structures. Postmodern authors further challenged traditional narrative conventions, incorporating metafiction and unreliable narrators. Today, the novel continues to evolve, embracing diverse voices and perspectives from around the world while adapting to digital formats and changing reading habits.'
        ]
    },

    // Passage 16: Marine Biology (4 questions)
    {
        id: 'P16',
        title: 'Coral Reef Ecosystems Under Threat',
        content: [
            'Coral reefs, often called the \"rainforests of the sea,\" are among Earth\'s most diverse and productive ecosystems. These underwater structures are built by tiny organisms called coral polyps over thousands of years. Despite covering less than 1% of the ocean floor, coral reefs support approximately 25% of all marine species. They provide critical habitat for fish, protect coastlines from erosion, and contribute billions of dollars to global economies through tourism and fisheries.',
            'However, coral reefs face unprecedented threats in the 21st century. Rising ocean temperatures cause coral bleaching, a phenomenon where stressed corals expel the symbiotic algae that give them color and nutrition. When bleaching is severe or prolonged, corals die. The Great Barrier Reef in Australia has experienced multiple mass bleaching events in recent years. Ocean acidification, caused by increased carbon dioxide absorption, makes it harder for corals to build their calcium carbonate skeletons. Pollution, overfishing, and destructive fishing practices add additional stress to already vulnerable reef systems.',
            'Scientists and conservationists are working urgently to protect remaining coral reefs and develop restoration strategies. These efforts include establishing marine protected areas, reducing local pollution, and experimenting with coral transplantation and selective breeding of heat-resistant coral species. Some researchers are developing 3D-printed reef structures to support coral growth. While these initiatives offer hope, experts agree that addressing climate change is essential for the long-term survival of coral reef ecosystems.'
        ]
    },

    // Passage 17: Sociology (3 questions)
    {
        id: 'P17',
        title: 'Urbanization and Its Social Effects',
        content: [
            'Urbanization, the movement of populations from rural to urban areas, is one of the defining trends of modern civilization. In 1800, only 3% of the world\'s population lived in cities. By 2050, this figure is projected to reach 68%. This dramatic shift represents not just a change in where people live, but a fundamental transformation in how societies organize themselves, how economies function, and how people relate to one another.',
            'Cities offer significant advantages that attract migrants: greater economic opportunities, better access to education and healthcare, and diverse cultural experiences. Urban areas serve as innovation hubs where ideas and technologies spread rapidly. However, rapid urbanization also creates challenges. Many cities struggle with inadequate infrastructure, housing shortages, traffic congestion, and environmental pollution. The phenomenon of slums and informal settlements has become prevalent in fast-growing cities of the developing world, where urban population growth outpaces the ability to provide basic services.',
            'The social fabric of urban life differs markedly from rural communities. While cities offer anonymity and freedom from traditional social constraints, they can also lead to social isolation despite physical proximity to millions of people. Urban sociologists study phenomena unique to city life: the formation of diverse subcultures, patterns of residential segregation, and the challenges of maintaining community in dense, heterogeneous populations. Understanding these dynamics is crucial for creating sustainable, livable cities for the future.'
        ]
    },

    // Passage 18: Physics (4 questions)
    {
        id: 'P18',
        title: 'Quantum Computing: The Next Revolution',
        content: [
            'Quantum computing represents a paradigm shift from classical computing, leveraging the strange properties of quantum mechanics to process information in fundamentally new ways. While classical computers use bits that exist in states of either 0 or 1, quantum computers use quantum bits, or qubits, which can exist in superposition—simultaneously representing both 0 and 1. This property, along with quantum entanglement, allows quantum computers to process vast amounts of data in parallel.',
            'The potential applications of quantum computing are staggering. In cryptography, quantum computers could break many current encryption methods while enabling new, theoretically unbreakable quantum encryption. Drug discovery could be revolutionized as quantum computers model complex molecular interactions that are beyond the reach of classical computers. Climate modeling, optimization problems in logistics, and artificial intelligence could all benefit from quantum processing power. Some experts predict quantum computers could solve in minutes problems that would take classical supercomputers thousands of years.',
            'Despite this promise, significant challenges remain. Qubits are extremely fragile and prone to errors caused by environmental interference, a problem known as decoherence. Current quantum computers require near-absolute-zero temperatures to function and can only maintain quantum states for brief periods. Building large-scale, error-corrected quantum computers remains a major engineering challenge. Companies like IBM, Google, and Microsoft are investing heavily in quantum computing research, with Google claiming to have achieved \"quantum supremacy\" in 2019—performing a calculation impossible for classical computers.',
            'The development of quantum computing also raises important questions. What happens when quantum computers can break current encryption protecting everything from bank accounts to national security secrets? How will access to this powerful technology be distributed? As with any transformative technology, society must grapple with both the opportunities and risks that quantum computing presents.'
        ]
    },

    // Passage 19: Agricultural Science (3 questions)
    {
        id: 'P19',
        title: 'Vertical Farming: Agriculture\'s Future?',
        content: [
            'Vertical farming, the practice of growing crops in vertically stacked layers within controlled indoor environments, is emerging as a potential solution to food security challenges. Unlike traditional agriculture, which requires vast horizontal land area, vertical farms can be located in urban areas, abandoned buildings, or even shipping containers. Using hydroponics or aeroponics systems that deliver nutrients directly to plant roots, these farms eliminate the need for soil while dramatically reducing water consumption—up to 95% less than conventional agriculture.',
            'The advantages of vertical farming extend beyond space and water efficiency. Growing conditions are precisely controlled, allowing year-round production regardless of external weather. Crops mature faster due to optimized lighting, temperature, and nutrients. Pesticides are unnecessary in the controlled environment, producing cleaner food. Proximity to urban markets reduces transportation costs and emissions while ensuring fresher produce. Some vertical farms use LED lights specifically tuned to wavelengths that maximize photosynthesis, further improving efficiency and plant growth.',
            'However, vertical farming faces significant obstacles. The initial capital investment is substantial, with advanced climate control, LED lighting, and automation systems. Energy consumption, particularly for lighting, can be high, raising questions about environmental sustainability unless powered by renewable sources. Currently, vertical farms are economically viable mainly for high-value crops like leafy greens and herbs. Staple crops like wheat and rice remain impractical. Skeptics argue that improvements in traditional farming and better food distribution might address food security more effectively and affordably than vertical farming.'
        ]
    },

    // Passage 20: Philosophy (4 questions)
    {
        id: 'P20',
        title: 'Existentialism and Individual Freedom',
        content: [
            'Existentialism, a philosophical movement that flourished in 20th-century Europe, centers on individual existence, freedom, and choice. Existentialist thinkers like Jean-Paul Sartre, Albert Camus, and Simone de Beauvoir rejected the idea that human nature or external authorities determine individual identity. Instead, they argued that existence precedes essence—humans are not born with predetermined purposes but must create meaning through their choices and actions.',
            'A central concept in existentialism is radical freedom and its accompanying responsibility. Sartre famously declared that humans are \"condemned to be free,\" meaning we cannot escape the necessity of choosing. Even refusing to choose is itself a choice. This freedom is both liberating and terrifying, leading to what existentialists call \"angst\" or existential anxiety—the dizzying awareness of infinite possibilities and the weight of responsibility. Bad faith, another key concept, describes the human tendency to deny this freedom and pretend we are not responsible for our choices.',
            'Existentialism also emphasizes the absurd—the conflict between humans\' search for meaning and the apparent meaninglessness of the universe. Camus illustrated this through the myth of Sisyphus, condemned to eternally push a boulder up a mountain. Rather than despair, Camus argued we should imagine Sisyphus happy, creating meaning through the struggle itself. This perspective influenced literature, psychology, and theology throughout the 20th century.',
            'While existentialism\'s heyday has passed, its themes remain relevant. Questions about authenticity, the nature of freedom, and personal responsibility in an uncertain world continue to resonate. Contemporary issues like technology\'s impact on identity and the search for meaning in secular societies echo existentialist concerns from decades ago.'
        ]
    },

    // Passage 21: Geology (4 questions)
    {
        id: 'P21',
        title: 'Plate Tectonics and Continental Drift',
        content: [
            'The theory of plate tectonics revolutionized our understanding of Earth\'s geological processes and history. This theory posits that Earth\'s lithosphere—its rigid outer shell—is divided into several large plates that move relative to one another, floating on the partially molten asthenosphere beneath. The movement of these tectonic plates, though measured in mere centimeters per year, has shaped Earth\'s surface over millions of years, creating mountains, ocean basins, and contributing to volcanic activity and earthquakes.',
            'The concept of continental drift, proposed by Alfred Wegener in 1912, formed the foundation for plate tectonics. Wegener noticed that continents\' coastlines, particularly South America and Africa, appeared to fit together like puzzle pieces. He found matching fossils and rock formations on now-separated continents. However, his theory was initially rejected because he couldn\'t explain what force could move continents. The development of seafloor spreading theory in the 1960s provided the missing mechanism, showing that new oceanic crust forms at mid-ocean ridges and moves outward, pushing continents apart.',
            'Plate boundaries are classified into three types based on their movement. Divergent boundaries occur where plates move apart, creating new crust, such as the Mid-Atlantic Ridge. Convergent boundaries form where plates collide, often creating mountain ranges like the Himalayas or generating volcanic activity where oceanic crust subducts beneath continental crust. Transform boundaries involve plates sliding past each other horizontally, like California\'s San Andreas Fault, producing earthquakes as the plates grind together.',
            'Understanding plate tectonics has practical applications beyond pure science. It helps predict earthquake and volcanic hazards, guides the search for mineral resources, and explains the distribution of species across continents. The theory continues to evolve as new technologies allow scientists to measure plate movements with GPS precision and map the ocean floor in unprecedented detail.'
        ]
    },

    // Passage 22: Public Health (3 questions)
    {
        id: 'P22',
        title: 'The Global Challenge of Antibiotic Resistance',
        content: [
            'Antibiotic resistance has emerged as one of the most serious threats to global public health. When bacteria evolve resistance to medications designed to kill them, common infections become difficult or impossible to treat. The World Health Organization estimates that by 2050, antibiotic-resistant infections could cause 10 million deaths annually, surpassing cancer. Diseases once easily cured—pneumonia, tuberculosis, gonorrhea—are becoming dangerous again as bacteria develop resistance to multiple drug classes.',
            'The crisis stems from both the overuse and misuse of antibiotics. In many countries, antibiotics are available without prescription and are often taken inappropriately for viral infections they cannot treat. In agriculture, antibiotics are routinely given to livestock to promote growth and prevent disease in crowded conditions, creating breeding grounds for resistant bacteria. Resistant strains can spread between animals and humans through food, water, and direct contact. The pharmaceutical industry has reduced antibiotic development because these drugs are less profitable than medications for chronic conditions.',
            'Addressing antibiotic resistance requires coordinated global action. Efforts include developing rapid diagnostic tests to ensure antibiotics are prescribed only when necessary, implementing antibiotic stewardship programs in hospitals, reducing agricultural use of medically important antibiotics, and investing in research for new antimicrobial agents. Some promising approaches being explored include bacteriophage therapy, which uses viruses that specifically target bacteria, and antimicrobial peptides derived from natural sources. Public education about appropriate antibiotic use is also crucial in slowing the development of resistance.'
        ]
    },

    // Passage 23: Music History (4 questions)
    {
        id: 'P23',
        title: 'The Birth and Evolution of Jazz',
        content: [
            'Jazz emerged in the late 19th and early 20th centuries in African American communities of New Orleans, representing a unique fusion of African musical traditions, blues, ragtime, and European harmonic structures. The music\'s development reflected the cultural melting pot of New Orleans, where French, Spanish, Caribbean, and African influences converged. Early jazz was characterized by collective improvisation, syncopated rhythms, and the blue notes that gave the music its distinctive sound.',
            'As jazz spread from New Orleans, it evolved through distinct eras. The 1920s and 1930s saw the swing era, when big bands led by Duke Ellington, Count Basie, and Benny Goodman brought jazz to mainstream popularity. Swing music dominated American popular culture, filling dance halls and radio waves. The 1940s birthed bebop, a radical departure led by musicians like Charlie Parker and Dizzy Gillespie. Bebop featured fast tempos, complex chord progressions, and virtuosic improvisation aimed more at listening than dancing.',
            'Later developments included cool jazz, hard bop, modal jazz, and free jazz, each representing different aesthetic directions. Miles Davis, one of jazz\'s most influential figures, contributed to multiple movements throughout his career. Jazz fusion in the 1970s incorporated elements of rock and funk, while more recent styles have drawn from hip-hop and electronic music. Contemporary jazz continues to evolve, embracing global influences while honoring its roots.',
            'Beyond its musical significance, jazz played a crucial role in American social history. It challenged racial barriers long before the civil rights movement, with integrated bands performing when segregation was still legal. Jazz became a symbol of American culture abroad, particularly during the Cold War when the State Department sponsored jazz musicians as cultural ambassadors. The music\'s emphasis on individual expression within collective cooperation continues to influence musicians worldwide.'
        ]
    },

    // Passage 24: Neuroscience (3 questions)
    {
        id: 'P24',
        title: 'Neuroplasticity: The Brain\'s Ability to Adapt',
        content: [
            'Neuroplasticity, the brain\'s ability to reorganize itself by forming new neural connections throughout life, has revolutionized our understanding of brain function and learning. For much of the 20th century, scientists believed the adult brain was relatively fixed and unchangeable. However, research beginning in the 1960s demonstrated that the brain remains malleable, continuously adapting to new experiences, learning, and even injury throughout a person\'s lifetime.',
            'The mechanisms of neuroplasticity operate at multiple levels. At the synaptic level, connections between neurons strengthen or weaken based on how frequently they\'re used—a principle summarized as \"neurons that fire together, wire together.\" Repeated practice of skills, from playing an instrument to speaking a language, physically changes brain structure, increasing neural density in relevant areas. When brain regions are damaged by stroke or injury, other areas can sometimes compensate by taking over functions of the damaged tissue, particularly with intensive rehabilitation.',
            'Applications of neuroplasticity principles are wide-ranging. Educational approaches now emphasize that intelligence is not fixed but can be developed through effort and proper strategies. Rehabilitation programs for stroke patients leverage neuroplasticity through repetitive task practice. Even in aging populations, engaging in challenging mental activities and learning new skills can help maintain cognitive function. However, neuroplasticity has a darker side: the brain can also adapt to chronic pain or develop maladaptive patterns in mental illnesses like depression and anxiety. Understanding neuroplasticity offers hope that with proper interventions, negative patterns can be rewired toward healthier functioning.'
        ]
    },

    // Passage 25: Architecture (4 questions)
    {
        id: 'P25',
        title: 'Sustainable Architecture and Green Building',
        content: [
            'Sustainable architecture represents a fundamental rethinking of how buildings are designed, constructed, and operated. As the built environment accounts for nearly 40% of global carbon emissions, architects and engineers are reimagining buildings as systems that work with, rather than against, natural processes. Green building goes beyond simply adding solar panels; it encompasses site selection, materials, energy systems, water management, and indoor environmental quality.',
            'Key principles of sustainable design include passive solar design, which uses building orientation and window placement to maximize natural heating and cooling. High-performance insulation and air-sealing reduce energy waste. Green roofs and walls provide insulation while managing stormwater and improving air quality. Advanced buildings incorporate intelligent systems that monitor and adjust lighting, temperature, and ventilation based on occupancy and conditions. Material selection focuses on renewable, recycled, or locally sourced options with low embodied energy—the total energy required to produce and transport materials.',
            'Certification systems like LEED (Leadership in Energy and Environmental Design) and the Living Building Challenge provide frameworks for measuring sustainability. The most ambitious sustainable buildings generate more energy than they consume, treat and recycle their own water, and even give back to their ecosystems. Examples include the Bullitt Center in Seattle, often called the greenest commercial building in the world, which produces its own electricity, captures and treats rainwater, and uses composting toilets.',
            'Despite progress, barriers remain. Green buildings often cost more upfront, though operational savings typically offset this over time. Building codes and zoning regulations may not accommodate innovative sustainable features. However, as climate change intensifies and resources become scarcer, sustainable architecture is transitioning from a niche movement to standard practice. Future architects will likely view today\'s conventional buildings as wasteful and obsolete, much as we now view buildings without indoor plumbing or electricity.'
        ]
    },

    // Passage 26: Linguistics (3 questions)
    {
        id: 'P26',
        title: 'Language Extinction and Preservation',
        content: [
            'Of the approximately 7,000 languages spoken today, linguists estimate that half will disappear by the end of this century, with one language dying approximately every two weeks. This represents not just the loss of words but the extinction of unique ways of understanding and organizing the world. Each language encodes specific cultural knowledge, from environmental observations to philosophical concepts, that cannot always be fully translated into other languages.',
            'Language death typically occurs when younger generations abandon their heritage language in favor of a dominant language like English, Mandarin, or Spanish, often due to economic pressure or social stigma. Indigenous languages are particularly vulnerable, especially when spoken by small, geographically isolated communities. The shift usually happens over three generations: the grandparents speak only the heritage language, the parents are bilingual but prefer the dominant language, and the children speak only the dominant language.',
            'Efforts to preserve endangered languages are accelerating. Documentation projects create grammatical descriptions, dictionaries, and audio recordings before languages disappear. Some communities have successfully revitalized languages on the brink of extinction. Hebrew\'s revival from a liturgical to a living language provides an inspiring example, though such success stories remain rare. Technology offers new tools: apps for language learning, online communities connecting dispersed speakers, and digital archives preserving recordings. However, preservation efforts face a fundamental challenge: a language truly lives only when used in everyday communication across generations, not merely archived in databases or taught in classrooms.'
        ]
    }
];

// Reading Questions (50 total)
export const READING_QUESTIONS: ReadingQuestion[] = [
    // Passage 1 Questions (4 questions)
    {
        id: 'R1',
        passageId: 'P1',
        text: 'According to the passage, what is one negative consequence of social media?',
        options: [
            'It has improved face-to-face communication skills',
            'It has led to decreased self-esteem and anxiety',
            'It has eliminated geographical boundaries completely',
            'It has reduced the spread of information'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R2',
        passageId: 'P1',
        text: 'The word "curated" in paragraph 2 is closest in meaning to:',
        options: [
            'Carefully selected and organized',
            'Randomly collected',
            'Artificially created',
            'Permanently displayed'
        ],
        correctAnswer: 'A'
    },
    {
        id: 'R3',
        passageId: 'P1',
        text: 'Which of the following is mentioned as a positive aspect of social media?',
        options: [
            'It has replaced traditional forms of communication',
            'It has increased feelings of isolation',
            'It has enabled social activism and global awareness',
            'It has eliminated the need for gatekeepers completely'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R4',
        passageId: 'P1',
        text: 'What can be inferred about social media from the passage?',
        options: [
            'It will eventually be replaced by traditional media',
            'It has both benefits and drawbacks for society',
            'It is primarily used for political movements',
            'It has completely solved communication problems'
        ],
        correctAnswer: 'B'
    },

    // Passage 2 Questions (4 questions)
    {
        id: 'R5',
        passageId: 'P2',
        text: 'What is true about the Great Pacific Garbage Patch according to the passage?',
        options: [
            'It is a solid island made entirely of plastic',
            'It is approximately the size of Texas',
            'It is a diffuse area with concentrated plastic particles',
            'It is located in the Atlantic Ocean'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R6',
        passageId: 'P2',
        text: 'According to paragraph 2, what percentage of plastic in the patch comes from land-based sources?',
        options: [
            '20%',
            '50%',
            '80%',
            '100%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R7',
        passageId: 'P2',
        text: 'The word "diffuse" in paragraph 1 is closest in meaning to:',
        options: [
            'Concentrated',
            'Spread out',
            'Solid',
            'Melted'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R8',
        passageId: 'P2',
        text: 'What is mentioned as an environmental impact of the garbage patch?',
        options: [
            'Increased fish populations',
            'Cleaner ocean water',
            'Marine animals mistaking plastic for food',
            'Improved ocean currents'
        ],
        correctAnswer: 'C'
    },

    // Passage 3 Questions (3 questions)
    {
        id: 'R9',
        passageId: 'P3',
        text: 'Why was the Rosetta Stone considered revolutionary?',
        options: [
            'It was the largest stone ever discovered',
            'It contained the same text in three different scripts',
            'It was found in modern-day Rashid',
            'It was created during Napoleon\'s campaign'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R10',
        passageId: 'P3',
        text: 'Who successfully deciphered the hieroglyphics on the Rosetta Stone?',
        options: [
            'Napoleon Bonaparte',
            'Thomas Young',
            'Jean-François Champollion',
            'British Museum curators'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R11',
        passageId: 'P3',
        text: 'What can be inferred about Egyptian hieroglyphics before the Rosetta Stone was deciphered?',
        options: [
            'They were fully understood by scholars',
            'They had been undecipherable for centuries',
            'They were only symbolic and not phonetic',
            'They were commonly used in Europe'
        ],
        correctAnswer: 'B'
    },

    // Passage 4 Questions (4 questions)
    {
        id: 'R12',
        passageId: 'P4',
        text: 'According to the passage, what percentage of daily behaviors are influenced by habits?',
        options: [
            '20%',
            '30%',
            '40%',
            '50%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R13',
        passageId: 'P4',
        text: 'The habit loop consists of three components. Which of the following is NOT mentioned as one of them?',
        options: [
            'A cue',
            'A routine',
            'A reward',
            'A punishment'
        ],
        correctAnswer: 'D'
    },
    {
        id: 'R14',
        passageId: 'P4',
        text: 'According to Charles Duhigg, what is the key to changing habits?',
        options: [
            'Resisting all cravings',
            'Removing all cues from the environment',
            'Keeping the same cue and reward but changing the routine',
            'Eliminating rewards completely'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R15',
        passageId: 'P4',
        text: 'In which part of the brain do habits primarily form?',
        options: [
            'The frontal cortex',
            'The hippocampus',
            'The basal ganglia',
            'The cerebellum'
        ],
        correctAnswer: 'C'
    },

    // Passage 5 Questions (3 questions)
    {
        id: 'R16',
        passageId: 'P5',
        text: 'When were the first confirmed exoplanets discovered?',
        options: [
            '1982',
            '1992',
            '2002',
            '2021'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R17',
        passageId: 'P5',
        text: 'Which detection method accounts for the majority of exoplanet discoveries?',
        options: [
            'Direct imaging',
            'The radial velocity method',
            'The transit method',
            'Radio telescope observations'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R18',
        passageId: 'P5',
        text: 'What is the "habitable zone" mentioned in the passage?',
        options: [
            'The area around Earth where satellites orbit',
            'The region around a star where liquid water might exist',
            'The zone where the James Webb Telescope operates',
            'The area where most exoplanets have been discovered'
        ],
        correctAnswer: 'B'
    },

    // Passage 6 Questions (4 questions)
    {
        id: 'R19',
        passageId: 'P6',
        text: 'According to the passage, what percentage of the U.S. workforce is estimated to participate in gig work by 2027?',
        options: [
            'More than 25%',
            'More than 40%',
            'More than 50%',
            'More than 75%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R20',
        passageId: 'P6',
        text: 'Which of the following is mentioned as an advantage of the gig economy for workers?',
        options: [
            'Guaranteed health insurance',
            'Retirement plans',
            'Flexibility in choosing work hours',
            'Job security'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R21',
        passageId: 'P6',
        text: 'Why are gig workers typically excluded from many labor protections?',
        options: [
            'They work too few hours',
            'They are classified as independent contractors',
            'They don\'t want labor protections',
            'They work for multiple companies'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R22',
        passageId: 'P6',
        text: 'What challenge do policymakers face regarding the gig economy?',
        options: [
            'Eliminating all gig work platforms',
            'Forcing everyone to be full-time employees',
            'Balancing innovation with worker protections',
            'Preventing all technological advancement'
        ],
        correctAnswer: 'C'
    },

    // Passage 7 Questions (3 questions)
    {
        id: 'R23',
        passageId: 'P7',
        text: 'How does CRISPR technology work?',
        options: [
            'It creates new organisms from scratch',
            'It cuts DNA at specific locations like molecular scissors',
            'It destroys all bacteria in the body',
            'It prevents all genetic diseases'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R24',
        passageId: 'P7',
        text: 'Which of the following is NOT mentioned as a potential application of CRISPR?',
        options: [
            'Treating genetic diseases',
            'Developing drought-resistant crops',
            'Eliminating all viruses worldwide',
            'Conservation of endangered species'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R25',
        passageId: 'P7',
        text: 'What ethical concern is raised about CRISPR in the passage?',
        options: [
            'Its cost is too low',
            'It is too easy to use',
            'The ability to edit human embryos and create designer babies',
            'It cannot be used for medical purposes'
        ],
        correctAnswer: 'C'
    },

    // Passage 8 Questions (4 questions)
    {
        id: 'R26',
        passageId: 'P8',
        text: 'Where did the Renaissance begin?',
        options: [
            'In France',
            'In Italy',
            'In Greece',
            'In England'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R27',
        passageId: 'P8',
        text: 'Which family is mentioned as important patrons of Renaissance art in Florence?',
        options: [
            'The Borgias',
            'The Habsburgs',
            'The Medici',
            'The Sforzas'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R28',
        passageId: 'P8',
        text: 'The word "epitome" could replace which word in the passage?',
        options: [
            'Epicenter',
            'Emphasis',
            'Empire',
            'Episode'
        ],
        correctAnswer: 'A'
    },
    {
        id: 'R29',
        passageId: 'P8',
        text: 'According to the passage, what invention accelerated the spread of Renaissance ideas?',
        options: [
            'The telescope',
            'The printing press',
            'Linear perspective',
            'Oil painting'
        ],
        correctAnswer: 'B'
    },

    // Passage 9 Questions (3 questions)
    {
        id: 'R30',
        passageId: 'P9',
        text: 'What event accelerated the adoption of online learning according to the passage?',
        options: [
            'The invention of the internet',
            'The COVID-19 pandemic',
            'The development of smartphones',
            'Government regulations'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R31',
        passageId: 'P9',
        text: 'Which of the following is mentioned as an advantage of online learning?',
        options: [
            'Better social connections',
            'More hands-on laboratory experience',
            'Access to education regardless of location',
            'Equal internet connectivity for all students'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R32',
        passageId: 'P9',
        text: 'What do many institutions explore as a solution to the limitations of purely online learning?',
        options: [
            'Returning completely to traditional classrooms',
            'Eliminating all in-person instruction',
            'Hybrid models combining online and traditional learning',
            'Making all education virtual reality-based'
        ],
        correctAnswer: 'C'
    },

    // Passage 10 Questions (4 questions)
    {
        id: 'R33',
        passageId: 'P10',
        text: 'Approximately when did the Neolithic Revolution occur?',
        options: [
            '5,000 years ago',
            '10,000 years ago',
            '12,000 years ago',
            '20,000 years ago'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R34',
        passageId: 'P10',
        text: 'Who coined the term "Neolithic Revolution"?',
        options: [
            'Charles Darwin',
            'V. Gordon Childe',
            'Louis Leakey',
            'Richard Dawkins'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R35',
        passageId: 'P10',
        text: 'Which of the following was NOT mentioned as a consequence of the Neolithic Revolution?',
        options: [
            'Increased population densities',
            'Development of specialized occupations',
            'Improved health for all populations',
            'Emergence of social hierarchies'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R36',
        passageId: 'P10',
        text: 'According to the passage, what health issue did early agricultural populations experience?',
        options: [
            'Better nutrition than hunter-gatherers',
            'Complete immunity to diseases',
            'Increased instances of malnutrition and diseases',
            'Longer lifespans than modern humans'
        ],
        correctAnswer: 'C'
    },

    // Passage 11 Questions (4 questions)
    {
        id: 'R37',
        passageId: 'P11',
        text: 'What does ENSO stand for?',
        options: [
            'Eastern North Southern Ocean',
            'El Niño-Southern Oscillation',
            'Equatorial Natural Sea Operation',
            'Environmental National Southern Observatory'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R38',
        passageId: 'P11',
        text: 'How often do El Niño and La Niña events typically occur?',
        options: [
            'Every year',
            'Every two to seven years',
            'Every ten years',
            'Every month'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R39',
        passageId: 'P11',
        text: 'During an El Niño event, what happens to sea surface temperatures in the Equatorial Pacific?',
        options: [
            'They become colder than average',
            'They remain unchanged',
            'They become warmer than average',
            'They fluctuate rapidly'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R40',
        passageId: 'P11',
        text: 'What is mentioned as a complication for predicting ENSO events?',
        options: [
            'Lack of ocean monitoring systems',
            'Climate change effects',
            'Insufficient computer power',
            'Absence of historical data'
        ],
        correctAnswer: 'B'
    },

    // Passage 12 Questions (3 questions)
    {
        id: 'R41',
        passageId: 'P12',
        text: 'What is machine learning described as in the passage?',
        options: [
            'A type of computer hardware',
            'A subset of AI that enables computers to learn from data',
            'A programming language',
            'A social media platform'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R42',
        passageId: 'P12',
        text: 'Which of the following tasks can modern AI systems perform according to the passage?',
        options: [
            'Completely replace all human workers',
            'Detect diseases in medical images with high accuracy',
            'Solve all ethical dilemmas',
            'Eliminate all bias from society'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R43',
        passageId: 'P12',
        text: 'What concern is raised about the "black box" nature of some AI systems?',
        options: [
            'They are too expensive',
            'They consume too much energy',
            'Even creators cannot fully explain their decisions',
            'They are too slow to process data'
        ],
        correctAnswer: 'C'
    },

    // Passage 13 Questions (4 questions)
    {
        id: 'R44',
        passageId: 'P13',
        text: 'Which of the following cities is mentioned as a leader in smart city implementation?',
        options: [
            'New York',
            'Singapore',
            'Paris',
            'Tokyo'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R45',
        passageId: 'P13',
        text: 'What do intelligent transportation systems in smart cities aim to achieve?',
        options: [
            'Eliminate all private vehicles',
            'Reduce congestion through real-time monitoring',
            'Increase traffic jams',
            'Remove all public transportation'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R46',
        passageId: 'P13',
        text: 'Which of the following is mentioned as a challenge for smart cities?',
        options: [
            'Too much citizen participation',
            'Excessive privacy for residents',
            'Substantial initial investment costs',
            'Lack of available technology'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R47',
        passageId: 'P13',
        text: 'According to the passage, what approach is now advocated for smart city development?',
        options: [
            'Technology-first approach',
            'Human-centered approach',
            'Government-only approach',
            'Private sector exclusive approach'
        ],
        correctAnswer: 'B'
    },

    // Additional Questions 48-50 (distributed across final passages)
    {
        id: 'R48',
        passageId: 'P1',
        text: 'The passage suggests that social media platforms have evolved from:',
        options: [
            'Complex ecosystems to simple networking sites',
            'Simple networking sites to complex ecosystems',
            'Political tools to entertainment platforms',
            'Business platforms to personal networks'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R49',
        passageId: 'P6',
        text: 'What does the passage suggest about the future of the gig economy?',
        options: [
            'It will completely disappear',
            'It only affects transportation services',
            'Its long-term implications extend to economic systems and social structures',
            'It has already reached its maximum size'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R50',
        passageId: 'P11',
        text: 'According to the passage, La Niña is associated with:',
        options: [
            'Warmer winters throughout North America',
            'Less active Atlantic hurricane seasons',
            'More active Atlantic hurricane seasons',
            'Drought in Indonesia and Australia'
        ],
        correctAnswer: 'C'
    },

    // Passage 14 Questions (4 questions)
    {
        id: 'R51',
        passageId: 'P14',
        text: 'When did Edward Jenner demonstrate the first successful vaccination?',
        options: [
            '1696',
            '1796',
            '1896',
            '1980'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R52',
        passageId: 'P14',
        text: 'How do modern vaccines work according to the passage?',
        options: [
            'They cure diseases after infection',
            'They eliminate all bacteria from the body',
            'They train the immune system to recognize pathogens',
            'They provide permanent immunity without any side effects'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R53',
        passageId: 'P14',
        text: 'What is "herd immunity" as mentioned in the passage?',
        options: [
            'Immunity only for healthy individuals',
            'Protection for vulnerable individuals through widespread vaccination',
            'Immunity that animals develop naturally',
            'A vaccine specifically for livestock'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R54',
        passageId: 'P14',
        text: 'Which disease has been completely eradicated through vaccination?',
        options: [
            'Polio',
            'Measles',
            'Smallpox',
            'Malaria'
        ],
        correctAnswer: 'C'
    },

    // Passage 15 Questions (3 questions)
    {
        id: 'R55',
        passageId: 'P15',
        text: 'In which century did the modern novel emerge?',
        options: [
            'The 16th century',
            'The 17th century',
            'The 18th century',
            'The 19th century'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R56',
        passageId: 'P15',
        text: 'What characterizes modernist novels according to the passage?',
        options: [
            'Serialized publication in magazines',
            'Focus on social class structures',
            'Stream-of-consciousness narration and fragmented structures',
            'Always having happy endings'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R57',
        passageId: 'P15',
        text: 'Which author is NOT mentioned in the passage?',
        options: [
            'Charles Dickens',
            'Virginia Woolf',
            'Ernest Hemingway',
            'Jane Austen'
        ],
        correctAnswer: 'C'
    },

    // Passage 16 Questions (4 questions)
    {
        id: 'R58',
        passageId: 'P16',
        text: 'What percentage of the ocean floor do coral reefs cover?',
        options: [
            'Less than 1%',
            'About 10%',
            'About 25%',
            'More than 50%'
        ],
        correctAnswer: 'A'
    },
    {
        id: 'R59',
        passageId: 'P16',
        text: 'What is coral bleaching?',
        options: [
            'A natural cleaning process for corals',
            'When corals expel symbiotic algae due to stress',
            'A method used by scientists to study corals',
            'The natural color change in healthy corals'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R60',
        passageId: 'P16',
        text: 'According to the passage, what makes it harder for corals to build their skeletons?',
        options: [
            'Cold water temperatures',
            'Lack of food',
            'Ocean acidification',
            'Too much sunlight'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R61',
        passageId: 'P16',
        text: 'What restoration strategy is mentioned in the passage?',
        options: [
            'Removing all fish from reef areas',
            'Selective breeding of heat-resistant coral species',
            'Cooling ocean temperatures artificially',
            'Eliminating all tourism near reefs'
        ],
        correctAnswer: 'B'
    },

    // Passage 17 Questions (3 questions)
    {
        id: 'R62',
        passageId: 'P17',
        text: 'According to the passage, what percentage of the world\'s population is projected to live in cities by 2050?',
        options: [
            '3%',
            '50%',
            '68%',
            '85%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R63',
        passageId: 'P17',
        text: 'Which of the following is NOT mentioned as a challenge of rapid urbanization?',
        options: [
            'Inadequate infrastructure',
            'Housing shortages',
            'Decreased economic opportunities',
            'Environmental pollution'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R64',
        passageId: 'P17',
        text: 'What paradox of urban life is discussed in the passage?',
        options: [
            'Cities are both expanding and shrinking',
            'Cities offer anonymity but can also lead to social isolation',
            'Urban life is always better than rural life',
            'Cities have no traditional social constraints'
        ],
        correctAnswer: 'B'
    },

    // Passage 18 Questions (4 questions)
    {
        id: 'R65',
        passageId: 'P18',
        text: 'What is the key difference between classical bits and qubits?',
        options: [
            'Qubits are larger than bits',
            'Qubits can exist in superposition, representing both 0 and 1 simultaneously',
            'Qubits are slower than bits',
            'Qubits only work in warm temperatures'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R66',
        passageId: 'P18',
        text: 'Which company claimed to have achieved "quantum supremacy" in 2019?',
        options: [
            'IBM',
            'Microsoft',
            'Google',
            'Apple'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R67',
        passageId: 'P18',
        text: 'What is "decoherence" in the context of quantum computing?',
        options: [
            'A method to improve qubit performance',
            'The problem of qubits being prone to errors from environmental interference',
            'A type of quantum algorithm',
            'The temperature at which quantum computers work best'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R68',
        passageId: 'P18',
        text: 'According to the passage, at what temperature do current quantum computers require to function?',
        options: [
            'Room temperature',
            'Below freezing',
            'Near-absolute-zero temperatures',
            'High temperatures'
        ],
        correctAnswer: 'C'
    },

    // Passage 19 Questions (3 questions)
    {
        id: 'R69',
        passageId: 'P19',
        text: 'How much less water does vertical farming use compared to conventional agriculture?',
        options: [
            'Up to 50%',
            'Up to 75%',
            'Up to 95%',
            'Up to 99%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R70',
        passageId: 'P19',
        text: 'Which of the following is mentioned as an advantage of vertical farming?',
        options: [
            'Lower initial investment costs',
            'Year-round production regardless of weather',
            'Ability to grow all types of crops economically',
            'No energy consumption required'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R71',
        passageId: 'P19',
        text: 'What is a significant obstacle for vertical farming mentioned in the passage?',
        options: [
            'Lack of available technology',
            'High energy consumption, particularly for lighting',
            'Too much water usage',
            'Inability to control growing conditions'
        ],
        correctAnswer: 'B'
    },

    // Passage 20 Questions (4 questions)
    {
        id: 'R72',
        passageId: 'P20',
        text: 'What does the phrase "existence precedes essence" mean in existentialism?',
        options: [
            'Humans have predetermined purposes from birth',
            'Humans must create meaning through their choices and actions',
            'External authorities determine individual identity',
            'Human nature is fixed and unchangeable'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R73',
        passageId: 'P20',
        text: 'Who is quoted as saying humans are "condemned to be free"?',
        options: [
            'Albert Camus',
            'Simone de Beauvoir',
            'Jean-Paul Sartre',
            'Friedrich Nietzsche'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R74',
        passageId: 'P20',
        text: 'What does "bad faith" describe in existentialism?',
        options: [
            'Being dishonest with others',
            'Religious doubt',
            'Denying freedom and pretending we are not responsible for our choices',
            'Making poor decisions'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R75',
        passageId: 'P20',
        text: 'According to Camus, how should we view Sisyphus?',
        options: [
            'As a tragic figure to pity',
            'As happy, creating meaning through the struggle itself',
            'As someone who should give up',
            'As a victim of the gods'
        ],
        correctAnswer: 'B'
    },

    // Passage 21 Questions (4 questions)
    {
        id: 'R76',
        passageId: 'P21',
        text: 'Who proposed the concept of continental drift in 1912?',
        options: [
            'Charles Darwin',
            'Alfred Wegener',
            'Isaac Newton',
            'Louis Agassiz'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R77',
        passageId: 'P21',
        text: 'What theory provided the missing mechanism to explain continental drift?',
        options: [
            'Gravity theory',
            'Evolution theory',
            'Seafloor spreading theory',
            'Big Bang theory'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R78',
        passageId: 'P21',
        text: 'Which type of plate boundary creates new crust?',
        options: [
            'Convergent boundaries',
            'Divergent boundaries',
            'Transform boundaries',
            'Subduction boundaries'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R79',
        passageId: 'P21',
        text: 'The San Andreas Fault is an example of which type of boundary?',
        options: [
            'Divergent',
            'Convergent',
            'Transform',
            'Oceanic'
        ],
        correctAnswer: 'C'
    },

    // Passage 22 Questions (3 questions)
    {
        id: 'R80',
        passageId: 'P22',
        text: 'According to the WHO estimate, how many deaths could antibiotic-resistant infections cause annually by 2050?',
        options: [
            '1 million',
            '5 million',
            '10 million',
            '20 million'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R81',
        passageId: 'P22',
        text: 'Why are antibiotics routinely given to livestock according to the passage?',
        options: [
            'To cure viral infections',
            'To promote growth and prevent disease',
            'To improve the taste of meat',
            'To make animals more docile'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R82',
        passageId: 'P22',
        text: 'What alternative approach to fighting bacteria is mentioned in the passage?',
        options: [
            'Using stronger chemical antibiotics',
            'Bacteriophage therapy using viruses',
            'Surgical removal of all bacteria',
            'Completely avoiding all bacteria'
        ],
        correctAnswer: 'B'
    },

    // Passage 23 Questions (4 questions)
    {
        id: 'R83',
        passageId: 'P23',
        text: 'Where did jazz emerge?',
        options: [
            'New York City',
            'Chicago',
            'New Orleans',
            'Los Angeles'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R84',
        passageId: 'P23',
        text: 'What characterized bebop music in the 1940s?',
        options: [
            'Slow tempos and simple melodies',
            'Fast tempos and complex chord progressions',
            'Focus on dancing rather than listening',
            'Large orchestral arrangements'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R85',
        passageId: 'P23',
        text: 'Which musician is mentioned as contributing to multiple jazz movements?',
        options: [
            'Duke Ellington',
            'Charlie Parker',
            'Miles Davis',
            'Benny Goodman'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R86',
        passageId: 'P23',
        text: 'According to the passage, how did jazz contribute to social history?',
        options: [
            'It was only performed in segregated venues',
            'It challenged racial barriers with integrated bands',
            'It reinforced social divisions',
            'It was banned during the Cold War'
        ],
        correctAnswer: 'B'
    },

    // Passage 24 Questions (3 questions)
    {
        id: 'R87',
        passageId: 'P24',
        text: 'What did scientists believe about the adult brain for much of the 20th century?',
        options: [
            'It was constantly changing',
            'It was relatively fixed and unchangeable',
            'It could regenerate all neurons',
            'It stopped functioning after age 50'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R88',
        passageId: 'P24',
        text: 'What principle summarizes how neural connections strengthen?',
        options: [
            'Use it or lose it',
            'Neurons that fire together, wire together',
            'The early bird gets the worm',
            'Practice makes permanent'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R89',
        passageId: 'P24',
        text: 'What is mentioned as a "darker side" of neuroplasticity?',
        options: [
            'It makes the brain larger',
            'It only works in young people',
            'The brain can adapt to chronic pain or develop maladaptive patterns',
            'It prevents all learning after childhood'
        ],
        correctAnswer: 'C'
    },

    // Passage 25 Questions (4 questions)
    {
        id: 'R90',
        passageId: 'P25',
        text: 'What percentage of global carbon emissions does the built environment account for?',
        options: [
            'Nearly 20%',
            'Nearly 30%',
            'Nearly 40%',
            'Nearly 50%'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R91',
        passageId: 'P25',
        text: 'What does LEED stand for?',
        options: [
            'Low Energy and Environmental Design',
            'Leadership in Energy and Environmental Design',
            'Living Eco-friendly Environmental Development',
            'Low Emission Energy Development'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R92',
        passageId: 'P25',
        text: 'Which building is mentioned as "the greenest commercial building in the world"?',
        options: [
            'The Empire State Building',
            'The Shard in London',
            'The Bullitt Center in Seattle',
            'Burj Khalifa in Dubai'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R93',
        passageId: 'P25',
        text: 'What is "embodied energy" in the context of building materials?',
        options: [
            'Energy stored in batteries',
            'Energy produced by solar panels',
            'Total energy required to produce and transport materials',
            'Energy used by building occupants'
        ],
        correctAnswer: 'C'
    },

    // Passage 26 Questions (3 questions)
    {
        id: 'R94',
        passageId: 'P26',
        text: 'Approximately how many languages are spoken today?',
        options: [
            'About 3,000',
            'About 5,000',
            'About 7,000',
            'About 10,000'
        ],
        correctAnswer: 'C'
    },
    {
        id: 'R95',
        passageId: 'P26',
        text: 'According to the passage, how often does a language die?',
        options: [
            'Every day',
            'Every two weeks',
            'Every month',
            'Every year'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R96',
        passageId: 'P26',
        text: 'Which language is mentioned as a successful example of language revival?',
        options: [
            'Latin',
            'Sanskrit',
            'Hebrew',
            'Ancient Greek'
        ],
        correctAnswer: 'C'
    },

    // Additional 4 questions distributed across various passages for exactly 100 total
    {
        id: 'R97',
        passageId: 'P14',
        text: 'What consequence of the anti-vaccine movement is mentioned in the passage?',
        options: [
            'Improved public health',
            'Outbreaks of preventable diseases',
            'Development of new vaccines',
            'Increased life expectancy'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R98',
        passageId: 'P18',
        text: 'Which field could benefit from quantum computing\'s ability to model complex molecular interactions?',
        options: [
            'Music composition',
            'Drug discovery',
            'Sports training',
            'Agricultural harvesting'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R99',
        passageId: 'P21',
        text: 'What evidence did Wegener use to support continental drift?',
        options: [
            'Satellite images',
            'Matching fossils and rock formations on separated continents',
            'Ocean temperature measurements',
            'Astronomical observations'
        ],
        correctAnswer: 'B'
    },
    {
        id: 'R100',
        passageId: 'P25',
        text: 'What do the most ambitious sustainable buildings achieve?',
        options: [
            'They use slightly less energy than traditional buildings',
            'They generate more energy than they consume',
            'They eliminate all windows',
            'They are always the tallest buildings'
        ],
        correctAnswer: 'B'
    }
];


// Helper function to shuffle and select questions
export function getRandomReadingContent(): { passages: ReadingPassage[], questions: ReadingQuestion[] } {
    // Shuffle all 100 questions randomly
    const shuffledQuestions = [...READING_QUESTIONS].sort(() => Math.random() - 0.5);

    // Select exactly 50 questions
    const selectedQuestions = shuffledQuestions.slice(0, 50);

    // Group questions by passageId
    const questionsByPassage = new Map<string, ReadingQuestion[]>();
    selectedQuestions.forEach(q => {
        if (!questionsByPassage.has(q.passageId)) {
            questionsByPassage.set(q.passageId, []);
        }
        questionsByPassage.get(q.passageId)!.push(q);
    });

    // Get passage IDs in random order
    const passageIds = Array.from(questionsByPassage.keys());
    const shuffledPassageIds = passageIds.sort(() => Math.random() - 0.5);

    // Build final question list with questions grouped by passage
    const groupedQuestions: ReadingQuestion[] = [];
    shuffledPassageIds.forEach(passageId => {
        const passageQuestions = questionsByPassage.get(passageId)!;
        groupedQuestions.push(...passageQuestions);
    });

    // Shuffle options for each question and update correctAnswer
    const questionsWithShuffledOptions = groupedQuestions.map(q => {
        const letters = ['A', 'B', 'C', 'D'];
        const correctIndex = letters.indexOf(q.correctAnswer);

        // Create array of {option, index} pairs
        const optionsWithIndex = q.options.map((opt, idx) => ({ opt, idx }));

        // Shuffle the options
        const shuffledOptions = optionsWithIndex.sort(() => Math.random() - 0.5);

        // Find new position of correct answer
        const newCorrectIndex = shuffledOptions.findIndex(item => item.idx === correctIndex);
        const newCorrectAnswer = letters[newCorrectIndex];

        return {
            ...q,
            options: shuffledOptions.map(item => item.opt),
            correctAnswer: newCorrectAnswer
        };
    });

    // Get all passages that have at least one selected question, in the same order
    const selectedPassages = shuffledPassageIds
        .map(id => READING_PASSAGES.find(p => p.id === id))
        .filter((p): p is ReadingPassage => p !== undefined);

    return {
        passages: selectedPassages,
        questions: questionsWithShuffledOptions
    };
}


// Function to get all content (for practice mode)
export function getAllReadingContent(): { passages: ReadingPassage[], questions: ReadingQuestion[] } {
    return {
        passages: READING_PASSAGES,
        questions: READING_QUESTIONS
    };
}
