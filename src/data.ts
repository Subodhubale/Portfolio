export const profile = {
  name: 'Subodh Ubale',
  title: 'System Engineer',
  email: 'ubalesubodh6@gmail.com',
  phone: '+91 9022422183',
  location: 'Maharashtra, India',
  linkedin: '',
  github: '',
  resume: '/assets/Subodh-Ubale-Resume.pdf',
}

export const skillGroups = [
  { name: 'Operating systems', short: 'Operating systems', skills: ['Red Hat Enterprise Linux', 'Ubuntu', 'CentOS'] },
  { name: 'Linux administration', short: 'Linux administration', skills: ['Server management', 'OS installation', 'Linux network administration', 'System logs', 'LVM', 'User management', 'System hardening', 'Service management'] },
  { name: 'Networking', short: 'Networking', skills: ['IP configuration', 'Routing', 'Netplan', 'NTP', 'DNS', 'Network troubleshooting'] },
  { name: 'Virtualization', short: 'Virtualization', skills: ['VMware', 'KVM', 'Proxmox'] },
  { name: 'Monitoring', short: 'Monitoring', skills: ['System logs', 'Performance monitoring', 'Server health checks', 'Service management'] },
  { name: 'Cloud', short: 'Cloud', skills: ['AWS', 'EC2', 'VPC', 'Security Groups', 'Private networking'] },
  { name: 'Containerization', short: 'Containers', skills: ['Docker', 'Podman'] },
  { name: 'Automation', short: 'Automation', skills: ['Bash', 'Shell scripting', 'Ansible', 'Terraform · Learning'] },
  { name: 'Security', short: 'Security', skills: ['SELinux', 'Firewall configuration', 'Linux security hardening', 'Secure database access', 'Access controls'] },
  { name: 'Tools & documentation', short: 'Tools', skills: ['Git', 'Technical documentation', 'Standard operating procedures'] },
]

export const projects = [
  { title: 'Data Center Monitoring & DR Connectivity', category: 'Infrastructure', type: 'ONGOING / INFRASTRUCTURE', description: 'Supporting enterprise Linux operations across data center and disaster recovery environments: monitoring server health, investigating missing metrics, validating network settings and automating repeatable configuration.', stack: ['Linux', 'Ubuntu', 'Ansible', 'Netplan', 'NTP', 'Proxmox', 'SSH'], visual: 'infrastructure', featured: true },
  { title: 'Linux Security Hardening Toolkit', category: 'Linux & Security', type: 'SECURITY / AUTOMATION', description: 'Developed Bash scripts for Linux security checks and hardening activities, including CIS benchmark-oriented checks and configuration validation.', stack: ['Linux', 'Bash', 'Shell Scripting'], visual: 'terminal', featured: true },
  { title: 'AWS Hotel Booking Chatbot', category: 'Cloud', type: 'CLOUD / SERVERLESS', description: 'Built a hotel booking query chatbot using Amazon Lex and integrated AWS Lambda for backend processing.', stack: ['AWS Lex', 'AWS Lambda'], visual: 'cloud', featured: true },
  { title: 'Dockerized To-Do Application', category: 'DevOps', type: 'CONTAINERS / APPLICATION', description: 'A task management application containerized with Docker, Flask, Python and SQLite.', stack: ['Python', 'Flask', 'SQLite', 'Docker'], visual: 'container' },
  { title: 'Real-Time Mobile Price Comparison Web Application', category: 'Web Development', type: 'WEB / PRODUCT', description: 'A web application to compare product prices across e-commerce platforms and help users identify better deals.', stack: ['Web Development', 'APIs'], visual: 'compare' },
  { title: 'Hospital Management Dashboard', category: 'Data & Analytics', type: 'ANALYTICS / DASHBOARD', description: 'An analytics dashboard built to visualize hospital management data.', stack: ['Power BI', 'MS SQL Server'], visual: 'dashboard' },
  { title: 'AQI Prediction', category: 'Data & Analytics', type: 'MACHINE LEARNING / WEB', description: 'A Django-based air quality prediction application using a Random Forest model.', stack: ['Python', 'Django', 'Machine Learning'], visual: 'aqi' },
  { title: 'Marketing Campaign Analysis', category: 'Data & Analytics', type: 'DATA / INSIGHTS', description: 'Multi-channel marketing campaign data analyzed with SQL and Python visualizations.', stack: ['SQL', 'Python', 'Data Analysis'], visual: 'analytics' },
]

export const experiences = [
  { role: 'System Engineer', org: 'Innspark Solutions Pvt. Ltd.', date: 'SEP 2026 — PRESENT', location: 'Bengaluru, Karnataka', current: true, points: ['Manage and support Linux-based server infrastructure across data center environments.', 'Monitor CPU, memory and storage metrics, investigate missing or stale node statistics, and perform server health checks.', 'Troubleshoot connectivity across data center and disaster recovery environments.', 'Configure Linux network settings with Netplan, including IPs, static routes and NTP connectivity.', 'Analyze logs, restart and validate services, and support repeatable Ansible automation.', 'Maintain technical documentation and communicate troubleshooting findings.', 'Support infrastructure operations for a government-sector project while following confidentiality and security requirements.'] },
  { role: 'Linux Administrator Intern', org: 'CoreXTech IT Services Pvt. Ltd.', date: 'JAN 2025 — MAY 2025', location: 'Remote', current: false, points: ['Automated daily administrative tasks with Bash scripts, reducing manual effort by 40% as reported in the resume.', 'Architected AWS EC2 instances with private networking and secure database access patterns.', 'Applied Linux hardening with SELinux, firewall rules and access controls.', 'Containerized applications using Docker, increasing environment portability by 60% as reported in the resume.', 'Created technical documentation and SOPs; managed LVM configurations.'] },
  { role: 'Red Hat Student Representative', org: 'Maharashtra Institute of Technology', date: 'AUG 2023 — SEP 2024', location: 'Aurangabad, Maharashtra', current: false, points: ['Represented Red Hat student initiatives and supported awareness of Linux and open-source technologies.'] },
]

export const education = {
  degree: 'Bachelor of Technology in Computer Science',
  institution: 'Maharashtra Institute of Technology',
  location: 'Aurangabad, Maharashtra',
  graduation: '2025',
  cgpa: '7.79 / 10',
}

export const credentials = [
  { title: 'Red Hat Certified System Administrator', issuer: 'Red Hat', type: 'RHCSA', status: 'CERTIFIED' },
  { title: 'OpenShift Development I: Containers with Podman', issuer: 'Red Hat', type: 'DO188', status: 'COMPLETED' },
  { title: 'AWS APAC Solutions Architecture Job Simulation', issuer: 'Amazon Web Services', type: 'SIMULATION', status: 'COMPLETED' },
  { title: 'Cloud Computing Certification', issuer: 'Professional Development', type: 'CLOUD', status: 'LEDCC0154' },
  { title: 'Docker', issuer: 'KodeKloud Engineer', type: 'TRAINING', status: 'COMPLETED' },
]

export const strengths = ['Technical troubleshooting', 'Linux system administration', 'Infrastructure monitoring', 'Network connectivity', 'Automation & process improvement', 'Technical documentation', 'Problem-solving', 'Team collaboration', 'Communication', 'Adaptability']
