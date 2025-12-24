/* Calendario de Adviento - script.js
   - Días reales: 24,25,26,27,28,29,31 (mapa de dia1..dia7)
   - Código secreto: 2812
   - Persistencia: localStorage
*/

const YEAR = (new Date()).getFullYear();
const SECRET = '2812';

// mapping de casillas a fechas reales (Diciembre)
const dias = [
  { label: 25 }, // dia 1
  { label: 26 }, // dia 2
  { label: 27 }, // dia 3
  { label: 28 }, // dia 4
  { label: 29 }, // dia 5
  { label: 30 }, // dia 6 (velitas)
  { label: 31 }  // dia 7
];

// textos (corregí tildes y puntuación; no cambié las palabras)
const textos = {
  24: `Este es el inicio del calendario. Antes, te quiero desear feliz Navidad. No es mucho, pero te lo hago con amor. Te hice un dibujo; no soy la mejor dibujando, pero espero te guste. Eres preciosa, cada detalle tuyo me encanta`,

  25: `Aún no creo lo afortunada que soy al tenerte en mi vida. Eres tan única en cada detalle; amo ser tu novia. Estar a tu lado me hace feliz cada día, hora, minuto e incluso segundo. Siempre serás tan bella persona. Espero poder casarme contigo algún día; me encantaría estar casada con una mujer tan maravillosa e increíble.
Tu personalidad y tu hermosa carita, las amo con todo mi corazón, amo estar enamorada de ti. Gracias por compartir parte de tu vida conmigo. Ten por seguro que haré lo posible para que, en cada uno de estos momentos juntas, te sientas feliz; que, si no tuviste un buen día, por lo menos dejes de pensar en ello cuando estemos juntas. Eres realmente maravillosa, en cada detalle.`,

  26: `Te dedico esta canción; apenas la escuché me recordó a ti porque haces que todos mis días sean mejores, los llenas de color y alegría, cosa que te voy a agradecer infinitamente, de todo corazón.`,

  27: `Te prometo que siempre estaré a tu lado, a pesar de las dificultades que podamos atravesar, siempre serás la persona más importante en mi vida, la que más amo. Eres mi novia y por eso prometo que jamás soltaría tu mano, sería extraordinario vivir todas las cosas de las que hemos habldo, por ello, haré lo que pueda para que sea así. Además, prometo que te amaré con todo mi corazón todos los días de mi vida, porque eres muy especial en mi vida`,

  28: `Recuerdo perfectamente el sentimiento que tenía antes de escribirte por primera vez, el cómo, solo mediante las interacciones que habíamos tenido por twt, estaba segura de que eras una gran persona y que nos llevaríamos muy bien. Por eso decidí escribirte luego de ver tu tweet y jamás me arrepentiré de haberlo hecho. Siempre tuve razón al pensar que eres una gran persona, y sé que haces que todos mis días sean mucho mejores, con tan solo saber que te tengo en mi vida, y aún más sabiendo que eres mi hermosa novia.`,

  29: `Eres una persona que evoca muchos sentimientos en mí; algunos de ellos los puedes saber presionando las velitas.`,

  31: `Mi amor, hoy es 31; ya estamos a punto de acabar el año juntas, otro año junto a la mujer que más adoro en todo el mundo. Me encanta poder decir que tengo otro año con una mujer tan espectacular como lo eres tú, gracias por absolutamente todos los hermosos momentos que me has hecho pasar este año, por cómo me has apoyado siempre en todo, por lo paciente y amorosa que eres. Nadie se compara a ti, cada detalle tuyo es unico y hmuy hermoso.`
};

// referencias DOM
const home = document.getElementById('home');
const house = document.getElementById('house');

const calendar = document.getElementById('calendar');
const grid = document.getElementById('grid');

const codeModal = document.getElementById('codeModal');
const codeInput = document.getElementById('codeInput');
const codeCheck = document.getElementById('codeCheck');
const codeInfo = document.getElementById('codeInfo');

const dayView = document.getElementById('dayView');
const dayContent = document.getElementById('dayContent');
const backBtn = document.getElementById('backBtn');

let pendingDayLabel = null;

// helpers localStorage keys
const openedKey = (d) => `adv_opened_${YEAR}_${d}`;
const unlockedKey = (d) => `adv_unlocked_${YEAR}_${d}`;

// evento: click en la casita -> mostrar calendario fullscreen
house.addEventListener('click', () => {
  home.style.display = 'none';
  calendar.classList.remove('hidden');
  renderGrid();
  // impedir scroll del body mientras calendario abierto
  document.body.style.overflow = 'hidden';
});

// render de casillas
function renderGrid(){
  grid.innerHTML = '';
  dias.forEach((item, idx) => {
    const d = item.label;
    const card = document.createElement('div'); card.className = 'card';
    const num = document.createElement('div'); num.className = 'daynum'; num.textContent = d;
    const month = document.createElement('div'); month.className = 'month'; month.textContent = 'Diciembre';
    card.appendChild(num); card.appendChild(month);

    // estado abierto
    if(localStorage.getItem(openedKey(d))){
      const st = document.createElement('div'); st.className = 'status'; st.textContent = 'Abierto';
      card.appendChild(st);
    }

    card.addEventListener('click', () => onCardClick(d));
    grid.appendChild(card);
  });
}

// comprueba si la fecha ya llegó (día o pasado)
function isDateReached(day){
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, day, 0, 0, 0); // diciembre = 11
  return now >= target;
}

// al hacer click en casilla
function onCardClick(day){
  // si ya abierto -> abrir sin preguntar
  if(localStorage.getItem(openedKey(day)) || localStorage.getItem(unlockedKey(day))){
    openDay(day);
    return;
  }
  // si la fecha llegó -> abrir y guardar abierto
  if(isDateReached(day)){
    localStorage.setItem(openedKey(day), '1');
    openDay(day);
    return;
  }
  // si es antes -> mostrar modal con texto + input codigo
  pendingDayLabel = day;
  codeInfo.textContent = '';
  codeInput.value = '';
  codeModal.classList.remove('hidden');
}

// boton verificar código
codeCheck.addEventListener('click', () => {
  const val = codeInput.value.trim();
  if(val === SECRET){
    // desbloquear permanentemente este día
    if(pendingDayLabel !== null){
      localStorage.setItem(unlockedKey(pendingDayLabel), '1');
      localStorage.setItem(openedKey(pendingDayLabel), '1');
      codeModal.classList.add('hidden');
      openDay(pendingDayLabel);
      pendingDayLabel = null;
    }
  } else {
    codeInfo.textContent = 'Código incorrecto.';
  }
});

// cerrar modal si clic fuera de caja (opcional)
codeModal.addEventListener('click', (e) => {
  if(e.target === codeModal) codeModal.classList.add('hidden');
});

// abrir vista de día con el contenido correcto
function openDay(d){
  dayContent.innerHTML = ''; // limpiar

  // HEADER (día)
  const h = document.createElement('h2'); h.style.marginTop = '0'; h.textContent = `Día ${d} - Diciembre`;
  dayContent.appendChild(h);

  // Contenidos por día
  if(d === 24){
    // dibujo + texto (imagen)
    const img = document.createElement('img'); img.src = 'https://i.imgur.com/4FNHmi3.jpeg';
    img.style.width = '100%'; img.style.borderRadius = '10px'; img.style.display = 'block';
    img.style.marginBottom = '12px';
    const p = document.createElement('p'); p.style.whiteSpace = 'pre-line'; p.textContent = textos[24];
    dayContent.appendChild(img); dayContent.appendChild(p);
  }

  if(d === 25){
    // carta: sobre animado -> al presionar muestra la hoja con el texto
    const info = textos[25];
    const instruct = document.createElement('p'); instruct.style.fontWeight = '700'; instruct.style.color = 'var(--accent)'; instruct.style.textAlign='center'; instruct.textContent = 'Presiona la carta';
    dayContent.appendChild(instruct);

    const envelope = document.createElement('div'); envelope.className = 'envelope';
    envelope.innerHTML = `
      <div class="env-body"></div>
      <div class="env-flap"></div>
      <div class="paper"></div>
    `;
    const paper = envelope.querySelector('.paper');
    // colocar texto en la hoja (respetando saltos)
    paper.innerHTML = `<div style="white-space:pre-line;padding:6px;color:#3b0a46">${escapeHtml(info)}</div>`;
    // al click togglear clase open para animación
    envelope.addEventListener('click', () => envelope.classList.toggle('open'));
    dayContent.appendChild(envelope);
  }

  if(d === 26){
    // canción - texto + iframe youtube
    const p = document.createElement('p'); p.style.whiteSpace = 'pre-line'; p.textContent = textos[26];
    const wrap = document.createElement('div'); wrap.style.position = 'relative'; wrap.style.paddingTop = '56.25%'; wrap.style.width = '100%'; wrap.style.marginTop = '12px';
    const iframe = document.createElement('iframe'); iframe.src = 'https://www.youtube.com/embed/F0rwOsAteXM'; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'; iframe.setAttribute('allowfullscreen','');
    iframe.style.position='absolute'; iframe.style.inset='0'; iframe.style.width='100%'; iframe.style.height='100%'; iframe.style.border='0';
    wrap.appendChild(iframe);
    dayContent.appendChild(p); dayContent.appendChild(wrap);
  }

  if(d === 27){
    const p = document.createElement('p'); p.style.whiteSpace='pre-line'; p.textContent = textos[27];
    dayContent.appendChild(p);
  }

  if(d === 28){
    const p = document.createElement('p'); p.style.whiteSpace='pre-line'; p.textContent = textos[28];
    dayContent.appendChild(p);
  }

  if(d === 29){
    // velitas: instrucción arriba y 6 velas; al tocar cada vela se enciende y debajo aparece la palabra correspondiente
    const instruct = document.createElement('p'); instruct.style.whiteSpace='pre-line'; instruct.textContent = textos[29];
    dayContent.appendChild(instruct);

    const container = document.createElement('div'); container.style.marginTop='12px';
    const candlesWrap = document.createElement('div'); candlesWrap.className = 'candles';
    const words = ['seguridad','paz','amor','felicidad','ganas de vivir','serenidad'];

    words.forEach((w, i) => {
      const cWrap = document.createElement('div'); cWrap.style.display='flex'; cWrap.style.flexDirection='column'; cWrap.style.alignItems='center';
      const candle = document.createElement('div'); candle.className = 'candle'; candle.setAttribute('data-word', w);
      candle.innerHTML = `<div class="wick"></div><div class="flame">🔥</div>`;
      const label = document.createElement('div'); label.className = 'candle-word'; label.textContent = w;
      // al click togglear encendido
      candle.addEventListener('click', () => {
        const currentlyLit = candle.classList.contains('lit');
        if(currentlyLit){
          candle.classList.remove('lit');
          label.style.display = 'none';
        } else {
          candle.classList.add('lit');
          label.style.display = 'block';
        }
      });
      cWrap.appendChild(candle); cWrap.appendChild(label);
      candlesWrap.appendChild(cWrap);
    });

    container.appendChild(candlesWrap);
    dayContent.appendChild(container);
  }

  if(d === 31){
    // carta animada igual que dia 25
    const info = textos[31];
    const instruct = document.createElement('p'); instruct.style.fontWeight = '700'; instruct.style.color = 'var(--accent)'; instruct.style.textAlign='center'; instruct.textContent = 'Presiona la carta';
    dayContent.appendChild(instruct);

    const envelope = document.createElement('div'); envelope.className = 'envelope';
    envelope.innerHTML = `<div class="env-body"></div><div class="env-flap"></div><div class="paper"></div>`;
    const paper = envelope.querySelector('.paper');
    paper.innerHTML = `<div style="white-space:pre-line;padding:6px;color:#3b0a46">${escapeHtml(info)}</div>`;
    envelope.addEventListener('click', () => envelope.classList.toggle('open'));
    dayContent.appendChild(envelope);
  }

  // marcar abierto (persistente)
  localStorage.setItem(openedKey(d), '1');

  // mostrar vista del día
  dayView.classList.remove('hidden');
}

// volver al calendario
backBtn.addEventListener('click', () => {
  dayView.classList.add('hidden');
  renderGrid();
  // permitir scroll si queremos
  document.body.style.overflow = '';
});

// ayuda: escapar HTML y mantener saltos
function escapeHtml(text){
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'\n');
}

/* Helpers de prueba (opcional): en consola
   - window._adv_reset() => borra desbloqueos/abiertos
   - window._adv_unlockAll() => desbloquea todos
*/
window._adv_reset = function(){
  dias.forEach(d=>{ localStorage.removeItem(openedKey(d.label)); localStorage.removeItem(unlockedKey(d.label)); });
  alert('Reset realizado');
};
window._adv_unlockAll = function(){
  dias.forEach(d=>{ localStorage.setItem(openedKey(d.label),'1'); localStorage.setItem(unlockedKey(d.label),'1'); });
  alert('Todos desbloqueados');
};