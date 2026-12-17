export interface Step {
    period: string;
    title: string;
    org: string;
    place: string;
    text: string;
    kind: 'xp' | 'edu';
}

/** Du plus récent au plus ancien. */
export const timeline: Step[] = [
    {
        period: '2026',
        title: "Stage de fin d'études, puis suite : ECIA ASSIST et outils IA",
        org: 'COMILOG',
        place: 'Moanda, Gabon',
        text: "Assistant RAG d'entreprise ECIA ASSIST, du prototype local jusqu'au cloud avec Dust (SSO Entra ID, RBAC, GMAO, Power BI). Également : rapports Power BI, applications ECIA, ECIA Memory et sa mascotte 3D.",
        kind: 'xp',
    },
    {
        period: '2026',
        title: 'Moteur RAG multilingue et vocal',
        org: 'SmartANDJ AI Technologies',
        place: 'Projet Moov Assist',
        text: "Recherche hybride, reranking et chaîne voix-à-voix pour un assistant qui comprend le français, le fang et l'omyènè.",
        kind: 'xp',
    },
    {
        period: 'Juil. – Sept. 2025',
        title: 'Développeur Full Stack (stage)',
        org: '2msynergy',
        place: 'Kénitra, Maroc',
        text: "Plateforme de réservation touristique : appartements, location de voitures et voyages organisés, avec paiement sécurisé et back-office d'administration.",
        kind: 'xp',
    },
    {
        period: 'Juil. – Sept. 2024',
        title: 'Développeur (stage)',
        org: 'Cabinet Consulting Expro',
        place: 'Libreville, Gabon',
        text: 'Application mobile de location de voitures.',
        kind: 'xp',
    },
    {
        period: '2023 – 2026',
        title: "Cycle ingénieur d'État, génie informatique",
        org: 'Université Privée de Fès (UPF)',
        place: 'Fès, Maroc',
        text: 'Architectures distribuées, microservices, Big Data, intelligence artificielle et cybersécurité.',
        kind: 'edu',
    },
    {
        period: '2021 – 2023',
        title: 'DUT Génie informatique',
        org: 'École Supérieure de Technologie de Laâyoune',
        place: 'Laâyoune, Maroc',
        text: 'Développement web et mobile, administration systèmes et réseaux.',
        kind: 'edu',
    },
];

export const skills = [
    { group: 'IA & Data', items: ['RAG', 'LangChain', 'Ollama', 'ChromaDB', 'MCP', 'TensorFlow / Keras', 'Dust', 'bge-m3', 'LightGBM', 'XGBoost', 'SHAP', 'Spark', 'Hadoop', 'Cassandra'] },
    { group: 'Architecture logicielle', items: ['Spring Boot', 'Microservices', 'FastAPI', 'Django', 'NestJS', 'Flask', 'Node.js', 'REST', 'JWT', 'Docker'] },
    { group: 'Front-end', items: ['React', 'TypeScript', 'Angular', 'Next.js', 'Tailwind CSS', 'Three.js'] },
    { group: 'Outils métier & BI', items: ['Power BI', 'SharePoint', 'Microsoft Graph', 'Azure DevOps'] },
    { group: 'Infrastructure & sécurité', items: ['Cisco (VLAN, ACL, NAT)', 'Windows Server / AD', 'Entra ID', 'Wazuh', 'Sysmon', 'VMware', 'Linux'] },
];

export const certifications = [
    { name: 'IBM AI Analyst', issuer: 'IBM', year: '2025' },
    { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2025' },
    { name: 'Business Intelligence Expert', issuer: 'Coursera', year: '2025' },
    { name: 'Java Fundamentals', issuer: 'Coursera', year: '2024' },
];
