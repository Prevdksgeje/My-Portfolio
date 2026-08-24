/**
 * Abdhul Aasif A - Portfolio JavaScript
 * Modern Interactivity, Scroll Animations, Nav Spy & Contact Form
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------
  // 1. Dynamic Current Year in Footer
  // ------------------------------------------------------------------
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------------
  // 2. Navbar Scroll Styling
  // ------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // ------------------------------------------------------------------
  // 3. Mobile Hamburger Menu Toggle & Auto-Close
  // ------------------------------------------------------------------
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('active');
      if (isOpen) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      } else {
        navMenu.classList.add('active');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
      }
    });

    // Close mobile menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ------------------------------------------------------------------
  // 4. Scroll Reveal Animations (IntersectionObserver)
  // ------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optionally unobserve if we only want one-time reveal
        // observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ------------------------------------------------------------------
  // 5. Navigation Scroll Spy (Active Section Highlighting)
  // ------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    root: null,
    threshold: 0.3
  });

  sections.forEach(section => scrollSpyObserver.observe(section));

  // ------------------------------------------------------------------
  // 6. Back-to-Top Button
  // ------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ------------------------------------------------------------------
  // 7. Contact Form Simulation & Feedback
  // ------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name').value.trim();
      const emailInput = document.getElementById('email').value.trim();

      if (!nameInput || !emailInput) {
        return;
      }

      formStatus.className = 'form-status-msg success';
      formStatus.innerHTML = `✓ Thank you, <strong>${nameInput}</strong>! Your message has been sent successfully. I will get back to you soon.`;
      
      contactForm.reset();

      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 7000);
    });
  }

  // ------------------------------------------------------------------
  // 8. Dynamic Certifications & Strict Duplicate Prevention System
  // ------------------------------------------------------------------
  function normalize(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function isDuplicateCertificate(newCertificate, certificatesList) {
    return certificatesList.some(existing => {
      // Priority 1: Certificate ID
      if (
        newCertificate.certificateId &&
        existing.certificateId &&
        normalize(newCertificate.certificateId) === normalize(existing.certificateId)
      ) {
        return true;
      }

      // Priority 2: File path (if non-empty)
      if (
        newCertificate.file &&
        existing.file &&
        normalize(newCertificate.file) === normalize(existing.file)
      ) {
        return true;
      }

      // Priority 3: Title + Issuer + Date
      return (
        normalize(newCertificate.title) === normalize(existing.title) &&
        normalize(newCertificate.issuer) === normalize(existing.issuer) &&
        normalize(newCertificate.date) === normalize(existing.date)
      );
    });
  }

  function removeDuplicateCertificates(certList) {
    const unique = [];
    certList.forEach(cert => {
      if (!isDuplicateCertificate(cert, unique)) {
        unique.push(cert);
      }
    });
    return unique;
  }

  function addCertificate(newCert, currentList) {
    if (isDuplicateCertificate(newCert, currentList)) {
      return {
        success: false,
        message: "This certificate is already added to your portfolio."
      };
    }
    currentList.push(newCert);
    return {
      success: true,
      message: "Certificate added successfully."
    };
  }

  const rawCertificationsData = [
    {
      id: "java-nano-degree",
      order: 1,
      certificateId: "prepinsta-java-2023",
      title: "Java Nano Degree Course",
      issuer: "PrepInsta Technologies",
      date: "June 16, 2023",
      category: "java",
      categoryLabel: "Java",
      image: "assets/certificates/java-nanodegree.jpg?v=2",
      file: "assets/certificates/java-nanodegree.jpg?v=2",
      type: "image",
      description: "Comprehensive Java Nano Degree training covering Object-Oriented Programming, Core Java syntax, application logic, and developer tools."
    },
    {
      id: "azure-ai-fundamentals",
      order: 2,
      certificateId: "wMSQN-FAhH",
      title: "Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "September 3, 2025",
      category: "ai",
      categoryLabel: "AI / Technology",
      image: "assets/certificates/azure-ai-fundamentals.jpg?v=2",
      file: "assets/certificates/azure-ai-fundamentals.jpg?v=2",
      type: "image",
      badgeUrl: "https://verify.certiport.com",
      description: "Validated foundational expertise in Artificial Intelligence, Machine Learning workloads, Computer Vision, and Natural Language Processing on Microsoft Azure."
    },
    {
      id: "aws-cloud-foundations",
      order: 3,
      certificateId: "LS4mTN6E",
      title: "AWS Academy Graduate - Cloud Foundations",
      issuer: "AWS Academy",
      date: "August 18, 2025",
      category: "cloud",
      categoryLabel: "Cloud",
      image: "assets/certificates/aws-cloud-foundations.jpg?v=2",
      file: "assets/certificates/aws-cloud-foundations.jpg?v=2",
      type: "image",
      badgeUrl: "https://www.credly.com/go/LS4mTN6E",
      description: "Completed 20-hour AWS Academy training covering cloud architecture, security, core services, pricing, and infrastructure management."
    },
    {
      id: "aws-generative-ai-foundations",
      order: 4,
      certificateId: "e27fab71-d604-4c55-8166-07ad602c3b35",
      title: "AWS Academy Graduate - Generative AI Foundations",
      issuer: "AWS Academy",
      date: "July 1, 2025",
      category: "ai",
      categoryLabel: "AI / Technology",
      image: "assets/certificates/aws-generative-ai-foundations.jpg?v=2",
      file: "assets/certificates/aws-generative-ai-foundations.jpg?v=2",
      type: "image",
      badgeUrl: "https://www.credly.com/badges/e27fab71-d604-4c55-8166-07ad602c3b35",
      description: "Completed 12-hour AWS Academy training covering Generative AI core principles, LLMs, prompt engineering, and cloud AI foundation models."
    },
    {
      id: "databricks-fundamentals",
      order: 5,
      certificateId: "databricks-fund-2025",
      title: "Databricks Fundamentals Accreditation",
      issuer: "Databricks Academy",
      date: "October 13, 2025",
      category: "cloud",
      categoryLabel: "Cloud",
      image: "assets/certificates/databricks-fundamentals.jpg?v=2",
      file: "assets/certificates/databricks-fundamentals.jpg?v=2",
      type: "image",
      description: "Successfully completed Databricks Academy course covering Data Lakehouse architecture, unified data analytics, and cloud big data infrastructure."
    },
    {
      id: "cloud-computing",
      order: 6,
      certificateId: "nptel-cloud-2024",
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "August 2024",
      category: "cloud",
      categoryLabel: "Cloud",
      image: "assets/certificates/nptel-cloud-computing.jpg?v=2",
      file: "assets/certificates/nptel-cloud-computing.jpg?v=2",
      type: "image",
      description: "NPTEL certification covering cloud architecture, virtual machines, distributed storage, and cloud service deployment models."
    }
  ];

  // ALWAYS pass through deduplication filter and sort by explicit order property
  const uniqueCertifications = removeDuplicateCertificates(rawCertificationsData)
    .sort((a, b) => a.order - b.order);

  const certGrid = document.getElementById('certGrid');
  const certFilterBtns = document.querySelectorAll('.cert-filter-btn');

  // Explicit Card Builder Function
  const createCertificationCard = (cert) => {
    const card = document.createElement('div');
    card.className = 'glass-card certification-card cert-card-modern reveal active';
    card.setAttribute('data-id', cert.id);

    card.innerHTML = `
      <div class="certificate-preview cert-card-img-wrapper">
        <span class="cert-badge-category">${cert.categoryLabel}</span>
        <img src="${cert.image}" alt="${cert.title} Certificate" loading="lazy" />
        <div class="cert-card-overlay">
          <button class="btn btn-primary btn-sm open-cert-modal-btn" data-id="${cert.id}">
            <svg class="icon" viewBox="0 0 24 24"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
            View Certificate
          </button>
        </div>
      </div>
      <div class="certification-card-content certification-body cert-card-body">
        <div class="certification-issuer cert-card-issuer">${cert.issuer}</div>
        <h3 class="certification-title cert-card-title">${cert.title}</h3>
        <div class="certification-date cert-card-date">📅 ${cert.date}</div>
        <p class="certification-desc cert-card-desc">${cert.description}</p>
        <div class="certification-actions cert-card-footer">
          <button class="btn btn-outline btn-sm open-cert-modal-btn" data-id="${cert.id}">
            View Certificate
          </button>
          <a href="${cert.file}" download class="social-icon-btn" title="Download Certificate" aria-label="Download Certificate">
            <svg class="icon" viewBox="0 0 24 24"><path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
          </a>
        </div>
      </div>
    `;

    // Attach View Certificate Listeners explicitly
    card.querySelectorAll('.open-cert-modal-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cert.type === 'pdf') {
          window.open(cert.file, '_blank', 'noopener,noreferrer');
        } else {
          openCertModal(cert);
        }
      });
    });

    return card;
  };

  // Render Certification Cards safely (Clears DOM container first and preserves order)
  const renderCertifications = (filterCategory = 'all') => {
    if (!certGrid) return;
    certGrid.innerHTML = ''; // Prevent duplicate DOM element accumulation

    const filtered = filterCategory === 'all' 
      ? uniqueCertifications 
      : uniqueCertifications.filter(item => item.category === filterCategory);

    const ordered = [...filtered].sort((a, b) => a.order - b.order);

    ordered.forEach(cert => {
      const cardElement = createCertificationCard(cert);
      certGrid.appendChild(cardElement);
    });
  };

  // Initial render
  renderCertifications('all');

  // Filter Buttons Click Listener
  certFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      certFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderCertifications(filter);
    });
  });

  // Modal Control Functions
  const certModal = document.getElementById('certModal');
  const certModalOverlay = document.getElementById('certModalOverlay');
  const certModalClose = document.getElementById('certModalClose');
  const certModalImg = document.getElementById('certModalImg');
  const certModalTag = document.getElementById('certModalTag');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalDate = document.getElementById('certModalDate');
  const certModalDesc = document.getElementById('certModalDesc');
  const certModalVerifyWrapper = document.getElementById('certModalVerifyWrapper');
  const certModalVerify = document.getElementById('certModalVerify');
  const certModalViewFullBtn = document.getElementById('certModalViewFullBtn');
  const certModalDownloadBtn = document.getElementById('certModalDownloadBtn');

  const openCertModal = (cert) => {
    if (!certModal) return;

    certModalImg.src = cert.image;
    certModalImg.alt = `${cert.title} Preview`;
    certModalTag.textContent = cert.categoryLabel;
    certModalTitle.textContent = cert.title;
    certModalIssuer.textContent = cert.issuer;
    certModalDate.textContent = cert.date;
    certModalDesc.textContent = cert.description;

    if (cert.certificateId) {
      certModalVerifyWrapper.style.display = 'block';
      certModalVerify.textContent = cert.certificateId;
    } else {
      certModalVerifyWrapper.style.display = 'none';
    }

    certModalViewFullBtn.href = cert.badgeUrl || cert.image;
    certModalDownloadBtn.href = cert.file;
    certModalDownloadBtn.setAttribute('download', `${cert.title.replace(/[^a-zA-Z0-9]/g, '_')}_Certificate`);

    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModalOverlay) certModalOverlay.addEventListener('click', closeCertModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal && certModal.classList.contains('active')) {
      closeCertModal();
    }
  });
});
