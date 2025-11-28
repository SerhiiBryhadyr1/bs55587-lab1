const styles = [
    { name: "Biały styl", file: "/style-1.css" },
    { name: "Czarny styl", file: "/style-2.css" },
    { name: "Kolorowy styl", file: "/style-3.css" }  
  ];
  
  let currentStyle = styles[0].file;
  
  function applyStyle(file: string) {
    
    const old = document.querySelector("link[data-style]");
    if (old) old.remove();
  
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = file;
    link.setAttribute("data-style", "true");
    document.head.appendChild(link);
  }
  
  function createLinks() {
    const container = document.createElement("div");
  
    container.style.width = "100%";
container.style.display = "flex";
container.style.flexDirection = "column";
container.style.alignItems = "center";
container.style.padding = "40px 0";
container.style.gap = "15px";
container.style.background = "rgba(0,0,0,0.2)";
container.style.backdropFilter = "blur(6px)";
container.style.marginTop = "60px";

    styles.forEach(style => {
      const btn = document.createElement("button");
  
      btn.textContent = style.name;
      btn.style.width = "80%";
      btn.style.padding = "12px";
      btn.style.fontSize = "18px";
      btn.style.border = "1px solid white";
      btn.style.borderRadius = "6px";
      btn.style.background = "rgba(255,255,255,0.1)";
      btn.style.color = "white";
      btn.style.cursor = "pointer";
  
      btn.addEventListener("mouseover", () => {
        btn.style.background = "rgba(255,255,255,0.2)";
      });
  
      btn.addEventListener("mouseout", () => {
        btn.style.background = "rgba(255,255,255,0.1)";
      });
  
      btn.addEventListener("click", () => {
        applyStyle(style.file);
      });
  
      container.appendChild(btn);
    });
  
    document.body.appendChild(container);
  }
  
  createLinks();
  applyStyle(currentStyle);
  
  
