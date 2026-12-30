const translations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_projects: "Projects",
        nav_services: "Services",
        nav_contact: "Contact",
        nav_cta: "Let's Talk",
        hero_tag: "INDEPENDENT FRONT-END DEVELOPER",
        hero_title_1: "Websites designed",
        hero_title_2: "to work for your business.",
        hero_description: "I help businesses establish a professional online presence through thoughtfully designed, responsive and functional websites.",
        hero_projects: "View selected work",
        hero_contact: "Discuss a project →",
        about_label: "01 — ABOUT",
        about_title: "A practical approach to web development.",
        about_description: "I'm Rosario Troucoumani, an independent front-end developer focused on building websites that combine thoughtful design with practical functionality. My approach is straightforward: understand the business, identify its needs and translate them into a digital solution that is both useful and visually consistent. I value clean code, attention to detail and continuous improvement.",
        projects_label: "02 — SELECTED WORK",
        projects_title: "Projects & Experiments",
        project_category: "01 / WEB DEVELOPMENT",
        project_description_1: "A restaurant website designed to present its menu, showcase its food and simplify the ordering experience.",
        project_description_2: "The project includes an interactive menu, shopping cart functionality and WhatsApp ordering integration.",
        project_link: "View live project →",
        services_label: "WHAT I OFFER",
        services_title: "My Services",
        service_1_title: "Website Development",
        service_1_description: "Building responsive and modern websites tailored to business needs.",
        service_2_title: "Website Redesign",
        service_2_description: "Improving existing websites through better layouts, usability and presentation.",
        service_3_title: "Front-End Optimization",
        service_3_description: "Enhancing website responsiveness, performance and user experience.",
        contact_label: "HAVE A PROJECT IN MIND?",
        contact_title: "Let's build something meaningful.",
        contact_description: "Have a business that needs a better online presence? I'd be glad to discuss your project.",
        contact_button: "Contact Me by Email",
        whatsapp_button: "Contact Me on WhatsApp",
        page_title: "Rosario Troucoumani | Front-End Developer",
        page_description: "Rosario Troucoumani - Independent Front-End Developer creating modern, responsive websites for businesses.",
        project_image_alt: "Preview of the Maison Gourmet restaurant website",
        footer: "© 2026 Rosario Troucoumani. All rights reserved."
    },
    fr: {
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_projects: "Projets",
        nav_services: "Services",
        nav_contact: "Contact",
        nav_cta: "Parlons de votre projet",
        hero_tag: "DÉVELOPPEUR FRONT-END INDÉPENDANT",
        hero_title_1: "Des sites web conçus",
        hero_title_2: "pour développer votre activité.",
        hero_description: "J'accompagne les entreprises dans leur présence en ligne grâce à des sites web professionnels, adaptatifs et fonctionnels.",
        hero_projects: "Voir mes réalisations",
        hero_contact: "Discutons de votre projet →",
        about_label: "01 — À PROPOS",
        about_title: "Une approche concrète du développement web.",
        about_description: "Je suis Rosario Troucoumani, développeur front-end indépendant. Je conçois des sites web qui associent un design soigné à des fonctionnalités pratiques. Mon approche est simple : comprendre l'activité, identifier ses besoins et les transformer en une solution numérique utile et cohérente. J'accorde une grande importance à la qualité du code, au souci du détail et à l'amélioration continue.",
        projects_label: "02 — PROJETS SÉLECTIONNÉS",
        projects_title: "Projets et réalisations",
        project_category: "01 / DÉVELOPPEMENT WEB",
        project_description_1: "Un site web de restaurant conçu pour présenter son menu, mettre en valeur ses plats et simplifier les commandes.",
        project_description_2: "Le projet comprend un menu interactif, un panier et une intégration des commandes via WhatsApp.",
        project_link: "Voir le site en ligne →",
        services_label: "MES PRESTATIONS",
        services_title: "Mes services",
        service_1_title: "Création de sites web",
        service_1_description: "Création de sites web modernes et adaptatifs, conçus selon les besoins des entreprises.",
        service_2_title: "Refonte de sites web",
        service_2_description: "Amélioration de sites existants grâce à une meilleure mise en page, une navigation intuitive et une présentation soignée.",
        service_3_title: "Optimisation front-end",
        service_3_description: "Amélioration de l'adaptabilité, des performances et de l'expérience utilisateur.",
        contact_label: "UN PROJET EN TÊTE ?",
        contact_title: "Construisons quelque chose d'utile.",
        contact_description: "Votre entreprise a besoin d'une meilleure présence en ligne ? Je serais ravi d'échanger avec vous sur votre projet.",
        contact_button: "Me contacter par e-mail",
        whatsapp_button: "Me contacter sur WhatsApp",
        page_title: "Rosario Troucoumani | Développeur Front-End",
        page_description: "Rosario Troucoumani - Développeur Front-End indépendant créant des sites web modernes et adaptatifs pour les entreprises.",
        project_image_alt: "Aperçu du site web du restaurant Maison Gourmet",
        footer: "© 2026 Rosario Troucoumani. Tous droits réservés."
    }
};
const contactEmail = "troucoumanirosario@gmail.com";
const whatsappNumber = "2290158939164";
const contactMessages = {
    en: {
        subject: "Web Development Inquiry",
        body: "Hello Rosario,\n\nI visited your portfolio and I'm interested in your web development services. Could we discuss a potential project?"
    },
    fr: {
        subject: "Demande de développement web",
        body: "Bonjour Rosario,\n\nJ'ai visité votre portfolio et je suis intéressé(e) par vos services de développement web. Pourrions-nous discuter d'un éventuel projet ?"
    }
};
function updateContactLinks(language) {
    const message = contactMessages[language];
    if (!message) return;
    const emailButton = document.querySelector(".contact .btn-primary");
    const whatsappButton = document.querySelector(".contact .whatsapp-button");
    if (emailButton) {
        emailButton.href =
            `mailto:${contactEmail}` +
            `?subject=${encodeURIComponent(message.subject)}` +
            `&body=${encodeURIComponent(message.body)}`;
    }
    if (whatsappButton) {
        whatsappButton.href =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message.body)}`;
    }
}
function changeLanguage(language) {
    if (!translations[language]) return;
    const content = translations[language];
    document.documentElement.lang = language;
    document.title = content.page_title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute("content", content.page_description);
    }
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (content[key] !== undefined) {
            element.textContent = content[key];
        }
    });
    const projectImage = document.querySelector(".project-image img");
    if (projectImage) {
        projectImage.alt = content.project_image_alt;
    }
    const footerText = document.querySelector(".footer > p");
    if (footerText) {
        footerText.textContent = content.footer;
    }
    document.querySelectorAll(".lang-btn").forEach(button => {
        const isActive = button.dataset.lang === language;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });
    updateContactLinks(language);
    localStorage.setItem("preferredLanguage", language);
}
document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});
const savedLanguage = localStorage.getItem("preferredLanguage");
changeLanguage(savedLanguage || "en");
