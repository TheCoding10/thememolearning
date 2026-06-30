import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'The Browser Environment - JavaScript\'s World 🌐',
    text: 'When JavaScript runs in a browser, it has access to a rich set of global objects and APIs beyond the core language. The browser provides the environment in which JS lives.\n\nThe global object - window:\n  window is the global object in browsers. Every global variable and built-in is a property of window.\n  window.alert("hi")   // same as alert("hi")\n  window.document      // the DOM\n  window.location      // current URL\n  window.navigator     // browser/device info\n  window.history       // browsing history\n  window.setTimeout    // timers\n  window.fetch         // network requests\n  window.localStorage  // persistent storage\n\nKey browser globals:\n  // document - the parsed HTML as a live tree:\n  document.title         // "My Page"\n  document.URL           // "https://example.com/page"\n  document.readyState    // "loading" | "interactive" | "complete"\n\n  // location - current URL, navigation:\n  location.href          // full URL\n  location.pathname      // "/page/about"\n  location.search        // "?id=42&tab=info"\n  location.hash          // "#section-3"\n  location.reload()      // refresh the page\n  location.href = "/other" // navigate to new page\n\n  // navigator - device and browser info:\n  navigator.userAgent    // browser string (unreliable for detection)\n  navigator.language     // "en-US"\n  navigator.onLine       // true/false - network status\n  navigator.geolocation  // GPS/location API\n  navigator.clipboard    // clipboard read/write\n\n  // history - session navigation:\n  history.back()         // go back\n  history.forward()      // go forward\n  history.pushState({}, "", "/new-url")  // change URL without reload\n\nThe event loop context:\n  Browser JS is single-threaded - only one script runs at a time.\n  Long-running JS blocks the UI - the page freezes.\n  The event loop processes: scripts → microtasks (Promises) → macrotasks (setTimeout, events).',
    bullets: [
      '🌐 window: the global object - document, location, navigator, history all live here',
      '📄 document: the live HTML tree - root of all DOM interaction',
      '📍 location: current URL and navigation - href, pathname, search, hash',
      '⚡ Single-threaded: long JS blocks UI - never run heavy computation on the main thread',
    ],
    tip: 'The browser environment is NOT the same as Node.js. In Node, the global object is called global, and there is no window, document, or DOM. APIs like fetch, setTimeout, and console exist in both, but DOM APIs (getElementById, addEventListener on HTML elements) only exist in the browser. This is why frameworks like React need a "server-side rendering" (SSR) mode - they have to avoid DOM calls when running in Node during server rendering. Always check "what environment am I in?" when debugging code that works in one but not the other.',
  },
  {
    type: 'theory',
    title: 'The DOM Tree - Structure and Node Types 🌳',
    text: 'The Document Object Model (DOM) is a tree representation of the HTML document. Every element, attribute, text, and comment is a node in this tree.\n\nThe DOM tree structure:\n  HTML source:\n    <html>\n      <head><title>Page</title></head>\n      <body>\n        <h1 id="main">Hello</h1>\n        <p class="intro">World</p>\n      </body>\n    </html>\n\n  DOM tree:\n    Document\n    └── html (HTMLHtmlElement)\n        ├── head (HTMLHeadElement)\n        │   └── title\n        │       └── "Page" (Text node)\n        └── body (HTMLBodyElement)\n            ├── h1#main\n            │   └── "Hello" (Text node)\n            └── p.intro\n                └── "World" (Text node)\n\nNode types (nodeType property):\n  Node.ELEMENT_NODE    = 1  - <div>, <p>, <span>...\n  Node.TEXT_NODE       = 3  - text content between tags\n  Node.COMMENT_NODE    = 8  - <!-- comment -->\n  Node.DOCUMENT_NODE   = 9  - the document itself\n  Node.DOCUMENT_TYPE_NODE = 10 - <!DOCTYPE html>\n\nChecking node type:\n  document.nodeType         // 9 (DOCUMENT)\n  document.body.nodeType    // 1 (ELEMENT)\n  // Text node between elements:\n  document.body.firstChild  // may be a text node (whitespace!)\n\nThe node hierarchy:\n  EventTarget\n  └── Node\n      ├── Document\n      ├── CharacterData → Text, Comment\n      └── Element\n          └── HTMLElement\n              ├── HTMLDivElement\n              ├── HTMLInputElement\n              ├── HTMLButtonElement\n              └── ... (one per HTML tag)\n\nLive vs static collections:\n  // Live HTMLCollection - updates as DOM changes:\n  document.getElementsByClassName("item")  // live\n  document.getElementsByTagName("li")       // live\n\n  // Static NodeList - snapshot at query time:\n  document.querySelectorAll(".item")        // static snapshot',
    bullets: [
      '🌳 DOM tree: Document → html → head/body → elements → text nodes',
      '🔢 nodeType: 1=element, 3=text, 8=comment, 9=document - check before operating',
      '🔗 Hierarchy: EventTarget → Node → Element → HTMLElement → specific element class',
      '📸 Static vs live: querySelectorAll() is a snapshot; getElementsBy* is live',
    ],
    tip: 'The "live collection" distinction causes subtle bugs. If you do const items = document.getElementsByClassName("item") and then remove elements with class "item" inside a loop, the collection shrinks as you iterate - you\'ll skip elements. querySelectorAll() returns a static NodeList (a snapshot), so removing items doesn\'t affect your loop. This is one reason querySelectorAll() is generally preferred for iteration - predictable snapshot behavior. The live collection is useful when you actually WANT automatic updates: const inputs = form.elements gives a live collection that updates as you add inputs.',
  },
  {
    type: 'theory',
    title: 'Selecting Elements - Querying the DOM 🎯',
    text: 'Selecting elements is the first step in any DOM interaction. Modern JavaScript uses CSS selector-based queries.\n\nThe modern methods (CSS selectors):\n  // querySelector - returns FIRST matching element or null:\n  document.querySelector("h1")               // first <h1>\n  document.querySelector("#main-title")      // by ID\n  document.querySelector(".card")            // by class\n  document.querySelector("input[type=email]")// by attribute\n  document.querySelector("ul > li:first-child") // complex CSS\n  document.querySelector(".nav a.active")    // descendant + class\n\n  // querySelectorAll - returns ALL matches as static NodeList:\n  document.querySelectorAll("p")             // all paragraphs\n  document.querySelectorAll(".card")         // all .card elements\n  document.querySelectorAll("h1, h2, h3")    // multiple selectors\n  // NodeList is array-like - use Array.from() or [...nl] for array methods\n  [...document.querySelectorAll(".item")].map(el => el.textContent)\n\nLegacy methods (still widely used):\n  document.getElementById("main")          // by ID - fastest, returns element or null\n  document.getElementsByClassName("card")  // live HTMLCollection\n  document.getElementsByTagName("input")   // live HTMLCollection\n  document.getElementsByName("username")   // live NodeList (for name attr)\n\nScoped queries - search within an element:\n  const nav = document.querySelector("nav");\n  nav.querySelector("a.active")     // search only inside nav\n  nav.querySelectorAll("a")         // all links inside nav\n  // This is critical for performance - limits search to a subtree\n\nSpecial element shortcuts:\n  document.documentElement  // <html>\n  document.head             // <head>\n  document.body             // <body>\n  document.title            // page title (string)\n  document.forms            // all <form> elements (live)\n  document.images           // all <img> elements (live)\n  document.links            // all <a href> elements (live)\n\nClosest - find nearest ancestor:\n  element.closest(".card")     // walks UP the tree to find matching ancestor\n  element.closest("[data-id]") // nearest ancestor with data-id attribute\n  element.closest("form")      // nearest enclosing form\n  // Returns null if no match found - check before using!',
    bullets: [
      '🎯 querySelector: first match by CSS selector; querySelectorAll: all matches (static NodeList)',
      '⚡ getElementById: fastest lookup by id - O(1) hash lookup vs O(n) tree scan',
      '🔭 Scoped query: el.querySelector() limits search to subtree - faster and more specific',
      '⬆️  closest(): walks UP ancestors - find the containing card, form, or list item',
    ],
    tip: 'Always scope your queries when possible. document.querySelectorAll(".button") scans the ENTIRE document tree. If you have a reference to a container, container.querySelectorAll(".button") scans only that subtree - much faster for large pages. This also makes your code more resilient: a button inside a specific card won\'t accidentally match buttons in other parts of the page. The pattern const form = document.querySelector("#signup"); const inputs = form.querySelectorAll("input"); is the correct scoped approach.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'document.__________(selector) returns the FIRST element that matches the CSS selector, or null if no match is found. It works with any valid CSS selector.',
    codeParts: ['// Select by ID (no # needed for getElementById, but querySelector needs it):\nconst title    = document.', '("#page-title");  // first element with id="page-title"\nconst firstBtn = document.', '("button");        // first <button> anywhere\nconst emailIn  = document.', '("input[type=\\"email\\"]"); // first email input\n\n// Returns null if not found - always check!\nconst modal = document.querySelector("#modal");\nif (modal) {\n    modal.style.display = "block";\n}\n\n// Scoped - search inside a container only:\nconst nav = document.querySelector("nav");\nconst activeLink = nav.querySelector("a.active");  // link inside nav\n\n// querySelectorAll for multiple:\nconst allCards = document.querySelectorAll(".card");\nconsole.log(allCards.length);  // count of matching elements'],
    answer: 'querySelector',
    tiles: ['querySelector', 'getElementById', 'querySelectorAll', 'getElement'],
  },
  {
    type: 'theory',
    title: 'Traversing the DOM - Walking the Tree 🚶',
    text: 'Once you have a reference to an element, you can navigate to nearby nodes using traversal properties.\n\nParent traversal:\n  el.parentNode      // immediate parent (any node type)\n  el.parentElement   // immediate parent element (null if parent is document)\n  el.closest(".card")// walk up to find nearest ancestor matching selector\n\nChild traversal:\n  el.childNodes      // ALL child nodes: elements, text, comments (live NodeList)\n  el.children        // only ELEMENT children (live HTMLCollection)\n  el.firstChild      // first child node (may be text/whitespace!)\n  el.lastChild       // last child node\n  el.firstElementChild   // first ELEMENT child\n  el.lastElementChild    // last ELEMENT child\n  el.childElementCount   // number of element children\n\nSibling traversal:\n  el.nextSibling         // next node (may be text)\n  el.previousSibling     // previous node (may be text)\n  el.nextElementSibling      // next ELEMENT sibling\n  el.previousElementSibling  // previous ELEMENT sibling\n\nPractical traversal example:\n  // Given: <ul id="list"><li>A</li><li class="active">B</li><li>C</li></ul>\n  const list = document.getElementById("list");\n\n  list.children[0]          // <li>A</li>\n  list.firstElementChild    // <li>A</li>\n  list.lastElementChild     // <li>C</li>\n  list.childElementCount    // 3\n\n  const active = list.querySelector(".active");\n  active.previousElementSibling  // <li>A</li>\n  active.nextElementSibling       // <li>C</li>\n  active.parentElement            // <ul>\n\nText node pitfall:\n  // Whitespace between tags creates text nodes:\n  // <ul>\\n  <li>...</li>\\n</ul>\n  //       ^^^ text node with "\\n  "\n  list.firstChild    // Text node with newline!  (unexpected)\n  list.firstElementChild  // <li>  (correct - skips text nodes)\n\n  // Always use ElementChild variants - not just Child\n\nChecking node relationships:\n  parent.contains(child)   // true if child is anywhere inside parent\n  el.matches(".active")    // true if el matches the selector\n  el.isEqualNode(other)    // structural equality (not same reference)',
    bullets: [
      '👆 parentElement: go up (use Element, not Node - avoids document surprises)',
      '👇 children: element children only; childNodes: ALL nodes including text/whitespace',
      '↔️  nextElementSibling / previousElementSibling: skip text nodes - always use Element versions',
      '🔍 el.matches(selector): test if element matches a CSS selector - useful in event delegation',
    ],
    tip: 'The "Element" vs plain node properties is the most common DOM traversal confusion. firstChild might return a whitespace text node (the newline between <ul> and <li>), while firstElementChild always returns an element. The same for nextSibling vs nextElementSibling. Rule of thumb: always use the "Element" version (firstElementChild, nextElementSibling, parentElement, children) unless you specifically need to work with text or comment nodes. This eliminates an entire class of whitespace-related bugs.',
  },
  {
    type: 'theory',
    title: 'Creating and Modifying Elements 🏗️',
    text: 'Creating new elements and inserting them into the DOM. Understanding the mutation methods is key to building dynamic UIs.\n\nCreating elements:\n  const div  = document.createElement("div");\n  const btn  = document.createElement("button");\n  const text = document.createTextNode("Hello!");\n  const frag = document.createDocumentFragment();  // lightweight container\n\nSetting content:\n  el.textContent = "Hello";    // SAFE - treats as text, no HTML parsing\n  el.innerHTML   = "<b>Bold</b>"; // DANGEROUS with user input - XSS risk!\n  el.outerHTML                  // includes the element itself\n\n  // textContent vs innerHTML:\n  el.textContent  // raw text, strips all HTML tags when reading\n  el.innerHTML    // HTML markup, parses tags when reading\n  // NEVER: el.innerHTML = userInput - this is an XSS vulnerability!\n  // ALWAYS: el.textContent = userInput - safely escapes all HTML\n\nInserting elements - modern methods (ES2016+):\n  parent.append(child)         // insert at END - accepts nodes or strings\n  parent.prepend(child)        // insert at START\n  el.before(sibling)           // insert BEFORE el\n  el.after(sibling)            // insert AFTER el\n  el.replaceWith(newEl)        // replace el with newEl\n  el.remove()                  // remove el from DOM\n\n  // Append multiple at once:\n  parent.append(el1, el2, "text string", el3);\n\nLegacy insertion methods (still common in code):\n  parent.appendChild(child)            // insert at end, returns child\n  parent.insertBefore(new, reference)  // insert before reference node\n  parent.removeChild(child)            // remove child\n  parent.replaceChild(new, old)        // replace old with new\n\ninnerHTML for bulk HTML (with caution):\n  // Setting innerHTML replaces ALL children:\n  container.innerHTML = `\n      <h2>Title</h2>\n      <p>Content</p>\n  `;\n  // Safe only with trusted, controlled template strings\n  // User data must NEVER appear directly inside innerHTML\n\nBuilding a list efficiently:\n  const ul = document.createElement("ul");\n  const frag = document.createDocumentFragment();\n  ["Alice","Bob","Carol"].forEach(name => {\n      const li = document.createElement("li");\n      li.textContent = name;  // safe!\n      frag.appendChild(li);\n  });\n  ul.appendChild(frag);  // ONE DOM mutation instead of three\n  document.body.appendChild(ul);',
    bullets: [
      '🏗️  createElement + textContent + append: the safe, modern element creation pattern',
      '🚨 innerHTML = userInput: NEVER - always XSS vulnerable; use textContent for user data',
      '📦 DocumentFragment: batch multiple insertions into one DOM mutation - avoids reflow per insert',
      '✅ el.remove(): modern clean removal - no need for the parentNode.removeChild(el) workaround',
    ],
    tip: 'innerHTML is the single biggest XSS vulnerability in JavaScript. el.innerHTML = "<b>" + userInput + "</b>" - if userInput is <img src=x onerror="stealCookies()">, that script runs. Use el.textContent = userInput for any value that comes from users, APIs, or URLs. The only safe use of innerHTML is with completely controlled, static string literals. For building dynamic HTML safely, use createElement + textContent, or use a sanitization library like DOMPurify if you genuinely need to render HTML from external sources.',
  },
  {
    type: 'theory',
    title: 'Attributes, Properties, Classes, and Data 🏷️',
    text: 'HTML elements have both attributes (the raw HTML strings) and properties (the live JavaScript values). Understanding the difference is essential.\n\nAttributes vs Properties:\n  // Attribute - the original HTML value (always a string):\n  el.getAttribute("class")    // "card active"\n  el.setAttribute("class", "card")  // set to new value\n  el.removeAttribute("disabled")    // remove entirely\n  el.hasAttribute("hidden")         // boolean check\n\n  // Property - the reflected JS value (can be any type):\n  el.className    // "card active" (same as getAttribute("class"))\n  el.id           // string - from id attribute\n  el.href         // FULL resolved URL (not just the attribute string!)\n  el.value        // current input value (NOT the attribute default)\n  el.checked      // boolean (not "checked" string)\n  el.disabled     // boolean\n\n  // When they differ:\n  // <input value="default" />\n  input.getAttribute("value")  // "default" - original HTML attribute\n  input.value                  // current value (changes as user types)\n  // The attribute is the DEFAULT; the property is the LIVE state\n\nclassList - the right way to manage classes:\n  el.classList.add("active")           // add class\n  el.classList.remove("active")        // remove class\n  el.classList.toggle("active")        // add if absent, remove if present\n  el.classList.toggle("active", bool)  // add if bool, remove if !bool\n  el.classList.contains("active")      // boolean check\n  el.classList.replace("old", "new")   // swap classes\n  el.classList                         // DOMTokenList - like an array\n  [...el.classList]                    // ["card","active","large"]\n\n  // className string (legacy - avoid for adding/removing):\n  el.className = "card active"   // REPLACES all classes!\n  el.className += " active"      // messy and error-prone\n\nData attributes - custom data on elements:\n  // HTML: <div data-user-id="42" data-role="admin">\n  el.dataset.userId   // "42"  - camelCase maps to kebab-case\n  el.dataset.role     // "admin"\n  el.dataset.newProp = "value"  // sets data-new-prop attribute\n  delete el.dataset.role        // removes data-role attribute\n\n  // Use data attributes to bridge HTML and JS:\n  document.querySelectorAll("[data-action]").forEach(btn => {\n      btn.addEventListener("click", () => {\n          handleAction(btn.dataset.action);\n      });\n  });',
    bullets: [
      '🔑 Attribute: raw HTML string (getAttribute); Property: live JS value (el.value, el.checked)',
      '📋 classList: add/remove/toggle/contains/replace - NEVER use className+= to add classes',
      '💾 dataset: el.dataset.userId ↔ data-user-id - camelCase JS, kebab-case HTML',
      '⚡ Attribute vs property: input.value is live current state; getAttribute("value") is HTML default',
    ],
    tip: 'The attribute vs property distinction matters most for form inputs. input.getAttribute("value") returns "default" - the original HTML. input.value returns whatever the user has currently typed. If you want to read user input, always use input.value (the property). If you want to reset a field to its default, set input.value = input.getAttribute("value"). Similarly, el.href (property) returns the fully resolved absolute URL ("https://example.com/about"), while el.getAttribute("href") returns exactly what\'s in the HTML ("/about"). This catches developers off guard when they compare href values.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'el.classList.__________(className) adds the class if it is absent, or removes it if it is present - a toggle. Passing a boolean as second argument forces add (true) or remove (false).',
    codeParts: ['const btn = document.querySelector("#theme-btn");\nconst body = document.body;\n\n// Toggle dark mode class on body:\nbtn.addEventListener("click", () => {\n    body.classList.', '("dark-mode");\n    // Adds "dark-mode" if not present, removes it if present\n});\n\n// Force-add (never remove) with boolean true:\nbody.classList.toggle("loaded", true);   // always adds\n\n// Force-remove (never add) with boolean false:\nbody.classList.toggle("loading", false); // always removes\n\n// Check if class is present:\nconsole.log(body.classList.contains("dark-mode"));  // true or false\n\n// Current classes as array:\nconsole.log([...body.classList]);  // ["dark-mode", "loaded"]'],
    answer: 'toggle',
    tiles: ['toggle', 'switch', 'flip', 'add'],
  },
  {
    type: 'theory',
    title: 'Styling Elements - CSS from JavaScript 🎨',
    text: 'JavaScript can read and write styles both through inline styles and by manipulating classes.\n\nInline styles (element.style):\n  el.style.color          = "red";        // sets color: red inline\n  el.style.backgroundColor = "blue";      // camelCase for CSS properties\n  el.style.fontSize       = "18px";       // always include units!\n  el.style.display        = "none";       // hide element\n  el.style.display        = "";           // remove inline - restore CSS cascade\n  el.style.cssText        = "color:red; font-size:18px;"; // batch set\n\n  // CSS property names in JS: hyphen-case → camelCase:\n  // background-color → backgroundColor\n  // font-size        → fontSize\n  // border-top-width → borderTopWidth\n  // z-index          → zIndex\n  // --custom-prop    → use setProperty for CSS variables!\n\nCSS custom properties (variables):\n  el.style.setProperty("--theme-color", "#ff0000");\n  el.style.getPropertyValue("--theme-color");\n  // Standard el.style.setProperty works for ALL CSS properties:\n  el.style.setProperty("color", "red");\n\ngetComputedStyle - read the FINAL applied style:\n  const styles = window.getComputedStyle(el);\n  styles.color           // "rgb(255, 0, 0)" - computed/resolved value\n  styles.fontSize        // "18px"\n  styles.display         // "flex" - even if set by a stylesheet, not inline\n  styles.getPropertyValue("--custom-prop")  // read CSS variable\n\n  // el.style only shows INLINE styles - empty if styled by CSS file!\n  el.style.color         // "" if color is from stylesheet\n  getComputedStyle(el).color  // "rgb(0, 0, 0)" - actual computed value\n\nPrefer class toggling over direct style manipulation:\n  // FRAGILE - hardcoded values, hard to maintain:\n  el.style.backgroundColor = "#1a1a2e";\n  el.style.color = "#ffffff";\n  el.style.padding = "20px";\n\n  // CLEAN - move all styling to CSS, toggle class:\n  el.classList.add("dark-theme");\n  // .dark-theme { background: #1a1a2e; color: #fff; padding: 20px; }\n\nElement dimensions and position:\n  el.getBoundingClientRect()  // { top, left, right, bottom, width, height } relative to viewport\n  el.offsetWidth   // width including padding, not including border\n  el.clientWidth   // width including padding, excluding border + scrollbar\n  el.scrollWidth   // full scrollable width (including overflow)\n  el.offsetTop     // distance from top of offset parent',
    bullets: [
      '🎨 el.style.propName: camelCase inline styles - background-color → backgroundColor',
      '🔍 getComputedStyle(el): read final applied style (includes stylesheets) - el.style is inline only',
      '✅ classList toggle: keep styling in CSS, toggle classes from JS - cleaner separation of concerns',
      '📐 getBoundingClientRect(): element size and viewport position - use for collision detection, tooltips',
    ],
    tip: 'The getComputedStyle vs el.style difference is a frequent source of bugs. If you set color in a CSS file and then read el.style.color in JavaScript, you get an empty string - because el.style only returns INLINE styles (those set directly on the element\'s style attribute). getComputedStyle(el).color returns the actual rendered color. Use el.style for WRITING inline overrides; use getComputedStyle() for READING the current state. When debugging "why isn\'t this value updating?", check whether you\'re accidentally reading from el.style when you should be reading getComputedStyle().',
  },
  {
    type: 'theory',
    title: 'Event Handling - addEventListener in Depth 🎧',
    text: 'Events are how the browser communicates user interactions and system changes to JavaScript code. Understanding the event system is fundamental.\n\nAdding event listeners:\n  // addEventListener(type, handler, options)\n  el.addEventListener("click", handleClick);\n  el.addEventListener("click", handleClick, { once: true });    // fire once then auto-remove\n  el.addEventListener("click", handleClick, { passive: true });  // hint: no preventDefault()\n  el.addEventListener("click", handleClick, { capture: true });  // capture phase\n\nRemoving event listeners:\n  function handleClick(e) { ... }\n  el.addEventListener("click", handleClick);\n  el.removeEventListener("click", handleClick);  // MUST pass same function reference!\n  // Arrow functions cannot be removed - they create a new reference each time:\n  el.addEventListener("click", e => doSomething(e));  // cannot remove this!\n\nThe event object:\n  el.addEventListener("click", (event) => {\n      event.type          // "click"\n      event.target        // element that was CLICKED (innermost)\n      event.currentTarget // element the listener is ATTACHED TO\n      event.timeStamp     // when the event fired (ms since page load)\n\n      // Mouse events:\n      event.clientX, event.clientY  // position relative to viewport\n      event.pageX, event.pageY      // position relative to document\n      event.button    // 0=left, 1=middle, 2=right\n      event.ctrlKey, event.shiftKey, event.altKey, event.metaKey  // modifiers\n\n      // Keyboard events:\n      event.key        // "Enter", "ArrowUp", "a", "A"...\n      event.code       // "KeyA", "Enter", "Space" - physical key\n      event.repeat     // true if key is held down\n\n      event.preventDefault()   // stop default browser behavior\n      event.stopPropagation()  // stop event from bubbling up\n  });\n\nCommon event types:\n  // Mouse:    click, dblclick, mousedown, mouseup, mousemove, mouseenter, mouseleave, contextmenu\n  // Keyboard: keydown, keyup, keypress (deprecated)\n  // Form:     submit, change, input, focus, blur, reset\n  // Document: DOMContentLoaded, load, beforeunload, resize, scroll\n  // Drag:     dragstart, drag, dragover, drop, dragend\n  // Touch:    touchstart, touchmove, touchend\n  // Custom:   any string you define',
    bullets: [
      '🎧 addEventListener(type, fn, opts): attach handler; { once:true } auto-removes after firing',
      '🗑️  removeEventListener: MUST pass same function reference - arrow functions cannot be removed',
      '🎯 event.target: where the event originated; event.currentTarget: where the listener is attached',
      '🚫 preventDefault(): stops browser default (link navigation, form submit, etc.)',
    ],
    tip: 'The { once: true } option is one of the most underused addEventListener features. Instead of: function handler(e) { doWork(e); el.removeEventListener("click", handler); }, you write: el.addEventListener("click", doWork, { once: true }). The browser removes the listener automatically after the first fire. Similarly, { passive: true } tells the browser "this handler never calls preventDefault()" - allowing it to optimize scroll performance by not waiting for JS to run before scrolling. Always use passive:true on scroll, touchstart, and wheel listeners unless you NEED to prevent the default.',
  },
  {
    type: 'theory',
    title: 'Event Bubbling, Capturing, and Delegation 🫧',
    text: 'Events propagate through the DOM in a defined order. Understanding this enables powerful event delegation patterns.\n\nEvent propagation phases:\n  When you click a <button> inside a <div> inside <body>:\n  1. CAPTURE phase (top → down): document → body → div → button\n  2. TARGET phase: the button itself\n  3. BUBBLE phase (bottom → up): button → div → body → document\n\n  // Capture phase listener (fires during capture, before target):\n  div.addEventListener("click", handler, { capture: true });\n  // Bubble phase (default, fires after target):\n  div.addEventListener("click", handler);\n\nBubbling in practice:\n  document.querySelector("#parent").addEventListener("click", (e) => {\n      console.log("parent clicked, target:", e.target.id);\n  });\n  // Clicking ANY descendant of #parent fires this listener\n  // e.target is the actual clicked element\n  // e.currentTarget is always #parent (where listener is attached)\n\nstopPropagation vs stopImmediatePropagation:\n  e.stopPropagation()          // stop bubbling to parent elements\n  e.stopImmediatePropagation() // stop bubbling AND prevent other listeners on same element\n\nEvent delegation - one listener for many elements:\n  // WITHOUT delegation - N listeners (bad for large/dynamic lists):\n  document.querySelectorAll(".btn").forEach(btn => {\n      btn.addEventListener("click", handleBtn);\n  });\n\n  // WITH delegation - ONE listener on the parent:\n  document.querySelector("#button-list").addEventListener("click", (e) => {\n      const btn = e.target.closest(".btn");  // find clicked button\n      if (!btn) return;                       // clicked something else\n      handleBtn(btn);\n  });\n\nWhy delegation is powerful:\n  // Works for dynamically added elements - no need to re-attach listeners!\n  // Single listener instead of hundreds - better performance\n  // Centralized logic - one place to handle all similar interactions\n\nPractical delegation with data attributes:\n  document.addEventListener("click", (e) => {\n      const action = e.target.closest("[data-action]")?.dataset.action;\n      if (!action) return;\n      actions[action]?.(e);  // dispatch to action handler\n  });\n  // Any element with data-action="delete" anywhere in the page\n  // is automatically handled - no per-element listeners needed',
    bullets: [
      '🫧 Bubbling: event travels up from target to document - listeners on parents fire too',
      '🎣 Delegation: attach ONE listener to parent, check e.target inside - works for dynamic children',
      '🛑 stopPropagation(): prevent parent listeners from firing - use sparingly',
      '⚡ e.target.closest(selector): find the actual interactive element even when inner child was clicked',
    ],
    tip: 'Event delegation with closest() is the correct modern pattern for interactive lists, tables, and menus. Without delegation, adding 100 list items means attaching 100 click listeners. With delegation, one listener on the parent handles all 100 - AND handles items added later dynamically (from an API, for example). The closest() call is crucial: if your button contains an icon <button><svg>...</svg></button>, clicking the icon makes e.target the SVG element, not the button. e.target.closest("button") walks up from the SVG to find the button - the element you actually care about.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'Event __________ means an event fired on a child element travels up through its ancestors, triggering listeners on parent elements. This is what makes event delegation possible.',
    codeParts: ['// Without bubbling, clicking the <li> would not fire the <ul> listener.\n// With bubbling, the click travels UP: li → ul → body → document\n\nconst list = document.querySelector("#todo-list");\n\n// ONE listener handles clicks on ALL list items (current AND future):\nlist.addEventListener("click", (e) => {\n    // e.target = the actual clicked element (li or something inside it)\n    // e.currentTarget = the ul (where listener is attached)\n    const item = e.target.closest("li");\n    if (!item) return;\n    item.classList.toggle("done");\n    console.log("Toggled:", item.textContent);\n});\n\n// This works even for items added AFTER the listener was attached!\nconst newItem = document.createElement("li");\nnewItem.textContent = "New task";\nlist.appendChild(newItem);  // automatically covered by delegation!\n\n// The mechanism enabling this is event __________ :\n// click fires on <li>, then propagates up to <ul> where our listener lives.'],
    answer: 'bubbling',
    tiles: ['bubbling', 'capturing', 'delegation', 'propagation'],
  },
  {
    type: 'theory',
    title: 'Forms - Reading, Validating, and Submitting 📝',
    text: 'Forms are central to interactive web apps. JavaScript provides complete control over form data, validation, and submission.\n\nAccessing form elements:\n  const form = document.querySelector("#signup");\n  form.elements["username"]    // input with name="username"\n  form.elements.email          // input with name="email"\n  form.username                // shortcut (same as above)\n\nReading values:\n  // Text inputs:\n  input.value                  // current text\n\n  // Checkboxes and radios:\n  checkbox.checked             // boolean\n  radioGroup = [...form.elements["gender"]];\n  radioGroup.find(r => r.checked)?.value  // selected radio value\n\n  // Select:\n  select.value                 // selected option value\n  select.selectedIndex         // index of selected option\n  select.options               // all <option> elements\n  [...select.selectedOptions].map(o => o.value)  // multi-select values\n\nFormData - serialize the entire form:\n  const data = new FormData(form);\n  data.get("username")         // "alice"\n  data.getAll("tags")          // ["js","css"] for multi-value\n  Object.fromEntries(data)     // { username:"alice", email:"..." }\n\n  // Submit via fetch:\n  fetch("/api/signup", { method:"POST", body: new FormData(form) });\n  // Or as JSON:\n  fetch("/api/signup", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      body: JSON.stringify(Object.fromEntries(new FormData(form))),\n  });\n\nPreventing default submission and validating:\n  form.addEventListener("submit", (e) => {\n      e.preventDefault();           // stop browser from navigating\n      const data = new FormData(e.target);\n      const errors = validate(Object.fromEntries(data));\n      if (errors.length) { showErrors(errors); return; }\n      submitToAPI(data);\n  });\n\nInput events - listening to changes:\n  input.addEventListener("input",  e => console.log(e.target.value)); // fires on every keystroke\n  input.addEventListener("change", e => console.log(e.target.value)); // fires on blur after change\n  input.addEventListener("focus",  () => showHint());\n  input.addEventListener("blur",   () => validateField());\n\nHTML5 built-in validation:\n  input.checkValidity()          // runs built-in validation\n  input.validity.valueMissing    // true if required field empty\n  input.validity.patternMismatch // true if pattern attr doesn\'t match\n  input.setCustomValidity("Invalid email"); // custom error message\n  input.setCustomValidity("");   // clear custom error',
    bullets: [
      '📝 FormData: serialize entire form - works with fetch for multipart and JSON submission',
      '🎯 e.preventDefault(): stop default form navigation - required for AJAX form handling',
      '📡 "input" event: fires on every keystroke; "change": fires on blur after change',
      '✅ HTML5 validation: checkValidity(), setCustomValidity() - leverage built-in constraint validation',
    ],
    tip: 'FormData is the cleanest way to gather all form values at once. Instead of reading input.value, select.value, and checkbox.checked individually, new FormData(form) captures everything - including file inputs (which only FormData handles correctly for file uploads). Object.fromEntries(new FormData(form)) gives you a plain object with all field values. The limitation: multiple checkboxes with the same name lose values with fromEntries() - use data.getAll("fieldName") for multi-value fields. Always call e.preventDefault() on form submit handlers to prevent the page reload.',
  },
  {
    type: 'theory',
    title: 'DOM Performance - Reflow, Repaint, and Batching 🚀',
    text: 'Understanding what triggers browser layout recalculations lets you write smooth, performant DOM code.\n\nReflow (layout) vs Repaint:\n  Repaint: browser redraws pixels - triggered by color, visibility, background changes\n  Reflow: browser recalculates layout (positions, sizes) - MUCH more expensive\n  Triggers reflow: changing width/height, adding/removing elements, font size, padding/margin\n\nLayout thrashing - the #1 DOM performance killer:\n  // SLOW - reads and writes alternate, forcing reflow each iteration:\n  for (const el of elements) {\n      const height = el.offsetHeight;      // READ - forces layout\n      el.style.height = height + 10 + "px"; // WRITE - invalidates layout\n  }  // next iteration READ forces another reflow!\n\n  // FAST - batch reads, then batch writes:\n  const heights = elements.map(el => el.offsetHeight);  // all READs\n  elements.forEach((el, i) => {                          // all WRITEs\n      el.style.height = heights[i] + 10 + "px";\n  });\n\nDocumentFragment - batch DOM insertions:\n  const frag = document.createDocumentFragment();\n  for (let i = 0; i < 1000; i++) {\n      const li = document.createElement("li");\n      li.textContent = `Item ${i}`;\n      frag.appendChild(li);  // no reflow - fragment is detached\n  }\n  list.appendChild(frag);  // ONE reflow instead of 1000\n\nrequestAnimationFrame - sync with browser paint cycle:\n  function animate() {\n      el.style.left = (parseFloat(el.style.left) || 0) + 2 + "px";\n      requestAnimationFrame(animate);  // ~60fps\n  }\n  requestAnimationFrame(animate);\n  // rAF fires before the next paint - smooth animation, no jank\n  // setTimeout/setInterval can fire at wrong times causing jank\n\nCSS classes over inline styles:\n  // MULTIPLE inline style writes:\n  el.style.width  = "200px";   // potential reflow\n  el.style.height = "100px";   // potential reflow\n  el.style.margin = "10px";    // potential reflow\n\n  // ONE class add - browser batches all style changes:\n  el.classList.add("expanded"); // one reflow\n\nProperties that cause layout reads (force synchronous layout):\n  offsetWidth, offsetHeight, offsetTop, offsetLeft\n  scrollTop, scrollLeft, scrollWidth, scrollHeight\n  clientWidth, clientHeight\n  getBoundingClientRect()',
    bullets: [
      '⚡ Reflow > Repaint: layout changes (size/position) are costly; color/opacity changes are cheap',
      '🔄 Layout thrashing: alternating read/write forces reflow per iteration - batch reads first, then writes',
      '📦 DocumentFragment: build DOM off-screen, insert once - one reflow instead of N',
      '🎬 requestAnimationFrame: schedule animations before next paint - smooth 60fps, no jank',
    ],
    tip: 'Layout thrashing is the most common cause of janky UIs. The rule: never read a layout property (offsetWidth, getBoundingClientRect, scrollTop) and write a style property inside the same loop iteration. The browser normally batches writes - but a layout read FORCES it to flush all pending writes and calculate layout immediately. Then the next write invalidates that layout, and the next read forces it again. FastDOM is a micro-library that automates read/write batching. Alternatively, use requestAnimationFrame: reads in the first frame, writes in the next.',
  },
  {
    type: 'theory',
    title: 'MutationObserver and IntersectionObserver 👁️',
    text: 'Modern observers let you react to DOM changes and element visibility without polling.\n\nMutationObserver - watch the DOM for changes:\n  const observer = new MutationObserver((mutations) => {\n      mutations.forEach(mutation => {\n          if (mutation.type === "childList") {\n              console.log("Children changed:", mutation.addedNodes, mutation.removedNodes);\n          }\n          if (mutation.type === "attributes") {\n              console.log(`Attribute ${mutation.attributeName} changed`);\n          }\n          if (mutation.type === "characterData") {\n              console.log("Text changed:", mutation.target.data);\n          }\n      });\n  });\n\n  observer.observe(document.body, {\n      childList: true,      // watch for child add/remove\n      attributes: true,     // watch for attribute changes\n      characterData: true,  // watch for text node changes\n      subtree: true,        // watch ALL descendants (not just direct children)\n      attributeOldValue: true,  // include old attribute value in mutation\n  });\n\n  observer.disconnect();  // stop observing\n  observer.takeRecords(); // drain pending mutations\n\nIntersectionObserver - detect visibility:\n  const io = new IntersectionObserver((entries) => {\n      entries.forEach(entry => {\n          if (entry.isIntersecting) {\n              // Element is visible in viewport!\n              entry.target.classList.add("visible");\n              io.unobserve(entry.target);  // stop watching once visible\n          }\n      });\n  }, {\n      threshold: 0.5,     // fire when 50% of element is visible\n      rootMargin: "0px 0px -100px 0px",  // shrink viewport bottom by 100px\n  });\n\n  document.querySelectorAll(".animate-on-scroll").forEach(el => io.observe(el));\n\nCommon IntersectionObserver use cases:\n  // Lazy-load images:\n  const imgObserver = new IntersectionObserver(entries => {\n      entries.filter(e => e.isIntersecting).forEach(e => {\n          e.target.src = e.target.dataset.src;  // load real image\n          imgObserver.unobserve(e.target);\n      });\n  });\n  document.querySelectorAll("img[data-src]").forEach(img => imgObserver.observe(img));\n\n  // Infinite scroll:\n  io.observe(sentinel);  // sentinel is the last item in the list\n  // When sentinel becomes visible, fetch next page\n\nResizeObserver - watch element size changes:\n  const ro = new ResizeObserver(entries => {\n      for (const entry of entries) {\n          const { width, height } = entry.contentRect;\n          console.log(`Element resized to ${width}×${height}`);\n      }\n  });\n  ro.observe(el);',
    bullets: [
      '👁️  MutationObserver: react to DOM changes (add/remove nodes, attribute changes) without polling',
      '📐 IntersectionObserver: detect when element enters/leaves viewport - lazy load, infinite scroll',
      '📏 ResizeObserver: detect element size changes - replaces window.resize for component-level sizing',
      '🚫 Never poll: setInterval(checkDOM) is expensive - use observers instead',
    ],
    tip: 'IntersectionObserver is the correct solution for lazy loading images and infinite scroll - replacing the old window.scroll + getBoundingClientRect() polling pattern. The old pattern ran on every scroll event (dozens of times per second), reading offsetTop from every lazy image on every scroll. IntersectionObserver is off-thread, efficient, and fires only when visibility actually changes. The threshold option (0 to 1) controls what fraction of the element must be visible. rootMargin lets you pre-load before the element is fully visible - rootMargin: "200px" starts loading 200px before the element scrolls into view.',
  },
  {
    type: 'theory',
    title: 'Browser Storage - localStorage, sessionStorage, Cookies 💾',
    text: 'Browsers provide several ways to persist data between sessions and page loads.\n\nlocalStorage - persistent key-value store:\n  localStorage.setItem("theme", "dark");       // store string\n  localStorage.getItem("theme");               // "dark"\n  localStorage.removeItem("theme");            // delete\n  localStorage.clear();                        // delete everything\n  localStorage.length;                         // number of items\n  localStorage.key(0);                         // key at index 0\n\n  // ONLY stores strings - always serialize objects:\n  localStorage.setItem("user", JSON.stringify({ name:"Alice", age:30 }));\n  const user = JSON.parse(localStorage.getItem("user"));\n\n  // Capacity: ~5MB per origin\n  // Persists: until explicitly cleared (survives tab/window close)\n  // Scope: same origin (protocol + domain + port)\n\nsessionStorage - same API, session-scoped:\n  sessionStorage.setItem("cart", JSON.stringify(items));\n  sessionStorage.getItem("cart");\n  // Persists: only for current tab/session - cleared on tab close\n  // Useful for: wizard steps, temporary auth tokens, tab-specific state\n\nstorage event - sync across tabs:\n  window.addEventListener("storage", (e) => {\n      console.log(e.key, e.oldValue, e.newValue);  // what changed\n      if (e.key === "theme") applyTheme(e.newValue);\n  });\n  // Fires in OTHER tabs when localStorage changes - NOT in the writing tab\n  // Use this for cross-tab synchronization\n\nCookies - legacy but still important:\n  document.cookie = "session=abc123; max-age=3600; path=/; Secure; SameSite=Strict";\n  document.cookie  // "session=abc123; othercookie=val" - all cookies as string!\n  // Reading cookies is messy - use a utility:\n  const getCookie = name => document.cookie.split("; ")\n      .find(c => c.startsWith(name+"="))?.split("=")[1];\n\n  // HttpOnly cookies: set by server - CANNOT be read by JS (XSS protection)\n  // Secure: only sent over HTTPS\n  // SameSite=Strict/Lax: CSRF protection\n\nIndexedDB - large, structured client-side database:\n  // For large amounts of data (files, offline app data)\n  // Async API - all operations return Promises\n  // Use idb library for a clean Promise-based wrapper',
    bullets: [
      '💾 localStorage: persistent (survives close); sessionStorage: per-tab (cleared on close)',
      '📋 Strings only: always JSON.stringify to store objects, JSON.parse to read them back',
      '📡 storage event: fires in OTHER tabs when localStorage changes - cross-tab sync',
      '🍪 Cookies: HttpOnly (server-only), Secure (HTTPS), SameSite (CSRF protection) - use server-set cookies for auth',
    ],
    tip: 'localStorage is synchronous and blocks the main thread - avoid storing large amounts of data or reading it in performance-critical paths. The ~5MB limit is also per origin. For sensitive data like auth tokens, prefer HttpOnly cookies (set by the server via Set-Cookie header) - they can\'t be read by JavaScript at all, protecting against XSS. localStorage tokens CAN be stolen by XSS. For large structured data (user-generated content, offline data), use IndexedDB with the idb wrapper library - it\'s asynchronous and can store much more.',
  },
  {
    type: 'theory',
    title: 'The fetch API - Network Requests from JS 🌐',
    text: 'The fetch API is the modern way to make HTTP requests from JavaScript in the browser.\n\nBasic fetch:\n  fetch("https://api.example.com/users")\n      .then(res => res.json())\n      .then(data => console.log(data))\n      .catch(err => console.error(err));\n\n  // With async/await (cleaner):\n  async function getUsers() {\n      try {\n          const res  = await fetch("/api/users");\n          if (!res.ok) throw new Error(`HTTP ${res.status}`);\n          const data = await res.json();\n          return data;\n      } catch (err) {\n          console.error("Fetch failed:", err);\n      }\n  }\n\nRequest options - POST, headers, body:\n  const res = await fetch("/api/users", {\n      method:  "POST",\n      headers: { "Content-Type": "application/json" },\n      body:    JSON.stringify({ name: "Alice", age: 30 }),\n  });\n\nResponse object:\n  res.ok           // true if status 200-299\n  res.status       // 200, 404, 500...\n  res.statusText   // "OK", "Not Found"...\n  res.headers.get("Content-Type")  // response header\n  await res.json()    // parse body as JSON (consumes body stream)\n  await res.text()    // parse body as plain text\n  await res.blob()    // parse body as binary Blob (images, files)\n  await res.formData() // parse body as FormData\n  // Can only consume body ONCE - calling json() twice throws!\n\nAbortController - cancel requests:\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), 5000);  // timeout\n  try {\n      const res = await fetch("/api/slow", { signal: controller.signal });\n      clearTimeout(timer);\n  } catch (err) {\n      if (err.name === "AbortError") console.log("Request timed out");\n  }\n\nMultiple requests in parallel:\n  const [users, posts] = await Promise.all([\n      fetch("/api/users").then(r => r.json()),\n      fetch("/api/posts").then(r => r.json()),\n  ]);\n\nfetch gotcha - errors don\'t throw:\n  // fetch only rejects on NETWORK failure (no internet, DNS error)\n  // HTTP errors (404, 500) resolve successfully - check res.ok!\n  const res = await fetch("/api/not-found");\n  res.ok      // false - HTTP 404\n  res.status  // 404\n  // You must check res.ok and throw manually!',
    bullets: [
      '🌐 fetch: returns Promise<Response> - always await res.json/text() to read the body',
      '⚠️  Only rejects on network failure - check res.ok for HTTP errors (404, 500)',
      '🛑 AbortController: cancel in-flight requests - timeouts, navigation, component unmount',
      '⚡ Promise.all: fetch multiple endpoints in parallel - much faster than sequential awaits',
    ],
    tip: 'The "fetch doesn\'t throw on 404" behavior is the #1 fetch gotcha. Unlike axios (which throws on non-2xx), fetch resolves successfully for 404, 403, 500 - you must check res.ok or res.status yourself. The standard pattern: if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`). Building a wrapper function that does this check automatically is a good practice: async function api(url, opts) { const res = await fetch(url, opts); if (!res.ok) throw new Error(res.status); return res.json(); }. Then all your fetch calls automatically throw on HTTP errors.',
  },
  {
    type: 'theory',
    title: 'Custom Events and the Event Bus Pattern 📡',
    text: 'You can create and dispatch your own custom events to communicate between components without tight coupling.\n\nCreating and dispatching custom events:\n  // Create a custom event with data:\n  const event = new CustomEvent("user-logged-in", {\n      detail: { userId: 42, name: "Alice" },  // payload\n      bubbles: true,    // event bubbles up the DOM tree\n      cancelable: true, // can call preventDefault()\n  });\n  document.dispatchEvent(event);\n  // OR dispatch on a specific element:\n  loginButton.dispatchEvent(event);\n\nListening to custom events:\n  document.addEventListener("user-logged-in", (e) => {\n      const { userId, name } = e.detail;\n      console.log(`${name} (ID: ${userId}) logged in`);\n  });\n\nEvent bus pattern - decoupled communication:\n  const EventBus = {\n      listeners: {},\n      on(event, callback) {\n          this.listeners[event] ??= [];\n          this.listeners[event].push(callback);\n          return () => this.off(event, callback);  // return unsubscribe fn\n      },\n      off(event, callback) {\n          this.listeners[event] = this.listeners[event]?.filter(cb => cb !== callback);\n      },\n      emit(event, data) {\n          this.listeners[event]?.forEach(cb => cb(data));\n      },\n  };\n\n  // Module A subscribes:\n  const unsub = EventBus.on("cart:updated", ({ count }) => {\n      cartBadge.textContent = count;\n  });\n\n  // Module B emits:\n  EventBus.emit("cart:updated", { count: 5 });\n\n  // Unsubscribe when done:\n  unsub();\n\nDOM events as module communication:\n  // Component A dispatches:\n  window.dispatchEvent(new CustomEvent("theme:change", { detail: { theme: "dark" } }));\n\n  // Component B listens:\n  window.addEventListener("theme:change", e => applyTheme(e.detail.theme));\n\nBroadcastChannel - across tabs:\n  const channel = new BroadcastChannel("app-updates");\n  channel.postMessage({ type: "logout" });  // send to all tabs\n  channel.onmessage = e => handleUpdate(e.data);  // receive',
    bullets: [
      '📡 CustomEvent: new CustomEvent("name", { detail: payload, bubbles: true })',
      '🚌 Event bus: on/off/emit pattern - modules communicate without direct references',
      '🌐 BroadcastChannel: send messages to all open tabs of the same origin',
      '↔️  dispatchEvent on element: custom events bubble up the DOM if bubbles:true',
    ],
    tip: 'Custom events are the DOM-native way to implement the observer/pub-sub pattern without importing a library. They\'re perfect for "announcements" that multiple parts of the UI need to react to: a user logging in, a theme changing, a cart updating. The BroadcastChannel API extends this across browser tabs - dispatch in one tab, receive in all open tabs. This is how apps implement "you\'ve been logged out on another device" or "another tab refreshed the cart" notifications.',
  },
  {
    type: 'theory',
    title: 'Timers, Scrolling, and the Window Object ⏱️',
    text: 'The window object provides timers, scroll control, viewport information, and dialog methods.\n\nTimers:\n  const id = setTimeout(fn, 1000);    // run fn once after 1000ms\n  clearTimeout(id);                   // cancel before it fires\n\n  const id2 = setInterval(fn, 500);  // run fn every 500ms\n  clearInterval(id2);                 // stop it\n\n  // requestAnimationFrame - run before next paint:\n  const rafId = requestAnimationFrame(fn);\n  cancelAnimationFrame(rafId);\n\n  // queueMicrotask - run as next microtask (before next macrotask):\n  queueMicrotask(() => console.log("microtask"));\n\nViewport dimensions:\n  window.innerWidth   // viewport width (excludes scrollbar)\n  window.innerHeight  // viewport height\n  window.outerWidth   // outer window width (including browser chrome)\n  screen.width        // physical screen width\n  document.documentElement.clientWidth  // same as innerWidth\n\nScrolling:\n  window.scrollY             // current vertical scroll position\n  window.scrollX             // current horizontal scroll position\n  window.scrollTo(0, 0)      // scroll to top\n  window.scrollTo({ top: 500, behavior: "smooth" });  // smooth scroll\n  window.scrollBy({ top: 100, behavior: "smooth" });  // scroll by delta\n  el.scrollIntoView({ behavior: "smooth", block: "start" });  // scroll element into view\n\nDialog methods (avoid in production - block UI):\n  alert("message");              // blocking OK dialog\n  const ok = confirm("Sure?");   // true/false\n  const name = prompt("Name:");  // string or null\n\nWindow events:\n  window.addEventListener("resize", () => {\n      console.log(window.innerWidth, window.innerHeight);\n  });\n  window.addEventListener("scroll", () => {\n      console.log(window.scrollY);\n  });\n  window.addEventListener("beforeunload", (e) => {\n      e.preventDefault();\n      e.returnValue = "";  // shows browser "leave?" dialog\n  });\n  window.addEventListener("online",  () => showOnlineStatus());\n  window.addEventListener("offline", () => showOfflineWarning());\n\nDebouncing resize/scroll:\n  let timer;\n  window.addEventListener("resize", () => {\n      clearTimeout(timer);\n      timer = setTimeout(handleResize, 200);  // wait 200ms after last event\n  });',
    bullets: [
      '⏱️  setTimeout: one-shot delay; setInterval: repeating; clearTimeout/clearInterval to cancel',
      '📏 window.innerWidth/Height: viewport size (excludes scrollbar)',
      '📜 scrollY: current scroll position; scrollTo/scrollBy: programmatic scrolling',
      '🔇 Debounce resize/scroll: batch rapid events to avoid calling handler hundreds of times',
    ],
    tip: 'Debouncing resize and scroll listeners is essential for performance. window.scroll fires dozens of times per second while scrolling. Without debouncing, your handler runs on every scroll event - potentially hundreds of times in a single scroll gesture. The clearTimeout trick (clear the previous timer, set a new one) waits until the user stops scrolling for 200ms before calling the handler. Alternatively, use { passive: true } on the listener (tells the browser "I won\'t call preventDefault") to let scrolling happen without waiting for JS to complete.',
  },
  {
    type: 'theory',
    title: 'Security - XSS, CSRF, and Content Security Policy 🔒',
    text: 'Browser JavaScript security is critical. Understanding the main attack vectors lets you write safe code.\n\nXSS (Cross-Site Scripting):\n  // XSS happens when attacker-controlled content is rendered as HTML:\n  el.innerHTML = userInput;  // DANGEROUS if userInput = "<script>stealCookies()</script>"\n\n  // Prevention:\n  el.textContent = userInput;    // safe - treated as text, not HTML\n  encodeURIComponent(userInput); // safe for URLs\n\n  // If you MUST render HTML from user input:\n  const clean = DOMPurify.sanitize(userInput);  // use DOMPurify library\n  el.innerHTML = clean;\n\n  // innerHTML gotchas:\n  el.innerHTML = `<img src=x onerror="stealCookies()">`;\n  // The onerror handler runs even though the img src is invalid!\n\nCSRF (Cross-Site Request Forgery):\n  // Attacker tricks user\'s browser into making requests to your server\n  // Defense: CSRF tokens in forms, SameSite cookie attribute\n  // SameSite=Strict: cookies not sent on cross-site requests\n  // SameSite=Lax: cookies sent on top-level navigations only\n\nContent Security Policy (CSP):\n  // HTTP header that restricts what the page can load/execute:\n  // Content-Security-Policy: default-src \'self\'; script-src \'self\' cdn.example.com\n\n  // Prevents XSS even if attacker injects HTML - inline scripts blocked!\n  // <script>stealCookies()</script> is blocked by CSP if inline scripts are disallowed\n\nsame-origin policy:\n  // Browsers block JS from reading responses from different origins:\n  // Origin = protocol + domain + port\n  // fetch("https://other-site.com/api") - response blocked unless CORS headers present\n  // CORS: server must send Access-Control-Allow-Origin: * or specific origin\n\nSensitive data in JS:\n  // NEVER hardcode secrets in client-side JS - visible to anyone!\n  const API_KEY = "secret123";  // BAD - anyone can view source\n  // Secrets belong on the SERVER, not in browser JS\n  // Use environment variables in build process for public config (not secrets)\n\nSubresource Integrity (SRI):\n  <script src="cdn.example.com/lib.js"\n          integrity="sha384-abc123..."  // hash of expected content\n          crossorigin="anonymous"></script>\n  // Browser verifies hash - tampered CDN file is rejected',
    bullets: [
      '🚨 XSS: NEVER use innerHTML with user data - textContent escapes HTML automatically',
      '🛡️  CSP header: blocks inline scripts and untrusted sources - primary XSS defense',
      '🍪 SameSite=Strict: cookies not sent on cross-site requests - CSRF protection',
      '🔑 No secrets in client JS: visible in DevTools - put secrets server-side only',
    ],
    tip: 'The golden rule for XSS prevention: treat every value that comes from a user, an API, a URL parameter, or localStorage as untrusted. Always use textContent (not innerHTML) to insert text. When building URLs: encodeURIComponent for user values in query strings. When you genuinely need to render HTML from external sources, use DOMPurify.sanitize() - it strips dangerous tags and attributes while preserving safe HTML. The Content Security Policy header is your second line of defense: even if XSS injection occurs, CSP can prevent inline scripts from executing.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When inserting user-provided text into the DOM, always use element.__________ instead of innerHTML. This treats the value as plain text and automatically escapes all HTML characters, preventing XSS attacks.',
    codeParts: ['// DANGEROUS: renders user input as HTML - XSS vulnerability!\nconst unsafe = \'<img src=x onerror="alert(document.cookie)">\';\ndiv.innerHTML = unsafe;   // ← executes the onerror script!\n\n// SAFE: user input treated as plain text - HTML is escaped:\ndiv.', ' = unsafe;\n// Renders literally: <img src=x onerror="alert(document.cookie)">\n// Does NOT execute any scripts\n\n// Same rule for building dynamic content:\nconst username = getUserInput();  // could be anything!\n\n// Wrong:\nnameEl.innerHTML = `<span>Hello, ${username}</span>`;\n\n// Right:\nnameEl.', ' = `Hello, ${username}`;\n// OR:\nconst span = document.createElement("span");\nspan.textContent = `Hello, ${username}`;  // safe\nnameEl.appendChild(span);'],
    answer: 'textContent',
    tiles: ['textContent', 'innerHTML', 'innerText', 'nodeValue'],
  },
  {
    type: 'theory',
    title: 'Accessibility in the DOM - ARIA and Keyboard 🎯',
    text: 'Accessible web applications work for screen reader users, keyboard-only users, and everyone in between.\n\nSemantic HTML - the foundation:\n  // Use the right element for the job:\n  <button> - clickable action (not <div onclick>)\n  <a href> - navigation\n  <input type="checkbox"> - toggle\n  <nav>, <main>, <aside>, <header>, <footer> - landmark roles\n  <h1>...<h6> - heading hierarchy\n  // Semantic elements have built-in keyboard support and ARIA roles\n\nARIA attributes:\n  role="button"        // adds button semantics to non-button element\n  aria-label="Close"   // accessible name (for screen readers)\n  aria-labelledby="titleId"  // point to element that labels this\n  aria-describedby="hintId"  // point to element that describes this\n  aria-hidden="true"   // hide from screen readers (decorative elements)\n  aria-expanded="false" // toggle state (for accordions, dropdowns)\n  aria-live="polite"   // announce dynamic content changes\n  aria-disabled="true" // disabled state\n  aria-required="true" // required field\n  aria-invalid="true"  // validation failed\n\nManaging focus:\n  el.focus()           // move focus to element\n  el.blur()            // remove focus\n  el.tabIndex = 0      // make element focusable (not naturally focusable)\n  el.tabIndex = -1     // focusable by JS (el.focus()) but not tab order\n\n  // Focus trap for modals:\n  const focusable = modal.querySelectorAll(\n      "a, button, input, select, textarea, [tabindex]:not([tabindex=\'-1\'])"\n  );\n  // On Tab: move between focusable, wrap around at end\n  // On Escape: close modal, return focus to trigger\n\nKeyboard navigation:\n  document.addEventListener("keydown", (e) => {\n      if (e.key === "Escape") closeModal();\n      if (e.key === "Enter" && e.target.matches("[role=button]")) {\n          e.target.click();  // make Enter trigger custom buttons\n      }\n  });\n\nAnnouncing dynamic changes (aria-live):\n  <div id="status" aria-live="polite" aria-atomic="true"></div>\n  // Update the text content - screen readers announce the change:\n  status.textContent = "Form submitted successfully!";\n\nColor contrast and reduced motion:\n  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");\n  if (prefersReducedMotion.matches) {\n      // Skip animations for users who prefer less motion\n  }',
    bullets: [
      '♿ Semantic HTML first: <button>, <a>, <input> have built-in keyboard and screen reader support',
      '🏷️  ARIA: aria-label, aria-expanded, aria-live - communicate state and dynamic changes to screen readers',
      '⌨️  Focus management: el.focus() for modals; tabIndex=0 makes elements keyboard-focusable',
      '📢 aria-live="polite": announces dynamic content changes - status messages, errors, live results',
    ],
    tip: 'The most common accessibility mistake is using <div> or <span> with a click listener instead of <button>. A <button> is automatically focusable, fires on Enter and Space, and announces as a button to screen readers. A <div onclick> does none of that unless you add role="button", tabIndex="0", and keydown handlers for Enter and Space manually. Always ask: "does the built-in element do what I need?" If so, use it. Accessibility is not about adding ARIA on top of broken semantics - it\'s about starting with the right HTML.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Exceptional - you\'ve mastered JavaScript in the Browser (DOM Basics) at full depth!\n\n✅ Browser environment - window global object; document, location, navigator, history; single-threaded event loop\n✅ DOM tree - node types (element=1, text=3, comment=8, document=9); node hierarchy; live vs static collections\n✅ Selecting elements - querySelector/All (CSS selectors, static); getElementById (fastest); getElementsBy* (live); closest() up the tree\n✅ DOM traversal - parentElement, children, firstElementChild, lastElementChild, nextElementSibling; always use Element variants\n✅ Creating elements - createElement + textContent + append; innerHTML XSS danger; DocumentFragment for batch insertions\n✅ Attributes vs properties - getAttribute/setAttribute (raw strings) vs el.value/checked (live JS values)\n✅ classList - add/remove/toggle/contains/replace; NEVER use className+= for additions\n✅ Data attributes - el.dataset.userId ↔ data-user-id; camelCase JS, kebab-case HTML\n✅ Styling - el.style.propName (inline); getComputedStyle (final applied); classList toggle over direct style writes\n✅ addEventListener - type, handler, { once, passive, capture }; removeEventListener needs same reference; event object properties\n✅ Event propagation - capture → target → bubble phases; stopPropagation; event delegation with closest()\n✅ Event delegation - one parent listener handles all children; works for dynamically added elements\n✅ Forms - FormData; e.preventDefault(); input/change/focus/blur events; HTML5 constraint validation\n✅ DOM performance - reflow vs repaint; layout thrashing (batch reads then writes); DocumentFragment; requestAnimationFrame\n✅ MutationObserver - watch childList/attributes/characterData/subtree changes\n✅ IntersectionObserver - visibility detection; lazy loading; infinite scroll; threshold/rootMargin\n✅ Browser storage - localStorage (persistent), sessionStorage (per-tab), cookies (HttpOnly/Secure/SameSite), IndexedDB\n✅ fetch API - async/await; check res.ok (no auto-throw on 404/500); AbortController; Promise.all for parallel\n✅ Custom events - CustomEvent with detail payload; event bus pattern; BroadcastChannel across tabs\n✅ Window - setTimeout/setInterval/rAF; innerWidth/Height; scrollTo/scrollBy; debounce resize/scroll\n✅ Security - XSS via innerHTML; textContent is safe; CSP; SameSite cookies; no secrets in client JS\n✅ Accessibility - semantic HTML; ARIA attributes; focus management; aria-live for dynamic content',
  },
];

function CodeDisplay({ slide, selected, feedback }) {
  if (slide.type !== 'fillblank') return null;
  const parts = slide.codeParts;
  const blankColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : selected ? '#fde047' : '#94a3b8';
  const borderColor = feedback === 'correct' ? '#4ade80'
    : feedback === 'wrong' ? '#f87171'
    : '#eab308';

  return (
    <div style={{
      background: '#1e1a00', borderRadius: 14, padding: '1.25rem 1.5rem',
      marginBottom: '1.5rem', fontFamily: "'Fira Code','Courier New',monospace",
      fontSize: '0.88rem', lineHeight: 1.8,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'pre-wrap',
    }}>
      {parts.map((part, i) => {
        if (i === parts.length - 1) {
          return <span key={i} style={{ color: '#fef9c3' }}>{part}</span>;
        }
        return (
          <span key={i}>
            <span style={{ color: '#fef9c3' }}>{part}</span>
            <span style={{
              display: 'inline-block', minWidth: 96, padding: '1px 10px',
              borderBottom: `2.5px solid ${borderColor}`,
              color: blankColor, fontWeight: 700, textAlign: 'center',
              transition: 'color 0.2s, border-color 0.2s', verticalAlign: 'middle',
            }}>
              {selected || '           '}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function JSDomLessonPage() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [sliding, setSliding] = useState(false);
  const [slideOut, setSlideOut] = useState(false);

  const slide = SLIDES[slideIdx];
  const progress = Math.round((slideIdx / (SLIDES.length - 1)) * 100);

  function goNext() {
    setSlideOut(true);
    setSliding(true);
    setTimeout(() => {
      setSlideIdx(i => i + 1);
      setSelected(null);
      setFeedback(null);
      setSlideOut(false);
      window.scrollTo(0, 0);
      setTimeout(() => setSliding(false), 320);
    }, 280);
  }

  function checkAnswer() {
    if (!selected || feedback) return;
    if (selected === slide.answer) {
      setFeedback('correct');
      setTimeout(goNext, 1000);
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
      setTimeout(() => { setFeedback(null); setSelected(null); }, 900);
    }
  }

  const contentStyle = {
    transition: 'opacity 0.28s ease, transform 0.28s ease',
    opacity: sliding ? 0 : 1,
    transform: sliding
      ? slideOut ? 'translateX(-32px)' : 'translateX(32px)'
      : 'translateX(0)',
  };

  const accentColor  = '#eab308';
  const accentDark   = '#a16207';
  const accentLight  = '#fefce8';
  const accentBorder = '#fde68a';

  return (
    <div style={{ minHeight: '100vh', background: '#fffdf0', fontFamily: "'Plus Jakarta Sans',sans-serif", display: 'flex', flexDirection: 'column' }}>

      <header style={{
        background: '#fff', borderBottom: '1px solid #e5e7eb',
        padding: '0.7rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.9rem',
        position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}>
        <Link to="/courses/cs/javascript" style={{ color: accentDark, fontWeight: 700, textDecoration: 'none', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>✕</Link>
        <div style={{ flex: 1, height: 12, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg,${accentColor},${accentDark})`, borderRadius: 999, transition: 'width 0.45s ease' }} />
        </div>
        <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <span key={i} style={{ fontSize: '1.05rem', opacity: i < hearts ? 1 : 0.18, transition: 'opacity 0.3s' }}>❤️</span>
          ))}
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 640, margin: '0 auto', width: '100%', padding: '2rem 1.5rem 2.5rem', display: 'flex', flexDirection: 'column', ...contentStyle }}>

        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          {slide.type === 'complete' ? 'Complete' : `Step ${slideIdx + 1} of ${SLIDES.length}`}
        </div>

        <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          {slide.title}
        </h2>

        {slide.instruction && (
          <p style={{ fontSize: '1rem', color: '#475569', margin: '0 0 1.25rem', lineHeight: 1.65 }}>
            {slide.instruction}
          </p>
        )}

        {slide.text && (
          <p style={{ fontSize: '0.94rem', color: '#334155', margin: '0 0 1.2rem', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
            {slide.text}
          </p>
        )}

        {slide.bullets && (
          <ul style={{ margin: '0 0 1.2rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {slide.bullets.map((b, i) => (
              <li key={i} style={{
                fontSize: '0.89rem', color: '#334155', lineHeight: 1.55,
                background: accentLight, borderRadius: 10,
                padding: '0.55rem 0.9rem',
                borderLeft: `3px solid ${accentColor}`,
              }}>
                {b}
              </li>
            ))}
          </ul>
        )}

        {slide.tip && (
          <div style={{
            background: accentLight, border: `1.5px solid ${accentBorder}`,
            borderRadius: 12, padding: '0.75rem 1rem',
            marginBottom: '1.2rem', display: 'flex', gap: '0.6rem', alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 2 }}>💡</span>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#713f12', lineHeight: 1.65 }}>{slide.tip}</p>
          </div>
        )}

        {slide.codeParts && (
          <CodeDisplay slide={slide} selected={selected} feedback={feedback} />
        )}

        {feedback && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 12, marginBottom: '1rem',
            background: feedback === 'correct' ? '#dcfce7' : '#fee2e2',
            color: feedback === 'correct' ? '#166534' : '#991b1b',
            fontWeight: 700, fontSize: '0.92rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: `1.5px solid ${feedback === 'correct' ? '#bbf7d0' : '#fecaca'}`,
          }}>
            {feedback === 'correct' ? '✅ Correct! Well done!' : '❌ Not quite - try again!'}
          </div>
        )}

        {slide.type === 'fillblank' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
            {slide.tiles.map(tile => {
              const isSelected = selected === tile;
              return (
                <button
                  key={tile}
                  style={{
                    padding: '0.6rem 1.15rem', borderRadius: 10,
                    border: `2px solid ${isSelected ? accentColor : '#e2e8f0'}`,
                    background: isSelected ? accentLight : '#fff',
                    color: isSelected ? accentDark : '#1e293b',
                    fontWeight: 700, fontSize: '0.93rem', cursor: 'pointer',
                    boxShadow: isSelected ? `0 0 0 3px rgba(234,179,8,0.2)` : '0 2px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.15s ease',
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    fontFamily: "'Fira Code',monospace",
                  }}
                  onClick={() => !feedback && setSelected(isSelected ? null : tile)}
                >
                  {tile}
                </button>
              );
            })}
          </div>
        )}

        <div style={{ flex: 1 }} />

        {slide.type === 'theory' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: `linear-gradient(135deg,${accentColor},${accentDark})`,
              color: '#1a1a1a', border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
              boxShadow: `0 4px 0 #78350f, 0 6px 20px rgba(234,179,8,0.35)`,
              letterSpacing: '0.01em', fontFamily: 'inherit',
              transition: 'transform 0.1s',
            }}
            onClick={goNext}
            onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'}
            onMouseUp={e => e.currentTarget.style.transform = ''}
          >
            Continue →
          </button>
        )}

        {slide.type === 'fillblank' && (
          <button
            style={{
              width: '100%', padding: '0.95rem',
              background: selected && !feedback
                ? `linear-gradient(135deg,${accentColor},${accentDark})`
                : '#e2e8f0',
              color: selected && !feedback ? '#1a1a1a' : '#94a3b8',
              border: 'none', borderRadius: 14,
              fontWeight: 800, fontSize: '1rem',
              cursor: selected && !feedback ? 'pointer' : 'default',
              boxShadow: selected && !feedback
                ? `0 4px 0 #78350f,0 6px 20px rgba(234,179,8,0.35)`
                : 'none',
              transition: 'all 0.2s ease', letterSpacing: '0.01em', fontFamily: 'inherit',
            }}
            onClick={checkAnswer}
            disabled={!selected || !!feedback}
          >
            Check Answer
          </button>
        )}

        {slide.type === 'complete' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{
              background: accentLight,
              border: `1.5px solid ${accentBorder}`, borderRadius: 14,
              padding: '1rem 1.2rem', fontSize: '0.87rem', color: '#713f12',
              lineHeight: 1.78, whiteSpace: 'pre-line',
            }}>
              {slide.text}
            </div>
            <button
              style={{
                width: '100%', padding: '0.95rem',
                background: 'linear-gradient(135deg,#059669,#047857)',
                color: '#fff', border: 'none', borderRadius: 14,
                fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                boxShadow: '0 4px 0 #065f46,0 6px 20px rgba(5,150,105,0.3)',
                letterSpacing: '0.01em', fontFamily: 'inherit',
              }}
              onClick={() => navigate('/courses/cs/javascript')}
            >
              Back to JavaScript 🎉
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
