// mapa Google Satellite bez kontrolek
let map = L.map('map', { zoomControl: false }).setView([52.23, 21.01], 15);

L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
  maxZoom: 20
}).addTo(map);

// przycisk lokalizacji
document.getElementById("locBtn").onclick = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      map.setView([lat, lon], 16);
      L.marker([lat, lon]).addTo(map).bindPopup("Tu jesteś").openPopup();
    }, () => alert("Nie udało się pobrać lokalizacji."));
  } else {
    alert("Twoja przeglądarka nie obsługuje geolokalizacji.");
  }
};

// pobranie mapy i stworzenie puzzli
document.getElementById("getMapBtn").onclick = async () => {
  const mapElement = document.querySelector("#map");

  // ukrycie markerów i napisów
  document.querySelectorAll(".leaflet-marker-pane, .leaflet-popup-pane, .leaflet-control-container").forEach(e => e.style.display = "none");

  // zrzut mapy
  const mapCanvas = await html2canvas(mapElement, { useCORS: true });
  
  // przeskalowanie do kwadratu 400x400, żeby puzzle były pełne
  const squareCanvas = document.createElement("canvas");
  const ctx2 = squareCanvas.getContext("2d");
  squareCanvas.width = 400;
  squareCanvas.height = 400;
  ctx2.drawImage(mapCanvas, 0, 0, 400, 400);

  const img = new Image();
  img.src = squareCanvas.toDataURL("image/png");
  img.onload = () => makePuzzle(img);

  // przywrócenie elementów
  document.querySelectorAll(".leaflet-marker-pane, .leaflet-popup-pane, .leaflet-control-container").forEach(e => e.style.display = "");
};

// tworzenie puzzli
function makePuzzle(image) {
  const cols = 4, rows = 4;
  const pieceWidth = image.width / cols;
  const pieceHeight = image.height / rows;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const pieces = [];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      canvas.width = pieceWidth;
      canvas.height = pieceHeight;
      ctx.drawImage(image, x * pieceWidth, y * pieceHeight, pieceWidth, pieceHeight, 0, 0, pieceWidth, pieceHeight);
      const piece = document.createElement("img");
      piece.src = canvas.toDataURL();
      piece.draggable = true;
      piece.dataset.pos = `${x}-${y}`;
      piece.style.width = `${pieceWidth}px`;
      piece.style.height = `${pieceHeight}px`;
      pieces.push(piece);
    }
  }

  const puzzleArea = document.getElementById("puzzleArea");
  puzzleArea.innerHTML = "";
  shuffle(pieces).forEach(p => puzzleArea.appendChild(p));
  setBoard(cols, rows, pieceWidth, pieceHeight);
}

// tasowanie puzzli
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// ustawienie planszy docelowej
function setBoard(cols, rows, w, h) {
  const board = document.getElementById("board");
  board.innerHTML = "";
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = document.createElement("div");
      cell.dataset.target = `${x}-${y}`;
      cell.style.width = `${w}px`;
      cell.style.height = `${h}px`;
      cell.ondragover = e => e.preventDefault();
      cell.ondrop = e => {
        e.preventDefault();
        const id = e.dataTransfer.getData("pos");
        const img = document.querySelector(`img[data-pos='${id}']`);
        cell.appendChild(img);
        checkWin();
      };
      board.appendChild(cell);
    }
  }
  document.querySelectorAll("#puzzleArea img").forEach(img => {
    img.ondragstart = e => e.dataTransfer.setData("pos", img.dataset.pos);
  });
}

// sprawdzanie wygranej
function checkWin() {
  const cells = document.querySelectorAll("#board div");
  for (let c of cells) {
    const img = c.querySelector("img");
    if (!img || img.dataset.pos !== c.dataset.target) return;
  }
  notify();
}

// powiadomienie o ukończeniu
function notify() {
  if (Notification.permission === "granted")
    new Notification("Brawo! Ułożyłeś puzzle!");
  else if (Notification.permission !== "denied")
    Notification.requestPermission().then(p => {
      if (p === "granted") new Notification("Brawo! Ułożyłeś puzzle!");
    });
}

// zgoda na powiadomienia przy starcie
window.addEventListener("load", () => {
  if (Notification.permission !== "granted" && Notification.permission !== "denied") {
    Notification.requestPermission();
  }
});
