// Everything the site says lives here. Edit this file to update the copy.
import acceptance from "./assets/acceptance.webp";
import performance from "./assets/performance.webp";
import playwright from "./assets/playwright.webp";
import postMessage from "./assets/post-message.webp";
import webApp from "./assets/web-app.webp";

export const me = {
  name: "Maxwell Benton",
  title: "Software architect and front-end engineer",
  intro:
    "I build the checkout that other companies put in their stores. Since 2021 I've worked on Mastercard's checkout SDKs, used by companies including Amazon, Meta and TikTok. One of them, the Unified Checkout SDK, processes more than $10 billion a year across 50+ markets.",
  location: "East Montpelier, Vermont. Open to remote roles.",
  email: "maxwellbenton@gmail.com",
  linkedin: "https://www.linkedin.com/in/maxwellbenton/",
  github: "https://github.com/maxwellbenton",
};

export const work = [
  {
    title: "A checkout that fits inside any store",
    body: "I led the design and development of Mastercard's next-generation checkout: a fully hosted app that embeds in a merchant's page and runs the whole purchase from there.",
    image: webApp,
    width: 1490,
    height: 1052,
    alt: "Sketch of a merchant's checkout page with an embedded, fully hosted checkout application added inside it",
  },
  {
    title: "Better screens around a third-party service",
    body: "I designed and led a Vue and TypeScript app that adds its own steps before and after a third-party checkout.",
    image: acceptance,
    width: 1446,
    height: 1248,
    alt: "Sketch of a checkout SDK with two new intercept screens added around a third-party checkout service",
  },
  {
    title: "Windows that can talk across domains",
    body: "I built a cross-origin messaging library with strict signaling contracts, so a merchant's page and a third-party wallet can pass messages securely in flows that span several windows.",
    image: postMessage,
    width: 1694,
    height: 962,
    alt: "Sketch of a post-message service exchanging over, wilco and out signals with a third-party wallet in an iframe",
  },
  {
    title: "A faster start for the SDK",
    body: "I moved SDK downloads and setup from one-after-another to parallel, and split the code into smaller chunks. Load time fell 20%, measured with real users.",
    image: performance,
    width: 2098,
    height: 906,
    alt: "Before and after timelines showing SDK downloads, initializations and method calls overlapping to finish sooner",
  },
  {
    title: "Tests that stop bugs before release",
    body: "I designed a Playwright framework that runs local builds against a realistic pre-production customer. It gates our CI/CD pipeline, so problems surface before customers see them.",
    image: playwright,
    width: 1676,
    height: 1200,
    alt: "Sketch of a Playwright integration tool running local SDK and app builds inside a mock customer in pre-production",
  },
];

export const jobs = [
  {
    role: "Software Architect",
    place: "Mastercard, on contract through Improving",
    dates: "2026 to now",
    body: "Designing how AI agents connect securely to payment services, with a prototype MCP server and gateway, and improving passkey sign-in across checkout apps.",
  },
  {
    role: "Technical Lead",
    place: "Mastercard, on contract through Improving",
    dates: "2024 to 2026",
    body: "Led 14 engineers from planning through launch. Engineered an SDK that lets AI agents pay on a person's behalf, with that person's consent cryptographically bound to each transaction.",
  },
  {
    role: "Senior Software Engineer",
    place: "Mastercard, on contract",
    dates: "2021 to 2024",
    body: "Spearheaded the Unified Checkout SDK and a web component library that works in any storefront, whatever framework it uses.",
  },
  {
    role: "Software Engineer and Curriculum Manager",
    place: "Flatiron School",
    dates: "2017 to 2021",
    body: "Led the team behind an open-source full-stack curriculum used by more than 3,000 students, after starting there as a bootcamp student and then teaching.",
  },
];

export const skills = [
  ["Languages", "TypeScript, JavaScript, HTML, CSS, Ruby"],
  ["Front end", "Vue, React, Next.js, web components, Storybook, accessibility (WCAG)"],
  ["Architecture", "SDK and component library design, REST APIs, MCP servers, cross-origin messaging"],
  ["Testing and delivery", "Playwright, Vitest, Jest, Cypress, CI/CD, Docker, AWS, Splunk"],
];

export const sideProjects: { title: string; body: string; url?: string }[] = [
  {
    title: "Fridge Log",
    body: "Logs groceries as you pass them in front of your phone's camera, then shows what to use first. Recognition runs on the phone.",
    url: "https://maxwellbenton.github.io/fridge-log/",
  },
  {
    title: "Garden mapper",
    body: "Turns garden footage into a top-down map, with depth and plant detection models running entirely in the browser.",
  },
  {
    title: "GougeGauge",
    body: "A phone app for comparing grocery prices from photos of shelf tags.",
  },
];
