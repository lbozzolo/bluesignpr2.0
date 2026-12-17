// photo and bio are optional: profiles still waiting for their photograph or
// biography render a monogram placeholder and a "to be published" note.
export type Member = { name: string; role: string; photo?: string; bio?: string };
export type Group = { region?: string; members: Member[] };
export type Department = { name: string; groups: Group[] };

const MIRTA_BIO =
  "She has decades of experience in International Affairs in the Academic and Diplomatic areas through events, along with academic and business programs. She is Doctor Professor in European Identity (Ph.D) and she has been working in Europe, USA, LATAM, Africa and Middle East in the Strategic Investments field. Master in International Affairs and Trading and also Expert in the Art Market.";
const MARTIN_BIO =
  "Seasoned oil and gas professional with expertise spanning both upstream (exploration, production, and drilling) and downstream (refining, marketing, and distribution) operations. Committed to staying up-to-date with industry trends, technologies, and innovations, with a passion for driving growth and improvement. Dedicated to delivering high-quality results, exceeding expectations, and making a positive impact in the oil and gas industry.";

export const departments: Department[] = [
  {
    name: "Administration Department",
    groups: [
      {
        members: [
          { name: "Mirta R. Acero, Ph.D", role: "Chief Executive Officer", photo: "/images/team/mirta.webp", bio: MIRTA_BIO },
          { name: "Mrs. Mery Austin", role: "Executive Manager", photo: "/images/team/mery.webp", bio: "Mery is an international executive secretary with extensive experience in the luxury, tourism and education sectors, with a professional career that remains in constant evolution. She talks English, Spanish and Hindi." },
          { name: "Mr. Sergio Martín", role: "Director of Administration", photo: "/images/team/sergio.webp", bio: "A healthcare sector professional with over 26 years of experience in both public and private organizations, having served as both an employee and an entrepreneur. His career encompasses the administration, management, and coordination of both his own ventures and those of others, enabling him to develop a comprehensive view of organizational management—from day-to-day operations to high-level strategy. He combines an understanding of the public sector landscape with the agility and results-oriented mindset of the private sector. He brings to consulting a practical perspective on team leadership, resource optimization, and project coordination. His value proposition lies in providing strategic management and advisory services across administrative, executive, and coordination functions, ultimately driving efficiency, growth, and business sustainability." },
          { name: "Mr. George Alexander", role: "Head of Human Resources", photo: "/images/team/george.webp", bio: "He is an expert in Human Resources in India & Middle East. He has worked with several financial firms. Also writer, speaker, and human resource trainer. He holds a Master’s in Social Work from the University of Kerala and a Master of Research in Social Sciences degree from Mahatma Gandhi University. He has penned several books. He knows how to build bridges of understanding between different faiths and cultures." },
        ],
      },
    ],
  },
  {
    name: "International Marketing Department",
    groups: [
      {
        members: [
          { name: "Mr. Luis A. Muñoz M.", role: "International Communications Producing", photo: "/images/team/luis.webp", bio: "International Mass Media Producer, with a career of more than 30 years in the international television industry, sharing jobs in different companies such as: Venevisión, Venevisión International Miami, Televen, Latina Producciones Panamá, Channel 10 Television Tenerife and gaining experience until obtaining the production company Golden Boy Productions Tv to generate entertainment content based on the rescue of family values at the service of the international audience." },
        ],
      },
    ],
  },
  {
    name: "International Finances Department",
    groups: [
      {
        members: [
          { name: "Mr. Michael Egan", role: "Head of International Finances", photo: "/images/team/michael.webp", bio: "Accountant & Tax Advisor who started his career as an accountant for a software development start-up in Ireland that grew to have 15 offices worldwide before its eventual sale. It was challenging and he found that he had a passion for dealing with the planning and integration of different tax and cultural systems. He works for a firm since 1995 that specialises in tax efficiency for international mobile people and businesses. Although he still consults for the practice on certain projects, he now concentrates on international tax planning for Corporate Structures and HNW individuals." },
          { name: "Jonathan Cepeda", role: "International Finances", photo: "/images/team/jcepeda.webp", bio: "Financial administrator with a Master of Business Administration (MBA), trilingual. Specialist in Financial Intelligence (FIU) and certified in AML/SARLAFT. He has 9 years of experience in risk management, internal control, auditing, regulatory compliance, and strategies for high finance. Extensive knowledge of the financial system, its operations, and structuring. Solid knowledge of banking products and services across different lines of business. Skills in the prevention of money laundering and terrorist financing. He is currently pursuing a specialization in negotiation and corporate ethics." },
          { name: "Mr. Alessandro Sala", role: "International Finances", photo: "/images/team/alessandro.webp", bio: "An international finance professional. He specialises in fund administration, cross-border financial coordination, asset-allocation oversight and the operational structuring of international mandates, working with companies, investors, professional advisers and institutional counterparties." },
        ],
      },
      {
        region: "Central America",
        members: [{ name: "Mr. Lisandro Alberto Guevara", role: "International Finances Central America", photo: "/images/team/lisandro.webp", bio: "Professional with experience in commercial banking management, consumer product sales, credit for SMEs and larger companies, deposits, payroll services, factoring, mortgages, and credit cards. Responsible, patient, and punctual, with a background in client acquisition, meeting targets, collections, conducting training, and delivering commercial demonstrations." }],
      },
      {
        region: "Ghana",
        members: [{ name: "Mrs. Getty Boateng Agyemang", role: "International Finances Ghana", photo: "/images/team/getty.webp", bio: "An expert in African international banking based in Ghana, she specializes in corporate banking, investment, and business development across West Africa and emerging markets. She advises international companies on their expansion throughout the continent, combining financial rigor and regulatory risk management with a deep understanding of local markets. She leads growth strategies, cross-border transactions, and institutional relations with governments, regulators, and global investors. Her professional career is complemented by a strong humanitarian commitment, as she champions initiatives for financial inclusion, women’s empowerment, and sustainable development. Her value proposition: serving as a bridge between global capital and African opportunities, driven by professional excellence and a social purpose." }],
      },
    ],
  },
  {
    name: "IT Department",
    groups: [
      {
        members: [
          { name: "Mr. Lucas Bozzolo", role: "Head of IT Department", photo: "/images/team/lucas.webp", bio: "He is a specialist in programming who works for an institution in the Argentine government. Expert in web development. Currently working on the creation of useful and innovative platforms." },
        ],
      },
    ],
  },
  {
    name: "Institutional Relations Department",
    groups: [
      {
        region: "Europe",
        members: [{ name: "Mirta R. Acero, Ph.D", role: "Geostrategy Europe", photo: "/images/team/mirta.webp", bio: MIRTA_BIO }],
      },
      {
        region: "USA",
        members: [
          { name: "Mr. Uchenna Martin Igbokwe", role: "Institutional Relations Houston", photo: "/images/team/martin.webp", bio: MARTIN_BIO },
          { name: "Mr. Roland García", role: "Public Relations USA", photo: "/images/team/roland.webp", bio: "An expert in logistics and institutional relations based in Texas, with a specialization in the Rio Grande Valley region. He combines deep knowledge of cross-border trade, supply chains, and logistics infrastructure with a strong ability to engage with government entities, public agencies, and strategic partners. He advises companies on optimizing their operations, pursuing regional expansion, and navigating complex regulatory environments along the U.S.–Mexico border. His value proposition lies in building bridges between the private sector and institutions to drive economic growth and enhance the logistics competitiveness of the Rio Grande Valley." },
          { name: "Mr. Alberto Pérez", role: "Institutional Relations USA", photo: "/images/team/alberto.webp", bio: "City Manager with experience in municipal executive leadership and the strengthening of government operations, recognized for driving the modernization of systems and processes in the city of Mercedes. He has worked alongside municipal leaders and teams on projects aimed at economic growth and the improvement of public services. He stands out for his ability to build local, regional and international alliances that broaden the impact of urban development. His approach combines efficient public management, administrative innovation and a strategic vision of institutional cooperation. He brings to his consulting work solid experience in local governance and in building partnerships for the sustainable growth of communities." },
        ],
      },
      {
        region: "Latin America",
        members: [
          { name: "Arch. Eric Escala", role: "International Relations Argentina", photo: "/images/team/eric.webp", bio: "He has extensive networking on virtually all continents at the diplomatic, religious, and institutional levels defending and promoting the Continuing Anglican Church. He has two doctorates in Philosophy and Theology. He works with the International Chamber of Commerce and is a member of the international interfaith movement that unites all the faiths of the world." },
          { name: "Mrs. Minerva Lara Batista", role: "Institutional Relations Panama", photo: "/images/team/minerva.webp", bio: "She has worked internationally as an Ambassador for more than 30 years in different countries between Europe and Latin America. Specialized in humanitarian projects related to social and health assistance." },
          { name: "Gen. Raúl Silva Albán", role: "Institutional Relations Perú", photo: "/images/team/raul.webp", bio: "Second General Commander of the Northern Military Region, General of the Peruvian Army and former head of the VI Jungle Brigade. Expert in intergovernmental relations and development in mining, infrastructure and investment." },
          { name: "Mr. Erick Whittingham", role: "International Project Consultant Panama", photo: "/images/team/erick.webp", bio: "Bachelor of Finance and Banking, and a Bachelor in Philosophy, History and Religion. Erick Whittingham has extensive experience in the banking sector, standing out as a Project Consultant in Latin America, Europe and Asia. His career includes the management of complex export and import processes between different nations, optimizing international commercial procedures. His ability to combine his financial knowledge with a deep understanding of historical and cultural dynamics has allowed him to lead strategic initiatives with a holistic and effective approach." },
          { name: "Mr. Alex López Corado", role: "International Relations Latin America", photo: "/images/team/alex.webp", bio: "Multifaceted executive with a strong track record in strategic commercial management across insurance, telecommunications, and creative industries. He has led customer service and business development at leading organizations, complemented by experience in audiovisual production and events. A specialist in commercial consulting, innovative insurance solutions, and customer experience, he combines top-tier commercial skills with technical-creative expertise. His communication, high-value relationship building, and multicultural adaptability enable him to lead successful initiatives internationally." },
          { name: "Mr. Luis Ariel López Villalba", role: "Geostrategy Latin America", photo: "/images/team/luisariel.webp", bio: "A former official from the Ministry of Security with a background in the Superintendency of Criminal Intelligence, where he gained extensive experience in strategic analysis, risk management, and the coordination of security operations. He currently serves as General Manager of his own security and corporate intelligence consultancy in Argentina, advising organizations on risk prevention, asset protection, and decision-making within complex environments. He combines his knowledge of the public sector with a results-oriented business perspective. His value proposition: providing strategic intelligence and tailored security solutions, characterized by confidentiality, professional rigor, and a proven track record." },
          { name: "Mr. Alejandro Pérez", role: "International Relations Argentina", photo: "/images/team/alejandro.webp", bio: "A lawyer specializing in Private International Law in Argentina and Latin America, with extensive experience in cross-border dispute resolution, international contracting, and the coordination of jurisdictions. He advises companies and individuals on international commercial transactions, arbitration, and the recognition of foreign judgments, combining technical rigor with a strategic business perspective for the region. His knowledge of legal frameworks across Latin America enables him to anticipate risks and devise effective solutions within diverse regulatory environments. He brings a global, practical legal perspective to his consulting work, focused on ensuring legal certainty and supporting his clients' international expansion." },
          { name: "Mr. Marco Cali", role: "International Relations Brazil & Arab Countries", photo: "/images/team/marco.webp", bio: "An expert consultant in international relations between Arab countries and Brazil, specializing in strengthening bilateral trade, economic diplomacy, and institutional cooperation. He acts as a strategic bridge between governments, companies, and chambers of commerce in both regions, facilitating partnerships, investments, and access to new markets. His deep understanding of the cultural, regulatory, and commercial landscapes of both blocs enables him to design effective and sustainable internationalization strategies. He brings to his consulting work an exceptional network of contacts and a practical perspective on business cooperation. His value proposition: transforming opportunities between the Arab world and Brazil into solid, long-lasting commercial relationships." },
          { name: "Mr. Paul de Baas", role: "Institutional Relations Suriname", photo: "/images/team/paul.webp", bio: "He is an institutional relations specialist from Suriname, with a solid academic background that began at the Mr. Dr. J. C. de Miranda College (1974) and was completed at the Universitaire Instellingen Antwerpen (1986). He possesses extensive business and management experience in the private sector, which provides him with a practical perspective on business operations and the institutional landscape in Suriname. His professional background combines expertise in academic and regulatory frameworks with the ability to forge alliances between the public and private sectors. He brings to his consulting work an exceptional network of contacts and a profound understanding of the institutional context in Suriname and the wider region. His value proposition lies in building strategic institutional bridges to foster business development and international cooperation." },
          { name: "Mr. Odair Correa", role: "Institutional Relations Brazil", photo: "/images/team/odair.webp", bio: "Odair Santos Corrêa is a Brazilian political leader and public administrator with an extensive background in the political life of the state of Pará (PA). Between 1990 and 2014, he participated in eight electoral contests, running for positions including state deputy, federal deputy, vice-governor, and city councilor. Elected vice-governor in 2006, he played a role in executive management and regional institutional coordination. His experience encompasses electoral campaign management, resource administration, and public communication, providing him with firsthand knowledge of the political and territorial dynamics of the Brazilian Amazon. He brings to his consulting work a practical perspective on the public sector, along with a robust network of contacts within the political and regional spheres. His value proposition: strategic advisory services in institutional relations and governance in Brazil." },
          { name: "Mrs. Arlis Buitrago", role: "Institutional Relations Colombia", photo: "/images/team/arlis.webp", bio: "A professional, ethical, and competent attorney with experience providing counsel to municipal governments in the area of tax oversight—optimizing tax collection and strengthening the fiscal management of public entities. She is distinguished by her ability to construct robust, persuasive arguments, as well as her expertise and training in conflict resolution and negotiation. Her approach combines legal rigor, a strategic vision, and a commitment to public service, enabling her to anticipate risks and design effective solutions within complex regulatory environments. She brings a practical perspective on municipal tax law and institutional management to her consulting work. Her value proposition: high-level legal counsel focused on collection efficiency and the effective resolution of conflicts." },
        ],
      },
      {
        region: "Caribbean",
        members: [{ name: "Mr. Wilfredo Portal Gómez", role: "International Relations Caribbean", photo: "/images/team/wilfredo.webp", bio: "An entrepreneur with over 20 years of experience across the commodities, construction, international finance, hospitality, and international trade sectors, with a proven track record in business leadership and the expansion of operations in diverse markets. His profile combines strategic vision, multisectoral management expertise, and a deep understanding of global trade and investment dynamics. He has led projects integrating international financing, infrastructure development, and cross-border commercial operations, demonstrating both robustness and strong execution capabilities. He brings a practical, global business perspective to consulting, focused on value creation and the identification of opportunities within ever-changing environments. His value proposition: high-level strategic advisory for companies looking to grow, diversify, and expand internationally." }],
      },
      {
        region: "Africa",
        members: [
          { name: "Abraham Torty, M.Sc., MBA, BBA", role: "Institutional Relations Ghana", photo: "/images/team/abraham.webp", bio: "Expert in International Business Facilitation and Financial Services, with 30 years of experience working across West Africa in the sectors of Oil & Gas, Manufacturing, IT & Corporate Service, Products Marketing & Promotion and Business Mgt Consultancy. He is a specialist in: Institutional Relations in Public and Private spheres, Business Mgt, Consultancy & Development and Corporate strategy." },
          { name: "Mr. Peter Kimani", role: "Institutional Relations Kenya", photo: "/images/team/peter.webp", bio: "Experienced executive director in international areas in all Central and South Africa, with more than 30 years of activity in Kenya working in fields such as banking, logistic, global haulage and manufacturing. Large experience in institutional relations in public and private spheres as well as in the banking system." },
          { name: "Mr. Uchenna Martin Igbokwe", role: "Institutional Relations Nigeria", photo: "/images/team/martin.webp", bio: MARTIN_BIO },
          { name: "Mr. Rixy Machika", role: "Institutional Relations Malawi & South Africa", photo: "/images/team/rixy.webp", bio: "Master of Science in International Trade Policy and Trade Law - Lund University. Advanced Postgraduate Diploma in International Trade Policy and Trade Law - Lund University. Bachelor of Science in Statistics and Earth Science - University of Malawi. Versatile professional specializing in structural transformation, business development, project preparation and development, investment, trade and infrastructure finance, mining and trade policy and law. Proficient in driving global economic growth through strategic expertise." },
          { name: "Crispin Manuel, MBA", role: "Institutional Relations Equatorial Guinea", photo: "/images/team/manuel.webp", bio: "Expert in intergovernmental relations, telecommunications engineering and data processing. Dedicated to the management of international relations in the context Central African." },
        ],
      },
      {
        region: "Maghreb",
        members: [{ name: "Mr. Ali El Aallaoui", role: "Geostrategy Maghreb", photo: "/images/team/ali.webp", bio: "He is a researcher, writer, and geopolitical analyst. He earned a PhD in International Law and International Relations in March 2007 from the University of Casablanca, Morocco. His areas of specialization are international relations, geopolitics, international law, and sociology. He has published numerous works on Morocco’s foreign policy, the Western Sahara conflict, relations between African nations, and international diplomacy. His work has appeared on various platforms and in media outlets such as openDemocracy, the Robert Lansing Institute, Modern Diplomacy, Haaretz, The Diplomatist, Galicia Digital, Reino de Valencia, and La Nouvelle Chronique, among other journals and publications." }],
      },
      {
        region: "Mashreq",
        members: [{ name: "Mr. Eyal Pinko", role: "Geostrategy Mashreq", photo: "/images/team/eyal.webp", bio: "A professional with over 30 years of experience in intelligence, cybersecurity, national security, and naval warfare, recognized for leading and delivering strategic solutions within complex and dynamic environments. His background encompasses experience across the Israeli security apparatus, academia, and the corporate sector, where he has applied his expertise and strategic vision to help clients achieve their objectives and missions. He brings a proven track record of leadership in business intelligence, national security, and cybersecurity, including experience in managing teams of experts and publishing cutting-edge research on migration, security, and geopolitics. Furthermore, he serves as a speaker, correspondent, board member, and consultant for various media outlets and organizations, focusing on cyber, intelligence, and defense strategy. His mission is to contribute to the dissemination of knowledge and solutions that address the most pressing global challenges." }],
      },
      {
        region: "India, Australia & Oceania",
        members: [
          { name: "Mr. Srinivasan Venkataraman", role: "Institutional Relations India, Australia & Oceania", photo: "/images/team/vasan.webp", bio: "B.Tech (Electrical), M.Tech (Computer Science), MBA (Melbourne University, Australia). Specialist in IT Security Policy & Standards implementation, Risk Analysis and Mitigation Strategies, avoiding Financial & Reputational Loss. He has worked in the Banking Sector, with emphasis on Fraud Prevention and Control. Expert in evaluating and implementing new technologies, with private - public equity, with special interest in Community Health Planning, Medical & Technological Advances, Environment Protection and Waste Management." },
        ],
      },
      {
        region: "Arab World",
        members: [
          { name: "Mr. Ehab Sleit", role: "Institutional Relations Arab World", photo: "/images/team/ehab.webp", bio: "Ehab Sleit is Egyptian and works representing the Royal House of Al-Qassemi of RAK in the Emirates. He has his own Real Estate company associated with Sheikh Faisal Al-Qassemi, and is an expert in internationalization within the Arab world. He is a good friend and an excellent negotiator." },
        ],
      },
    ],
  },
];
