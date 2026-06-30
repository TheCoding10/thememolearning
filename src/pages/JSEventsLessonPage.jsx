import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const MAX_HEARTS = 5;

const SLIDES = [
  {
    type: 'theory',
    title: 'What Is an Event? The Browser\'s Notification System 🔔',
    text: 'An event is a signal from the browser that something happened - a user click, a key press, a form submission, a network response, or even the page finishing loading. JavaScript can listen for these signals and run code in response.\n\nHow the event system works:\n  1. Something happens (user clicks, key pressed, timer fires)\n  2. The browser creates an Event object describing what happened\n  3. The browser dispatches (delivers) that event to the DOM\n  4. Any registered listeners on the target (or its ancestors) run\n  5. Listener code can read event data and respond\n\nThe EventTarget interface - the base for everything:\n  // EventTarget is the base class for anything that can receive events:\n  // Window, Document, all DOM elements, XMLHttpRequest, AudioNode...\n\n  EventTarget\n  ├── Window\n  ├── Node\n  │   ├── Document\n  │   └── Element\n  │       └── HTMLElement → button, input, div...\n  ├── XMLHttpRequest\n  └── AudioNode, WebSocket, ...\n\n  // Three methods every EventTarget has:\n  target.addEventListener(type, listener, options);\n  target.removeEventListener(type, listener, options);\n  target.dispatchEvent(event);   // programmatically fire an event\n\nEvent types overview:\n  // User input:    click, dblclick, mousedown, mouseup, mousemove,\n  //                keydown, keyup, keypress (deprecated)\n  //                wheel, contextmenu, pointerdown, pointermove\n  // Focus:         focus, blur, focusin, focusout\n  // Form:          submit, change, input, reset, invalid\n  // Window/doc:    DOMContentLoaded, load, unload, beforeunload\n  //                resize, scroll, visibilitychange, online, offline\n  // Drag/drop:     dragstart, dragover, dragenter, dragleave, drop\n  // Touch:         touchstart, touchmove, touchend, touchcancel\n  // Pointer:       pointerdown, pointermove, pointerup, pointercancel\n  // Custom:        any string - "cart:updated", "theme:change", etc.',
    bullets: [
      '🔔 Event: browser\'s notification that something happened - user action, network, timer, lifecycle',
      '🎯 EventTarget: base interface - Window, Document, every HTML element, WebSocket all receive events',
      '3️⃣  Three methods: addEventListener / removeEventListener / dispatchEvent - on every EventTarget',
      '📋 Types: user input, focus, form, window lifecycle, drag/drop, touch, pointer, and custom',
    ],
    tip: 'The event system is the engine that makes web pages interactive. Before events, web pages were static documents. Every user interaction - clicking a button, typing in a field, scrolling - generates an event. Your JavaScript can listen for these events and transform the page in response. Understanding the event lifecycle deeply (capture, target, bubble phases) is what separates junior devs who copy-paste addEventListener from senior devs who can debug complex event issues, implement custom components, and build frameworks.',
  },
  {
    type: 'theory',
    title: 'addEventListener - Options and Patterns 🎧',
    text: 'addEventListener is the correct way to attach event handlers. Understanding all its options makes you significantly more effective.\n\nFull signature:\n  target.addEventListener(type, listener, options);\n  // type:     string - event name ("click", "keydown", etc.)\n  // listener: function - called when event fires\n  // options:  boolean (capture) or options object\n\nOptions object:\n  el.addEventListener("click", handler, {\n      capture:  false,  // default - bubble phase; true = capture phase\n      once:     false,  // default - if true, auto-removes after first fire\n      passive:  false,  // default - if true, cannot call preventDefault()\n      signal:   abortController.signal,  // remove when signal is aborted\n  });\n\nThe { once: true } pattern:\n  // Manual cleanup (old way):\n  function handleFirst(e) {\n      doWork(e);\n      el.removeEventListener("click", handleFirst);\n  }\n  el.addEventListener("click", handleFirst);\n\n  // Automatic cleanup (modern):\n  el.addEventListener("click", doWork, { once: true });\n\nThe { passive: true } pattern for performance:\n  // Without passive: browser waits for JS before scrolling (laggy)\n  window.addEventListener("scroll", handler);\n\n  // With passive: browser scrolls immediately, JS runs after\n  window.addEventListener("scroll", handler, { passive: true });\n  window.addEventListener("touchstart", handler, { passive: true });\n  window.addEventListener("wheel", handler, { passive: true });\n  // Use passive:true whenever you DON\'T call event.preventDefault()\n\nThe AbortController pattern - remove multiple listeners at once:\n  const controller = new AbortController();\n  const { signal } = controller;\n\n  document.addEventListener("click",   handleClick,   { signal });\n  document.addEventListener("keydown", handleKeydown, { signal });\n  window.addEventListener("resize",    handleResize,  { signal });\n\n  // Later - remove ALL listeners at once:\n  controller.abort();\n  // No need to keep references to each handler function!\n\nMultiple listeners on same event:\n  el.addEventListener("click", handlerA);  // both fire in order\n  el.addEventListener("click", handlerB);\n  // Handlers fire in registration order\n  // Use stopImmediatePropagation() to prevent later handlers',
    bullets: [
      '⚙️  Options: { once, passive, capture, signal } - options object beats boolean third argument',
      '✅ { once: true }: browser auto-removes listener after first fire - cleaner than manual cleanup',
      '🚀 { passive: true }: scroll/wheel/touch - tells browser "no preventDefault" → smooth scrolling',
      '🎛️  AbortController: remove multiple listeners at once with controller.abort() - no ref juggling',
    ],
    tip: '{ passive: true } on scroll and touch listeners is one of the biggest easy performance wins in browser apps. Browsers wait for JS scroll handlers to finish before rendering the next frame - because the handler MIGHT call preventDefault() to block scrolling. If you declare passive: true, the browser knows in advance that you won\'t block, so it renders scroll immediately and runs your JS asynchronously. Chrome DevTools will warn you in the console about "violation" when a non-passive scroll handler is too slow - that warning is fixed by adding { passive: true }.',
  },
  {
    type: 'theory',
    title: 'The Event Object - Everything About What Happened 📋',
    text: 'Every event listener receives an Event object as its first argument. This object contains full details about what happened, where, when, and how.\n\nEvent base properties (all events):\n  el.addEventListener("click", (event) => {\n      event.type          // "click" - the event type name\n      event.target        // element that triggered the event (innermost)\n      event.currentTarget // element the listener is attached to\n      event.timeStamp     // ms since page load (DOMHighResTimeStamp)\n      event.isTrusted     // true if from user, false if from dispatchEvent()\n      event.defaultPrevented  // true if preventDefault() was called\n      event.cancelable    // true if preventDefault() has any effect\n      event.bubbles       // true if event bubbles up the DOM\n  });\n\nMouse event properties (MouseEvent):\n  el.addEventListener("click", (e) => {\n      e.button     // 0=left, 1=middle, 2=right, 3=back, 4=forward\n      e.buttons    // bitmask - 1=left, 2=right, 4=middle (for mousemove)\n      e.clientX, e.clientY   // position relative to viewport\n      e.pageX, e.pageY       // position relative to document (includes scroll)\n      e.screenX, e.screenY   // position relative to physical screen\n      e.offsetX, e.offsetY   // position relative to target element\n      e.movementX, e.movementY  // delta since last mousemove event\n      e.ctrlKey, e.altKey, e.shiftKey, e.metaKey  // modifier keys\n      e.relatedTarget  // for mouseenter/leave: element being left/entered\n  });\n\nKeyboard event properties (KeyboardEvent):\n  document.addEventListener("keydown", (e) => {\n      e.key      // "a", "A", "Enter", "ArrowUp", "Escape", "F12"...\n      e.code     // "KeyA", "Enter", "ArrowUp" - physical key, layout-independent\n      e.keyCode  // DEPRECATED - do not use\n      e.charCode // DEPRECATED - do not use\n      e.repeat   // true if key is held down (autorepeating)\n      e.ctrlKey, e.altKey, e.shiftKey, e.metaKey\n      e.getModifierState("CapsLock")  // check individual modifier state\n  });\n  // key vs code: "a" pressed on AZERTY gives key:"q" code:"KeyA"\n  // Use code when layout-independence matters (game controls)\n  // Use key for text input and accessible shortcuts\n\nInput/form event properties:\n  input.addEventListener("input",  (e) => e.target.value);  // current value\n  input.addEventListener("change", (e) => e.target.value);  // value on blur\n  input.addEventListener("keydown",(e) => e.key === "Enter" && submit());',
    bullets: [
      '🎯 target: innermost element clicked; currentTarget: where listener is attached - they differ in delegation',
      '🖱️  MouseEvent: clientX/Y (viewport), pageX/Y (document), offsetX/Y (element) - know which you need',
      '⌨️  KeyboardEvent: key (logical value) vs code (physical key) - use key for text, code for game controls',
      '🔒 isTrusted: true for real user events; false for programmatic dispatchEvent() - use for security checks',
    ],
    tip: 'The key vs code distinction matters most when building keyboard shortcuts or game controls. e.key gives you what the character represents: "a" or "A" depending on Shift, and varies by keyboard layout (QWERTY vs AZERTY vs Dvorak). e.code gives you the physical key position: "KeyA" regardless of layout or Shift state. For text input, use key. For game controls where you want "WASD" movement regardless of keyboard layout (a French AZERTY user expects Z to move forward in WASD-mapped games), use code - "KeyW", "KeyA", "KeyS", "KeyD" always correspond to the same physical positions.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'event.__________ is the element the listener is currently attached to, while event.target is the innermost element where the event actually originated. They differ whenever event delegation or bubbling is involved.',
    codeParts: ['document.querySelector("#menu").addEventListener("click", (e) => {\n    // e.target      = the <a> or <button> that was ACTUALLY clicked\n    // e.currentTarget = the #menu div where we attached the listener\n\n    console.log("Target:", e.target.tagName);         // e.g. "BUTTON"\n    console.log("Current:", e.', '.tagName);  // always "DIV" (#menu)\n\n    // This is why delegation works:\n    // The listener lives on #menu but handles clicks on any child.\n    // Inside the handler, use e.target to know WHAT was clicked,\n    // use e.currentTarget to know WHERE the listener lives.\n\n    const btn = e.target.closest("[data-action]");\n    if (btn) handleAction(btn.dataset.action);\n});'],
    answer: 'currentTarget',
    tiles: ['currentTarget', 'target', 'parentTarget', 'delegateTarget'],
  },
  {
    type: 'theory',
    title: 'Event Propagation - Capture, Target, Bubble 🫧',
    text: 'When an event fires, it travels through the DOM in three distinct phases. Mastering propagation is essential for advanced event handling.\n\nThe three phases:\n  HTML: <div id="outer"><div id="inner"><button id="btn">Click</button></div></div>\n\n  Clicking the button:\n  Phase 1 - CAPTURE (top → down):\n    document → html → body → #outer → #inner → #btn\n    (listeners registered with { capture: true } fire here)\n\n  Phase 2 - TARGET:\n    #btn itself - both capture and bubble listeners fire\n\n  Phase 3 - BUBBLE (bottom → up):\n    #btn → #inner → #outer → body → html → document → window\n    (default listeners fire here, top → up order)\n\nVisualized with listeners:\n  outer.addEventListener("click", () => console.log("outer bubble"));\n  inner.addEventListener("click", () => console.log("inner bubble"));\n  btn.addEventListener("click",   () => console.log("btn"));\n\n  outer.addEventListener("click", () => console.log("outer capture"), true);\n\n  // Clicking button outputs:\n  // 1. "outer capture"  ← capture phase, top down\n  // 2. "btn"            ← target phase\n  // 3. "inner bubble"   ← bubble phase, bottom up\n  // 4. "outer bubble"   ← bubble phase, continues up\n\nControlling propagation:\n  e.stopPropagation();\n  // Prevents the event from traveling further.\n  // Capture: stops going down. Bubble: stops going up.\n  // Other listeners on the SAME element still fire.\n\n  e.stopImmediatePropagation();\n  // Also prevents OTHER listeners on the same element from firing.\n  // Use when you need complete control.\n\n  e.preventDefault();\n  // Stops the browser\'s DEFAULT action (not propagation!)\n  // Click on <a>: prevents navigation\n  // Form submit: prevents page reload\n  // keydown "Enter" in textarea: prevents newline\n  // dragover: must call this to allow drop\n\nEvents that do NOT bubble:\n  // These do NOT bubble - you must attach directly to the element:\n  focus, blur             // use focusin/focusout instead (they bubble)\n  mouseenter, mouseleave  // use mouseover/mouseout instead (they bubble)\n  load, unload, error     // attach to window directly\n  scroll (for elements)   // scroll on window DOES bubble',
    bullets: [
      '⬇️  Capture phase: document → target - listeners with { capture: true } or third arg true',
      '⬆️  Bubble phase: target → document - default; most listeners live here',
      '🛑 stopPropagation(): stop travel; stopImmediatePropagation(): stop travel + other same-element listeners',
      '🚫 Non-bubblers: focus/blur (use focusin/focusout), mouseenter/leave (use mouseover/mouseout)',
    ],
    tip: 'stopPropagation() is frequently overused and causes subtle bugs. When you call stopPropagation() on a click inside a modal, you prevent the document-level "click outside to close" listener from firing - which is often what you want. But if you sprinkle stopPropagation() throughout your codebase, you make event delegation impossible and debugging very difficult. A better pattern for "click outside to close": instead of stopPropagation(), check if the click was inside the modal using modal.contains(e.target) and ignore the event if so. This doesn\'t break propagation for other listeners.',
  },
  {
    type: 'theory',
    title: 'Event Delegation - The Power Pattern 🎣',
    text: 'Event delegation attaches a single listener to a parent and handles events from multiple children. It\'s more efficient and works for dynamically added elements.\n\nThe problem without delegation:\n  // If you have 1000 list items:\n  document.querySelectorAll(".todo-item").forEach(item => {\n      item.addEventListener("click", handleItem);  // 1000 listeners!\n  });\n  // Adding new items requires re-attaching listeners\n  // Memory: 1000 listener objects\n  // Dynamic: new items added later have NO listener\n\nDelegation - one listener, all items:\n  const list = document.querySelector("#todo-list");\n  list.addEventListener("click", (e) => {\n      const item = e.target.closest(".todo-item");\n      if (!item) return;  // clicked something outside an item\n      handleItem(item);\n  });\n  // Works for ALL items - past, present, AND FUTURE\n\nWhy closest() is essential in delegation:\n  // HTML: <li class="todo-item"><button>✓</button><span>Task</span></li>\n  // Clicking the <button> makes e.target = <button>, not <li>!\n  e.target.closest(".todo-item")  // walks up: button → li ✓\n  // Without closest(): clicking the inner button would give null or wrong element\n\nMulti-action delegation with data attributes:\n  // HTML:\n  // <li class="todo-item" data-id="42">\n  //   <button data-action="complete">✓</button>\n  //   <button data-action="delete">✗</button>\n  //   <span data-action="edit">Buy milk</span>\n  // </li>\n\n  list.addEventListener("click", (e) => {\n      const action = e.target.closest("[data-action]")?.dataset.action;\n      const item   = e.target.closest(".todo-item");\n      if (!action || !item) return;\n\n      const id = item.dataset.id;\n      switch (action) {\n          case "complete": markComplete(id); break;\n          case "delete":   deleteItem(id);   break;\n          case "edit":     openEditor(id);   break;\n      }\n  });\n\nDocument-level delegation (global action bus):\n  document.addEventListener("click", (e) => {\n      // One listener handles ALL interactive elements on the entire page:\n      const trigger = e.target.closest("[data-action]");\n      if (!trigger) return;\n      ACTIONS[trigger.dataset.action]?.(e, trigger);\n  });\n  // Add data-action="open-modal" to any element anywhere and it just works',
    bullets: [
      '🎣 Delegation: one parent listener handles ALL children - current and dynamically added',
      '🔍 closest(selector): find the real interactive ancestor - handles clicks on inner icons/spans',
      '📦 data-action pattern: drive all interactions with data attributes - zero per-element listeners',
      '⚡ Performance: fewer listener objects, no re-attachment for dynamic content, easier cleanup',
    ],
    tip: 'The data-action delegation pattern scales to entire applications. React and Vue use synthetic event delegation internally - they attach ONE listener at the root and route all events through their virtual DOM diffing. You can replicate this pattern vanilla: attach ONE click listener to document.body, check e.target.closest("[data-action]"), look up the action in an object/Map. Every button, link, and interactive element just needs data-action="something" in the HTML - the JS is completely decoupled. New features require zero new event listener code. This is how large jQuery codebases stayed maintainable before frameworks.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'e.target.__________(selector) is the correct method to use inside a delegated event handler - it walks UP the DOM from the clicked element to find the nearest ancestor matching the selector, handling cases where the click landed on an inner child element.',
    codeParts: ['// HTML structure:\n// <ul id="list">\n//   <li class="card" data-id="1">\n//     <img src="icon.png" />\n//     <strong>Task One</strong>\n//   </li>\n// </ul>\n\ndocument.querySelector("#list").addEventListener("click", (e) => {\n    // User might click the <img> or <strong> INSIDE the <li>.\n    // e.target would be <img> or <strong> - NOT the <li> we care about.\n    // closest() walks up: img → li ✓  (or strong → li ✓)\n\n    const card = e.target.', "('.card');\n    if (!card) return;\n\n    const id = card.dataset.id;\n    console.log('Clicked card ID:', id);  // works regardless of which child was clicked\n});"],
    answer: 'closest',
    tiles: ['closest', 'querySelector', 'parentElement', 'matches'],
  },
  {
    type: 'theory',
    title: 'Mouse Events - Click, Move, Enter, Leave 🖱️',
    text: 'Mouse events are the most common interaction events. Understanding each type and its properties enables rich pointer-based UIs.\n\nClick events:\n  el.addEventListener("click",     handler);  // left click (after mousedown + mouseup)\n  el.addEventListener("dblclick",  handler);  // double click\n  el.addEventListener("contextmenu", e => {   // right click\n      e.preventDefault();  // prevent browser context menu\n      showCustomMenu(e.clientX, e.clientY);\n  });\n  el.addEventListener("auxclick",  handler);  // middle/extra button click\n\nMousedown/mouseup - for drag, hold, precision:\n  el.addEventListener("mousedown", e => {\n      if (e.button === 0) startDrag();   // left button\n      if (e.button === 1) openInTab();   // middle button\n      if (e.button === 2) openMenu();    // right button\n  });\n  document.addEventListener("mouseup", endDrag);  // always on document!\n\nMousemove - dragging and hover effects:\n  el.addEventListener("mousemove", (e) => {\n      // e.clientX, e.clientY - position in viewport\n      // e.movementX, e.movementY - delta since last event\n      updateCursor(e.clientX, e.clientY);\n  });\n  // Throttle for performance:\n  let rafId;\n  el.addEventListener("mousemove", (e) => {\n      cancelAnimationFrame(rafId);\n      rafId = requestAnimationFrame(() => update(e.clientX, e.clientY));\n  });\n\nmouseenter vs mouseover (critical difference!):\n  // mouseenter - does NOT bubble, fires only when entering THIS element\n  el.addEventListener("mouseenter", () => el.classList.add("hover"));\n  el.addEventListener("mouseleave", () => el.classList.remove("hover"));\n\n  // mouseover - DOES bubble, fires when entering element OR any descendant\n  el.addEventListener("mouseover",  handler);  // fires constantly when moving over children!\n  el.addEventListener("mouseout",   handler);\n\nBuilding a drag implementation:\n  let isDragging = false, startX, startY, startLeft, startTop;\n\n  el.addEventListener("mousedown", (e) => {\n      isDragging = true;\n      startX = e.clientX; startY = e.clientY;\n      startLeft = el.offsetLeft; startTop = el.offsetTop;\n      document.addEventListener("mousemove", onDrag);\n      document.addEventListener("mouseup", stopDrag, { once: true });\n  });\n  function onDrag(e) {\n      if (!isDragging) return;\n      el.style.left = startLeft + (e.clientX - startX) + "px";\n      el.style.top  = startTop  + (e.clientY - startY) + "px";\n  }\n  function stopDrag() { isDragging = false; document.removeEventListener("mousemove", onDrag); }',
    bullets: [
      '🖱️  click: after full mousedown+mouseup; dblclick: two clicks; contextmenu: right-click',
      '↔️  mouseenter/leave: no bubbling, just the element itself; mouseover/out: bubbles, fires on children too',
      '✋ Drag: mousedown on element, mousemove/mouseup on DOCUMENT - prevents "losing" the drag on fast moves',
      '🎯 e.button: 0=left, 1=middle, 2=right - check on mousedown, not click (click only fires for left)',
    ],
    tip: 'The mouseenter vs mouseover difference is a classic trap. If you have a <div> with children and attach mouseover, the event fires every time the mouse moves between children - causing rapid-fire "enter/leave" effects. mouseenter fires ONLY when the mouse enters the outer div, not when moving between its children. Use mouseenter/mouseleave for hover effects on a single element. Use mouseover/mouseout when you actually need to know which child element is being hovered (like syntax highlighting in a code editor). The CSS :hover pseudo-class handles most hover styling without events at all.',
  },
  {
    type: 'theory',
    title: 'Keyboard Events - keydown, keyup, and Input Handling ⌨️',
    text: 'Keyboard events power accessibility, shortcuts, game controls, and form behavior. Understanding the full model is essential.\n\nThe three keyboard events:\n  document.addEventListener("keydown", handler);  // fires on key press (repeats if held)\n  document.addEventListener("keyup",   handler);  // fires on key release (no repeat)\n  document.addEventListener("keypress", handler); // DEPRECATED - do not use\n\nReading keys with e.key (preferred):\n  document.addEventListener("keydown", (e) => {\n      switch (e.key) {\n          case "Enter":     submit(); break;\n          case "Escape":    cancel(); break;\n          case "ArrowUp":   moveUp(); break;\n          case "ArrowDown": moveDown(); break;\n          case "Tab":       handleTab(e); break;\n          case "Backspace": handleDelete(); break;\n          case " ":         playPause(); break;  // space bar\n      }\n      // Single characters: "a"-"z", "A"-"Z", "0"-"9"\n      // Named keys: "Enter", "Tab", "Escape", "Backspace", "Delete",\n      //   "Home", "End", "PageUp", "PageDown", "F1"-"F12",\n      //   "ArrowUp/Down/Left/Right", "Shift", "Control", "Alt", "Meta"\n  });\n\nKey combinations (shortcuts):\n  document.addEventListener("keydown", (e) => {\n      // Ctrl+S:\n      if (e.ctrlKey && e.key === "s") { e.preventDefault(); save(); }\n      // Ctrl+Shift+K:\n      if (e.ctrlKey && e.shiftKey && e.key === "K") deleteAll();\n      // Cmd+Z (Mac) or Ctrl+Z (Windows):\n      if ((e.metaKey || e.ctrlKey) && e.key === "z") undo();\n  });\n\nHandling text input correctly:\n  // For reading what the user typed, use the "input" event - NOT keydown:\n  input.addEventListener("input", (e) => {\n      console.log(e.target.value);  // full current value after each change\n  });\n  // keydown doesn\'t give you the updated value yet:\n  input.addEventListener("keydown", (e) => {\n      console.log(e.target.value);  // value BEFORE this keystroke is applied!\n  });\n\nPreventing default keyboard behavior:\n  textarea.addEventListener("keydown", (e) => {\n      if (e.key === "Tab") {\n          e.preventDefault();  // stop Tab from moving focus\n          insertAtCursor(textarea, "    ");  // insert 4 spaces instead\n      }\n  });\n  // Always prevent default for Tab in code editors!\n\nKey repeat detection:\n  document.addEventListener("keydown", (e) => {\n      if (e.repeat) return;  // skip auto-repeated keydown events\n      // Only runs once per key press (not while key is held)\n  });',
    bullets: [
      '⌨️  keydown: fires on press (repeats); keyup: fires on release; keypress: deprecated - avoid',
      '🔑 e.key: logical value ("Enter", "a", "ArrowUp"); e.code: physical position ("KeyA") - use key for text',
      '⌨️  Shortcuts: check e.ctrlKey/metaKey && e.key - use metaKey||ctrlKey for cross-platform Cmd/Ctrl',
      '📝 Text input: use "input" event for updated value; keydown gives value BEFORE the keystroke',
    ],
    tip: 'Reading input values in keydown is a common mistake. When keydown fires, the input\'s value property hasn\'t been updated yet - you\'re reading what was there BEFORE the key press. If the user typed "hel" and presses "l", the keydown handler sees "hel", not "hell". The "input" event fires AFTER the DOM update, giving you "hell". For real-time search, character counting, or validation-as-you-type, always use the "input" event. Use keydown/keyup only when you care about WHICH key was pressed, not what the resulting text is.',
  },
  {
    type: 'theory',
    title: 'Focus Events - Managing Keyboard Focus ⭕',
    text: 'Focus events manage which element receives keyboard input. Proper focus management is critical for accessibility.\n\nFocus event types:\n  el.addEventListener("focus",    handler);  // element gained focus (does NOT bubble)\n  el.addEventListener("blur",     handler);  // element lost focus (does NOT bubble)\n  el.addEventListener("focusin",  handler);  // like focus but DOES bubble\n  el.addEventListener("focusout", handler);  // like blur but DOES bubble\n\n  // When to use each:\n  // focus/blur - attach directly to the input element\n  // focusin/focusout - attach to a parent to catch focus changes in children\n\nReading the focused element:\n  document.activeElement         // currently focused element\n  document.activeElement.id     // "email-input"\n  document.hasFocus()           // true if document has focus (tab is active)\n\nProgrammatic focus control:\n  el.focus();             // move keyboard focus to element\n  el.blur();              // remove focus from element\n  el.focus({ preventScroll: true }); // focus without scrolling element into view\n\n  // Only focusable elements can receive focus:\n  // Naturally: input, button, select, textarea, a[href]\n  // With tabindex: ANY element - tabindex="0" adds to tab order, tabindex="-1" focusable by JS only\n  el.tabIndex = 0;   // include in natural tab order\n  el.tabIndex = -1;  // exclude from tab order but allow focus() to work\n\nFocus trap for modals and dialogs:\n  function trapFocus(modal) {\n      const focusable = [...modal.querySelectorAll(\n          "a[href],button:not([disabled]),input:not([disabled])," +\n          "select,textarea,[tabindex]:not([tabindex=\'-1\'])"\n      )];\n      const first = focusable[0];\n      const last  = focusable[focusable.length - 1];\n\n      modal.addEventListener("keydown", (e) => {\n          if (e.key !== "Tab") return;\n          if (e.shiftKey) {\n              if (document.activeElement === first) {\n                  e.preventDefault();\n                  last.focus();  // wrap backward\n              }\n          } else {\n              if (document.activeElement === last) {\n                  e.preventDefault();\n                  first.focus();  // wrap forward\n              }\n          }\n      });\n\n      first.focus();  // move focus into modal on open\n  }\n\nRestoring focus after modal:\n  const trigger = document.activeElement;  // save before opening\n  openModal();\n  // On close:\n  trigger.focus();  // restore to where user was',
    bullets: [
      '⭕ focus/blur: don\'t bubble (attach to element); focusin/focusout: bubble (attach to parent)',
      '🎯 document.activeElement: currently focused element - essential for debugging focus issues',
      '♿ Focus trap: keep Tab cycling inside modal - critical for screen reader and keyboard users',
      '🔙 Restore focus: save trigger before opening modal, return focus on close - good UX and accessibility',
    ],
    tip: 'Focus management is the difference between an accessible and an inaccessible interactive component. When you open a modal, keyboard focus must move INTO the modal (first.focus()), be trapped inside (so Tab doesn\'t escape), and return to the trigger element when the modal closes. Without this, keyboard-only users can\'t interact with the modal at all - their focus stays on the trigger behind the overlay, and they\'re effectively locked out of the UI. The same principle applies to dropdown menus, tooltips, slide-out panels, and any UI pattern that temporarily "captures" the user\'s context.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'The "__________ " event fires on every keystroke and gives you the UPDATED value immediately after the change - unlike keydown, which fires before the DOM reflects the new character.',
    codeParts: ['const searchBox = document.querySelector("#search");\nconst resultsList = document.querySelector("#results");\n\n// WRONG: keydown fires BEFORE the value updates\nsearchBox.addEventListener("keydown", (e) => {\n    fetchResults(e.target.value); // still shows old value!\n});\n\n// CORRECT: fires AFTER value updates - gets the current full text\nsearchBox.addEventListener("', '", (e) => {\n    fetchResults(e.target.value); // "he" → "hel" → "hell" → "hello"\n});\n\n// Also works for paste, autocomplete, and programmatic changes:\n// All of these fire the "input" event:\n// - typing a character\n// - deleting a character (Backspace/Delete)\n// - pasting text (Ctrl+V)\n// - browser autocomplete filling the field\n// - programmatic: input.value = "text" does NOT fire "input"'],
    answer: 'input',
    tiles: ['input', 'keydown', 'change', 'keypress'],
  },
  {
    type: 'theory',
    title: 'Form Events - Submit, Change, Input, Reset 📝',
    text: 'Form events give full control over user input lifecycle from first keystroke to final submission.\n\nThe submit event:\n  const form = document.querySelector("#signup-form");\n  form.addEventListener("submit", (e) => {\n      e.preventDefault();  // ALWAYS call this for AJAX forms!\n      // Without this: browser navigates to form action URL\n\n      const data = new FormData(e.target);\n      const payload = Object.fromEntries(data);\n      // { username: "alice", email: "alice@example.com", ... }\n\n      if (!validate(payload)) return;\n      submitToAPI(payload);\n  });\n  // Submit fires when: Enter pressed in input, submit button clicked\n\nInput vs Change - the critical difference:\n  // "input" - fires on EVERY change, synchronously, as user types:\n  input.addEventListener("input", (e) => {\n      livePreview.textContent = e.target.value;  // updates in real time\n      charCount.textContent = `${e.target.value.length}/280`;\n  });\n\n  // "change" - fires when the element LOSES FOCUS after a value change:\n  input.addEventListener("change", (e) => {\n      validateEmail(e.target.value);  // validate after user finishes\n  });\n  // For <select> and <input type="checkbox">: change fires immediately on selection\n  // For <input type="text">: change fires on blur (not per keystroke)\n\nSpecific input type events:\n  // Checkboxes and radio buttons:\n  checkbox.addEventListener("change", (e) => {\n      console.log(e.target.checked);  // true/false\n  });\n\n  // Select:\n  select.addEventListener("change", (e) => {\n      console.log(e.target.value);  // selected option value\n  });\n\n  // Range input (slider):\n  slider.addEventListener("input", (e) => {\n      volumeDisplay.textContent = e.target.value;  // live as dragged\n  });\n  slider.addEventListener("change", (e) => {\n      saveVolumeSetting(e.target.value);  // save on release\n  });\n\nValidation events:\n  input.addEventListener("invalid", (e) => {\n      e.preventDefault();  // stop browser default validation popup\n      showError(e.target.validationMessage);\n  });\n  form.addEventListener("submit", (e) => {\n      if (!form.checkValidity()) {\n          e.preventDefault();\n          form.reportValidity();  // trigger validation display\n      }\n  });\n\nReset event:\n  form.addEventListener("reset", (e) => {\n      console.log("Form reset");\n      // Good place to clear any custom validation messages\n  });',
    bullets: [
      '📨 submit: always e.preventDefault() for AJAX - fires on Enter in input OR submit button click',
      '📡 "input": fires per-keystroke - live preview, character count; "change": fires on blur - post-edit validation',
      '✅ change on checkbox/select: fires immediately on selection, not on blur',
      '🚫 "invalid" event: fires when built-in validation fails - intercept to show custom error UI',
    ],
    tip: 'A robust form pattern combines both events: use "input" for real-time feedback (character count, live preview, "password strength meter") and "change" or "blur" for validation (don\'t yell at users about invalid email while they\'re still typing). The UX rule: validate on blur (change), not on input - validating on every keystroke annoys users who haven\'t finished. But show live count/progress on input. On submit, run full validation and prevent submission if invalid. This three-layer approach (live feedback + blur validation + submit guard) is the industry standard for form UX.',
  },
  {
    type: 'theory',
    title: 'Touch and Pointer Events - Mobile Interaction 📱',
    text: 'Touch and Pointer events handle mobile/tablet interactions. Pointer Events unify mouse, touch, and stylus into one API.\n\nTouch Events (older API, mobile-specific):\n  el.addEventListener("touchstart", (e) => {\n      e.touches          // all current fingers on screen\n      e.targetTouches    // fingers on THIS element\n      e.changedTouches   // fingers that changed in this event\n\n      const touch = e.touches[0];\n      touch.clientX, touch.clientY  // position\n      touch.identifier              // unique ID per finger\n\n      e.preventDefault();  // prevents mouse events from also firing\n  }, { passive: false });\n  // touchstart, touchmove, touchend, touchcancel\n\nPointer Events (modern unified API):\n  el.addEventListener("pointerdown",  handler);  // mouse down, touch start, stylus down\n  el.addEventListener("pointermove",  handler);  // move (all pointer types)\n  el.addEventListener("pointerup",    handler);  // mouse up, touch end, stylus up\n  el.addEventListener("pointercancel",handler);  // interrupted (e.g., scroll started)\n  el.addEventListener("pointerenter", handler);  // pointer enters element\n  el.addEventListener("pointerleave", handler);  // pointer leaves element\n\n  // Pointer event properties:\n  e.pointerId      // unique ID per pointer\n  e.pointerType    // "mouse", "touch", "pen"\n  e.isPrimary      // true for the first/primary pointer\n  e.pressure       // 0-1 (stylus pressure)\n  e.width, e.height // contact size (touch point area)\n\nPointer capture - keep events flowing to element:\n  el.addEventListener("pointerdown", (e) => {\n      el.setPointerCapture(e.pointerId);\n      // Now ALL pointer events go to el even if pointer moves outside\n      // This is how native drag implementations work\n  });\n  el.addEventListener("pointerup", (e) => {\n      el.releasePointerCapture(e.pointerId);\n  });\n\nPrefer Pointer Events for new code:\n  // Instead of maintaining both mouse AND touch handlers,\n  // one set of pointer handlers works for all input types:\n  el.addEventListener("pointerdown", startInteraction);\n  el.addEventListener("pointermove", continueInteraction);\n  el.addEventListener("pointerup",   endInteraction);\n\nTap vs click delay:\n  // Old browsers had 300ms click delay on touch to detect double-tap.\n  // Modern fix in CSS: touch-action: manipulation (no double-tap zoom)\n  // Or use pointerup + timing check instead of click for instant response.',
    bullets: [
      '👆 Touch Events: touchstart/move/end - e.touches for all fingers, e.changedTouches for changed',
      '🖊️  Pointer Events: unified mouse+touch+stylus - pointerdown/move/up replace both mouse and touch',
      '🎯 setPointerCapture: keeps all pointer events on element even when pointer moves outside - essential for drag',
      '⚡ { passive: false }: required to call preventDefault() on touch/pointer events (opt out of passive default)',
    ],
    tip: 'Pointer Events are the modern, correct API for input handling - they work for mouse, touch screens, and stylus pens with the same code. Use pointerdown/pointermove/pointerup instead of writing separate mousedown+touchstart handlers. The key feature is setPointerCapture(e.pointerId) - once called, ALL pointer events go to your element even if the user moves the pointer outside. This is how drag handles, sliders, and paint apps work. Without capture, moving the mouse quickly outside a slider during drag causes the slider to lose mouse events and get stuck.',
  },
  {
    type: 'theory',
    title: 'Drag and Drop - The Native API 🗂️',
    text: 'The HTML5 Drag and Drop API enables file drops and draggable UI elements using a declarative + event-based model.\n\nMaking elements draggable:\n  // HTML: <div draggable="true" id="card-1">Drag me</div>\n  // Or in JS:\n  el.draggable = true;\n\nDrag source events (on the dragged element):\n  draggable.addEventListener("dragstart", (e) => {\n      e.dataTransfer.setData("text/plain", el.id);  // set drag data\n      e.dataTransfer.setData("application/json", JSON.stringify(data));\n      e.dataTransfer.effectAllowed = "move";  // "copy", "link", "move", "all"\n      el.classList.add("dragging");\n  });\n  draggable.addEventListener("drag",    handler);  // fires continuously while dragging\n  draggable.addEventListener("dragend", (e) => {\n      el.classList.remove("dragging");\n      // e.dataTransfer.dropEffect: "copy","move","link","none"\n  });\n\nDrop target events (on the drop zone):\n  dropZone.addEventListener("dragover", (e) => {\n      e.preventDefault();  // MUST call this to allow drop!\n      e.dataTransfer.dropEffect = "move";\n      dropZone.classList.add("drag-over");\n  });\n  dropZone.addEventListener("dragenter", (e) => {\n      e.preventDefault();\n  });\n  dropZone.addEventListener("dragleave", () => {\n      dropZone.classList.remove("drag-over");\n  });\n  dropZone.addEventListener("drop", (e) => {\n      e.preventDefault();  // prevent browser from opening dropped files\n      dropZone.classList.remove("drag-over");\n\n      const id   = e.dataTransfer.getData("text/plain");\n      const data = JSON.parse(e.dataTransfer.getData("application/json"));\n      handleDrop(id, data);\n  });\n\nFile drag-and-drop:\n  dropZone.addEventListener("drop", (e) => {\n      e.preventDefault();\n      const files = [...e.dataTransfer.files];  // FileList → array\n      files.forEach(file => {\n          console.log(file.name, file.size, file.type);\n          const reader = new FileReader();\n          reader.readAsText(file);\n          reader.onload = () => console.log(reader.result);\n      });\n  });\n\nDataTransfer types:\n  e.dataTransfer.types          // ["text/plain","application/json"]\n  e.dataTransfer.items          // DataTransferItemList\n  e.dataTransfer.files          // FileList (for file drops)',
    bullets: [
      '📦 dragstart: set data with setData(mimeType, value); drop: read with getData(mimeType)',
      '🚨 dragover must call e.preventDefault() - this is what ENABLES dropping; without it, drop won\'t fire',
      '📁 File drop: e.dataTransfer.files - iterate, create FileReader, read contents',
      '🎨 dragenter/dragleave: toggle visual feedback (highlight drop zone when dragging over it)',
    ],
    tip: 'The most common Drag and Drop mistake: forgetting e.preventDefault() on the dragover handler. Without it, the browser handles the drop itself (usually opening the file URL) and your drop event never fires. Always add dragover with e.preventDefault(). The second common mistake: trying to read dataTransfer data in dragover - you can only read it in the drop handler for security reasons. In dragover you can only check e.dataTransfer.types to see what kind of data is being dragged, not the actual data values.',
  },
  {
    type: 'theory',
    title: 'Scroll Events - Scroll Position and Lazy Loading 📜',
    text: 'Scroll events enable sticky headers, infinite scroll, scroll-based animations, and "back to top" buttons.\n\nListening to scroll:\n  window.addEventListener("scroll", handler);     // window scroll\n  el.addEventListener("scroll", handler);          // element scroll\n  // Both fire continuously - throttle or debounce!\n\nReading scroll position:\n  window.scrollY         // vertical scroll offset of window\n  window.scrollX         // horizontal scroll offset\n  el.scrollTop           // vertical scroll of a specific element\n  el.scrollLeft          // horizontal scroll\n  el.scrollHeight        // total scrollable height (content height)\n  el.clientHeight        // visible height of element\n  // Detect bottom of element:\n  el.scrollTop + el.clientHeight >= el.scrollHeight  // at bottom?\n\nProgrammatic scrolling:\n  window.scrollTo({ top: 0, behavior: "smooth" });        // back to top\n  window.scrollTo({ top: 500, left: 0 });                  // to position\n  window.scrollBy({ top: 100, behavior: "smooth" });       // scroll by delta\n  el.scrollIntoView({ behavior: "smooth", block: "center" });  // element into view\n  el.scrollIntoView({ block: "nearest" });  // minimal scrolling needed\n\nScroll performance - always throttle:\n  // Throttle with rAF:\n  let ticking = false;\n  window.addEventListener("scroll", () => {\n      if (!ticking) {\n          requestAnimationFrame(() => {\n              handleScroll(window.scrollY);\n              ticking = false;\n          });\n          ticking = true;\n      }\n  }, { passive: true });\n\nCommon scroll patterns:\n  // Sticky header on scroll:\n  window.addEventListener("scroll", () => {\n      header.classList.toggle("sticky", window.scrollY > 80);\n  }, { passive: true });\n\n  // Back to top button:\n  window.addEventListener("scroll", () => {\n      backToTop.style.display = window.scrollY > 300 ? "flex" : "none";\n  }, { passive: true });\n\n  // Infinite scroll (prefer IntersectionObserver for this!):\n  window.addEventListener("scroll", () => {\n      const nearBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 200;\n      if (nearBottom && !isLoading) loadMore();\n  }, { passive: true });\n\nscrollend event (modern):\n  window.addEventListener("scrollend", () => {\n      // Fires ONCE when scrolling stops - no debounce needed!\n      saveScrollPosition(window.scrollY);\n  });',
    bullets: [
      '📜 scrollY/scrollTop: current scroll position; scrollHeight - clientHeight: max scrollable distance',
      '⚡ Always { passive: true } on scroll: tells browser "no preventDefault" → smoother scrolling',
      '🎬 rAF throttle: wrap scroll handler in requestAnimationFrame to sync with paint cycle',
      '🔚 scrollend event: fires once when scrolling stops - replaces debounce pattern for post-scroll work',
    ],
    tip: 'For scroll-based lazy loading, IntersectionObserver is almost always better than scroll events. A scroll listener with distance checks runs on every frame while scrolling - often dozens of calls per second. IntersectionObserver fires only when the observed element actually enters/exits the viewport - it\'s efficient, off-thread, and requires no math. Use scroll events for scroll position-dependent UI (sticky header, parallax effects, progress bar). Use IntersectionObserver for "did this element become visible?" questions (lazy images, infinite scroll, animate-on-scroll).',
  },
  {
    type: 'theory',
    title: 'Custom Events - Building Component Communication 📡',
    text: 'Custom events let components communicate without tight coupling - the DOM as a message bus.\n\nCreating and dispatching custom events:\n  // Basic custom event:\n  el.dispatchEvent(new CustomEvent("my-event"));\n\n  // With payload and bubbling:\n  el.dispatchEvent(new CustomEvent("cart:item-added", {\n      detail: { productId: 42, name: "Widget", price: 9.99 },\n      bubbles: true,    // can be caught by parent listeners\n      cancelable: true, // listener can call e.preventDefault()\n      composed: true,   // crosses shadow DOM boundaries (Web Components)\n  }));\n\nListening for custom events:\n  document.addEventListener("cart:item-added", (e) => {\n      const { productId, name, price } = e.detail;\n      updateCartUI(productId, name, price);\n      showToast(`${name} added to cart!`);\n  });\n\n  // Scoped to an element (if bubbles:true):\n  shoppingCart.addEventListener("cart:item-added", handler);\n\nChecking cancellation:\n  const event = new CustomEvent("form:submit-attempt", {\n      detail: { data },\n      cancelable: true,\n      bubbles: true,\n  });\n  const allowed = el.dispatchEvent(event);  // returns false if prevented\n  if (allowed) proceedWithSubmit(data);\n\n  // A listener can cancel:\n  document.addEventListener("form:submit-attempt", (e) => {\n      if (!isValid(e.detail.data)) e.preventDefault();\n  });\n\nEvent Bus pattern without the DOM:\n  class EventBus {\n      #listeners = new Map();\n      on(event, fn) {\n          if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());\n          this.#listeners.get(event).add(fn);\n          return () => this.off(event, fn);  // returns unsubscribe function\n      }\n      off(event, fn)  { this.#listeners.get(event)?.delete(fn); }\n      emit(event, data) { this.#listeners.get(event)?.forEach(fn => fn(data)); }\n      once(event, fn) {\n          const wrapper = (data) => { fn(data); this.off(event, wrapper); };\n          return this.on(event, wrapper);\n      }\n  }\n\n  const bus = new EventBus();\n  const unsub = bus.on("user:login", ({ userId }) => loadProfile(userId));\n  bus.emit("user:login", { userId: 42 });\n  unsub();  // clean up',
    bullets: [
      '📡 CustomEvent: new CustomEvent("name", { detail: payload, bubbles: true, cancelable: true })',
      '🔗 detail: arbitrary data payload - objects, arrays, anything JSON-serializable',
      '✅ dispatchEvent() returns false if any listener called preventDefault() - use for validation gates',
      '🚌 EventBus: Map-based pub/sub for non-DOM communication - same on/off/emit pattern',
    ],
    tip: 'Naming custom events with a namespace convention like "component:action" (e.g., "cart:updated", "modal:closed", "form:validated") prevents collisions and makes debugging easier. When you see "cart:updated" in DevTools event listeners, you immediately know what module owns it. Custom events with bubbles:true are particularly powerful for component libraries: a deeply nested child can dispatch an event that a top-level listener catches, without any explicit parent-child reference. This is how Web Components communicate with the host page.',
  },
  {
    type: 'fillblank',
    title: 'Your Turn! ✏️',
    instruction: 'When creating a custom event, the __________ property in the options object carries the event\'s data payload - any value you want to pass to listeners. Access it in handlers as e.detail.',
    codeParts: ['// Dispatching a custom event with data:\nconst productCard = document.querySelector(".product-card");\n\nproductCard.addEventListener("click", () => {\n    productCard.dispatchEvent(new CustomEvent("product:selected", {\n        ', ': { id: 101, name: "Wireless Headphones", price: 79.99 },\n        bubbles: true,      // let it propagate up to parent listeners\n        cancelable: false,  // no one can prevent this selection\n    }));\n});\n\n// Listening anywhere above in the DOM tree:\ndocument.querySelector("#cart").addEventListener("product:selected", (e) => {\n    const { id, name, price } = e.detail;  // access the payload via e.detail\n    addToCart({ id, name, price });\n    showToast(`${name} added! $${price}`);\n});'],
    answer: 'detail',
    tiles: ['detail', 'data', 'payload', 'info'],
  },
  {
    type: 'theory',
    title: 'Event Performance - Throttle, Debounce, and rAF 🚀',
    text: 'High-frequency events (scroll, resize, mousemove, input) need rate limiting to avoid blocking the main thread.\n\nThe problem - events fire too fast:\n  window.addEventListener("resize", expensiveLayout);  // fires 60+ times/sec!\n  window.addEventListener("mousemove", updateTooltip);  // same\n  input.addEventListener("input", fetchSearchResults);  // one API call per keystroke\n\nDebounce - wait until events STOP for N ms:\n  function debounce(fn, delay) {\n      let timer;\n      return function(...args) {\n          clearTimeout(timer);\n          timer = setTimeout(() => fn.apply(this, args), delay);\n      };\n  }\n  // Handler runs only after user STOPS typing for 300ms:\n  input.addEventListener("input", debounce(fetchSearchResults, 300));\n  window.addEventListener("resize", debounce(recalcLayout, 200));\n  // Use case: search boxes, resize recalculation, auto-save\n\nThrottle - run at most once every N ms:\n  function throttle(fn, limit) {\n      let lastTime = 0;\n      return function(...args) {\n          const now = Date.now();\n          if (now - lastTime >= limit) {\n              lastTime = now;\n              fn.apply(this, args);\n          }\n      };\n  }\n  // Handler runs at most once every 100ms:\n  window.addEventListener("scroll", throttle(updateScrollBar, 100));\n  el.addEventListener("mousemove", throttle(updateCursor, 50));\n  // Use case: scroll progress, mousemove tracking, game loops\n\nrequestAnimationFrame throttle (syncs with paint cycle):\n  let rafId = null;\n  window.addEventListener("scroll", () => {\n      if (rafId) return;\n      rafId = requestAnimationFrame(() => {\n          updateScrollUI(window.scrollY);\n          rafId = null;\n      });\n  }, { passive: true });\n  // Runs at most once per frame (~60fps) - ideal for visual updates\n\nWhen to use which:\n  Debounce: "do work only after user finishes doing X"\n    → search input, window resize, auto-save, form validation\n  Throttle: "do work at most N times per second during X"\n    → scroll progress, mousemove, game input, rate-limited APIs\n  rAF: "do visual update synced with browser paint cycle"\n    → any scroll/resize handler that writes to the DOM or CSS\n\nEvent listener memory leaks:\n  // Leak: new listener added every time, none removed:\n  function setup() {\n      document.addEventListener("click", handler);  // leaks if called multiple times!\n  }\n  // Fix: use { once: true }, or AbortController, or track and remove manually',
    bullets: [
      '⏱️  Debounce: wait N ms after LAST event - search boxes, validation, auto-save',
      '🔄 Throttle: run at most once per N ms - scroll position, mousemove, game input',
      '🎬 rAF throttle: syncs to 60fps paint cycle - use for any DOM/CSS writes in event handlers',
      '💧 Memory leak: listeners added without cleanup accumulate - use AbortController or { once }',
    ],
    tip: 'Debounce vs throttle is one of the most asked interview questions about events. The mental model: debounce is like an elevator - it waits for everyone to finish getting in before closing the door. Throttle is like a leaky bucket - water (events) pours in but only drips out at a fixed rate. Debounce: "do this after the user FINISHES" - search, resize. Throttle: "do this DURING the user action, but not too often" - scroll progress bar, live cursor. requestAnimationFrame is the correct throttle for anything visual - it automatically syncs to the display refresh rate.',
  },
  {
    type: 'theory',
    title: 'Real-World Patterns - Putting It All Together 🛠️',
    text: 'Complete patterns that combine multiple event concepts for common UI components.\n\nPattern 1 - Modal with full event handling:\n  function Modal({ trigger, content }) {\n      const overlay = document.createElement("div");\n      overlay.className = "modal-overlay";\n      overlay.innerHTML = content;  // trusted static HTML only!\n\n      const close = () => {\n          overlay.remove();\n          trigger.focus();           // restore focus\n          controller.abort();        // remove ALL listeners at once\n      };\n      const controller = new AbortController();\n      const signal = controller.signal;\n\n      trigger.addEventListener("click", () => {\n          document.body.appendChild(overlay);\n          trapFocus(overlay);\n      });\n\n      // Escape key to close:\n      document.addEventListener("keydown", (e) => {\n          if (e.key === "Escape") close();\n      }, { signal });\n\n      // Click outside to close:\n      overlay.addEventListener("click", (e) => {\n          if (e.target === overlay) close();  // click on backdrop\n      }, { signal });\n  }\n\nPattern 2 - Keyboard-navigable list:\n  list.addEventListener("keydown", (e) => {\n      const items = [...list.querySelectorAll("[role=option]")];\n      const current = items.indexOf(document.activeElement);\n      if (e.key === "ArrowDown") {\n          e.preventDefault();\n          items[(current + 1) % items.length].focus();\n      } else if (e.key === "ArrowUp") {\n          e.preventDefault();\n          items[(current - 1 + items.length) % items.length].focus();\n      } else if (e.key === "Enter" || e.key === " ") {\n          e.preventDefault();\n          document.activeElement.click();\n      }\n  });\n\nPattern 3 - Live search with debounce + AbortController:\n  let searchController;\n  const search = debounce(async (query) => {\n      searchController?.abort();  // cancel previous request\n      searchController = new AbortController();\n      try {\n          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`,\n              { signal: searchController.signal });\n          renderResults(await res.json());\n      } catch (e) {\n          if (e.name !== "AbortError") showError(e);\n      }\n  }, 300);\n  input.addEventListener("input", (e) => search(e.target.value));',
    bullets: [
      '🪟 Modal: AbortController removes ALL listeners on close; restore focus to trigger on close',
      '⌨️  Keyboard list: ArrowDown/Up to move focus; Enter/Space to select; modulo wrapping at ends',
      '🔍 Live search: debounce + AbortController cancels in-flight requests on new keystroke',
      '🎛️  Pattern: one controller per "mode" - abort when the mode ends, register fresh on next open',
    ],
    tip: 'The AbortController pattern for modal event cleanup is the cleanest solution to the "remove listeners when component is destroyed" problem. Instead of storing references to every handler function and calling removeEventListener for each one on close, you create one AbortController when the modal opens, pass its signal to every addEventListener, and call controller.abort() when it closes - all listeners vanish instantly. This pattern works for any "session" of listeners: a drag operation, an editing mode, a wizard step, or a connected component. One abort() line replaces N removeEventListener() calls.',
  },
  {
    type: 'complete',
    title: 'Lesson Complete! 🎉',
    text: 'Outstanding - you\'ve mastered Events and User Interaction at full depth!\n\n✅ Event system fundamentals - EventTarget base interface; event lifecycle (create → dispatch → listen); event type categories\n✅ addEventListener options - { once, passive, capture, signal }; passive:true for scroll performance; AbortController for multi-listener cleanup\n✅ Event object - type/target/currentTarget/timeStamp/isTrusted; preventDefault vs stopPropagation; bubbles/cancelable flags\n✅ Event propagation - capture phase (top→down, capture:true); target phase; bubble phase (bottom→up); stopPropagation vs stopImmediatePropagation\n✅ Event delegation - one parent listener handles all children (current + future); closest() to find real target; data-action dispatch pattern\n✅ Mouse events - click/dblclick/contextmenu/mousedown/mouseup; mouseenter vs mouseover (bubbling difference); e.button/clientX/movementX; drag via document mousemove\n✅ Keyboard events - keydown/keyup (keypress deprecated); e.key vs e.code (logical vs physical); key combinations with ctrlKey/metaKey; e.repeat; use "input" for text values\n✅ Focus events - focus/blur (no bubble) vs focusin/focusout (bubble); document.activeElement; tabIndex 0/-1; focus trap for modals; restore focus on close\n✅ Form events - submit + preventDefault; "input" (per-keystroke) vs "change" (on blur); checkbox/radio change; range input; "invalid" event for validation\n✅ Touch events - touches/targetTouches/changedTouches; identifier per finger; passive:false to allow preventDefault\n✅ Pointer events - unified mouse+touch+stylus; pointerdown/move/up/cancel; pointerType; setPointerCapture for drag; prefer over separate mouse+touch\n✅ Drag and Drop - draggable:true; dragstart setData / drop getData; dragover MUST preventDefault; file drop via e.dataTransfer.files\n✅ Scroll events - scrollY/scrollTop; scrollTo/scrollBy/scrollIntoView; passive:true; rAF throttle; scrollend event\n✅ Custom events - CustomEvent with detail payload + bubbles + cancelable; dispatchEvent returns false if prevented; EventBus class pattern\n✅ Performance - debounce (wait for silence), throttle (max rate), rAF (sync to paint); passive listeners; memory leak prevention\n✅ Real-world patterns - modal with AbortController cleanup + focus trap; keyboard-navigable list with ArrowKey navigation; live search with debounce + request cancellation',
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
              display: 'inline-block', minWidth: 110, padding: '1px 10px',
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

export default function JSEventsLessonPage() {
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
