// The cutaway building. Each room links to a project category.
// Cut parts are coloured by material, as in traditional hand-coloured sections.
const cut = [
  ['concrete', 'M190 600h680v16H190z'],
  ...[214, 424, 634, 832].map(x => ['concrete', `M${x} 616h20v66h-20z`]),
  ...[200, 414, 632, 848].map(x => ['steel', `M${x} 498h12v102h-12z`]),
  ['concrete', 'M200 484h660v14H200z'],
  ['brick', 'M200 278h14v206h-14z'], ['brick', 'M626 278h14v206h-14z'], ['brick', 'M846 250h14v234h-14z'],
  ['concrete', 'M214 380h412v11H214z'], ['concrete', 'M200 264h646v14H200z'],
  ['timber', 'M416 278h7v102h-7z'], ['timber', 'M380 391h7v93h-7z'],
  ['timber', 'M200 176h12v88h-12z'], ['timber', 'M488 176h12v88h-12z'],
  ['timber', 'M176 184 350 64 524 184 512 194 350 82 188 194z'],
  ['timber', 'M640 372h76v8h-76z'],
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ['timber', `M${716 + i * 11} ${380 + i * 11.4}h14v5h-14z`]),
];
const person = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" class="solid"><circle cx="0" cy="-47" r="5"/><path d="M-6-40h12l2 20-4 1-1 19h-6l-1-19-4-1z"/></g>`;
const table = (x, y, w) => `<path d="M${x} ${y - 22}h${w}M${x + 5} ${y - 22}v22M${x + w - 5} ${y - 22}v22"/>`;
const chair = (x, y, d = 1) => `<path d="M${x} ${y - 32}v32M${x} ${y - 14}h${12 * d}v14"/>`;
const lamp = (x, y, l) => `<path d="M${x} ${y}v${l}"/><path class="solid" d="M${x - 9} ${y + l + 9}l5-9h8l5 9z"/>`;
const sofa = (x, y) => `<path class="soft" d="M${x} ${y}v-20q0-4 4-4h4v-8h44v8h4q4 0 4 4v20zM${x + 8} ${y - 24}v12h44v-12"/>`;
const plant = (x, y) => `<path d="M${x - 5} ${y - 10}h10l-2 10h-6zM${x} ${y - 10}v-14m0 6q-10-2-10-12 10 0 10 12 0-14 9-16 1 14-9 16"/>`;
const tree = (x, y, r) => `<path d="M${x} ${y}v-${r * 2.4}M${x} ${y - r}l${r * .5}-${r * .6}M${x} ${y - r * 1.3}l-${r * .5}-${r * .6}"/><circle cx="${x}" cy="${y - r * 2.4}" r="${r}"/>`;
const shelf = (x, y, w, h, n) => {
  let s = `<path d="M${x} ${y}v-${h}h${w}v${h}`;
  for (let i = 1; i < n; i++) s += `M${x} ${y - (h / n) * i}h${w}`;
  s += '"/><path class="books" d="';
  for (let i = 0; i < n; i++) for (let k = 0; k < w / 6 - 2; k++) if ((i * 5 + k * 3) % 7) s += `M${x + 5 + k * 6} ${y - (h / n) * i - 1}v-${9 + ((i * 3 + k * 5) % 4) * 2}`;
  return s + '"/>';
};

const rooms = {
  house: { label: 'Houses', at: [350, 158], anchor: 'middle', view: [170, 50, 360, 226], air: 'M212 264v-86L350 82l138 96v86z',
    draw: table(270, 264, 66) + chair(262, 264) + chair(344, 264, -1) + lamp(303, 176, 22) + person(378, 264) + shelf(420, 264, 48, 62, 4) + plant(236, 264) },
  apartment: { label: 'Apartments', at: [228, 312], view: [190, 256, 460, 240], air: 'M214 278h412v206H214z',
    draw: sofa(300, 380) + person(246, 380) + '<path d="M440 380v-28h76v28M440 362h76M440 352v-10h16v10"/>' + shelf(548, 380, 60, 74, 4) + lamp(480, 278, 20)
      + '<path d="M228 484v-34h70v34M228 460h70M240 450v-12h18v12"/>' + person(332, 484) + plant(364, 484) + table(420, 484, 70) + chair(412, 484) + lamp(455, 391, 24) + person(522, 484, .72) + sofa(552, 484) },
  interior: { label: 'Interiors', at: [656, 312], view: [626, 256, 248, 240], air: 'M640 278h206v206H640z',
    draw: lamp(780, 278, 70) + lamp(806, 278, 44) + shelf(648, 484, 58, 88, 5) + person(676, 372) + '<path d="M716 372v-26h-76M716 346l98 101v32"/>' + plant(832, 484) },
  commercial: { label: 'Commercial', at: [436, 528], view: [186, 480, 688, 142], air: 'M212 498h636v102H212z',
    draw: '<path d="M222 600v-26h72v26M222 582h72"/>' + person(258, 574, .9) + person(320, 600) + lamp(250, 498, 18) + lamp(290, 498, 18) + shelf(352, 600, 54, 72, 4)
      + table(446, 600, 60) + table(530, 600, 60) + chair(438, 600) + chair(600, 600, -1) + '<path d="M462 578v-14h18v14M548 578v-14h18v14"/>' + person(616, 600)
      + shelf(660, 600, 66, 72, 4) + person(750, 600) + person(766, 600, .7) + '<path d="M790 600v-70h44v70M812 530v70"/>' },
};

module.exports = function section({ view = [0, 30, 1000, 670], links = true, labels = true, title }) {
  const paths = cls => cut.map(([m, d]) => `<path class="${cls || m}" d="${d}"/>`).join('');
  const room = ([key, r]) => {
    const inner = `<path class="air" d="${r.air}"/><g class="line">${r.draw}</g>${labels ? `<text x="${r.at[0]}" y="${r.at[1]}"${r.anchor ? ` text-anchor="${r.anchor}"` : ''}>${r.label}</text>` : ''}`;
    return links ? `<a href="projects-${key}.html" class="room" data-view="${r.view.join(' ')}" aria-label="${r.label}">${inner}</a>` : `<g class="room">${inner}</g>`;
  };
  return `<svg class="section" viewBox="${view.join(' ')}" ${title ? `role="group" aria-label="${title}"` : 'aria-hidden="true"'}>
<defs>
<pattern id="h-brick" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v9"/></pattern>
<pattern id="h-timber" width="30" height="6" patternUnits="userSpaceOnUse"><path d="M0 3q8-3 15 0t15 0"/></pattern>
<pattern id="h-steel" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v4"/></pattern>
<pattern id="h-concrete" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M3 3l2 3h-4zM11 8h1M8 2h1M13 4h1M5 10h1"/></pattern>
</defs>
<path class="soil" d="M-3000 600h7000v600h-7000z"/><path class="groundline" d="M-3000 600h7000"/>
<g class="line">${tree(110, 600, 38)}${tree(930, 600, 46)}${tree(40, 600, 25)}${person(150, 600)}${person(900, 600, .7)}${tree(640, 264, 17)}${person(720, 264)}<path d="M524 264v-22h320M560 264v-22M600 264v-22M680 264v-22M760 264v-22M800 264v-22"/></g>
${Object.entries(rooms).map(room).join('\n')}
<g class="outline">${paths('o')}</g><g class="cutparts">${paths()}</g><g class="hatch">${cut.map(([m, d]) => `<path fill="url(#h-${m})" d="${d}"/>`).join('')}</g>
</svg>`;
};
module.exports.rooms = rooms;
