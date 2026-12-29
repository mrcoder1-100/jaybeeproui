export type BlogCategory =
  | "All"
  | "AI & Legal Tech"
  | "Criminal & BNS"
  | "Civil & CPC"
  | "Constitutional & Rights"
  | "Property & Contracts"
  | "Corporate & Trade";

export interface BlogArticle {
  id: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  category: Exclude<BlogCategory, "All">;
  image: string;
}

function art(
  id: string,
  title: string,
  summary: string,
  author: string,
  date: string,
  category: Exclude<BlogCategory, "All">
): BlogArticle {
  return {
    id,
    title,
    summary,
    author,
    date,
    category,
    image: "/images/blog/blog-default.png",
  };
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "All",
  "AI & Legal Tech",
  "Criminal & BNS",
  "Civil & CPC",
  "Constitutional & Rights",
  "Property & Contracts",
  "Corporate & Trade",
];

export const BLOG_ARTICLES: BlogArticle[] = [
  art(
    "tattoo-copyright-india",
    "The Human Body as a Canvas: Who Owns the Copyright in a Tattoo Under Indian Law?",
    "Tattoos are more than personal expressions of identity; they can also represent original artistic creations protected under copyright law. But who owns the copyright in a tattoo – the tattoo artist who creates the design or the individual who wears it? This article examines the copyright implications of tattoo designs under the Indian Copyright Act, 1957, including originality, ownership, commissioned works, infringement and moral rights. It explores relevant statutory provisions, including Sections 2(c), 13, 17, 51, 52 and 57, alongside important judicial decisions such as R.G. Anand v. Delux Films, Eastern Book Company v. D.B. Modak and Cryogas Equipment Pvt. Ltd. v. Inox India Ltd. The article also considers international tattoo copyright disputes, including Solid Oak Sketches v. 2K Games and Whitmill v. Warner Bros., while addressing the relationship between intellectual property rights and an individual's bodily autonomy.",
    "Varun (B.A, L.L.B)",
    "23 December 2026",
    "Property & Contracts"
  ),
  art(
    "lease-vs-licence",
    "Lease vs Licence in Indian Property Law: How Do Courts Determine the True Nature of Occupation?",
    "This article explains the legal distinction between a lease and a licence under Indian property law. It examines Sections 105 and 107 of the Transfer of Property Act, 1882, and Sections 52, 59 and 60 of the Indian Easements Act, 1882. It explores how Indian courts determine the true nature of occupation by analysing the intention of the parties, exclusive possession, control retained by the owner and the rights created under an agreement. The article also discusses important Supreme Court judgments, including Associated Hotels of India Ltd. v. R.N. Kapoor, Rajbir Kaur v. S. Chokesiri & Co. and the recent Vivekananda Kendra decision (2026 INSC 199).",
    "Adv. Manasa Sompalli (B.A, L.L.B)",
    "21 December 2026",
    "Property & Contracts"
  ),
  art(
    "warrantless-arrest-bnss",
    "Warrantless Arrest Under BNSS 2023: Legal Provisions, Constitutional Safeguards & Supreme Court Guidelines",
    "This article examines the legal framework governing warrantless arrests under the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023, and the constitutional safeguards protecting individual liberty under Articles 21 and 22 of the Indian Constitution. It explains the provisions of Section 35 BNSS, including the conditions for arrest without a warrant, the notice of appearance procedure, and special protections for elderly and infirm individuals. It also analyses landmark Supreme Court judgments, including Joginder Kumar, Arnesh Kumar, Satender Kumar Antil, Pankaj Bansal, Prabir Purkayastha, Vihaan Kumar, and Mihir Rajesh Shah, and presents a practical ten-point first-remand checklist for defence lawyers.",
    "Adv. Manasa Sompalli (B.A, L.L.B)",
    "15 December 2026",
    "Criminal & BNS"
  ),
  art(
    "delayed-payments-msme",
    "Delayed Payments to MSMEs in India: Are Legal Remedies Under the MSMED Act Effective?",
    "Delayed payments remain a major challenge for Micro and Small Enterprises (MSEs) in India, despite strong legal protections under the MSMED Act, 2006. This article examines the effectiveness of statutory remedies, including the 45-day payment rule under Section 15, compound interest under Section 16, the Micro and Small Enterprises Facilitation Council (MSEFC), and the 75% pre-deposit requirement under Section 19. It also analyses the impact of Section 43B(h) of the Income-tax Act, Supreme Court judgments, MSME Samadhaan data, enforcement challenges, and possible reforms.",
    "Adv. Dharshini (B.A, L.L.B)",
    "14 December 2026",
    "Corporate & Trade"
  ),
  art(
    "who-owns-what-ai-creates",
    "Who Owns What AI Creates? Understanding Copyright, Ownership and Creativity in the Age of Artificial Intelligence",
    "Artificial Intelligence has transformed content creation, making it easier than ever to generate images, music, artwork, logos and written content. But who owns the rights to these AI-generated creations? This article explores the legal challenges surrounding AI-generated content under Indian copyright law, particularly Section 2(d)(vi) of the Copyright Act, 1957, examining human authorship, originality, AI training data, copyright infringement, and practical steps to protect intellectual property rights when using AI tools.",
    "Samiksha (B.A, L.L.B)",
    "11 December 2026",
    "AI & Legal Tech"
  ),
  art(
    "rights-dont-log-off",
    "Your Rights Don't Log Off: Understanding Human Rights in the Digital Age",
    "The digital world has transformed how we communicate, work, learn and access information, while creating new challenges involving privacy, online safety, freedom of expression, artificial intelligence, algorithmic discrimination and digital inequality. This article explores how fundamental human rights extend beyond the physical world into our online lives, highlighting India's constitutional protections and relevant legal frameworks.",
    "Samiksha (B.A, L.L.B)",
    "11 December 2026",
    "Constitutional & Rights"
  ),
  art(
    "changing-landscape-criminal-law",
    "The Changing Landscape of Criminal Law in India: Understanding the BNS, BNSS and BSA Reforms",
    "India's criminal justice system underwent a significant transformation on 1 July 2024 with the introduction of three new criminal laws: the Bharatiya Nyaya Sanhita (BNS), 2023, the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023, and the Bharatiya Sakshya Adhiniyam (BSA), 2023. Replacing the colonial-era IPC, CrPC and Indian Evidence Act, this article examines major legislative changes, their impact on investigation, bail, trials and electronic evidence, and implementation challenges.",
    "Adv. Dharshini (B.A, L.L.B)",
    "10 December 2026",
    "Criminal & BNS"
  ),
  art(
    "criminalization-digital-strikes",
    "The Criminalization of Digital Strikes in India: Section 163 BNSS, Gig Workers, and Public Order",
    "This article examines the growing use of Section 163 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023, to regulate digital strikes and collective online protests in India, exploring how coordinated app log-offs by gig workers are treated as public-order concerns and the balance with constitutional freedoms and labour rights.",
    "Manasa Sompalli (B.A, L.L.B)",
    "9 December 2026",
    "Constitutional & Rights"
  ),
  art(
    "ai-occupational-safety-dpdp",
    "AI, Occupational Safety and Data Privacy in Indian Law Firms: Navigating the OSH&WC Code, 2020 and DPDP Act, 2023",
    "This article examines the legal and regulatory challenges of deploying Artificial Intelligence (AI) for occupational safety and health in Indian law firms under the OSH&WC Code, 2020 and the Digital Personal Data Protection (DPDP) Act, 2023, including employer accountability, employee data privacy, workplace surveillance, and a practical compliance roadmap.",
    "Manasa Sompalli (B.A, L.L.B)",
    "7 December 2026",
    "AI & Legal Tech"
  ),
  art(
    "delimitation-bills-2026",
    "The Delimitation Bills of 2026: Expanding Parliament, Protecting State Representation and Implementing Women's Reservation",
    "India's proposed Delimitation Bills of 2026 seek to increase the strength of the Lok Sabha to 850 members and State Legislative Assemblies to 650 members, preserve relative representation until 2051, and operationalise one-third reservation for women in elected legislatures.",
    "Manasa Sompalli (B.A, L.L.B)",
    "4 December 2026",
    "Constitutional & Rights"
  ),
  art(
    "deepfakes-and-law-india",
    "Deepfakes and the Law in India: Is the Existing Legal Framework Adequate?",
    "This article examines whether India's existing legal framework under the IT Act, 2000, BNS 2023, IT Rules 2021, and DPDP Act 2023 is equipped to address deepfakes, non-consensual intimate imagery, election misinformation, and personality rights, making the case for a dedicated Synthetic Media Act.",
    "Darshini (B.A, L.L.B)",
    "3 December 2026",
    "AI & Legal Tech"
  ),
  art(
    "accessibility-is-a-right",
    "Accessibility Is a Right, Not a Favour: Is India's Digital World Truly Inclusive?",
    "This article explores digital accessibility as a fundamental right under the Rights of Persons with Disabilities (RPwD) Act, 2016, examines the Supreme Court's landmark judgment in Rajive Raturi v. Union of India, and highlights why universal design is essential to Digital India.",
    "Samiksha (B.A, L.L.B)",
    "2 December 2026",
    "Constitutional & Rights"
  ),
  art(
    "aadhaar-fingerprint-kerala-hc",
    "Aadhaar-Based Fingerprint Identification in Criminal Investigations: Legal Framework, Privacy Concerns and the Kerala High Court Ruling",
    "This article examines the legal framework governing the use of Aadhaar biometric data under Section 33 of the Aadhaar Act, 2016 and the Kerala High Court's 2026 ruling, contrasting Aadhaar matching with NAFIS criminal fingerprint databases.",
    "Manasa Sompalli (B.A, L.L.B)",
    "1 December 2026",
    "Criminal & BNS"
  ),
  art(
    "bail-vs-incarceration-article-21",
    "Bail vs. Incarceration in India: Understanding Personal Liberty, Article 21 and the Right to Bail",
    "This article explores the constitutional and legal framework governing bail and pre-trial incarceration under Article 21 and BNSS 2023, examining Maneka Gandhi, Hussainara Khatoon, Sanjay Chandra, and Satender Kumar Antil.",
    "Darshini (B.A, L.L.B)",
    "30 November 2026",
    "Criminal & BNS"
  ),
  art(
    "when-security-meets-liberty",
    "When Security Meets Liberty: Can India Protect the Nation Without Compromising the Constitution?",
    "This article explores the delicate balance between national security and individual liberty under Articles 14, 21 and 22, UAPA, NIA, and the Supreme Court's observations in Gulfisha Fatima v. State (NCT of Delhi).",
    "Samiksha (B.A, L.L.B)",
    "27 November 2026",
    "Constitutional & Rights"
  ),
  art(
    "metoo-movement-posh-act",
    "#MeToo Movement: Breaking the Silence, Challenging Power and Transforming the Fight Against Sexual Harassment",
    "This article explores the global and Indian impact of the #MeToo movement, important legal developments, the POSH Act 2013, the POCSO Act, due process, and institutional reform.",
    "Manasa Sompalli (B.A, L.L.B)",
    "26 November 2026",
    "Constitutional & Rights"
  ),
  art(
    "digital-forensics-bsa-63",
    "Can We Trust What We See on the Screen? The Challenges of Digital Forensics in Indian Criminal Trials",
    "This article examines the evidentiary challenges of digital forensics under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 (BSA), chain of custody, hash values, Anvar P.V. v. P.K. Basheer, and Arjun Panditrao Khotkar.",
    "Darshini (B.A, L.L.B)",
    "25 November 2026",
    "Criminal & BNS"
  ),
  art(
    "ai-witness-evidence-court",
    "The AI Witness: Can Artificial Intelligence Evidence Be Trusted in Court?",
    "This article explores how the Bharatiya Sakshya Adhiniyam, 2023 (BSA) governs electronic evidence, Section 63 certificates, cloned voices, deepfakes, and legal consequences of fabricated digital evidence.",
    "Samiksha (B.A, L.L.B)",
    "24 November 2026",
    "AI & Legal Tech"
  ),
  art(
    "balancing-free-speech-online-safety",
    "Balancing Free Speech and Online Safety in India: Constitutional Challenges in the Digital Age",
    "This article examines Article 19(1)(a) and Article 19(2) alongside Shreya Singhal v. Union of India (2015) and Anuradha Bhasin v. Union of India (2020) on intermediary liability, cyber harassment, and proportionality.",
    "Manasa Sompalli (B.A, L.L.B)",
    "23 November 2026",
    "Constitutional & Rights"
  ),
  art(
    "investor-expectations-expropriation",
    "Investor Expectations in Regulatory Expropriation Claims: A Comparative Analysis of India and Global Jurisdictions",
    "A comparative analysis across the US, UK, Singapore, Malaysia, Australia, UAE, and India examining legitimate expectations, FET, police powers, and India's 2016 Model BIT.",
    "Darshini (B.A, L.L.B)",
    "20 November 2026",
    "Corporate & Trade"
  ),
  art(
    "cross-border-odr-india-gcc",
    "Cross-Border Online Dispute Resolution (ODR): Understanding Jurisdiction, Arbitration and AI Across India, Malaysia, Singapore & GCC",
    "Explores Online Dispute Resolution (ODR) across India, Malaysia, Singapore, and the GCC countries under the New York Convention, Singapore Convention on Mediation, and AI-assisted dispute resolution.",
    "Sameeksha by AdvocatePro",
    "19 November 2026",
    "Corporate & Trade"
  ),
  art(
    "advocates-protection-act-india",
    "When Lawyers Become Victims: Is India Doing Enough to Protect Its Advocates?",
    "Examines state-level Advocates Protection Acts (Rajasthan 2023, Karnataka 2024, Telangana 2026) and the urgent need for a uniform National Advocates Protection Act to preserve the independence of the Bar.",
    "Manasa Sompalli (B.A, L.L.B) by AdvocatePro",
    "17 November 2026",
    "Constitutional & Rights"
  ),
  art(
    "ai-business-liability-india",
    "When AI Runs Your Business, Who Is Legally Responsible for Its Decisions?",
    "Explores legal liability for AI-driven business decisions under the Companies Act 2013, Indian Contract Act 1872, IT Act 2000, DPDP Act 2023, and Consumer Protection Act 2019.",
    "AdvocatePro Editorial",
    "16 November 2026",
    "Corporate & Trade"
  ),
  art(
    "sir-electoral-rolls-india",
    "Special Intensive Revision (SIR) of Electoral Rolls in India: Constitutional, Legal and Democratic Implications",
    "Analyses ECI powers under Article 324 and Section 21(3) of the Representation of the People Act, 1950, alongside ADR v. ECI (2026) and Form 6 safeguards.",
    "Darshini",
    "13 November 2026",
    "Constitutional & Rights"
  ),
  art(
    "india-eu-fta-legal-implications",
    "India–EU Free Trade Agreement: Legal Implications, WTO Compliance and India's Regulatory Challenges",
    "Examines tariff liberalisation, WTO compatibility, Article 253 treaty implementation, IP rights, digital trade, and the EU's Carbon Border Adjustment Mechanism (CBAM).",
    "Darshini (B.A, L.L.B)",
    "13 November 2026",
    "Corporate & Trade"
  ),
  art(
    "preventing-administrative-burnout",
    "Preventing Administrative Burnout: Let AI Handle the Paperwork, Not the Practice",
    "Explores how AI-powered tools simplify document review, research, preliminary drafting, and case organisation so lawyers can focus on strategy and clients while maintaining human oversight.",
    "AdvocatePro",
    "11 November 2026",
    "AI & Legal Tech"
  ),
  art(
    "trespass-under-bns-329-334",
    "Trespass Under BNS: Sections 329 to 334 Explained with Punishments and Examples",
    "Detailed explanation of criminal trespass, house-trespass, lurking house-trespass, six methods of house-breaking, and aggravated punishments under Sections 329–334 of BNS 2023.",
    "AdvocatePro",
    "6 November 2026",
    "Criminal & BNS"
  ),
  art(
    "order-xix-cpc-affidavits",
    "Order XIX CPC – Affidavits: Rules 1, 2 & 3 Explained with Examples",
    "Covers proof of facts by affidavit (Rule 1), cross-examination of deponents (Rule 2), and restrictions on hearsay and legal arguments in affidavits (Rule 3) under Order XIX CPC.",
    "AdvocatePro",
    "5 November 2026",
    "Civil & CPC"
  ),
  art(
    "online-dispute-resolution-india",
    "Online Dispute Resolution (ODR): The Better Way to Resolve Disputes in India",
    "Explores ODR's legal foundation under the Arbitration and Conciliation Act 1996, Mediation Act 2023, and IT Act 2000, and the role of AI in resolving commercial and consumer disputes.",
    "Samiksha Katyayan",
    "2 November 2026",
    "Corporate & Trade"
  ),
  art(
    "order-x-cpc-examination",
    "Order X CPC Explained: Examination of Parties by the Court | Rules 1–4",
    "Explains admissions and denials (Rule 1), oral examination (Rule 2), ADR reference (Rules 1A–1C), recording substance (Rule 3), and failure to appear (Rule 4) under Order X CPC.",
    "AdvocatePro",
    "26 October 2026",
    "Civil & CPC"
  ),
  art(
    "order-26-cpc-commissions",
    "Order 26 CPC – Commissions Explained: All Rules, Powers, Procedures & Examples",
    "Comprehensive guide to court commissions for witness examination, local/scientific investigations, ministerial acts, sale of movable property, accounts, and partition.",
    "AdvocatePro",
    "23 October 2026",
    "Civil & CPC"
  ),
  art(
    "mesne-profits-cpc-guide",
    "Mesne Profits Under the Code of Civil Procedure, 1908: Meaning, Calculation and Legal Principles",
    "Explains Section 2(12) CPC and Order XX Rule 12 procedures for claiming past, pendente lite, and future mesne profits, interest, and exclusion of wrongful possessor improvements.",
    "AdvocatePro",
    "22 October 2026",
    "Civil & CPC"
  ),
  art(
    "doctrine-of-proportionality",
    "Doctrine of Proportionality in Indian Law: Meaning, Four-Step Test, Constitutional Basis and Landmark Judgments",
    "Explains the four-step proportionality test rooted in Articles 14, 19, and 21 through Om Kumar v. Union of India, Modern Dental College, and K.S. Puttaswamy.",
    "AdvocatePro",
    "19 October 2026",
    "Constitutional & Rights"
  ),
  art(
    "doctrine-of-natural-justice",
    "Doctrine of Natural Justice: Meaning, Principles, Exceptions and Landmark Judgments in Indian Law",
    "Covers Audi Alteram Partem and Nemo Judex in Causa Sua, exceptions, Articles 14 and 21, and landmark rulings including A.K. Kraipak and Maneka Gandhi.",
    "AdvocatePro",
    "16 October 2026",
    "Constitutional & Rights"
  ),
  art(
    "doctrine-of-lis-pendens-52",
    "Doctrine of Lis Pendens under Section 52 of TPA: Meaning, Essentials, Effects and Exceptions",
    "Explains Section 52 of the Transfer of Property Act, 1882, rights of a transferee pendente lite, court-authorized transfers, and practical property litigation illustrations.",
    "AdvocatePro",
    "16 October 2026",
    "Property & Contracts"
  ),
  art(
    "feeding-grant-by-estoppel-43",
    "Doctrine of Feeding the Grant by Estoppel under Section 43 of the Transfer of Property Act, 1882",
    "Examines Section 43 TPA, Jumma Masjid v. Kodimaniandra Deviah (1962), and distinctions between Sections 43, 41, and 6(a) of the Transfer of Property Act.",
    "AdvocatePro",
    "15 October 2026",
    "Property & Contracts"
  ),
  art(
    "burden-and-onus-of-proof-bsa",
    "Doctrine of Burden of Proof and Onus of Proof under the Bharatiya Sakshya Adhiniyam, 2023",
    "Explains Sections 104 to 109 of the BSA, civil vs. criminal standards, facts within special knowledge, Anil Rishi v. Gurbaksh Singh, and Rangammal v. Kuppuswami.",
    "AdvocatePro",
    "13 October 2026",
    "Criminal & BNS"
  ),
  art(
    "order-xxv-cpc-security-costs",
    "Order XXV CPC – Security for Costs: Meaning, Rules, Conditions and Examples",
    "Covers Rule 1 conditions for directing plaintiffs to furnish security for defendant litigation costs and Rule 2 consequences and suit restoration.",
    "AdvocatePro",
    "12 October 2026",
    "Civil & CPC"
  ),
  art(
    "order-xxiv-cpc-payment",
    "Order XXIV CPC: Payment into Court – Complete Guide to Rules 1–4 with Examples",
    "Explains defendant deposits into court towards money claims, notice to plaintiff, cessation of interest, and cost allocation under Rules 1–4.",
    "AdvocatePro",
    "9 October 2026",
    "Civil & CPC"
  ),
  art(
    "order-xxi-cpc-execution",
    "Order XXI CPC Explained: Complete Guide to Execution of Decrees and Orders (Rules 1–106)",
    "Complete guide to enforcing civil decrees: execution petitions, attachment and sale, civil detention, specific performance, auction sales, and third-party objections.",
    "Adv. Suma Aradhya by AdvocatePro",
    "8 October 2026",
    "Civil & CPC"
  ),
  art(
    "mesne-profits-order-xx-rule-12",
    "Mesne Profits Under the CPC, 1908: Meaning, Essentials, Calculation & Order XX Rule 12",
    "Covers wrongful possession triggers, assessment methods, burden of proof, pleading requirements, and Order XX Rule 12 inquiries.",
    "Adv. Suma Aradhya by AdvocatePro",
    "6 October 2026",
    "Civil & CPC"
  ),
  art(
    "natural-justice-audi-alteram-partem",
    "Doctrine of Natural Justice in Indian Law: Audi Alteram Partem & Nemo Judex in Causa Sua",
    "Explains fair hearing, rule against bias, types of bias, constitutional basis, and Ridge v. Baldwin alongside Indian Supreme Court precedent.",
    "AdvocatePro",
    "1 October 2026",
    "Constitutional & Rights"
  ),
  art(
    "lis-pendens-transfer-property",
    "Doctrine of Lis Pendens under Section 52 of the Transfer of Property Act, 1882",
    "Explains why transfers during pending litigation remain subject to the final decree across trials, appeals, and execution proceedings.",
    "AdvocatePro",
    "1 October 2026",
    "Property & Contracts"
  ),
  art(
    "retrospective-application-of-law",
    "Retrospective Application of Law in India: Meaning, Constitutional Limits and Key Cases",
    "Examines Article 20(1) protections against retrospective criminalisation, substantive vs. procedural laws, retrospective taxation, and the July 2024 transition to BNS, BNSS, and BSA.",
    "AdvocatePro",
    "30 September 2026",
    "Constitutional & Rights"
  ),
  art(
    "order-vi-cpc-pleadings",
    "Order VI CPC: Pleadings Generally – Rules 1 to 18 Explained",
    "Covers material facts vs. evidence (Rule 2), fraud/misrepresentation particulars, verification, striking out pleadings, and amendment of pleadings under Rule 17.",
    "Adv. Suma Aradhya by AdvocatePro",
    "29 September 2026",
    "Civil & CPC"
  ),
  art(
    "explosives-act-1884-guide",
    "Explosives Act, 1884: Complete Guide to Sections, Licensing, Offences, Penalties, Customs & BNSS",
    "Section-by-section guide to explosives licensing, manufacture, transport, Customs Act linkages for prohibited imports, and search/seizure/arrest powers.",
    "Adv. Suma Aradhya by AdvocatePro",
    "28 September 2026",
    "Criminal & BNS"
  ),
  art(
    "arms-act-1959-guide",
    "Arms Act, 1959: Complete Guide to Sections, Licensing, Offences & Penalties",
    "Covers licensing under Sections 3–18, refusal and revocation grounds, disturbed-area restrictions (Sections 24A–24B), and unlawful possession offences.",
    "AdvocatePro",
    "25 September 2026",
    "Criminal & BNS"
  ),
  art(
    "order-vii-cpc-plaint",
    "Order VII CPC – Plaint: Rules, Required Particulars & Interest Claims",
    "Explains essential plaint particulars (Rule 1), money suits (Rule 2), interest claims (Rule 2A), and immovable property identification (Rule 3).",
    "Adv. Suma Aradhya by AdvocatePro",
    "25 September 2026",
    "Civil & CPC"
  ),
  art(
    "cyber-scams-india-remedies",
    "Cyber Scams in India: Laws, Liability, Legal Remedies and Recovery of Fraud Money",
    "Covers BNS, BNSS, BSA, IT Act, RBI rules, calling 1930, preserving digital evidence, and legal remedies to trace, freeze, and recover stolen funds.",
    "AdvocatePro",
    "17 September 2026",
    "Criminal & BNS"
  ),
  art(
    "order-ii-cpc-frame-of-suit",
    "Order II CPC, 1908: Frame of Suit, Rule 2, Joinder of Claims & Important Case Laws",
    "Explains Order II Rule 2, cause of action vs. res judicata, joinder of causes of action, Gurbux Singh v. Bhooralal, and Alka Gupta v. Narendra Kumar Gupta.",
    "Adv. Suma Aradhya by AdvocatePro",
    "16 September 2026",
    "Civil & CPC"
  ),
  art(
    "section-13-hindu-marriage-act",
    "Section 13 of Hindu Marriage Act, 1955: Grounds for Divorce Explained",
    "Covers contested divorce grounds under Section 13(1), 13(1A), wife's special grounds under 13(2), mutual-consent divorce under 13B, and Supreme Court precedent.",
    "AdvocatePro",
    "10 September 2026",
    "Property & Contracts"
  ),
  art(
    "ndps-act-1985-practical-guide",
    "NDPS Act, 1985: A Practical Guide for Advocates — From Search and Seizure to Bail, Evidence and Trial",
    "Practical advocacy guide covering Sections 8, 20–29, 35, 37, 42, 43, 50, and 52A, sampling, FSL chain of custody, and bail restrictions.",
    "Adv. Suma Aradhya by AdvocatePro",
    "7 September 2026",
    "Criminal & BNS"
  ),
  art(
    "section-111-bns-organised-crime",
    "Section 111 BNS: Organised Crime – Meaning, Ingredients, Offences and Punishment",
    "Explains continuing unlawful activity, syndicates, economic offences, cybercrimes, harbouring, and punishments under Section 111 BNS 2023.",
    "AdvocatePro",
    "2 September 2026",
    "Criminal & BNS"
  ),
  art(
    "section-106-bns-negligence",
    "Section 106 BNS: Causing Death by Negligence – Meaning, Ingredients, Punishment & Landmark Cases",
    "Explains Section 106(1) and aggravated hit-and-run driving under Section 106(2) BNS alongside Jacob Mathew and Rathnashalvan.",
    "AdvocatePro",
    "2 September 2026",
    "Criminal & BNS"
  ),
  art(
    "section-101-bns-murder",
    "Section 101 BNS: Murder – Meaning, Essential Ingredients, Exceptions & Punishment",
    "Explains Section 100 vs. Section 101 BNS, the five exceptions, Section 103 punishment, Virsa Singh, Rayavarapu Punnayya, and K.M. Nanavati.",
    "Adv. Suma Aradhya by AdvocatePro",
    "2 September 2026",
    "Criminal & BNS"
  ),
  art(
    "order-iii-cpc-agents-pleaders",
    "Order III CPC Explained: Recognised Agents, Pleaders and Service of Process",
    "Covers Rules 1 to 6 on Power of Attorney holders, Vakalatnama appointments, and service of court process on recognised agents and pleaders.",
    "Adv. Suma Aradhya",
    "31 August 2026",
    "Civil & CPC"
  ),
  art(
    "cause-lists-to-billing-conversational",
    "From Cause Lists to Billing: How Legal Practice Management Is Becoming Conversational",
    "Explores how conversational AI over WhatsApp and structured legal OS workflows help advocates check cause lists, manage records, and track billing safely.",
    "AdvocatePro",
    "28 August 2026",
    "AI & Legal Tech"
  ),
  art(
    "assault-section-130-bns",
    "Assault Under Section 130 BNS: Meaning, Essentials, Punishment & Legal Remedies",
    "Explains gesture/preparation causing apprehension of criminal force under Section 130 BNS and how it differs from criminal force and intimidation.",
    "Adv. Suma Aradhya by AdvocatePro",
    "28 August 2026",
    "Criminal & BNS"
  ),
  art(
    "order-i-cpc-parties-rule-10",
    "Order I CPC Explained: Parties to Suits, Necessary Parties, Proper Parties & Rule 10",
    "Explains joinder of parties, representative suits, misjoinder/non-joinder, and the court's power to add or strike out parties under Rule 10.",
    "AdvocatePro",
    "26 August 2026",
    "Civil & CPC"
  ),
  art(
    "section-16-cpc-territorial-jurisdiction",
    "Section 16 CPC: Understanding Territorial Jurisdiction in Property-Related Suits",
    "Explains territorial jurisdiction for immovable property suits under Section 16 CPC, its personal-obedience proviso, and distinction from Section 20 CPC.",
    "AdvocatePro",
    "25 August 2026",
    "Civil & CPC"
  ),
  art(
    "uapa-india-bail-constitutional-rights",
    "UAPA in India: Understanding Offences, Bail Rules, Investigation & Constitutional Rights",
    "Covers Sections 15–21, 38–39, 180-day investigation, Section 43D(5), Zahoor Ahmad Shah Watali, and Union of India v. K.A. Najeeb.",
    "AdvocatePro",
    "24 August 2026",
    "Criminal & BNS"
  ),
  art(
    "section-63-bns-rape-consent",
    "Section 63 BNS: Understanding Rape, Consent and the Legal Framework",
    "Explains the seven circumstances under Section 63 BNS, unequivocal consent, and its interplay with BNSS, BSA, and the POCSO Act.",
    "AdvocatePro",
    "19 August 2026",
    "Criminal & BNS"
  ),
  art(
    "ancestral-property-hindu-law",
    "Ancestral Property Rights Under Hindu Law: What Every Family Should Know",
    "Explains the Hindu Succession Act 1956, 2005 amendment, Vineeta Sharma equal coparcenary rights for daughters, partition, wills, and mutation.",
    "AdvocatePro",
    "17 August 2026",
    "Property & Contracts"
  ),
  art(
    "pocso-law-in-practice",
    "POCSO Law in Practice: Understanding Real-Life Cases, Key Judgments & Legal Remedies",
    "Covers child-sensitive trial procedures, age determination (Jarnail Singh, Eera, Independent Thought), Sections 29–30 presumptions, and electronic evidence.",
    "Adv. Suma Aradya from Advocatepro",
    "12 August 2026",
    "Criminal & BNS"
  ),
  art(
    "ai-powered-case-management",
    "AI-Powered Case Management: The Digital Partner Every Advocate Needs",
    "Shows how AI-powered case management organises hearing dates, documents, drafting, and reminders so advocates focus on effective representation.",
    "AdvocatePro",
    "7 August 2026",
    "AI & Legal Tech"
  ),
  art(
    "spirit-and-letter-of-the-law",
    "Spirit and Letter of the Law: Why Justice Begins Where Mere Words End.",
    "Explores statutory interpretation in Indian courts—balancing legislative text with constitutional values and purposive justice.",
    "Adv. Suma Aradhya from AdvocatePro",
    "4 August 2026",
    "Constitutional & Rights"
  ),
  art(
    "advocatepro-sarvam-ai-startup",
    "AdvocatePro Has Been Accepted Into the Sarvan AI Startup Program",
    "AdvocatePro has been officially accepted into the Sarvam AI Startup Program, advancing our mission to build India's Legal OS for advocates.",
    "By AdvocatePro team",
    "31 July 2026",
    "AI & Legal Tech"
  ),
  art(
    "binding-vs-persuasive-indian-courts",
    "Binding vs Persuasive: The One Thing Generic AI Keeps Getting Wrong About Indian Courts",
    "Explains why jurisdiction, court hierarchy, bench strength, and subsequent treatment determine binding authority—not mere textual similarity.",
    "AdvocatePro",
    "31 July 2026",
    "AI & Legal Tech"
  ),
  art(
    "ai-citations-grounded-answer",
    "AI Citations - Anatomy of a Grounded Answer",
    "Contrasts hallucinated generic AI citations with grounded legal AI that retrieves primary statutes and judgments before answering.",
    "AdvocatePro",
    "27 July 2026",
    "AI & Legal Tech"
  ),
  art(
    "shaping-legal-thought",
    "Shaping Legal Thought",
    "\"It's just a draft.\" Explore how AI transforms late-night legal drafting and precedent research without replacing the advocate behind it.",
    "AdvocatePro",
    "6 July 2026",
    "AI & Legal Tech"
  ),
  art(
    "why-advocatepro-chooses-ai-over-cms",
    "Why AdvocatePro Chooses AI Over a Traditional CMS",
    "Why the future of legal tech is grounded legal reasoning and source-backed intelligence rather than static content management.",
    "AdvocatePro",
    "2 July 2026",
    "AI & Legal Tech"
  ),
  art(
    "everyones-talking-about-legal-ai",
    "Everyone's Talking About Legal AI. Here's What the Data Actually Says.",
    "Examines where legal AI is delivering measurable value across Indian courts and firms, and why verification and human oversight remain essential.",
    "AdvocatePro",
    "29 June 2026",
    "AI & Legal Tech"
  ),
  art(
    "why-indian-lawyers-need-adversarial-ai",
    "Why Indian Lawyers Need Adversarial AI, Not Just Research AI.",
    "Why advocates need adversarial AI that stress-tests arguments, surfaces opposing precedents, and simulates bench pushback before opposing counsel does.",
    "AdvocatePro",
    "25 June 2026",
    "AI & Legal Tech"
  ),
  art(
    "breaking-point-at-the-bar",
    "Breaking Point at the Bar: How India's Legal System Is Quietly Crushing Its Lawyers",
    "Developed with AltX: examines chronic delay, overload, early-career uncertainty, and why structural support for lawyers' mental health matters.",
    "AdvocatePro",
    "25 June 2026",
    "Constitutional & Rights"
  ),
  art(
    "indias-sc-ai-regulations",
    "What India's SC AI Regulations Mean for Every Practising Advocate",
    "Explains disclosure duties, verification responsibility for every citation, and hard lines against black-box AI judging witnesses or deciding bail.",
    "AdvocatePro",
    "17 June 2026",
    "AI & Legal Tech"
  ),
  art(
    "why-native-legal-ai-is-needed",
    "Why Native Legal AI is Needed and Why Generic AI Will Keep Failing You",
    "Why Indian practice needs native legal AI grounded in SUPACE, SUVAS, Indian hierarchy, and verified judgments rather than generic LLMs.",
    "AdvocatePro",
    "15 June 2026",
    "AI & Legal Tech"
  ),
  art(
    "court-and-code",
    "Court and Code",
    "AdvocatePro's vision for an ever-learning, transparent intellectual assistant that supports the legal grind beside counsel without replacing human judgment.",
    "AdvocatorPro's desk",
    "12 June 2026",
    "AI & Legal Tech"
  ),
];
