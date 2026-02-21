

const generateBtn = document.getElementById("generate");
const canvas = document.getElementById("coverCanvas");
const ctx = canvas.getContext("2d", { willReadFrequently: false, alpha: false });
const placeholder = document.getElementById("placeholder");
const loading = document.getElementById("loading");
const downloadBtn = document.getElementById("download");
const galleryGrid = document.getElementById("galleryGrid");
const clearGalleryBtn = document.getElementById("clearGallery");
const styleSlider = document.getElementById("styleSlider");

const SIZE = 1024;
canvas.width = SIZE;
canvas.height = SIZE;

let currentDataUrl = null;
let history = [];
let activeStyle = null;


const styles = {
  classic: {
    gradient: ["#030604", "#0c1610", "#000"],
    textColor: "#e8ffe8",
    accentColor: "#9cf5c4",
    metaBg: "#0b1b14",
    metaText: "#b8ffd8"
  },
  mint: {
    gradient: ["#004d40", "#00695c", "#000"],
    textColor: "#a7ffeb",
    accentColor: "#64ffda",
    metaBg: "#002f2f",
    metaText: "#80cbc4"
  }
};

function hexToRgb(hex) {
  // mrc stackoverflow https://stackoverflow.com/a/5624139
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ] : [0, 0, 0];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(hexA, hexB, t) {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  const r = Math.round(lerp(rgbA[0], rgbB[0], t));
  const g = Math.round(lerp(rgbA[1], rgbB[1], t));
  const b = Math.round(lerp(rgbA[2], rgbB[2], t));
  return `rgb(${r},${g},${b})`;
}

function getInterpolatedStyle(t) {
  const s1 = styles.classic;
  const s2 = styles.mint;
  
  return {
    gradient: [
      lerpColor(s1.gradient[0], s2.gradient[0], t),
      lerpColor(s1.gradient[1], s2.gradient[1], t),
      lerpColor(s1.gradient[2], s2.gradient[2], t)
    ],
    textColor: lerpColor(s1.textColor, s2.textColor, t),
    accentColor: lerpColor(s1.accentColor, s2.accentColor, t),
    metaBg: lerpColor(s1.metaBg, s2.metaBg, t),
    metaText: lerpColor(s1.metaText, s2.metaText, t),
    glitchColor: (a) => {
      const rMin = lerp(180, 100, t);
      const rRange = lerp(60, 155, t);
      
      const bMin = lerp(180, 220, t);
      const bRange = lerp(60, 35, t);
      
      const r = Math.floor(rMin + Math.random() * rRange);
      const b = Math.floor(bMin + Math.random() * bRange);
      return `rgba(${r},255,${b},${a})`;
    }
  };
}

async function generateCover() {
  setLoadingState(true);
  VHSEffects.staticBurst();
  
  const sliderVal = styleSlider ? parseFloat(styleSlider.value) : 0;
  activeStyle = getInterpolatedStyle(sliderVal);

  try {
    clearCanvas();
    drawBaseGradient();
    drawVignette();
    drawFilmGrain(8500);
    drawScanlines();
    drawTrackingJitter();
    drawAbstractShapes();
    drawGlitchBars();
    drawDustAndScratches(300);
    drawTypography();
    drawMetadataStrip();

    placeholder.style.display = "none";
    downloadBtn.style.display = "block";
    currentDataUrl = canvas.toDataURL("image/png");
    pushToHistory(currentDataUrl);


    VHSEffects.screenFlash();
  } catch (err) {
    console.error(err);

  } finally {
    setLoadingState(false);
  }
}


function clearCanvas() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function drawBaseGradient() {
  const style = activeStyle;
  const g = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  g.addColorStop(0, style.gradient[0]);
  g.addColorStop(0.4, style.gradient[1]);
  g.addColorStop(1, style.gradient[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function drawVignette() {
  const g = ctx.createRadialGradient(
    SIZE * 0.5,
    SIZE * 0.45,
    SIZE * 0.1,
    SIZE * 0.5,
    SIZE * 0.5,
    SIZE * 0.7
  );
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.65)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function drawFilmGrain(count) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * SIZE;
    const y = Math.random() * SIZE;
    const alpha = Math.random() * 0.25;
    const gray = Math.floor(Math.random() * 155 + 100);
    ctx.fillStyle = `rgba(${gray},${gray},${gray},${alpha})`;
    ctx.fillRect(x, y, 1, 1);
  }
}

function drawScanlines() {
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#fff";
  for (let y = 0; y < SIZE; y += 4) {
    ctx.fillRect(0, y, SIZE, 1);
  }
  ctx.restore();
}

function drawTrackingJitter() {
  ctx.save();
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < 8; i++) {
    const h = 6 + Math.random() * 6;
    const y = Math.random() * SIZE;
    const dx = (Math.random() - 0.5) * 12;
    ctx.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.08})`;
    ctx.fillRect(dx, y, SIZE, h);
  }
  ctx.restore();
}

const shapeSelect = document.getElementById("shapeSelect");

function drawAbstractShapes() {
  const shapeType = shapeSelect ? shapeSelect.value : 'scatter';
  const cx = SIZE * 0.5;
  const cy = SIZE * 0.5;
  
  ctx.save();
  ctx.translate((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40);

  const style = activeStyle;
  const g = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  g.addColorStop(0, "rgba(255,255,255,0.05)");
  g.addColorStop(0.5, "rgba(255,255,255,0.15)");
  g.addColorStop(1, "rgba(0,0,0,0.6)");
  
  ctx.fillStyle = g;
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 3;

  if (shapeType === 'circle') {
    const r = SIZE * (0.25 + Math.random() * 0.2);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    for(let i=0; i<3; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.2})`;
      ctx.arc(cx, cy, r * (1.2 + i * 0.2), 0, Math.PI * 2);
      ctx.stroke();
    }
    
    ctx.beginPath();
    ctx.fillStyle = "rgba(0,0,0,0.9)";
    ctx.arc(cx, cy, r * 0.2, 0, Math.PI * 2);
    ctx.fill();

  } else {
    for (let i = 0; i < 5 + Math.random() * 5; i++) {
        const w = SIZE * (0.1 + Math.random() * 0.3);
        const h = SIZE * (0.05 + Math.random() * 0.4);
        const x = cx + (Math.random() - 0.5) * SIZE * 0.8;
        const y = cy + (Math.random() - 0.5) * SIZE * 0.8;
        
        ctx.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.15})`;
        ctx.fillRect(x - w/2, y - h/2, w, h);
        
        if (Math.random() > 0.7) {
            ctx.strokeStyle = `rgba(255,255,255,${0.2})`;
            ctx.strokeRect(x - w/2, y - h/2, w, h);
        }
    }
  }

  ctx.restore();
}

function drawGlitchBars() {
  const style = activeStyle;
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const y = Math.random() * SIZE;
    const h = 6 + Math.random() * 20;
    const xShift = (Math.random() - 0.5) * 40;
    const alpha = 0.05 + Math.random() * 0.12;
    ctx.fillStyle = style.glitchColor(alpha);
    ctx.fillRect(xShift, y, SIZE, h);
  }
  ctx.restore();
}

function drawDustAndScratches(count) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  for (let i = 0; i < count; i++) {
    const x = Math.random() * SIZE;
    const y = Math.random() * SIZE;
    const len = 4 + Math.random() * 20;
    const ang = (Math.random() - 0.5) * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTypography() {
  const style = activeStyle;
  ctx.save();
  ctx.fillStyle = style.textColor;
  ctx.font = "bold 72px 'Courier New', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("KENDRICK", 80, 120);
  ctx.fillStyle = "#ff3232";
  ctx.fillText("ECHOES.", 80, 200);

  ctx.textAlign = "left";
  ctx.font = "24px 'Courier New', monospace";
  ctx.fillStyle = style.accentColor;
  ctx.fillText("JUNE 17 2026 /// UNRELEASED", 80, 280);

  ctx.textAlign = "right";
  ctx.fillStyle = style.accentColor;
  ctx.fillText("SP 00:00:00", SIZE - 80, 80);
  ctx.fillText("STEREO", SIZE - 80, 120);
  ctx.restore();
}

function drawMetadataStrip() {
  const style = activeStyle;
  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = style.metaBg;
  ctx.fillRect(0, SIZE - 120, SIZE, 120);
  ctx.globalAlpha = 0.7;
  ctx.fillStyle = style.metaText;
  ctx.font = "28px 'Courier New', monospace";
  ctx.textAlign = "left";
  ctx.fillText("/// VHS ARCHIVE — COMPTON ///", 40, SIZE - 90);
  ctx.font = "18px 'Courier New', monospace";
  ctx.fillText("NOIR & BLANC — GRAIN — GLITCH — RAW", 40, SIZE - 55);
  ctx.restore();
}

function downloadCover() {
  if (!currentDataUrl) return;
  VHSEffects.staticBurst();
  const a = document.createElement("a");
  a.href = currentDataUrl;
  a.download = `creadev-kendrick-${Date.now()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  VHSEffects.screenFlash();
}

function pushToHistory(dataUrl) {
  history.unshift({ url: dataUrl, ts: new Date() });
  if (history.length > 9) history = history.slice(0, 9);
  renderGallery();
}

function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = "";

  history.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "relative aspect-square border-2 border-[#222] overflow-hidden bg-black cursor-pointer transition-all duration-200 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-vhs-accent hover:shadow-[0_0_12px_rgba(92,255,198,0.35)] group";

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = `cover-${idx}`;
    img.className = "w-full h-full object-cover grayscale contrast-125 block";

    const meta = document.createElement("div");
    meta.className = "absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-b from-transparent to-black/70 text-[#b0ffd9] text-xs tracking-wider";
    meta.textContent = item.ts.toLocaleTimeString();

    card.appendChild(img);
    card.appendChild(meta);

    card.addEventListener("click", () => {
      const image = new Image();
      image.onload = () => {
        clearCanvas();
        ctx.drawImage(image, 0, 0, SIZE, SIZE);
        currentDataUrl = item.url;
        placeholder.style.display = "none";
        downloadBtn.style.display = "block";
      };
      image.src = item.url;
    });

    galleryGrid.appendChild(card);
  });
}

function setLoadingState(isLoading) {
  if (isLoading) {
    generateBtn.disabled = true;
    generateBtn.style.opacity = "0.5";
    generateBtn.style.cursor = "not-allowed";
    loading.style.display = "block";
  } else {
    generateBtn.disabled = false;
    generateBtn.style.opacity = "1";
    generateBtn.style.cursor = "pointer";
    loading.style.display = "none";
  }
}



generateBtn.addEventListener("click", generateCover);
downloadBtn.addEventListener("click", downloadCover);
if (clearGalleryBtn) {
  clearGalleryBtn.addEventListener("click", () => {
    history = [];
    renderGallery();

  });
}



renderGallery();
