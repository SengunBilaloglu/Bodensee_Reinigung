(() => {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");

    if (!toggle || !links) return;

    const setMenuState = (open) => {
        links.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");

        if (window.innerWidth <= 760) {
            links.setAttribute("aria-hidden", String(!open));
        } else {
            links.removeAttribute("aria-hidden");
        }
    };

    setMenuState(toggle.getAttribute("aria-expanded") === "true");

    toggle.addEventListener("click", () => {
        setMenuState(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setMenuState(false);
            toggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) setMenuState(false);
        else setMenuState(toggle.getAttribute("aria-expanded") === "true");
    });
})();
