export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  instagramLink: string;
  logo: string;
  images: string[];
}

export interface PreviousProject {
  id: string;
  name: string;
  description: string;
  logo: string;
}

// Import current project logos
import nitaraLogo from "@/assets/projects/nitara-logo.png";
import nooraniLogo from "@/assets/projects/noorani-logo.png";
import riwayatLogo from "@/assets/projects/riwayat-logo.png";
import ikhtiyaarLogo from "@/assets/projects/ikhtiyaar-logo.png";
import dharangLogo from "@/assets/projects/dharang-logo.png";

// Import current project images
import nitara1 from "@/assets/projects/nitara-1.jpg";
import nitara2 from "@/assets/projects/nitara-2.jpg";
import noorani1 from "@/assets/projects/noorani-1.jpg";
import noorani2 from "@/assets/projects/noorani-2.jpg";
import riwayat1 from "@/assets/projects/riwayat-1.jpg";
import riwayat2 from "@/assets/projects/riwayat-2.jpg";
import ikhtiyaar1 from "@/assets/projects/ikhtiyaar-1.jpg";
import ikhtiyaar2 from "@/assets/projects/ikhtiyaar-2.jpg";
import dharang1 from "@/assets/projects/dharang-1.jpg";
import dharang2 from "@/assets/projects/dharang-2.jpg";

// Import previous project logos
import muradLogo from "@/assets/projects/murad-logo.png";
import zaafranLogo from "@/assets/projects/zaafran-logo.png";
import inaraLogo from "@/assets/projects/inara-logo.png";
import dhreyaLogo from "@/assets/projects/dhreya-logo.png";
import ikhtiyaarOldLogo from "@/assets/projects/ikhtiyaar-old-logo.png";

export const currentProjects: Project[] = [
  {
    id: "nitara",
    name: "Project Nitara",
    shortDescription: "Founded in 2023, Project Nitara is a student-led initiative creating mycelium-based, compostable alternatives to styrofoam and plastic. Nationally recognized for its innovation, it has earned multiple accolades and, in 2025, launched Parali Paper to transform crop stubble into eco-friendly paper, tackling pollution and supporting rural livelihoods. Through circular innovation, Nitara advances UN Sustainable Development Goals and envisions a future shaped by nature-driven sustainability.",
    longDescription: `Launched in 2023, Project Nitara is a student-led sustainability initiative creating mycelium-based packaging that is compostable, biodegradable, and a viable alternative to styrofoam and plastic. Its innovation has earned multiple accolades, including wins at the Unpollute Sustainability Conclave, top 40 in the IIT Madras Ideas2Impact Challenge, top 5 in the Enactus National Exposition 2023, and recognition in several national competitions.

In 2025, Nitara expanded its impact with Parali Paper, a new initiative transforming crop stubble into eco-friendly paper — addressing both stubble burning pollution and rural livelihood challenges through circular innovation. By aligning with multiple Sustainable Development Goals (SDGs) and prioritizing measurable impact, Project Nitara continues its mission to redefine packaging and material use for a cleaner, more responsible future.`,
    instagramLink: "https://www.instagram.com/project.nitara",
    logo: nitaraLogo,
    images: [nitara1, nitara2],
  },
  {
    id: "noorani",
    name: "Project Noorani",
    shortDescription: "Launched to blend sustainability with creativity, Project Noorani upcycles floral waste from the Yamuna banks and urban temples into naturally dyed fabrics and handcrafted stationery. Using blooms like marigold, rose, and hibiscus, it creates vibrant eco-printed textiles that champion sustainable fashion and reduce reliance on synthetic dyes. By turning discarded flowers into high-value products, Noorani advances the circular economy, celebrates cultural craftsmanship, and redefines waste as a resource.",
    longDescription: `Project Noorani is where sustainability meets creativity. This initiative upcycles floral waste collected from the Yamuna banks and urban temples into naturally dyed fabrics and handcrafted stationery. By using flowers like marigold, rose, and hibiscus, we create vibrant hues for eco-printed textiles, promoting sustainable fashion and reducing the environmental burden of synthetic dyes. The project supports a circular economy by transforming what would otherwise be discarded into high-value products with a strong aesthetic and ecological appeal.

Our range of products-scarves, pouches, greeting cards, and notebooks-serves not just as eco-conscious merchandise, but also as a reminder of the beauty of reuse. With each item, we advocate for mindful consumption, celebrate cultural craftsmanship, and spread awareness about nature-friendly design practices. Through Noorani, we are redefining waste as a resource and fashion as a form of advocacy.`,
    instagramLink: "https://www.instagram.com/project.noorani",
    logo: nooraniLogo,
    images: [noorani1, noorani2],
  },
  {
    id: "riwayat",
    name: "Project Riwayat",
    shortDescription: "Project Riwayat transforms fabric waste and organic materials into durable, lightweight eco-bricks with excellent thermal insulation, ideal for low-cost housing, pavements, and public infrastructure. By reducing landfill pressure and dependence on traditional materials, it promotes green architecture and urban sustainability. In collaboration with Nef's Finds for textile scrap collection, Riwayat merges engineering innovation with environmental responsibility, positioning itself as a solution to urban waste and a step toward responsible city planning.",
    longDescription: `Project Riwayat reimagines construction by converting fabric waste and organic materials into durable, lightweight, and sustainable bricks. These eco-bricks offer excellent thermal insulation and are suitable for applications such as low-cost housing, pavements, outdoor furniture, and public infrastructure. Designed to ease pressure on landfills and reduce reliance on traditional building materials, Riwayat supports green architecture and urban sustainability.

Currently collaborating with Nef's Finds to collect textile scraps, the project aligns with our mission of promoting a circular economy. Every brick manufactured represents a fusion of engineering innovation and environmental consciousness. Riwayat is not only an answer to growing urban waste but also a step toward responsible city planning. As the demand for affordable and eco-friendly construction rises, this initiative positions itself at the intersection of technology, sustainability, and community welfare.`,
    instagramLink: "https://www.instagram.com/projectriwayat",
    logo: riwayatLogo,
    images: [riwayat1, riwayat2],
  },
  {
    id: "ikhtiyaar",
    name: "Project Ikhtiyaar",
    shortDescription: "Launched in 2024, Project Ikhtiyaar repurposes used coffee grounds into sustainable and versatile products, giving waste a meaningful second life. The project creates fuel-efficient coffee coal as an eco-friendly alternative to conventional fuels and crafts coffee-clay items such as trays, coasters, planters, and jewellery that combine functionality with aesthetics. By blending innovation with sustainability, Ikhtiyaar reduces environmental harm, promotes conscious consumer choices, and showcases how everyday waste can be transformed into valuable resources that fit seamlessly into modern living.",
    longDescription: `Project Ikhtiyaar addresses an often-overlooked waste stream-used coffee grounds-by repurposing them into eco-friendly materials. These include handcrafted clay products and fuel-efficient coffee briquettes that offer a sustainable alternative to conventional fuels. By giving a second life to discarded grounds, the project helps combat landfill overflow, reduce carbon emissions, and inspire responsible waste disposal practices in urban settings.

The project has already made waves at national and international platforms, reaching the Top 4 Early Stage Finalists at the Enactus Nationals 2024 and winning the BRICS Youth Entrepreneurship Idea Competition 2025. Ikhtiyaar champions innovation in waste valorization and merges artistic expression with environmental responsibility. With a clear vision for growth, the project aims to scale its operations and introduce a new wave of eco-conscious solutions in both homes and industries.`,
    instagramLink: "https://www.instagram.com/project_ikhtiyaar",
    logo: ikhtiyaarLogo,
    images: [ikhtiyaar1, ikhtiyaar2],
  },
  {
    id: "dharang",
    name: "Project Dharang",
    shortDescription: "Launched in 2020, Project Dharang is a women-led initiative empowering underserved communities through sustainable craftsmanship. Starting with reusable tote bags made from upcycled fabric, it provides skill training, dignified income, and a plastic-free alternative for everyday use. Now expanded to handcrafted diaries from recycled paper, Dharang blends tradition with innovation, making sustainability both accessible and aspirational while championing women's economic empowerment.",
    longDescription: `Launched in 2020, Project Dharang is a women-led initiative that empowers underserved communities by turning sustainable craftsmanship into livelihood. Beginning with the creation of reusable tote bags made from upcycled fabric, the project provides skill training, economic opportunities, and a dignified income to women in the Delhi NCR region. The bags, designed to replace single-use plastics, offer both functional utility and a sustainable lifestyle solution.

As the project evolved, it expanded its portfolio to include handcrafted diaries made from recycled paper-blending traditional techniques with creative innovation. With over 200 tote bags sold and more than 10 stalls hosted across Delhi, Dharang has made sustainability both accessible and aspirational. The initiative is a testament to the power of design thinking and grassroots impact, combining environmental stewardship with women's economic empowerment to build a more equitable and conscious society.`,
    instagramLink: "https://www.instagram.com/projectdharang",
    logo: dharangLogo,
    images: [dharang1, dharang2],
  },
];

export const previousProjects: PreviousProject[] = [
  {
    id: "murad",
    name: "Project Murad",
    description: "Project Murad transforms single-use and multi-layered plastics into durable bricks, reflecting Enactus Miranda House's commitment to innovative, sustainable, and socially impactful solutions.",
    logo: muradLogo,
  },
  {
    id: "zaafran",
    name: "Project Zaafran",
    description: "Launched in 2013, Zaafran empowers women survivors of domestic violence by producing FSSAI-accredited organic spices, enabling financial independence and renewed livelihoods.",
    logo: zaafranLogo,
  },
  {
    id: "inara",
    name: "Project Inara",
    description: "Project Inara was an entrepreneurial venture that manufactured solar-powered bulbs to provide affordable, sustainable lighting to unilluminated areas, advancing clean energy access.",
    logo: inaraLogo,
  },
  {
    id: "dhreya",
    name: "Project Dhreya",
    description: "Launched in 2017, Project Dhreya empowered the cobbler community through diary-making and later evolved to convert crop waste into biomass briquettes, promoting recycling and renewable energy.",
    logo: dhreyaLogo,
  },
  {
    id: "ikhtiyaar-old",
    name: "Project Ikhtiyaar (Original)",
    description: "Established in 2017, Project Ikhtiyaar began with the goal of utilising the hidden potential of water hyacinth, an invasive weed, by converting it into organic manure.",
    logo: ikhtiyaarOldLogo,
  },
];

export const achievements = [
  {
    title: "IIT Madras Ideas to Impact 2",
    description: "Selected for the prestigious 'Ideas to Impact 2' program by IIT Madras, receiving ₹50,000 in funding and mentorship to develop a small-scale manufacturing facility for Nitara's prototype. The program culminates with a pitch at IIT Madras, with potential selection for the Carbon Zero Challenge offering additional ₹1,00,000 funding and business scaling support.",
  },
  {
    title: "Enactus National Exposition 2024",
    description: "Project Ikhtiyaar was selected among the Top 4 Finalists in the Early Stage League at the Enactus National Exposition 2024. Project Ikhtiyaar won the BRICS Youth Entrepreneurship Idea Competition 2025, supported by the Global Counter Terrorism Council and the Ministry of Youth Affairs and Sports.",
  },
  {
    title: "Legacy Award 2024",
    description: "Enactus Miranda House received the Legacy Award at the Enactus Nationals 2024, recognizing a decade of transformative impact since 2011.",
  },
  {
    title: "Sustainability Conclave: Unpollute",
    description: "Project Nitara secured 1st place at the Sustainability Conclave: 'Unpollute' organized by STEP, winning a cash prize of ₹15,000 for biodegradable innovation.",
  },
  {
    title: "Araaish Merchandise Line",
    description: "Developed a hand-embroidered merchandise line, Araaish, celebrating the craftsmanship of women artisans and slow fashion principles.",
  },
  {
    title: "Sustainable Campus Merchandise",
    description: "Designed sustainable campus merchandise, ethically produced by women-led teams, reinforcing conscious consumerism in educational institutions.",
  },
  {
    title: "Influencer Partnerships",
    description: "Partnered with micro-influencers reaching over 30,000 followers to amplify awareness of women-led entrepreneurship and mindful living.",
  },
  {
    title: "Multiple Grants Received",
    description: "Received several grants: Mahindra Rise Enactus Competition Grant (2014 & 2015) – ₹40,000, BlueDart Empowering Competition Grant (2017), Walmart Grant for Project Zaffran (2013 & 2015) – ₹16,000, KPMG Ethics Grant – ₹50,000",
  },
];

export const aboutContent = {
  whoWeAre: `Enactus is a global, student-led nonprofit dedicated to creating positive change through entrepreneurial action since 1975. With a presence in over 1,700 universities across 36 countries and more than 72,000 active members, Enactus empowers the next generation of leaders to solve the world's most pressing challenges through innovation, sustainability, and community-centric approaches.

At Enactus Miranda House, we are a vibrant team of 60+ changemakers committed to building a sustainable future. Our mission is to turn waste into wonder-transforming discarded materials into economically viable products while uplifting marginalized communities. Each of our initiatives is designed not only to reduce environmental impact but also to foster inclusive development.`,
};

export const impresaContent = {
  description: `IMPRESA is the annual flagship fest of Enactus Miranda House-a vibrant two-day extravaganza that brings together passionate changemakers from across the country. Designed to celebrate innovation, sustainability, and social entrepreneurship.

IMPRESA features a range of dynamic competitions and events that attract student participants from diverse institutions nationwide. It serves as a collaborative platform where young, purpose-driven minds unite to explore impactful solutions for a better, greener future.

The fest is also known for its inspiring speaker sessions, featuring distinguished entrepreneurs and thought leaders. Notable past speakers include Gaurang G., co-founder of FOMO and Shark Tank India Season 3 alum; Nefertari Joshi, founder of Nef's Finds; and digital creator Avanti Nagraal, among many others.

Through these enriching dialogues and interactive sessions, IMPRESA fosters a spirit of cooperation and creativity-empowering youth to lead with vision, empathy, and sustainable ambition. Impresa draws enthusiastic participation from across the country. Renowned for its vibrant spirit and stellar line-up, it remains one of the most awaited events of the year.`,
};

export const facultyContent = {
  principal: {
    name: "Prof. Bijayalaxmi Nanda",
    title: "Principal, Miranda House",
    note: `It is a matter of great pride and joy to extend my heartfelt message to Enactus Miranda House.
The Enactus platform at our college has grown into a vibrant community of socially conscious students who embody the ethos of entrepreneurship with purpose. What sets this journey apart is the ability of our students to channel their creativity and intellect towards building sustainable solutions that transform lives, particularly of those at the margins.

Miranda House has always encouraged its students to think critically, engage deeply with societal challenges, and use their talents for the larger good. Enactus has taken these ideals forward by demonstrating how entrepreneurial ideas, rooted in empathy, can empower communities, enhance livelihoods, and protect our environment. Through projects that celebrate local traditions, innovate for sustainability, and bridge the gap between opportunity and need, the team has reaffirmed that true leadership lies in serving others.

In today's world—marked by inequality, climate crisis, and social divides—the role of young changemakers is more critical than ever. I urge our Enactus members to continue this journey of learning and impact with humility, courage, and resilience. Let every project be a step towards creating a world that is equitable, sustainable, and compassionate.

To the visitors of this website, I extend a warm welcome. As you explore the work of Enactus Miranda House, I hope you will find not only a record of achievements but also a source of inspiration. This is a story of youthful energy, guided by values and vision, can spark change that lasts.

With my best wishes for continued success,`,
  },
  convenor: {
    name: "Dr. Malabika Pal",
    title: "Convenor, Enactus Miranda House",
    note: `I am happy to write the inaugural note for the website of Enactus Miranda House (MH). In the past five years that I have been actively involved with the activities of the Society, I have witnessed its steady growth. The credit for this goes to the batches of enterprising students who have contributed to its progress, with each batch passing on the baton to the next having added a number of new ideas to the pool. I need to emphasize that our Principal, Prof. Bijayalaxmi Nanda, has been very supportive and encouraged and facilitated it at every stage.

The aim of Enactus is to collaborate with the marginalized sections of the population, particularly women who are unemployed and help them to carry on projects that become self-sustainable in the long-run. Enactus has attempted to provide the ideas and continues to handhold till profits are enough to sustain households. In this endeavor, a number of projects have been started and have reached different stages of maturity. This journey will be put forth in this website.

From being entirely student-run, Enactus MH is now poised to take on greater challenges as it ventures into domains in which other higher educational institutions have come forward to offer their expertise. We are thankful to IIT, Madras and ISB, Hyderabad for showing us ways to explore possibilities of mentorship and financial assistance. It is our endeavour to increase our own faculty involvement so that the different requirements of the projects can be addressed with as much in-house expertise as we can provide.

The website will provide a snapshot of all the activities being planned and executed and we hope it will act as a catalyst to further its scope and reach. I congratulate all the students, past and present, who have been working tirelessly and I hope that their collective energies will help Enactus MH to make a significant intervention to take at least a few households above the poverty line and help them lead meaningful lives without doles from others.`,
  },
  advisors: [
    { name: "Dr Somdutta Sinha Roy", title: "Faculty Advisor" },
    { name: "Dr Navpreet Kaur", title: "Faculty Advisor" },
    { name: "Dr Sunita Meena", title: "Faculty Advisor" },
  ],
};

export const socialLinks = {
  instagram: "https://www.instagram.com/enac.soc.mh/?hl=en",
  linkedin: "https://www.linkedin.com/company/enactus-miranda-house-chapter/",
  youtube: "https://www.youtube.com/@EnactusMH",
  email: "enactus@mirandahouse.ac.in",
};
