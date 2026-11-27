// ------------------------------------------------------------
// All projects live here. To add a project, copy one block and
// change the fields. The site builds cards and filters from this.
//
//   context  : "professional" (work / industrial) or "homelab" (own hobby
//              project). Shown as a coloured label on the card
//   category : must be one of the keys in CATEGORIES below
//   tags     : free text, shown as small labels on the card
//   image    : path to an image in the project's own img folder,
//              e.g. "img/flight-controller/pcb.jpg" (leave "" for none)
//   video    : YouTube link or video ID (optional). If there is no image,
//              the video's YouTube thumbnail is used on the card.
//   videoLoop: true = on the featured project, play the video silently on
//              repeat with no YouTube buttons, like a moving picture.
//              The image is shown until the video starts.
//   page     : link to a project page (projects/xxx.html) or ""
//   repo     : link to the GitHub repo or ""
//   featured : true = shown as the big project at the top of the page
//              (only the first featured project is used)
//   imageAlt : optional description of the image (for screen readers)
//   parts    : optional list of sub-parts, shown on the featured project.
//              Each part has an image (or an icon), a title and a text
// ------------------------------------------------------------

const CONTEXTS = {
  professional: "Professional",
  homelab:      "Homelab",
};

const CATEGORIES = {
  embedded:  "Embedded & firmware",
  pcb:       "Electronics & PCB",
  control:   "Modelling & control",
  testing:   "Test engineering",
  software:  "Automation & software",
  household: "Household appliances",
  other:     "Other",
};

const PROJECTS = [
  {
    title: "Flight Controller",
    context: "homelab",
    summary: "A complete quadcopter system built from scratch: a custom STM32 flight controller, a matching power distribution board and a bench app for setup and live telemetry.",
    category: "embedded",
    tags: ["STM32", "C", "PID", "KiCad", "DroneCAN", "GPS", "Telemetry"],
    image: "img/flight-controller/fc-photo.jpg",
    imageAlt: "The assembled Universal Quad Controller Rev1 board",
    video: "https://www.youtube.com/watch?v=UeO1raALnfA",
    videoLoop: true,
    page: "projects/flight-controller.html",
    repo: "https://github.com/JFAnkersen",
    featured: true,
    parts: [
      { image: "img/flight-controller/fc-render-3d.png", title: "Flight controller", text: "STM32 board designed in KiCad: 3S–4S LiPo input, four ESC outputs, GPS, DroneCAN, UART and I²C." },
      { image: "img/flight-controller/frame-base.png", title: "3D-printed frame", text: "Quad frame designed to be fully 3D-printed, with the electronics mounted in the centre." },
      { image: "img/flight-controller/wiring-gps-telemetry.png", title: "Setup & telemetry", text: "From a minimal receiver-only setup to GPS and a wireless link to the bench app." },
    ],
  },
  {
    title: "Blade Fatigue Test Simulator",
    context: "homelab",
    summary: "Interactive simulator of a resonant fatigue test of a wind turbine blade: natural modes, deflection, bending moments and exciter power, running live in the browser.",
    category: "control",
    tags: ["Structural dynamics", "FEM", "Modal analysis", "JavaScript", "MATLAB"],
    image: "img/blade-simulator/blade-test-card.svg",
    imageAlt: "Drawing of a wind turbine blade bolted to a large test stand, with a clamp on the blade connected to a blade exciter on the floor",
    page: "projects/blade-simulator.html",
    repo: "",
    featured: false,
  },
  {
    title: "Fatigue Test Acceleration Optimizer",
    context: "homelab",
    summary: "Shortens a blade fatigue test with a glass-fibre spring under the blade: finds the spring, tunes the clamp masses and writes a workshop spec for the beam.",
    category: "control",
    tags: ["Optimisation", "FEM", "Composites", "Fatigue testing", "JavaScript"],
    image: "img/test-optimizer/test-optimizer-card.svg",
    imageAlt: "Drawing of a wind turbine blade in a test stand with a blade exciter, and further out a rod down to a glass-fibre leaf spring on two supports",
    page: "projects/test-optimizer.html",
    repo: "",
    featured: false,
  },
  {
    title: "Retro AC Valve Floor Heater",
    context: "homelab",
    summary: "8-channel floor heating controller that drives existing 230 V AC valves and the pump, with one knob per room.",
    category: "household",
    tags: ["Arduino", "230 VAC", "Triac", "PCB", "3D printing"],
    image: "img/floor-heater/floor-heater.jpg",
    imageAlt: "The floor heater controller: a black 3D-printed box and a control panel with eight knobs",
    page: "projects/floor-heater.html",
    repo: "",
    featured: false,
  },
  {
    title: "Blade Test Campaign",
    context: "professional",
    summary: "Project owner of a blade test campaign: planning the operations, operating the test machinery and controls, and holding status meetings with the customer.",
    category: "testing",
    tags: ["Project owner", "Test operations", "Controls", "Customer"],
    image: "",
    page: "",
    repo: "",
    featured: false,
  },
  {
    title: "Test Rig Specifications",
    context: "professional",
    summary: "Ongoing specification work for test machines, control systems and the test database.",
    category: "testing",
    tags: ["Specifications", "Test machines", "Control systems", "Database"],
    image: "",
    page: "",
    repo: "",
    featured: false,
  },
  {
    title: "Blade Test Database & Reporting Tool",
    context: "professional",
    summary: "Owner of the blade test database interface and the tool for data treatment and reporting.",
    category: "testing",
    tags: ["Tool owner", "Database", "Data treatment", "Reporting"],
    image: "",
    page: "",
    repo: "",
    featured: false,
  },
];
