// WRITE YOUR JS CODE HERE
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");

  const apodDateInput = document.getElementById("apod-date-input");
  const loadDateBtn = document.getElementById("load-date-btn");
  const todayApodBtn = document.getElementById("today-apod-btn");

  const apodImage = document.getElementById("apod-image");
  const apodLoading = document.getElementById("apod-loading");
  const apodDate = document.getElementById("apod-date");
  const apodDateDetail = document.getElementById("apod-date-detail");
  const apodDateInfo = document.getElementById("apod-date-info");
  const apodTitle = document.getElementById("apod-title");
  const apodExplanation = document.getElementById("apod-explanation");
  const apodCopyright = document.getElementById("apod-copyright");
  const apodMediaType = document.getElementById("apod-media-type");

  const planetCards = document.querySelectorAll(".planet-card");

  const planetDetailImage = document.getElementById("planet-detail-image");
  const planetDetailName = document.getElementById("planet-detail-name");
  const planetDetailDescription = document.getElementById(
    "planet-detail-description",
  );

  const planetDistance = document.getElementById("planet-distance");
  const planetRadius = document.getElementById("planet-radius");
  const planetMass = document.getElementById("planet-mass");
  const planetDensity = document.getElementById("planet-density");
  const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
  const planetRotation = document.getElementById("planet-rotation");
  const planetMoons = document.getElementById("planet-moons");
  const planetGravity = document.getElementById("planet-gravity");

  const planetDiscoverer = document.getElementById("planet-discoverer");
  const planetDiscoveryDate = document.getElementById("planet-discovery-date");
  const planetBodyType = document.getElementById("planet-body-type");
  const planetVolume = document.getElementById("planet-volume");

  const planetPerihelion = document.getElementById("planet-perihelion");
  const planetAphelion = document.getElementById("planet-aphelion");
  const planetEccentricity = document.getElementById("planet-eccentricity");
  const planetInclination = document.getElementById("planet-inclination");
  const planetAxialTilt = document.getElementById("planet-axial-tilt");
  const planetTemp = document.getElementById("planet-temp");
  const planetEscape = document.getElementById("planet-escape");

  const planetFacts = document.getElementById("planet-facts");

  const planets = {
    mercury: {
      name: "Mercury",
      image: "./assets/images/mercury.png",
      description:
        "Mercury is the smallest planet in the Solar System and the closest planet to the Sun.",
      distance: "57.9M km",
      radius: "2,440 km",
      mass: "3.30 × 10²³ kg",
      density: "5.43 g/cm³",
      orbitalPeriod: "87.97 days",
      rotation: "58.6 days",
      moons: "0",
      gravity: "3.7 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Terrestrial",
      volume: "6.08 × 10¹⁰ km³",
      perihelion: "46.0M km",
      aphelion: "69.8M km",
      eccentricity: "0.2056",
      inclination: "7.00°",
      axialTilt: "0.03°",
      temp: "167°C",
      escape: "4.25 km/s",
      facts: [
        "Smallest planet in the Solar System",
        "Closest planet to the Sun",
        "Has no natural moons",
        "Has extreme temperature changes",
      ],
    },

    venus: {
      name: "Venus",
      image: "./assets/images/venus.png",
      description:
        "Venus is the second planet from the Sun and is the hottest planet in the Solar System.",
      distance: "108.2M km",
      radius: "6,052 km",
      mass: "4.87 × 10²⁴ kg",
      density: "5.24 g/cm³",
      orbitalPeriod: "224.7 days",
      rotation: "243 days",
      moons: "0",
      gravity: "8.87 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Terrestrial",
      volume: "9.28 × 10¹¹ km³",
      perihelion: "107.5M km",
      aphelion: "108.9M km",
      eccentricity: "0.0068",
      inclination: "3.39°",
      axialTilt: "177.36°",
      temp: "464°C",
      escape: "10.36 km/s",
      facts: [
        "Hottest planet in the Solar System",
        "Second planet from the Sun",
        "Rotates in the opposite direction",
        "Has a very thick atmosphere",
      ],
    },

    earth: {
      name: "Earth",
      image: "./assets/images/earth.png",
      description:
        "Earth is the third planet from the Sun and the only astronomical object known to harbor life.",
      distance: "149.6M km",
      radius: "6,371 km",
      mass: "5.97 × 10²⁴ kg",
      density: "5.51 g/cm³",
      orbitalPeriod: "365.25 days",
      rotation: "24 hours",
      moons: "1",
      gravity: "9.8 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Terrestrial",
      volume: "1.08 × 10¹² km³",
      perihelion: "147.1M km",
      aphelion: "152.1M km",
      eccentricity: "0.0167",
      inclination: "0.00°",
      axialTilt: "23.44°",
      temp: "15°C",
      escape: "11.2 km/s",
      facts: [
        "Only known planet with liquid water",
        "Only known planet to support life",
        "Has one natural moon",
        "About 71% of its surface is covered by water",
      ],
    },

    mars: {
      name: "Mars",
      image: "./assets/images/mars.png",
      description:
        "Mars is the fourth planet from the Sun and is known as the Red Planet because of its reddish surface.",
      distance: "227.9M km",
      radius: "3,390 km",
      mass: "6.42 × 10²³ kg",
      density: "3.93 g/cm³",
      orbitalPeriod: "687 days",
      rotation: "24.6 hours",
      moons: "2",
      gravity: "3.71 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Terrestrial",
      volume: "1.63 × 10¹¹ km³",
      perihelion: "206.6M km",
      aphelion: "249.2M km",
      eccentricity: "0.0934",
      inclination: "1.85°",
      axialTilt: "25.19°",
      temp: "-63°C",
      escape: "5.03 km/s",
      facts: [
        "Known as the Red Planet",
        "Has two small moons",
        "Home to Olympus Mons",
        "Has polar ice caps",
      ],
    },

    jupiter: {
      name: "Jupiter",
      image: "./assets/images/jupiter.png",
      description:
        "Jupiter is the largest planet in the Solar System and is a gas giant with a massive atmosphere.",
      distance: "778.5M km",
      radius: "69,911 km",
      mass: "1.90 × 10²⁷ kg",
      density: "1.33 g/cm³",
      orbitalPeriod: "11.86 years",
      rotation: "9.93 hours",
      moons: "95",
      gravity: "24.79 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Gas Giant",
      volume: "1.43 × 10¹⁵ km³",
      perihelion: "740.7M km",
      aphelion: "816.4M km",
      eccentricity: "0.0489",
      inclination: "1.30°",
      axialTilt: "3.13°",
      temp: "-110°C",
      escape: "59.5 km/s",
      facts: [
        "Largest planet in the Solar System",
        "Has the Great Red Spot",
        "Has dozens of moons",
        "A powerful gravitational influence on the Solar System",
      ],
    },

    saturn: {
      name: "Saturn",
      image: "./assets/images/saturn.png",
      description:
        "Saturn is the sixth planet from the Sun and is famous for its spectacular ring system.",
      distance: "1.43B km",
      radius: "58,232 km",
      mass: "5.68 × 10²⁶ kg",
      density: "0.69 g/cm³",
      orbitalPeriod: "29.45 years",
      rotation: "10.7 hours",
      moons: "146",
      gravity: "10.44 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      bodyType: "Gas Giant",
      volume: "8.27 × 10¹⁴ km³",
      perihelion: "1.35B km",
      aphelion: "1.51B km",
      eccentricity: "0.0565",
      inclination: "2.49°",
      axialTilt: "26.73°",
      temp: "-140°C",
      escape: "35.5 km/s",
      facts: [
        "Famous for its extensive ring system",
        "Second-largest planet",
        "Has many moons",
        "Less dense than water",
      ],
    },

    uranus: {
      name: "Uranus",
      image: "./assets/images/uranus.png",
      description:
        "Uranus is the seventh planet from the Sun and an ice giant with a distinctive sideways rotation.",
      distance: "2.87B km",
      radius: "25,362 km",
      mass: "8.68 × 10²⁵ kg",
      density: "1.27 g/cm³",
      orbitalPeriod: "84.0 years",
      rotation: "17.2 hours",
      moons: "28",
      gravity: "8.69 m/s²",
      discoverer: "William Herschel",
      discoveryDate: "1781",
      bodyType: "Ice Giant",
      volume: "6.83 × 10¹³ km³",
      perihelion: "2.74B km",
      aphelion: "3.00B km",
      eccentricity: "0.0472",
      inclination: "0.77°",
      axialTilt: "97.77°",
      temp: "-195°C",
      escape: "21.3 km/s",
      facts: [
        "Rotates on its side",
        "An ice giant",
        "Has a faint ring system",
        "Has a blue-green appearance",
      ],
    },

    neptune: {
      name: "Neptune",
      image: "./assets/images/neptune.png",
      description:
        "Neptune is the eighth and farthest known planet from the Sun and is an ice giant with powerful winds.",
      distance: "4.50B km",
      radius: "24,622 km",
      mass: "1.02 × 10²⁶ kg",
      density: "1.64 g/cm³",
      orbitalPeriod: "164.8 years",
      rotation: "16.1 hours",
      moons: "16",
      gravity: "11.15 m/s²",
      discoverer: "Johann Galle",
      discoveryDate: "1846",
      bodyType: "Ice Giant",
      volume: "6.25 × 10¹³ km³",
      perihelion: "4.46B km",
      aphelion: "4.54B km",
      eccentricity: "0.0086",
      inclination: "1.77°",
      axialTilt: "28.32°",
      temp: "-200°C",
      escape: "23.5 km/s",
      facts: [
        "Farthest known planet from the Sun",
        "Has the fastest winds in the Solar System",
        "An ice giant",
        "Has a deep blue appearance",
      ],
    },
  };

  function showSection(sectionId) {
    sections.forEach((section) => {
      section.classList.toggle("hidden", section.id !== sectionId);
    });

    navLinks.forEach((link) => {
      const active = link.dataset.section === sectionId;

      link.classList.toggle("bg-blue-500/10", active);
      link.classList.toggle("text-blue-400", active);
      link.classList.toggle("text-slate-300", !active);
    });

    if (window.innerWidth < 1024) {
      sidebar.classList.remove("sidebar-open");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("sidebar-open");
    });
  }

  document.addEventListener("click", (e) => {
    if (
      window.innerWidth < 1024 &&
      sidebar.classList.contains("sidebar-open") &&
      !sidebar.contains(e.target) &&
      !sidebarToggle.contains(e.target)
    ) {
      sidebar.classList.remove("sidebar-open");
    }
  });

  function formatDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  async function loadAPOD(date = "") {
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");

    try {
      const apiKey = "DEMO_KEY";
      let url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

      if (date) {
        url += `&date=${date}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to load NASA APOD");
      }

      const data = await response.json();

      apodTitle.textContent = data.title || "Astronomy Picture of the Day";

      apodDate.textContent = `Astronomy Picture of the Day - ${formatDate(
        data.date,
      )}`;

      apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;

      apodDateInfo.textContent = data.date;

      apodMediaType.textContent =
        data.media_type === "video" ? "Video" : "Image";

      apodExplanation.textContent =
        data.explanation || "No explanation available.";

      apodCopyright.textContent = data.copyright
        ? `© ${data.copyright}`
        : "© NASA";

      if (data.media_type === "image") {
        apodImage.src = data.hdurl || data.url;
        apodImage.alt = data.title || "Astronomy Picture of the Day";
      } else {
        apodImage.src = "./assets/images/placeholder.webp";
        apodImage.alt = "NASA APOD video";
      }

      apodImage.onload = () => {
        apodLoading.classList.add("hidden");
        apodImage.classList.remove("hidden");
      };

      if (data.media_type !== "image") {
        apodLoading.classList.add("hidden");
        apodImage.classList.remove("hidden");
      }
    } catch (error) {
      apodLoading.classList.add("hidden");
      apodImage.classList.remove("hidden");

      apodTitle.textContent = "Unable to load Astronomy Picture";
      apodExplanation.textContent =
        "There was a problem loading NASA data. Please try again.";
      apodCopyright.textContent = "";
    }
  }

  function setTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  const today = setTodayDate();

  if (apodDateInput) {
    apodDateInput.max = today;

    if (!apodDateInput.value) {
      apodDateInput.value = today;
    }
  }

  if (loadDateBtn) {
    loadDateBtn.addEventListener("click", () => {
      const selectedDate = apodDateInput.value;

      if (!selectedDate) {
        return;
      }

      loadAPOD(selectedDate);
    });
  }

  if (todayApodBtn) {
    todayApodBtn.addEventListener("click", () => {
      apodDateInput.value = today;
      loadAPOD(today);
    });
  }

  if (apodDateInput) {
    apodDateInput.addEventListener("change", () => {
      if (apodDateInput.value) {
        loadAPOD(apodDateInput.value);
      }
    });
  }

  function updatePlanet(planetId) {
    const planet = planets[planetId];

    if (!planet) {
      return;
    }

    planetDetailName.textContent = planet.name;
    planetDetailDescription.textContent = planet.description;

    if (planet.image) {
      planetDetailImage.src = planet.image;
      planetDetailImage.alt = `${planet.name} planet`;
    }

    planetDistance.textContent = planet.distance;
    planetRadius.textContent = planet.radius;
    planetMass.textContent = planet.mass;
    planetDensity.textContent = planet.density;
    planetOrbitalPeriod.textContent = planet.orbitalPeriod;
    planetRotation.textContent = planet.rotation;
    planetMoons.textContent = planet.moons;
    planetGravity.textContent = planet.gravity;

    planetDiscoverer.textContent = planet.discoverer;
    planetDiscoveryDate.textContent = planet.discoveryDate;
    planetBodyType.textContent = planet.bodyType;
    planetVolume.textContent = planet.volume;

    planetPerihelion.textContent = planet.perihelion;
    planetAphelion.textContent = planet.aphelion;
    planetEccentricity.textContent = planet.eccentricity;
    planetInclination.textContent = planet.inclination;
    planetAxialTilt.textContent = planet.axialTilt;
    planetTemp.textContent = planet.temp;
    planetEscape.textContent = planet.escape;

    planetFacts.innerHTML = "";

    planet.facts.forEach((fact) => {
      const li = document.createElement("li");

      li.className = "flex items-start";

      li.innerHTML = `
        <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
        <span class="text-slate-300">${fact}</span>
      `;

      planetFacts.appendChild(li);
    });

    planetCards.forEach((card) => {
      card.classList.remove("ring-2");

      if (card.dataset.planetId === planetId) {
        card.classList.add("ring-2");
        card.style.setProperty("--tw-ring-color", "var(--planet-color)");
      }
    });
  }

  planetCards.forEach((card) => {
    card.addEventListener("click", () => {
      updatePlanet(card.dataset.planetId);
    });
  });

  const favoriteButtons = document.querySelectorAll("button i.far.fa-heart");

  favoriteButtons.forEach((icon) => {
    const button = icon.closest("button");

    if (!button) {
      return;
    }

    button.addEventListener("click", (e) => {
      e.stopPropagation();

      icon.classList.toggle("far");
      icon.classList.toggle("fas");
    });
  });

  const fullResolutionButton = document.querySelector(
    "#apod-image-container button",
  );

  if (fullResolutionButton) {
    fullResolutionButton.addEventListener("click", () => {
      if (apodImage.src) {
        window.open(apodImage.src, "_blank");
      }
    });
  }

  const learnMoreButton = document.querySelector("#planets button.w-full");

  if (learnMoreButton) {
    learnMoreButton.addEventListener("click", () => {
      const planetName = planetDetailName.textContent;

      window.open(
        `https://en.wikipedia.org/wiki/${encodeURIComponent(planetName)}`,
        "_blank",
      );
    });
  }

  const launchButtons = document.querySelectorAll("#launches button");

  launchButtons.forEach((button) => {
    const text = button.textContent.trim();

    if (text.includes("Details") || text.includes("View Full Details")) {
      button.addEventListener("click", () => {
        alert("Launch details will be available soon.");
      });
    }
  });

  showSection("today-in-space");

  updatePlanet("earth");

  loadAPOD();
});