// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById('opening'), field = section.querySelector('.opening__field'), inner = field.querySelector('.opening__in');
    const narrow = matchMedia('(max-width: 960px)');
    motionKit.measure(() => {
      const width = section.clientWidth;
      let left = width * .16, right = left;
      if (!narrow.matches) {
        const box = field.getBoundingClientRect();
        left = box.left - section.getBoundingClientRect().left;
        right = width - left - box.width;
      }
      motionKit.set(section, { '--opening-left': left + 'px', '--opening-right': right + 'px', '--opening-radius': (parseFloat(getComputedStyle(inner).borderTopLeftRadius) || 20) + 'px' });
    });
  });

  // scene-script:rooms
  motionKit.scene("rooms", () => {
    const section = document.getElementById('rooms');
    const bands = [...section.querySelectorAll('.rooms__bands > .rooms__band')];
    const tail = section.querySelector('.rooms__every');
    const photos = bands.map(band => band.querySelector('.rooms__photo img'));
    const stripe = bands[0].querySelector('.rooms__strip');
    const nav = document.getElementById('nav');
    let tops = [], heights = [], strip = 56, gap = 12, anchor = 80, radius = 20;
    motionKit.measure(() => {
      bands.forEach(band => { band.style.transform = ''; });
      const boxes = bands.map(band => band.getBoundingClientRect());
      tops = boxes.map(box => box.top + scrollY);
      heights = boxes.map(box => Math.round(box.height));
      strip = stripe.offsetHeight;
      gap = bands.length > 1 ? tops[1] - tops[0] - heights[0] : 0;
      anchor = (nav ? nav.offsetHeight : 0) + gap;
      radius = parseFloat(getComputedStyle(bands[0]).borderTopLeftRadius) || 0;
    });
    motionKit.track(section, 'top bottom', 'bottom top', () => {
      const y = scrollY;
      let shift = 0;
      bands.forEach((band, index) => {
        let open = 1;
        if (index > 0) {
          const span = heights[index - 1] + gap;
          open = Math.min(1, Math.max(0, (anchor + span - (tops[index] - y)) / span));
        }
        const visible = strip + open * (heights[index] - strip);
        band.style.transform = shift ? `translate3d(0, ${shift.toFixed(1)}px, 0)` : '';
        band.style.clipPath = open < 1 ? `inset(0px 0px ${(heights[index] - visible).toFixed(1)}px 0px round ${radius}px)` : '';
        if (photos[index]) photos[index].style.transform = open < 1 ? `scale(${(1.16 - .16 * open).toFixed(3)})` : '';
        shift += visible - heights[index];
      });
      if (tail) tail.style.transform = shift ? `translate3d(0, ${shift.toFixed(1)}px, 0)` : '';
    });
  });

  // scene-script:team
  motionKit.scene("team", () => {
    const field = document.querySelector('#team .team__field');
    const pills = [...field.querySelectorAll('.team__pill')];
    let seed = 7;
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const columns = 4, rows = Math.ceil(pills.length / columns);
    const cells = pills.map((pill, index) => index).sort(() => random() - .5);
    const scatter = pills.map((pill, index) => {
      const cell = cells[index];
      return [((cell % columns) + .15 + random() * .7) / columns, (Math.floor(cell / columns) + .15 + random() * .7) / rows, random()];
    });
    const clamp = (value, most) => Math.min(Math.max(0, most), Math.max(0, value));
    pills.forEach((pill, index) => motionKit.set(pill, { '--team-at': (index % 5) * .05, '--team-turn': (scatter[index][2] - .5) * 56 + 'deg' }));
    motionKit.measure(() => pills.forEach((pill, index) => {
      let x = 0, y = 0;
      for (let node = pill; node && node !== field; node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; }
      const width = pill.offsetWidth, height = pill.offsetHeight, [a, b] = scatter[index];
      motionKit.set(pill, {
        '--team-x': clamp(a * field.clientWidth - width / 2, field.clientWidth - width) - x + 'px',
        '--team-y': clamp(b * field.clientHeight - height / 2, field.clientHeight - height) - y + 'px'
      });
    }));
  });

  // scene-script:rhythm
  motionKit.scene("rhythm", () => {
    const section = document.getElementById('rhythm');
    const phases = [...section.querySelector('.rhythm__phases ol').querySelectorAll(':scope > .rhythm__phase')];
    const labels = [...section.querySelectorAll('.rhythm__label')];
    const narrow = matchMedia('(max-width: 760px)');
    let current = -1;
    motionKit.track(section, 'top bottom', 'bottom top', () => {
      const line = innerHeight * (narrow.matches ? .84 : .62);
      let index = 0;
      phases.forEach((phase, k) => { if (phase.getBoundingClientRect().top <= line) index = k; });
      if (index === current) return;
      current = index;
      phases.forEach((phase, k) => phase.classList.toggle('is-active', k === index));
      labels.forEach((label, k) => label.classList.toggle('is-active', k === index));
    });
  });

  // scene-script:classes
  motionKit.scene("classes", () => {
    const section = document.getElementById('classes'), stage = section.querySelector('.classes__stage'), track = stage.querySelector('.classes__track');
    const room = document.createElement('div'), space = document.createElement('div');
    room.className = "classes-stage-room"; space.className = "classes-stage-room-space"; space.setAttribute('aria-hidden', 'true');
    stage.before(room); room.append(stage, space);
    const tiles = [...track.querySelectorAll(':scope > .classes__tile')];
    const blurs = tiles.map(tile => tile.querySelector('.classes__blur')), veils = tiles.map(tile => tile.querySelector('.classes__veil'));
    let travel = 0;
    motionKit.measure(() => {
      travel = Math.max(0, track.scrollWidth - stage.clientWidth);
      motionKit.set(section, { '--classes-travel': travel + 'px' });
    });
    motionKit.track(room, 'top top', 'bottom bottom', progress => {
      const middle = innerWidth / 2, left = motionKit.box(track).x - progress * travel;
      tiles.forEach((tile, index) => {
        const distance = Math.min(1, Math.max(0, (Math.abs(left + tile.offsetLeft + tile.offsetWidth / 2 - middle) - tile.offsetWidth * .08) / (tile.offsetWidth * .9)));
        motionKit.set(blurs[index], { opacity: distance.toFixed(3) });
        motionKit.set(veils[index], { opacity: (distance * .55).toFixed(3) });
      });
    });
  });
}
