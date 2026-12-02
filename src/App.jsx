import './App.css'

function App() {
  return (
    <div className="app">

      <header>
        <div className="logo"> Jules Lucien PAGAL </div>

       <nav>
  <a href="#about">About</a>
  <a href="#education">Education & Training</a>
  <a href="#certifications">Certifications</a>
  <a href="#experience">Experiences</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#contact">Contacts</a>

  <a
  href={`${import.meta.env.BASE_URL}2027_Jules_Lucien_PAGAL_FR.pdf`}
  target="_blank"
  rel="noopener noreferrer"
  className="cv-link"
>
  CV ↗
</a>
</nav>
      </header>

      <main>

<section className="hero" aria-labelledby="hero-title">
  <div className="hero-content">

    <p className="hero-subtitle">
      NETWORK & SECURITY ENGINEER | 11+ YEARS EXPERIENCE
    </p>

    <h1 id="hero-title">
      Engineering <span>Secure & Resilient</span> Networks.
    </h1>

    <p className="hero-description">
      Designing - Integrating - Securing and Operating Complex Enterprise Network Infrastructures.

      Specialized in LAN/WAN - MPLS - BGP - OSPF - IS-IS | Network Architecture and Enterprise Security Solutions.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="button primary">
        Explore Projects →
      </a>

      <a
        href={`${import.meta.env.BASE_URL}2027_Jules_Lucien_PAGAL_FR.pdf`}
        target="_blank"
        rel="noopener noreferrer"
        className="button secondary"
      >
        Download CV ↗
      </a>
    </div>

  </div>

  <div className="hero-visual" aria-hidden="true">
    <div className="network-line line-1"></div>
    <div className="network-line line-2"></div>
    <div className="network-line line-3"></div>
    <div className="network-line line-4"></div>

    <div className="network-node node-center">CORE</div>
    <div className="network-node node-top">WAN</div>
    <div className="network-node node-left">SEC</div>
    <div className="network-node node-right">DC</div>
    <div className="network-node node-bottom">EDGE</div>
  </div>
</section>

  {/* ==============================
      ABOUT
      ============================== */}

  <section
    id="about"
    className="section"
  >
    <p className="section-label">
      01 — ABOUT
    </p>

    <h2>
      Network & Security Engineer | Architecture & Infrastructure
    </h2>

    <p>
      Network & Security Engineer with 11 years of experience in Designing - Integrating - Securing and Operating Complex Network and System Infrastructures.
      Strong expertise in LAN & WAN networking environments: Cisco – Juniper | Security: Fortinet – Palo Alto | Virtualization & Systems: VMware | Linux & Windows |
      I cover the full lifecycle: Architecture Definition – HLD/LLD Documentation – Deployment Acceptance Testing (UAT/FAT) – Production Rollout – Operational and Security Maintenance (MCO/MCS) and L2/L3 Support.
    </p>
  </section>


  {/* ==============================
      EDUCATION & TRAINING
      ============================== */}

  <section
    id="education"
    className="section"
  >
    <p className="section-label">
      02 — EDUCATION & TRAINING
    </p>

    <h2>
      Education & Training
    </h2>

    <div className="education-grid">

      <article className="education-card">

        <p className="education-year">
          2014
        </p>

        <div>
          <p className="education-type">
            MASTER 1
          </p>

          <h3>
            École Supérieure des Ingénieurs de l’Afrique Centrale
          </h3>

          <p>
            ESIAC
          </p>
        </div>

      </article>


      <article className="education-card">

        <p className="education-year">
          CONTINUOUS LEARNING
        </p>

        <div>
          <p className="education-type">
            TECHNICAL TRAINING
          </p>

          <h3>
            Network & Cybersecurity
          </h3>

          <p>
            Udemy training : CCIE EI - PCNSE - LTM - Cisco Nexus - Microsoft Azure - AWS
          </p>
        </div>

      </article>

    </div>

  </section>


  {/* ==============================
      CERTIFICATIONS
      ============================== */}

  <section
    id="certifications"
    className="section"
  >
    <p className="section-label">
      03 — CERTIFICATIONS
    </p>

    <h2>
      Certifications
    </h2>

    <div className="certifications-grid">

      <article className="certification-card featured-cert">

        <div className="certification-number">
          01
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            CISCO
          </p>

          <h3>
            CCNP Enterprise [ENCOR + ENARSI]
          </h3>

          <p>
            Enterprise Networking - Advanced routing Switching and Network Infrastructure
          </p>

          <span className="certification-status">
            PROFESSIONAL
          </span>

        </div>

      </article>

      <article className="certification-card featured-cert">

  <div className="certification-number">
    02
  </div>

  <div className="certification-content">

    <p className="certification-vendor">
      JUNIPER NETWORKS
    </p>

    <h3>
      JNCIS-SP
    </h3>

    <p>
      Service Provider Routing and Switching - Professional level Certification covering 
      Juniper Routing and Switching Technologies
    </p>

    <span className="certification-status">
      PROFESSIONAL
    </span>

  </div>

</article>
      
      <article className="certification-card">

        <div className="certification-number">
          03
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            JUNIPER NETWORKS
          </p>

          <h3>
            JNCIA-Junos
          </h3>

          <p>
            Junos Operating System - Routing Fundamentals and Juniper Networking Technologies.
          </p>

          <span className="certification-status">
            ASSOCIATE
          </span>

        </div>

      </article>


      <article className="certification-card">

        <div className="certification-number">
          04
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            FORTINET
          </p>

          <h3>
            Fortinet NSE 4
          </h3>

          <p>
            Network security - FortiGate Administration - Firewall Policies and Security Operations
          </p>

          <span className="certification-status">
            NETWORK SECURITY
          </span>

        </div>

      </article>


      <article className="certification-card">

        <div className="certification-number">
          05
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            PEOPLECERT
          </p>

          <h3>
            ITIL v4
          </h3>

          <p>
            IT Service Management - Service Value Systems and Modern IT Management Practices
          </p>

          <span className="certification-status">
            IT SERVICE MANAGEMENT
          </span>

        </div>

      </article>


      <article className="certification-card">

        <div className="certification-number">
          06
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            ISC2
          </p>

          <h3>
            Certified in Cybersecurity
          </h3>

          <p>
            Cybersecurity Fundamentals - Security Principles - Network Security and Incident Response Concepts.
          </p>

          <span className="certification-status">
            CYBERSECURITY
          </span>

        </div>

      </article>
      
       <article className="certification-card">

        <div className="certification-number">
          07
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            SECOPS GROUP
          </p>

          <h3>
            Certified AppSec Practitioner
          </h3>

          <p>
            Offensive Security - Application Penetration Testing
          </p>

          <span className="certification-status">
            CYBERSECURITY
          </span>

        </div>

      </article>
      
      <article className="certification-card">

        <div className="certification-number">
          08
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            SECOPS GROUP
          </p>

          <h3>
            Certified Network Security Practitioner
          </h3>

          <p>
            Offensive Security - Network Security Practitioner
          </p>

          <span className="certification-status">
            CYBERSECURITY
          </span>

        </div>

      </article>
      
       <article className="certification-card">

        <div className="certification-number">
          09
        </div>

        <div className="certification-content">

          <p className="certification-vendor">
            SECOPS GROUP
          </p>

          <h3>
            Certified Social Engineering Defense Practitioner
          </h3>

          <p>
            Offensive Security - Social Engineering Defense Practitioner
          </p>

          <span className="certification-status">
            CYBERSECURITY
          </span>

        </div>

      </article>

    </div>

  </section>


  {/* ==============================
      EXPERIENCE
      ============================== */}

  <section
    id="experience"
    className="section"
  >
    <p className="section-label">
      04 — EXPERIENCE
    </p>

    <h2>
      Professional Experience
    </h2>

    <div className="experience-timeline">

      <article className="experience-card">

        <div className="experience-date">
          APR 2026 — OCT 2026
        </div>

        <div className="experience-content">

          <p className="experience-company">
            ITS GROUP · LA POSTE
          </p>

          <h3>
            Network & Security Engineer
          </h3>

          <ul>
            <li>
              Perform operational and security maintenance (MCO/MCS) on the L2/L3 MPLS backbone infrastructure [VR | VRF | IS-IS | BGP | IP SLA | Routing Policies | VPNv4/v6 | IPFIX | ACLs]
            </li>

            <li>
              Handle L2 incidents and manage escalations with carriers and hosting providers
            </li>

            <li>
              Prepare configuration acceptance tests (UAT/FAT) for network equipment ahead of production rollouts
            </li>

            <li>
              Assess deployment impacts and ensure reliable rollback procedures in the event of an outage
            </li>

            <li>
              Collaborate with the Architecture & Technical Engineering team based on Technical Architecture Documents (DATs)
            </li>
            <li>
              Manage configuration backups and restorations for network devices
            </li>
            <li>
              Author technical documentation: | Diagrams | Intervention Reports |
            </li>
            <li>
              Manage change requests on backbone network equipment
            </li>
            <li>
              Document/urbanize network assets and manage IP addresses using EfficientIP
            </li>
          </ul>

        </div>

      </article>


      <article className="experience-card">

        <div className="experience-date">
          MAY 2025 — MAR 2026
        </div>

        <div className="experience-content">

          <p className="experience-company">
            TOPTECH
          </p>

          <h3>
            Network & Security Engineer
          </h3>

          <ul>
            <li>
              Support the client in overhauling their IT infrastructure
            </li>

            <li>
             Update network architectures and IP segmentation
            </li>

            <li>
              Prepare deployment acceptance tests (UAT/FAT) and configure network/security equipment
            </li>

            <li>
              Maintain operational and security conditions (MCO/MCS) of the IT infrastructure
            </li>
            <li>
              Conduct technology watch and provide L2/L3 support
            </li>
          </ul>

        </div>

      </article>


      <article className="experience-card">

        <div className="experience-date">
          JUN 2020 — MAY 2025
        </div>

        <div className="experience-content">

          <p className="experience-company">
            PERENCO GROUP
          </p>

          <h3>
            Network & Security Engineer | Systems Administrator
          </h3>

          <p> --- Build --- </p>  
          <ul>
            <li>
              Maintain operational and security conditions (MCO & MCS) of the IT infrastructure
            </li>

            <li>
              Author architecture documents (HLD and LLD) [Architecture diagrams | IP segmentation | Flow matrix]
            </li>

            <li>
              Deployment acceptance testing (UAT/FAT) – Production rollout – Documentation
            </li>
            <p> --- Run (L2 & L3 Support) --- </p>

            <li>
              Maintain operational and security conditions [MCO & MCS]
            </li>

            <li>
              Manage firewalls [FortiGate & Palo Alto] | Routing & Policies |
            </li>
            <li>
              Monitor the infrastructure and conduct technology watch
            </li>
            <li>
              Migrate network and security equipment (Routers – Switches – Firewalls)
            </li>
            <li>
              LAN & WAN: | MPLS | DMVPN | VRF | OSPF | BGP | IP SLA | Routing Policies | VPNv4 | NAC (802.1X – RADIUS – TACACS+) |
            </li>
            <li>
              Manage FortiGate & Palo Alto firewalls: | Firewall rule/flow openings | Routing | IPSec VPN – Remote Access | Clustering | Backups | Updates & Upgrades |
            </li>
            <li>
              Write operational procedures and conduct knowledge transfer
            </li>
            <li>
              Administer servers [Linux & Windows]
            </li>
            <li>
              Scripting: | Bash | Python | PowerShell |
            </li>
            <li>
              Backup and Restore data using NetBackup
            </li>
            <li>
             Harden Operating Systems through security patch management
            </li>
          </ul>

        </div>

      </article>


      <article className="experience-card">

        <div className="experience-date">
          APR 2016 — JUN 2020
        </div>

        <div className="experience-content">

          <p className="experience-company">
            CIMENCAM · HOLCIM GROUP
          </p>

          <h3>
            Network & Security Engineer
          </h3>
          
          <p> --- Build --- </p>
          <ul>
            <li>
              Segment the network and define VLANs | Design the Network Traffic Flow Matrix
            </li>

            <li>
              Receive IT equipment and validate compliance with technical requirements
            </li>

            <li>
              Deploy configurations – Tests – Documentations
            </li>
           <p> --- RUN (N2 & N3 Support) --- </p>
            <li>
              Ensure Operational and Security Maintenance (MCO & MCS)
            </li>

            <li>
              Monitor infrastructure performance and conduct technology watch
            </li>
             <li>
              Perform hardware upgrades on Network and Security equipment [Routers | Switches | Firewalls]
            </li>
             <li>
              Manage Firewalls [FortiGate | Firepower & ASA]: Routing & Security Policies
            </li>
             <li>
              Write technical procedures and documentation, and transfer knowledge to operational teams
            </li>
             <li>
              Harden operating systems through security patch management
            </li>
          </ul>

        </div>

      </article>

    </div>

  </section>


  {/* ==============================
      SKILLS
      ============================== */}

  <section
    id="skills"
    className="section"
  >
    <p className="section-label">
      05 — SKILLS
    </p>

    <h2>
      Technical Stack
    </h2>

    <div className="skills-grid">
    
      <div>Infrastructure Design [HLD & LLD] </div>
      <div>Cisco</div>
      <div>Juniper</div>
      <div>Palo Alto</div>
      <div>Fortinet</div>

      <div>Windows & Linux</div>
      <div>Drafting Of Documents And Procedures</div>
      <div>Cyber Security Practices</div>
      <div>VMware & Hyper-V</div>
      <div>L2 & L3 Support</div>
      <div>Scripting & Clouding</div>

    </div>

  </section>


  {/* ==============================
      PROJECTS
      ============================== */}

  <section
    id="projects"
    className="section"
  >
    <p className="section-label">
      06 — PROJECTS
    </p>

    <h2>
      Enterprises Projects
    </h2>

    <div className="projects-grid">

      <article className="project-card featured-project">

        <div className="project-header">

          <div>

            <strong><p className="project-type">
            SERVER FARM DEPLOYMENT </p></strong>

            <p>
              <li> Rack mounting of physical servers </li>
              <li> Install and configure VMware ESXi Cluster - vCenter - VMware vSAN] </li>
              <li> Configure vSwitch - Trunks - DRS - HA - Install Virtuals Servers (Windows & Linux) </li>
            </p>

          </div>

          <span className="project-level">
            Deploiement From Scratch
          </span>

        </div>

        <p className="project-description">
          Implementation of an Enterprise Server Farm to provide
          local Users resources like Files , Data Base Storage , and many others services based on Virtuals and Physicals Servers
        </p>

        <div className="project-tags">
          <span>Dell - </span>
          <span>VMware - </span>
          <span>Linux - </span>
          <span>Windows </span>
          
        </div>
         <br></br>
        <div className="project-details">

          <a
            href="https:/github.com/jules-lucien-pagal"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View More Projets On Github →
          </a>

        </div>

      </article>


      <article className="project-card featured-project">

        <div className="project-header">

          <div>

            <strong><p className="project-type">
            DEPLOYMENT OF A NETWORK & SECURITY INFRASTRUCTURE - FILE SERVER MIGRATION </p></strong>

            <p>
              <li> High-Level Design (HLD) & Low-Level Design (LLD) [Architecture Document, IP Segmentation, Testing in
              a Laboratory Environment] </li>
              <li> Rack installation and deployment of the Cisco L3-L2 Switch StackWise </li>
              <li> Configuration of the ASR 1000 router for L3 MPLS connectivity </li>
              <li> Configuration of the Fortinet firewall cluster and opening of traffic flows </li>
              <li> Connectivity Testing - Production Deployment - Documentation </li>
              <li> Implementation of an IPSec VPN (S2S) and SSL Remote Access via Global Protect </li>
              <li> Rack installation and IP configuration of the file server to be migrated </li>
              <li> Copying and synchronizing files with Robocopy (preserving ACLs) - Mapping network drives - Testing connectivity </li>
              
            </p>

          </div>

          <span className="project-level">
            Deploiement From Scratch
          </span>

        </div>

        <p className="project-description">
          Implementation of an Enterprise Networking & Security.
          Provide MPLS l3-VPN Connectivity to connect clients sites accross a Backbone MPLS
          Ensure that local Users can access to resources hosted in Servers , like Files , Data Base Storage , and many others services based on Virtuals and Physicals Servers
        </p>

        <div className="project-tags">
          <span>Dell - </span>
          <span>Windows - </span>
          <span>Cisco Routers & Switchs - </span>
          <span>[BGP|MP-BGP|VRFs|PBR|L3_MPLS-VPN] </span>
          <span> </span>
          
        </div>
         <br></br>
        <div className="project-details">

          <a
            href="https:/github.com/jules-lucien-pagal"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View More Projets On Github →
          </a>

        </div>

      </article>

 <article className="project-card featured-project">

        <div className="project-header">

          <div>

            <strong><p className="project-type">
            CISCO MERAKI SD-WAN MIGRATION & NETWORK SEGMENTATION </p></strong>

            <p>
              <li> Configuration of the L3 core switch and Cisco FirePower firewall </li>
              <li> Rack installation and deployment of the Cisco L3-L2 Switch StackWise </li>
              <li> Network Support for Network Engineers Enterprise Group </li>
              <li> Deployment of the firewall and L3 switch </li>
              <li> Connectivity Testing - Production Deployment - Documentation </li>
              <li> Oversight of the installation of a secondary fiber link for redundancy </li>
              
            </p>

          </div>

          <span className="project-level">
            Network Support
          </span>

        </div>

        <p className="project-description">
          Configuration Deployment
          Network Support for Meraki SDWAN Migration
        </p>

        <div className="project-tags">
          <span>Meraki SDWAN - </span>
          <span>L3 Switchs - </span>
          <span>Fiber Optic </span>
          <span> </span>
          
        </div>
         <br></br>
        <div className="project-details">

          <a
            href="https:/github.com/jules-lucien-pagal"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View More Projets On Github →
          </a>

        </div>

      </article>


      <article className="project-card featured-project">

        <div className="project-header">

          <div>

            <strong><p className="project-type">
            DEPLOYMENT OF AN IT INFRASTRUCTURE FOR A REMOTE SITE </p></strong>

            <p>
              <li> Equipment Configuration: Cisco Router & Switch – FortiGate Firewall – VMware/VSAN Cluster and Server Deployment [Windows & Linux] </li>
              <li> Deployment – Documentation – Infrastructure Urbanization </li>
              
            </p>

          </div>

          <span className="project-level">
            Network Support
          </span>

        </div>

        <p className="project-description">
          From Scratch Deployment
          Implementation & Documentation
        </p>

        <div className="project-tags">
          <span>Cisco - </span>
          <span>VMware - </span>
          <span>Fortinet </span>
          <span> </span>
          
        </div>
         <br></br>
        <div className="project-details">

          <a
            href="https:/github.com/jules-lucien-pagal"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View More Projets On Github →
          </a>

        </div>

      </article>

    </div>

  </section>


  {/* ==============================
      CONTACT
      ============================== */}

  <section
    id="contact"
    className="section contact"
  >
    <p className="section-label">
      07 — CONTACTS
    </p>

    <h2>
      Let's connect.
    </h2>

    <p>
      Interested in Networking - Cybersecurity or Infrastructure ?
      </p>
      <p>
      Feel free to connect with Me and share your Project
    </p>

    <div className="hero-buttons">

      <a
        href="mailto:juleslucienpagal@gmail.com"
        className="button primary"
      >
        Email Me
      </a>
      
      
      <a
        href="https://www.linkedin.com/in/pagal-jules-lucien-7aa198106/"
        target="_blank"
        rel="noreferrer"
        className="button primary"
      >
        LinkedIn
      </a>
     <a
        href="https://github.com/jules-lucien-pagal"
        target="_blank"
        rel="noreferrer"
        className="button primary"
      >
        Github Labs & Projects
      </a>
       <a
        
        target="_blank"
        rel="noreferrer"
        className="button primary"
      >
        Mobile & Whatsapp : (+33) 758797804
      </a>
    </div>

  </section>

</main>
      <footer>
        <p>© 2026 — Network & Cybersecurity Engineer | Architecture & Infrastructure </p>
      </footer>
    </div>
  )
}

export default App
