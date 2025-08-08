const sheetID = "1DJKro8VmwRzIbPdChB5oJQ0LXjIziPapSF_Kmp7X4Ys";
const sheetName = "表單回應 1";
const interval = 30000;

async function fetchGuestData() {
  const url = `https://docs.google.com/spreadsheets/d/${sheetID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  const text = await res.text();
  const json = JSON.parse(text.substring(47).slice(0, -2));

  const rows = json.table.rows;
  return rows.map(row => {
    return {
      name: row.c[1]?.v || '',
      title: row.c[2]?.v || '',
      blessing: row.c[3]?.v || ''
    };
  });
}

function createBubble(guest) {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = `<strong>${guest.name}</strong><br>${guest.title}<br><em>${guest.blessing}</em>`;
  const size = Math.random() * 80 + 100;
  const left = Math.random() * (window.innerWidth - size);
  const duration = Math.random() * 20 + 20;

  bubble.style.left = `${left}px`;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.animationDuration = `${duration}s`;
  bubble.style.fontSize = `${Math.min(18, size / 8)}px`;

  document.body.appendChild(bubble);
  setTimeout(() => {
    document.body.removeChild(bubble);
  }, duration * 1000);
}

async function displayBubbles() {
  const guests = await fetchGuestData();
  guests.forEach((guest, i) => {
    setTimeout(() => createBubble(guest), i * 500);
  });
}

displayBubbles();
setInterval(displayBubbles, interval);
