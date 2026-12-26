import { M as InvalidComponentArgs, Y as AstroError, b as createRenderInstruction, d as renderSlot, g as renderHead, h as maybeRenderHead, m as renderTemplate, o as renderComponent, v as addAttribute } from "./server_BwHM5Nio.mjs";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/data/site.ts
var site = {
	name: "Jimena Diseña",
	logo: "JD.",
	role: "Diseñadora freelance",
	specialty: "Diseño gráfico para branding, redes sociales y contenido digital.",
	headline: "Diseñadora gráfica apasionada en la creación de contenido visual que conecta y comunica.",
	intro: "Diseñadora freelance enfocada en crear experiencias digitales funcionales y visualmente atractivas.",
	philosophy: "Primero entender, después diseñar y al final construir con cuidado.",
	description: "Portafolio de una diseñadora freelance: proyectos, servicios y contacto.",
	closing: "Creando con intención. Diseñando con pasión.",
	email: "jimenarivas@gmail.com",
	formEndpoint: "https://www.behance.net/gallery/249188817/PORTAFOLIO-2026",
	photo: "images/foto-pendiente.svg"
};
var about = [
	{
		title: "Presentación",
		text: "Hola, soy Jimena Rivas. Creo sitios web claros y agradables de usar. [Cuenta en dos o tres líneas quién eres y qué te mueve.]"
	},
	{
		title: "Experiencia",
		text: "[Describe solo lo que hayas hecho de verdad: proyectos personales, prácticas, encargos o aprendizaje autodidacta.]"
	},
	{
		title: "Intereses tecnológicos",
		text: "Desarrollo web, automatización y [otros temas que te interesen]."
	},
	{
		title: "Filosofía de trabajo",
		text: "Comunicación clara, soluciones sencillas y atención a los detalles."
	},
	{
		title: "Objetivos profesionales",
		text: "[Qué tipo de proyectos quieres hacer y hacia dónde quieres crecer.]"
	}
];
var nav = [
	{
		id: "inicio",
		label: "Inicio"
	},
	{
		id: "sobre-mi",
		label: "Sobre mí"
	},
	{
		id: "habilidades",
		label: "Habilidades"
	},
	{
		id: "proyectos",
		label: "Proyectos"
	},
	{
		id: "servicios",
		label: "Servicios"
	},
	{
		id: "contacto",
		label: "Contacto"
	}
];
var $$MainLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MainLayout;
	const { title = `${site.name} — ${site.role}`, description = site.description } = Astro.props;
	const base = "/".replace(/\/?$/, "/");
	const canonical = Astro.site ? new URL(base, Astro.site).href : void 0;
	const ogImage = Astro.site ? new URL(`${base}images/og.png`, Astro.site).href : void 0;
	return renderTemplate`<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><meta name="theme-color" content="#3B2923"><meta property="og:type" content="website"><meta property="og:locale" content="es_CR"><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}>${canonical && renderTemplate`<link rel="canonical"${addAttribute(canonical, "href")}>`}${canonical && renderTemplate`<meta property="og:url"${addAttribute(canonical, "content")}>`}${ogImage && renderTemplate`<meta property="og:image"${addAttribute(ogImage, "content")}>`}${ogImage && renderTemplate`<meta name="twitter:card" content="summary_large_image">`}<link rel="icon" type="image/svg+xml"${addAttribute(`${base}STAR.svg`, "href")}><script>document.documentElement.classList.add('js');<\/script>${renderHead($$result)}</head><body><a class="skip" href="#contenido">Saltar al contenido</a>${renderSlot($$result, $$slots["default"])}${renderScript($$result, "/src/layouts/MainLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/src/layouts/MainLayout.astro", void 0);
// src/components/Navbar.astro
var $$Navbar = createComponent(($$result, $$props, $$slots) => {
	const base = "/".replace(/\/?$/, "/");
	return renderTemplate`${maybeRenderHead($$result)}<header class="navbar"><div class="container navbar__inner"><a class="logo" href="#inicio"${addAttribute(`${site.name}, ir al inicio`, "aria-label")}><img${addAttribute(`${base}STAR.svg`, "src")} alt=""></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu"><span class="sr-only">Menú</span><span class="menu-toggle__lines" aria-hidden="true"></span></button><nav id="menu" class="menu" aria-label="Principal"><ul>${nav.map((item) => renderTemplate`<li><a data-nav${addAttribute(`#${item.id}`, "href")}>${item.label}</a></li>`)}</ul><a class="button button--small" href="#contacto">Hablemos</a></nav></div></header>`;
}, "/src/components/Navbar.astro", void 0);
// src/components/Hero.astro
var $$Hero = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="inicio" class="hero"><div class="container hero__grid"><div class="hero__text"><p class="eyebrow enter">${site.name} · ${site.role}</p><h1 class="enter" lang="en">${site.headline}</h1><p class="lead enter">${site.intro}</p><div class="actions enter"><a class="button" href="#proyectos">Ver proyectos</a><a class="button button--ghost" href="#contacto">Contactarme</a></div><dl class="hero__meta enter"><div><dt>Especialidad</dt><dd>${site.specialty}</dd></div><div><dt>Filosofía</dt><dd>${site.philosophy}</dd></div></dl></div><div class="hero__art" aria-hidden="true"><span class="shape shape--circle"></span><span class="shape shape--square"></span><div class="code-card"><div class="code-card__bar"><i></i><i></i><i></i><span>idea.ts</span></div><pre><code><span class="k">const</span> proyecto = ${"{"}${"\n"}  idea: <span class="s">'tuya'</span>,${"\n"}  diseño: <span class="s">'con intención'</span>,${"\n"}  código: <span class="s">'limpio'</span>,${"\n"}${"}"};${"\n\n"}<span class="k">await</span> construir(proyecto);</code></pre></div><span class="tag-float">&lt;/&gt;</span></div></div></section>`;
}, "/src/components/Hero.astro", void 0);
var $$SectionHeading = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SectionHeading;
	const { number, eyebrow, title, lead } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<header class="heading" data-reveal><p class="eyebrow"><span>${number}</span> ${eyebrow}</p><h2>${title}</h2>${lead && renderTemplate`<p class="lead">${lead}</p>`}</header>`;
}, "/src/components/SectionHeading.astro", void 0);
// src/components/About.astro
var $$About = createComponent(($$result, $$props, $$slots) => {
	const base = "/".replace(/\/?$/, "/");
	return renderTemplate`${maybeRenderHead($$result)}<section id="sobre-mi" class="section section--light"><div class="container about"><figure class="about__photo" data-reveal><img${addAttribute(base + site.photo, "src")}${addAttribute(`Fotografía de ${site.name}`, "alt")} width="640" height="800" loading="lazy" decoding="async"></figure><div>${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "01",
		"eyebrow": "Sobre mí",
		"title": "Curiosidad, criterio y ganas de construir."
	})}<dl class="about__list">${about.map((item) => renderTemplate`<div data-reveal><dt>${item.title}</dt><dd>${item.text}</dd></div>`)}</dl></div></div></section>`;
}, "/src/components/About.astro", void 0);
// src/data/icons.ts
var icons = {
	html: {
		"viewBox": "0 0 24 24",
		"path": "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"
	},
	css: {
		"viewBox": "0 0 24 24",
		"path": "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63"
	},
	javascript: {
		"viewBox": "0 0 24 24",
		"path": "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"
	},
	typescript: {
		"viewBox": "0 0 24 24",
		"path": "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"
	},
	astro: {
		"viewBox": "0 0 24 24",
		"path": "M8.358 20.162c-1.186-1.07-1.532-3.316-1.038-4.944.856 1.026 2.043 1.352 3.272 1.535 1.897.283 3.76.177 5.522-.678.202-.098.388-.229.608-.36.166.473.209.95.151 1.437-.14 1.185-.738 2.1-1.688 2.794-.38.277-.782.525-1.175.787-1.205.804-1.531 1.747-1.078 3.119l.044.148a3.158 3.158 0 0 1-1.407-1.188 3.31 3.31 0 0 1-.544-1.815c-.004-.32-.004-.642-.048-.958-.106-.769-.472-1.113-1.161-1.133-.707-.02-1.267.411-1.415 1.09-.012.053-.028.104-.045.165h.002zm-5.961-4.445s3.24-1.575 6.49-1.575l2.451-7.565c.092-.366.36-.614.662-.614.302 0 .57.248.662.614l2.45 7.565c3.85 0 6.491 1.575 6.491 1.575L16.088.727C15.93.285 15.663 0 15.303 0H8.697c-.36 0-.615.285-.784.727l-5.516 14.99z"
	},
	python: {
		"viewBox": "0 0 24 24",
		"path": "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
	},
	node: {
		"viewBox": "0 0 24 24",
		"path": "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"
	},
	git: {
		"viewBox": "0 0 24 24",
		"path": "M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"
	},
	github: {
		"viewBox": "0 0 24 24",
		"path": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
	},
	vscode: {
		"viewBox": "0 0 16 16",
		"path": "M15.434 1.72887L12.14 0.144875C12.002 0.078875 11.855 0.046875 11.709 0.046875C11.353 0.046875 11.18 0.211875 11.155 0.228875C11.073 0.270875 11.005 0.337875 11.004 0.338875L4.698 6.08888L1.951 4.00488C1.832 3.91388 1.69 3.86987 1.548 3.86987C1.387 3.86987 1.226 3.92788 1.1 4.04288L0.219 4.84387C0.074 4.97587 0.001 5.15688 0.001 5.33687C0.001 5.51687 0.073 5.69688 0.218 5.82888L2.6 8.00088L0.217 10.1719C0.072 10.3039 0 10.4839 0 10.6639C0 10.8439 0.073 11.0249 0.218 11.1569L1.099 11.9579C1.226 12.0729 1.386 12.1309 1.547 12.1309C1.688 12.1309 1.83 12.0859 1.95 11.9959L4.697 9.91187L11.003 15.6619C11.003 15.6619 11.072 15.7299 11.155 15.7719C11.179 15.7889 11.353 15.9529 11.709 15.9529C11.855 15.9529 12.003 15.9209 12.141 15.8549L15.435 14.2709C15.781 14.1049 16.001 13.7539 16.001 13.3699V2.62888C16.001 2.24487 15.781 1.89488 15.435 1.72787L15.434 1.72887ZM7.217 7.99988L12.002 4.36987V11.6299L7.217 7.99988Z"
	},
	figma: {
		"viewBox": "0 0 24 24",
		"path": "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
	},
	gitlab: {
		"viewBox": "0 0 24 24",
		"path": "m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z"
	},
	codepen: {
		"viewBox": "0 0 512 512",
		"path": "M502.285 159.704l-234-156c-7.987-4.915-16.511-4.96-24.571 0l-234 156C3.714 163.703 0 170.847 0 177.989v155.999c0 7.143 3.714 14.286 9.715 18.286l234 156.022c7.987 4.915 16.511 4.96 24.571 0l234-156.022c6-3.999 9.715-11.143 9.715-18.286V177.989c-.001-7.142-3.715-14.286-9.716-18.285zM278 63.131l172.286 114.858-76.857 51.429L278 165.703V63.131zm-44 0v102.572l-95.429 63.715-76.857-51.429L234 63.131zM44 219.132l55.143 36.857L44 292.846v-73.714zm190 229.715L61.714 333.989l76.857-51.429L234 346.275v102.572zm22-140.858l-77.715-52 77.715-52 77.715 52-77.715 52zm22 140.858V346.275l95.429-63.715 76.857 51.429L278 448.847zm190-156.001l-55.143-36.857L468 219.132v73.714z"
	},
	freecodecamp: {
		"viewBox": "0 0 24 24",
		"path": "M19.885 3.906a.621.621 0 00-.354.12c-.08.08-.161.196-.161.313 0 .2.236.474.673.923 1.822 1.754 2.738 3.903 2.732 6.494-.007 2.867-.97 5.17-2.844 6.954-.394.353-.556.63-.557.867 0 .116.08.237.16.353.076.08.237.162.353.162.434 0 1.04-.512 1.833-1.509 1.542-1.89 2.24-3.978 2.279-6.824.036-2.847-.857-4.777-2.603-6.77-.63-.712-1.153-1.082-1.511-1.083zm-15.769.002c-.358 0-.882.37-1.51 1.083C.858 6.984-.035 8.914.001 11.761c.04 2.846.737 4.933 2.28 6.824.791.997 1.398 1.51 1.832 1.509a.573.573 0 00.352-.162c.08-.116.16-.237.16-.353 0-.237-.162-.514-.556-.866-1.873-1.785-2.837-4.087-2.844-6.955-.006-2.591.91-4.74 2.732-6.494.437-.449.674-.722.673-.923 0-.117-.08-.233-.161-.313a.621.621 0 00-.354-.12zm7.056.895s.655 2.081-2.649 6.727c-3.156 4.433 1.045 7.15 1.432 7.386-.281-.18-2.001-1.5.402-5.423.466-.77 1.076-1.47 1.834-3.041 0 0 .67.946.32 2.998-.523 3.101 2.271 2.214 2.314 2.257.976 1.15-.808 3.17-.917 3.233-.108.061 5.096-3.13 1.399-7.935-.253.253-.582 1.442-1.267 1.266-.684-.174 2.125-3.494-2.868-7.468zM9.955 18.916c.023.016.038.024.038.024l-.038-.024z"
	},
	linkedin: {
		"viewBox": "0 0 448 512",
		"path": "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"
	},
	behance: {
		"viewBox": "0 0 24 24",
		"path": "M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z"
	},
	devto: {
		"viewBox": "0 0 24 24",
		"path": "M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.3zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"
	},
	mail: {
		"viewBox": "0 0 24 24",
		"path": "M3 6h18v12H3z M3 7l9 7 9-7",
		"stroke": true
	},
	window: {
		"viewBox": "0 0 24 24",
		"path": "M3 5h18v14H3z M3 9h18",
		"stroke": true
	},
	target: {
		"viewBox": "0 0 24 24",
		"path": "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z",
		"stroke": true
	},
	user: {
		"viewBox": "0 0 24 24",
		"path": "M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8z M4 20c1-4 4-6 8-6s7 2 8 6",
		"stroke": true
	},
	devices: {
		"viewBox": "0 0 24 24",
		"path": "M3 5h13v11H3z M7 20h5 M17 9h4v11h-4z",
		"stroke": true
	},
	gauge: {
		"viewBox": "0 0 24 24",
		"path": "M4 18a9 9 0 1 1 16 0 M12 15l4-5",
		"stroke": true
	},
	code: {
		"viewBox": "0 0 24 24",
		"path": "M9 7l-5 5 5 5 M15 7l5 5-5 5",
		"stroke": true
	}
};
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { name, size = 24 } = Astro.props;
	const icon = icons[name];
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(icon.stroke ? "icon icon--line" : "icon", "class")}${addAttribute(icon.viewBox, "viewBox")}${addAttribute(size, "width")}${addAttribute(size, "height")} aria-hidden="true" focusable="false"><path${addAttribute(icon.path, "d")}></path></svg>`;
}, "/src/components/Icon.astro", void 0);
// src/data/skills.ts
var skills = [
	{
		category: "Frontend",
		note: "Lo que se ve y se usa",
		items: [
			{
				name: "HTML5",
				icon: "html"
			},
			{
				name: "CSS3",
				icon: "css"
			},
			{
				name: "JavaScript",
				icon: "javascript"
			},
			{
				name: "TypeScript",
				icon: "typescript"
			},
			{
				name: "Astro",
				icon: "astro"
			}
		]
	},
	{
		category: "Backend",
		note: "La lógica detrás",
		items: [{
			name: "Python",
			icon: "python"
		}, {
			name: "Node.js",
			icon: "node"
		}]
	},
	{
		category: "Herramientas",
		note: "El taller de trabajo",
		items: [
			{
				name: "Git",
				icon: "git"
			},
			{
				name: "GitHub",
				icon: "github"
			},
			{
				name: "Visual Studio Code",
				icon: "vscode"
			},
			{
				name: "Figma",
				icon: "figma"
			}
		]
	}
];
// src/components/Skills.astro
var $$Skills = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="habilidades" class="section"><div class="container">${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "02",
		"eyebrow": "Habilidades",
		"title": "Tecnologías con las que trabajo y aprendo."
	})}<div class="grid grid--3">${skills.map((group) => renderTemplate`<article class="card skill" data-reveal><h3>${group.category}</h3><p class="muted">${group.note}</p><ul>${group.items.map((item) => renderTemplate`<li>${renderComponent($$result, "Icon", $$Icon, {
		"name": item.icon,
		"size": 22
	})}<span>${item.name}</span></li>`)}</ul></article>`)}</div></div></section>`;
}, "/src/components/Skills.astro", void 0);
var $$ProjectCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectCard;
	const { project } = Astro.props;
	const base = "/".replace(/\/?$/, "/");
	const links = [{
		url: project.demoUrl,
		label: "Ver demo",
		pending: "Demo pendiente"
	}, {
		url: project.repoUrl,
		label: "Código en GitHub",
		pending: "Repositorio pendiente"
	}];
	return renderTemplate`${maybeRenderHead($$result)}<article class="project" data-reveal><div class="project__media"><img${addAttribute(base + project.image, "src")}${addAttribute(`Vista previa de ${project.name}`, "alt")} width="960" height="600" loading="lazy" decoding="async">${project.example && renderTemplate`<span class="badge">Proyecto de ejemplo</span>`}</div><div class="project__body"><h3>${project.name}</h3><p>${project.description}</p><ul class="chips" aria-label="Tecnologías">${project.tech.map((t) => renderTemplate`<li>${t}</li>`)}</ul><div class="project__links">${links.map((link) => link.url ? renderTemplate`<a class="link"${addAttribute(link.url, "href")} target="_blank" rel="noopener noreferrer">${link.label} ↗</a>` : renderTemplate`<span class="pending">${link.pending}</span>`)}</div></div></article>`;
}, "/src/components/ProjectCard.astro", void 0);
// src/data/projects.ts
var projects = [
	{
		name: "Cafetería Aurora",
		description: "Ejemplo de landing page para un negocio local, con menú y sección de ubicación.",
		image: "images/ejemplo-1.svg",
		tech: [
			"Astro",
			"CSS3",
			"TypeScript"
		],
		example: true
	},
	{
		name: "Agenda de estudio",
		description: "Ejemplo de aplicación para organizar tareas y sesiones de aprendizaje.",
		image: "images/ejemplo-2.svg",
		tech: [
			"HTML5",
			"CSS3",
			"JavaScript"
		],
		example: true
	},
	{
		name: "Catálogo artesanal",
		description: "Ejemplo de catálogo adaptable con filtros por categoría.",
		image: "images/ejemplo-3.svg",
		tech: [
			"Astro",
			"JavaScript",
			"Figma"
		],
		example: true
	}
];
// src/components/Projects.astro
var $$Projects = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="proyectos" class="section section--dark"><div class="container">${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "03",
		"eyebrow": "Proyectos",
		"title": "Trabajo seleccionado.",
		"lead": "Ideas convertidas en interfaces."
	})}<div class="grid grid--3">${projects.map((project) => renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, { "project": project })}`)}</div></div></section>`;
}, "/src/components/Projects.astro", void 0);
// src/data/socialLinks.ts
var socialLinks = [
	{
		name: "GitHub",
		icon: "github",
		description: "Código y repositorios de mis proyectos.",
		url: "https://github.com/TU-USUARIO"
	},
	{
		name: "GitLab",
		icon: "gitlab",
		description: "Repositorios y experimentos.",
		url: "https://gitlab.com/TU-USUARIO"
	},
	{
		name: "CodePen",
		icon: "codepen",
		description: "Pruebas de interfaz y animaciones.",
		url: "https://codepen.io/TU-USUARIO"
	},
	{
		name: "freeCodeCamp",
		icon: "freecodecamp",
		description: "Mi recorrido de aprendizaje.",
		url: "https://www.freecodecamp.org/TU-USUARIO"
	},
	{
		name: "LinkedIn",
		icon: "linkedin",
		description: "Perfil profesional y contacto.",
		url: "https://www.linkedin.com/in/TU-USUARIO"
	},
	{
		name: "Behance",
		icon: "behance",
		description: "Diseño visual e interfaces.",
		url: "https://www.behance.net/TU-USUARIO"
	},
	{
		name: "Dev.to",
		icon: "devto",
		description: "Notas y artículos técnicos.",
		url: "https://dev.to/TU-USUARIO"
	}
];
var isPending = (url) => !url || url.includes("TU-USUARIO");
// src/components/SocialLinks.astro
var $$SocialLinks = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="plataformas" class="section section--light"><div class="container">${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "04",
		"eyebrow": "Plataformas",
		"title": "Dónde encontrar lo que hago."
	})}<ul class="grid grid--4 platforms">${socialLinks.map((link) => renderTemplate`<li data-reveal><a class="card platform"${addAttribute(isPending(link.url) ? void 0 : link.url, "href")} target="_blank" rel="noopener noreferrer">${renderComponent($$result, "Icon", $$Icon, {
		"name": link.icon,
		"size": 28
	})}<strong>${link.name}</strong><span>${link.description}</span>${isPending(link.url) && renderTemplate`<em class="pending">Enlace pendiente</em>`}</a></li>`)}</ul></div></section>`;
}, "/src/components/SocialLinks.astro", void 0);
// src/data/services.ts
var services = [
	{
		title: "Desarrollo de páginas web",
		icon: "window",
		description: "Sitios claros y rápidos, construidos según lo que tu proyecto necesita comunicar."
	},
	{
		title: "Landing pages",
		icon: "target",
		description: "Diseño y desarrollo de una página enfocada en presentar un producto, servicio o evento."
	},
	{
		title: "Sitios personales y portafolios",
		icon: "user",
		description: "Un espacio propio para mostrar tu trabajo y facilitar que te contacten."
	},
	{
		title: "Interfaces responsive",
		icon: "devices",
		description: "Interfaces que se adaptan al celular, la tablet y el escritorio."
	},
	{
		title: "Mantenimiento y optimización",
		icon: "gauge",
		description: "Actualización de contenido, correcciones y mejoras de carga y accesibilidad."
	},
	{
		title: "Soluciones frontend",
		icon: "code",
		description: "Componentes, formularios e interacciones para un sitio que ya existe."
	}
];
// src/components/Services.astro
var $$Services = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="servicios" class="section"><div class="container">${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "05",
		"eyebrow": "Servicios",
		"title": "En qué puedo ayudarte.",
		"lead": "Cada proyecto es distinto: conversemos sobre su alcance antes de empezar."
	})}<ul class="grid grid--3 services">${services.map((service) => renderTemplate`<li data-reveal>${renderComponent($$result, "Icon", $$Icon, {
		"name": service.icon,
		"size": 32
	})}<h3>${service.title}</h3><p>${service.description}</p></li>`)}</ul></div></section>`;
}, "/src/components/Services.astro", void 0);
// src/components/ContactForm.astro
var $$ContactForm = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<form id="contact-form" class="form" method="post"${addAttribute(site.formEndpoint || void 0, "action")}${addAttribute(site.formEndpoint, "data-endpoint")} data-reveal>${[
		{
			name: "name",
			label: "Nombre",
			type: "text",
			auto: "name",
			min: 2,
			max: 80
		},
		{
			name: "email",
			label: "Correo electrónico",
			type: "email",
			auto: "email",
			min: 5,
			max: 120
		},
		{
			name: "subject",
			label: "Asunto",
			type: "text",
			auto: "off",
			min: 3,
			max: 120
		}
	].map((f) => renderTemplate`<div class="field"><label${addAttribute(f.name, "for")}>${f.label}</label><input${addAttribute(f.name, "id")}${addAttribute(f.name, "name")}${addAttribute(f.type, "type")}${addAttribute(f.auto, "autocomplete")}${addAttribute(f.min, "minlength")}${addAttribute(f.max, "maxlength")} required${addAttribute(`${f.name}-error`, "aria-describedby")}><small${addAttribute(`${f.name}-error`, "id")} class="field__error"></small></div>`)}<div class="field"><label for="message">Mensaje</label><textarea id="message" name="message" rows="5" minlength="10" maxlength="3000" required aria-describedby="message-error"></textarea><small id="message-error" class="field__error"></small></div><input class="sr-only" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="button button--light" type="submit" disabled>Enviar mensaje</button><p class="form__status" role="status">${site.formEndpoint ? "" : "El formulario aún no está conectado a un servicio de envío."}</p></form>`;
}, "/src/components/ContactForm.astro", void 0);
// src/components/ContactLinks.astro
var $$ContactLinks = createComponent(($$result, $$props, $$slots) => {
	const main = socialLinks.filter((l) => l.name === "LinkedIn" || l.name === "GitHub");
	return renderTemplate`${maybeRenderHead($$result)}<ul class="contact-links"><li>${renderComponent($$result, "Icon", $$Icon, { "name": "mail" })}${site.email ? renderTemplate`<a class="link"${addAttribute(`mailto:${site.email}`, "href")}>${site.email}</a>` : renderTemplate`<span class="pending">Correo pendiente</span>`}</li>${main.map((link) => renderTemplate`<li>${renderComponent($$result, "Icon", $$Icon, { "name": link.icon })}${isPending(link.url) ? renderTemplate`<span class="pending">${link.name} pendiente</span>` : renderTemplate`<a class="link"${addAttribute(link.url, "href")} target="_blank" rel="noopener noreferrer">${link.name}</a>`}</li>`)}</ul>`;
}, "/src/components/ContactLinks.astro", void 0);
// src/components/Contact.astro
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section id="contacto" class="section section--dark"><div class="container contact"><div>${renderComponent($$result, "SectionHeading", $$SectionHeading, {
		"number": "06",
		"eyebrow": "Contacto",
		"title": "¿Tienes una idea en mente?",
		"lead": "Cuéntame qué quieres construir y para quién."
	})}${renderComponent($$result, "ContactLinks", $$ContactLinks, {})}</div>${renderComponent($$result, "ContactForm", $$ContactForm, {})}</div></section>`;
}, "/src/components/Contact.astro", void 0);
// src/components/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const active = socialLinks.filter((l) => !isPending(l.url));
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`${maybeRenderHead($$result)}<footer class="footer"><div class="container"><p class="footer__closing" lang="en">${site.closing}</p><nav aria-label="Pie de página"><ul class="footer__nav">${nav.map((item) => renderTemplate`<li><a class="link"${addAttribute(`#${item.id}`, "href")}>${item.label}</a></li>`)}</ul></nav><ul class="footer__social">${active.length ? active.map((l) => renderTemplate`<li><a${addAttribute(l.url, "href")}${addAttribute(l.name, "aria-label")} target="_blank" rel="noopener noreferrer">${renderComponent($$result, "Icon", $$Icon, { "name": l.icon })}</a></li>`) : renderTemplate`<li class="pending">Redes sociales pendientes de configurar</li>`}</ul><p class="footer__legal">© <span data-year>${year}</span> ${site.name}</p></div></footer>`;
}, "/src/components/Footer.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Navbar", $$Navbar, {})}${maybeRenderHead($$result)}<main id="contenido">${renderComponent($$result, "Hero", $$Hero, {})}${renderComponent($$result, "About", $$About, {})}${renderComponent($$result, "Skills", $$Skills, {})}${renderComponent($$result, "Projects", $$Projects, {})}${renderComponent($$result, "SocialLinks", $$SocialLinks, {})}${renderComponent($$result, "Services", $$Services, {})}${renderComponent($$result, "Contact", $$Contact, {})}</main>${renderComponent($$result, "Footer", $$Footer, {})}` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "/workspaces/Portafolio/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
