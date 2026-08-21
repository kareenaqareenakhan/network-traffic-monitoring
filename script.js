const packets = document.getElementById("packets");
const normal = document.getElementById("normal");
const suspicious = document.getElementById("suspicious");

function updateDemoTraffic() {
  const total = 1200 + Math.floor(Math.random() * 101);
  const suspiciousCount = 50 + Math.floor(Math.random() * 31);
  const normalCount = total - suspiciousCount;

  packets.textContent = total.toLocaleString();
  normal.textContent = normalCount.toLocaleString();
  suspicious.textContent = suspiciousCount.toLocaleString();
}

setInterval(updateDemoTraffic, 5000);
