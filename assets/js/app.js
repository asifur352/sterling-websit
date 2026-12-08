const { createApp, ref, onMounted, nextTick } = Vue;
createApp({
  setup() {
    const menus = ref([
      { label: "home", link: "#home" },
      { label: "Company", link: "./company.html" },
      { label: "Products", link: "./product.html" },
      { label: "Project", link: "#meet-the-team" },
      { label: "Our Clients", link: "#meet-the-team" },
      { label: "Events", link: "#events" },
      { label: "Contact", link: "#contacts" },
    ]);
    const goToProducts = () => {
      window.location.href = "./product.html";
    };
    const goTocompany = () => {
      window.location.href = "./company.html";
    };
    const selectedEvent = ref(null);

    const openEvent = (event) => {
      selectedEvent.value = event;

      nextTick(() => {
        const modalElement = document.getElementById("eventModal");

        const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
        modal.show();
      });
    };
    const slides = ref([
      {
        image: "Fingerprint-Scanner-Banner.jpg",
        title: "Automated Fingerprint Identification System (AFIS)",
        link: "#",
      },
      {
        image: "ERL-Tank-Gauging-Banner2.jpg",
        title: "Oil Refinery Machinery and Tank Management",
        link: "#",
      },
      {
        image: "FosterFreeman-VSC-Banner-1-1.jpg",
        title: "Video Spectral Comparator (VSC) and Crime Lite",
        link: "#",
      },
      {
        image: "Hospital-Automation-PACS-Ba-1.jpg",
        title:
          "Picture Archiving and Communication System (PACS) & Hospital Automation (HIS)",
        link: "#",
      },
      {
        image: "Lab-Equipment-1.jpg",
        title: "Laboratory Equipment and Lab Automation",
        link: "#",
      },
      {
        image: "CubeSat-ISISPace.jpg",
        title:
          "Space mission solutions, CubeSats, Satellites, Antenna systems & Simulation software",
        link: "#",
      },
    ]);
    const products = ref([
      {
        title: "Medical Equipment",
        image: "Medical_Equipment.jpg",
        animation: "fade-up",
        description:
          "Our Medical Equipment category offers a comprehensive range of reliable, high-quality products designed to support accurate diagnosis, effective treatment, and daily patient care across healthcare settings.",
      },
      {
        title: "Laboratory",
        image: "Lab-Equipment-1.jpg",
        animation: "fade-up",
        description:
          "Our Laboratory & Laboratory Equipment features a complete selection of precision tools and instruments essential for accurate testing, analysis, and research.",
      },
      {
        title: "Forensic Science",
        image: "Forensic_Science.jpg",
        animation: "fade-right",
        description:
          "Our Forensic Science provides specialized equipment and tools designed to support accurate evidence collection, analysis, and investigation.",
      },
      {
        title: "Aviation",
        image: "Aviation2.jpg",
        animation: "fade-left",
        description:
          "We offer high-quality products including ground support equipment, aircraft maintenance tools, inspection devices, navigation aids, communication systems, safety equipment, and training accessories.",
      },
      {
        title: "Aerospace",
        image: "Aerospace2-1.jpg",
        animation: "zoom-in",
        description:
          "We offer a comprehensive range of aerospace solutions including testing and inspection equipment, avionics support tools, navigation systems, structural components, materials, and ground support equipment.",
      },
      {
        title: "Agriculture & Livestock",
        image: "AgricultureLivestock.jpg",
        animation: "fade-up",
        description:
          "Our Agriculture & Livestock Equipment delivers reliable solutions to support modern farming and animal husbandry practices.",
      },
      {
        title: "Biometric Identification",
        image: "Biometric-Identification.jpg",
        animation: "fade-right",
        description:
          "We provide a wide range of Biometric devices including fingerprint scanners, facial recognition systems, iris scanners, access control terminals, and attendance management systems.",
      },
      {
        title: "Defense & Military",
        image: "Defence-and-Military.jpg",
        animation: "fade-left",
        description:
          "Our Defense & Military Equipment provides advanced solutions for defense and military applications.",
      },
      {
        title: "Hospital Automation",
        image: "HospitalAutomation.jpg",
        animation: "zoom-in-up",
        description:
          "Our Hospital Automation Equipment provides advanced solutions for streamlining healthcare operations.",
      },
      {
        title: "Oil Refinery & Petrochemical",
        image: "OilRefinery_Petrochemical.jpg",
        animation: "fade-up",
        description:
          "Our Oil Refinery & Petrochemical Equipment provides advanced solutions for the oil and gas industry. We offer a wide range of products including distillation columns, heat exchangers, reactors, and control systems.",
      },
      {
        title: "Chemical and Raw Materials",
        image: "ChemicalAndRaw.jpg",
        animation: "fade-right",
        description:
          "Our Chemical and Raw Materials Equipment provides advanced solutions for the chemical industry. We offer a wide range of products including reactors, distillation columns, heat exchangers, and control systems.",
      },
      {
        title: "Educational & Training",
        image: "EducationTraining.jpg",
        animation: "fade-left",
        description:
          "Our Educational & Training Equipment provides advanced solutions for educational institutions and training centers.",
      },
      {
        title: "Industrial Machinery",
        image: "Industrial-Machinery.jpg",
        animation: "zoom-in",
        description:
          "We offers a comprehensive range of high-performance machines and equipment designed to support efficient manufacturing and industrial operations.",
      },
      {
        title: "Turnkey Lab & Projects",
        image: "TurnkeyLab-Projects.jpg",
        animation: "fade-up",
        description:
          "Our Projects delivers complete, end-to-end solutions for laboratories and specialized facilities. We manage the entire project lifecycle, including planning, design, equipment supply, installation, testing, and commissioning.",
      },
    ]);
    const events = ref([
      {
        title:
          "Certificate Award Ceremony – System Design, Satellite Integration and Test on 3U Cubesat",
        date: "October 4, 2024",
        image: "Certificate-Award-Ceremony--510x392.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "The 3U CubeSat Bus contains the core flight-proven subsystems and offers advanced capabilities in a [...]",
        modalDescription:
          "The 3U CubeSat Bus contains the core flight-proven subsystems and offers advanced capabilities in a mid-sized package. With precise Attitude Determination and Control, high-end communications architecture increased electrical power and a robust Command & Data Handling System – the 3-Unit is the CubeSat platform of choice for more complex missions such as maritime safety & vessel tracking (AIS), air traffic monitoring (ADS-B), Signals Intelligence (SIGINT), Internet-of-Things services (IoT), Earth Observation (EO) and Science Experiments. After successful training, the certificates were awarded by Pro VC of Bangladesh Aviation & Aero-nautical University among the participants on 02.10.2024.",
      },
      {
        title:
          "Training on the Currency and Questioned Document Examination System",
        date: "October 27, 2024",
        image: "CIT-Training-510x392.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "At Handwriting Department of CID, Bangladesh Police, a 7-days training session on the VSC8000/HS System [...]",
        modalDescription:
          "At Handwriting Department of CID, Bangladesh Police, a 7-days training session on the VSC8000/HS System has been commenced from 02.09.2024 to 10.09.2024. The training is provided to the CID police personnel, conducted by our certified expert trainer. The whole training session is being organized by the dedicated team of Sterling Multi Technologies, Ltd. During the training session DIG Forensic, SS Forensic, and ASP Forensic visited the session to see the product and its latest features with functionalities.",
      },
      {
        title: "CID, Bangladesh Police Training ",
        date: "July 27, 2025",
        image: "CID-Bangladesh-Police-Training.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "At CID, Bangladesh Police, a two weeks training session on the Automatic Fingerprint Identification System [...] ",
        modalDescription:
          "At CID, Bangladesh Police, a two weeks training session on the Automatic Fingerprint Identification System -AFIS- has been commenced since 26.02.18. The training is provided to the CID police personnel, conducted by three expert trainers from the reputed company Papillon, Russia. The whole training session is being organized by the dedicated team of Sterling Multi Technologies, Ltd.",
      },
      {
        title:
          "Training on Forensic Document Examination Equipment at SB Headquarter",
        date: "October 4, 2024",
        image: "Training-on-Forensic-Document-Examination-equipment.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "The three-day training was held from 24.09.2024 to 26.09.2024, in the conference room (Theory part) [...]",
        modalDescription: `
                The three-day training program was held from September 24 to September 26, 2024, at the conference room (theory sessions) and Document Analysis Center (DAC) of the Immigration Department at Special Branch Headquarters.

                The main objectives of the training were to:

                • Introduce participants to the supplied tools and equipment.
                • Provide practical knowledge of operating the equipment to examine questioned documents, identify security features, and verify their authenticity.

                The training was attended by leading immigration officers and master trainers from the Immigration Department of Hazrat Shahjalal International Airport (HSIA).

                Through this training, participants gained a better understanding of security features in questioned documents and learned how to prioritize their responsibilities as frontline officers. The use of this advanced equipment is expected to improve document authentication efficiency and strengthen document analysis capabilities in detecting fraudulent documents.

                The training program was designed and conducted by a certified trainer specializing in Questioned Document Examination Systems.
                `,
      },
      {
        title: "Second phase administrator training at CID Bangladesh",
        date: "May 12, 2018",
        image:
          "Second-phase-administrator-training-at-CID-Bangladesh-510x392.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "The three-day training was held from 24.09.2024 to 26.09.2024, in the conference room (Theory part) [...]",
        modalDescription: `
At CID, Bangladesh Police, the second phase of the Administrator Training Program on the Automatic Fingerprint Identification System (AFIS) commenced on May 7 and continued until May 13, 2018.

The training was provided to CID police personnel and conducted by an expert trainer from Papillon, a reputed technology company based in Russia.

The entire training session was organized by the dedicated team of Sterling Multi Technologies Ltd., ensuring effective knowledge transfer and practical guidance on AFIS administration and system operations.
`,
      },
      {
        title: "Simulation Process on Total Solution of Diamond Aircraft",
        date: "July 27, 2025",
        image: "Simulation-Process-on-Total-510x392.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "At Army Aviation Group, Bangladesh Army, a one week simulation process on total solution of [...]",
        modalDescription: `
At the Army Aviation Group, Bangladesh Army, a one-week simulation program on the complete Diamond Aircraft solution, based on hardware and software integration, commenced on February 26, 2018.

The simulation was conducted by two expert engineers from Germany and Austria, who provided technical guidance and practical insights into the integrated aircraft solution.

The entire simulation program was organized by the dedicated team of Sterling Multi Technologies Ltd., ensuring effective coordination and technical support throughout the process.
`,
      },
      {
        title: "Denyo Generator",
        date: "December 31, 2017",
        image: "Denyo-Generator.jpg",
        animation: "fade-left",
        link: "#",
        description:
          "Denyo is a leading company in outdoor power sources such as generators, … Ended December [...]",
        modalDescription: `Denyo is a leading company in outdoor power sources such as generators, … Ended December 31, 2017 (Based on Japanese GAAP)`,
      },
      {
        title:
          "Demonstration Session on Picture Archiving and Communication System – PACS",
        date: "March 1, 2018",
        image:
          "Demonstration-Session-on-Picture-Archiving-and-Communication-System-510x392.jpg",
        animation: "fade-up",
        link: "#",
        description:
          "We are glad to inform you that on 01-03-2018 a demonstration session on Picture Archiving [...]",
        modalDescription: `
We are pleased to announce that a demonstration session on the Picture Archiving and Communication System (PACS) for radiologists and radiographers was held on March 1, 2018, at Room No. 347 of the National Institute of Neurosciences and Hospital (NINS).

The venue was equipped with all the necessary supporting facilities. With the assistance of Japanese team members, a demonstration test scenario was also presented to showcase the system's capabilities and practical applications.

The entire demonstration session was organized by the dedicated team members of Sterling Multi Technologies Ltd., ensuring effective coordination and technical support throughout the event.
`,
      },

      {
        title: "Training at CID – Bangladesh Police",
        date: "July 21, 2018",
        image: "Training-at-CID-Bangladesh.jpg",
        animation: "fade-left",
        link: "#",
        description:
          "At Handwriting Department of CID, Bangladesh Police, a two weeks training session on the VSC8000 [...]",
        modalDescription: `
A two-week training program on the VSC8000 System commenced on July 15, 2018, at the Handwriting Department of CID, Bangladesh Police.

The training was provided to CID police personnel and conducted by an expert trainer from Foster + Freeman Ltd., UK, a renowned company specializing in forensic examination technology.

The entire training program was organized by the dedicated team of Sterling Multi Technologies Ltd., ensuring effective coordination, technical guidance, and practical knowledge transfer throughout the sessions.
`,
      },
    ]);
    const socialLinks = ref([
      { name: "Facebook", icon: "fa-brands fa-facebook-f", link: "#" },
      { name: "Twitter", icon: "fa-brands fa-twitter", link: "#" },
      { name: "Pinterest", icon: "fa-brands fa-pinterest-p", link: "#" },
      { name: "Instagram", icon: "fa-brands fa-instagram", link: "#" },
    ]);
    const companyLinks = ref([
      { label: "About us", link: "#about-us" },
      { label: "Latest events", link: "#events" },
      { label: "How it works", link: "#" },
      { label: "News & articles", link: "#events" },
      { label: "Contact us", link: "#contacts" },
    ]);
    const fundraisingLinks = ref([
      "Education",
      "Design",
      "Film & Video",
      "Technology",
      "Games",
    ]);
    const contact = ref({ name: "", email: "", subject: "", message: "" });
    const newsletterEmail = ref("");
    function sendMessage() {
      console.log("Contact form data:", contact.value);
      alert(
        "Thank you! Your message has been collected in the browser. Connect a backend/email service to actually send it.",
      );
      contact.value = { name: "", email: "", subject: "", message: "" };
    }
    function subscribeNewsletter() {
      alert(`Newsletter email: ${newsletterEmail.value}`);
      newsletterEmail.value = "";
    }
    onMounted(async () => {
      await nextTick();
      if (window.AOS) {
        AOS.init({ offset: 100, duration: 1000, once: false });
      }
      const carouselElement = document.getElementById("carouselExampleDark");
      if (carouselElement && window.AOS) {
        carouselElement.addEventListener("slid.bs.carousel", () =>
          AOS.refresh(),
        );
      }
    });
    const activeId = ref(null);
    const items = ref([
      {
        id: 1,
        title: "Transparency",
        content:
          "We keep every process open and clear, so you always know where things stand.",
      },
      {
        id: 2,
        title: "Trust",
        content: "We build long-term relationships by keeping our promises.",
      },
      {
        id: 3,
        title: "Reliability",
        content: "Consistent, dependable service you can count on every time.",
      },
      {
        id: 4,
        title: "Expertise",
        content:
          "Deep technical knowledge and experience across our solutions.",
      },
    ]);
    const toggle = (id) => {
      activeId.value = activeId.value === id ? null : id;
    };
    const columns = ref([
      [
        "Hospital/Medical Equipment",
        "Industrial Machinery",
        "Turn Key Installations",
        "Cyber Crime and Forensic Technology",
      ],
      [
        "Infrastructure",
        "Teaching and training systems",
        "Hospital fittings and equipment",
        "Food technology",
      ],
      [
        "Measurement systems",
        "Laboratory equipment, fittings and accessories",
        "Agricultural technology",
      ],
    ]);
    const form = ref({ name: "", email: "", subject: "", message: "" });
    const sending = ref(false);
    const success = ref(false);
    const submitForm = () => {
      sending.value = true;
      // Ekhane nijer API call boshan (fetch/axios)
      setTimeout(() => {
        sending.value = false;
        success.value = true;
        form.value = { name: "", email: "", subject: "", message: "" };
        setTimeout(() => (success.value = false), 4000);
      }, 1200);
    };
    const openProductCategory = (product) => {
      const url = new URL("./product.html", window.location.href);

      url.searchParams.set("cat", product.title);
      url.searchParams.set("description", product.description);
      url.searchParams.set("image", product.image);

      window.location.href = url.toString();
    };
    return {
      menus,
      slides,
      products,
      events,
      socialLinks,
      companyLinks,
      fundraisingLinks,
      contact,
      newsletterEmail,
      sendMessage,
      activeId,
      items,
      toggle,
      columns,
      form,
      sending,
      success,
      submitForm,
      goToProducts,
      subscribeNewsletter,
      products,
      openProductCategory,
      goTocompany,
      selectedEvent,
      openEvent,
    };
  },
}).mount("#app");
// Common Navbar Load
document.addEventListener("DOMContentLoaded", async function () {
  try {
    // Load Navbar
    const response = await fetch("./navbar.html");

    if (!response.ok) {
      throw new Error("Navbar file not found!");
    }

    const data = await response.text();

    // Parse navbar.html
    const parser = new DOMParser();
    const doc = parser.parseFromString(data, "text/html");

    // Load Navbar CSS
    doc.querySelectorAll("style").forEach((style) => {
      document.head.appendChild(style.cloneNode(true));
    });

    // Insert Navbar Header
    const header = doc.querySelector("header");

    if (!header) {
      throw new Error("Navbar header not found!");
    }

    const navbar = document.getElementById("navbar");
    navbar.innerHTML = header.outerHTML;

    // Hamburger Toggle
    const toggler = navbar.querySelector("#navToggler");
    const navLinks = navbar.querySelector("#navLinks");

    if (toggler && navLinks) {
      toggler.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");

        toggler.setAttribute("aria-expanded", isOpen);

        toggler.innerHTML = isOpen
          ? '<i class="bi bi-x-lg"></i>'
          : '<i class="bi bi-list"></i>';
      });
    }

    // Search Toggle
    const searchToggle = navbar.querySelector("#searchToggle");
    const searchBox = navbar.querySelector("#searchBox");
    const searchInput = navbar.querySelector("#navbarSearchInput");
    const searchForm = navbar.querySelector("#navbarSearchForm");

    if (searchToggle && searchBox) {
      searchToggle.addEventListener("click", function () {
        const isOpen = searchBox.classList.toggle("show");

        searchToggle.setAttribute("aria-expanded", isOpen);

        if (isOpen) searchInput.focus();
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const query = searchInput.value.trim();

        if (query) {
          window.open(
            "https://www.google.com/search?q=" + encodeURIComponent(query),
            "_blank",
          );
        }
      });
    }

    console.log("Navbar loaded successfully!");
  } catch (error) {
    console.error("Navbar Error:", error);
  }
});
