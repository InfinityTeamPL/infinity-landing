import { fleetSample } from "./fleet-points";

export function createFleetPreview(root) {
  const canvas = root.querySelector('#fleet-map');
  const clock = root.querySelector('#fleet-time');
  const context = canvas.getContext('2d');
  const colors = ['#235ec3', '#0b775f', '#a24a44', '#7154a4'];
  const coords = fleetSample.tracks.flatMap(track => track.points).concat(fleetSample.places.map(place => place.slice(1)));
  const minLon = Math.min(...coords.map(point => point[0]));
  const maxLon = Math.max(...coords.map(point => point[0]));
  const minLat = Math.min(...coords.map(point => point[1]));
  const maxLat = Math.max(...coords.map(point => point[1]));
  const longitudeFactor = Math.cos((minLat + maxLat) * Math.PI / 360);
  let progress = 1;

  function draw(value) {
    progress = value;
    const minute = Math.round(430 + 40 * value);
    clock.textContent = `07:${String(minute % 60).padStart(2, '0')}`;
    if (!context || !canvas.clientWidth) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min((width - 32) / ((maxLon - minLon) * longitudeFactor), (height - 29) / (maxLat - minLat));
    const project = ([lon, lat]) => [width / 2 + (lon - (minLon + maxLon) / 2) * longitudeFactor * scale,
      height / 2 - (lat - (minLat + maxLat) / 2) * scale];
    const density = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * density) || canvas.height !== Math.round(height * density)) {
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
    }
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineCap = 'round';
    context.lineJoin = 'round';

    fleetSample.tracks.forEach(({points}, index) => {
      context.beginPath();
      points.map(project).forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y));
      context.strokeStyle = colors[index];
      context.globalAlpha = .5;
      context.lineWidth = 2.2;
      context.stroke();
      context.globalAlpha = 1;
    });

    context.font = `600 ${width < 205 ? 10 : 13}px Segoe UI, sans-serif`;
    context.textBaseline = 'middle';
    fleetSample.places.forEach(([name, lon, lat]) => {
      if (width < 205 && name !== 'Biłgoraj' && name !== 'Zamość') return;
      const [x, y] = project([lon, lat]);
      context.beginPath();
      context.arc(x, y, 2.6, 0, Math.PI * 2);
      context.fillStyle = '#303d3b';
      context.fill();
      const textWidth = context.measureText(name).width;
      const labelX = x + textWidth + 9 > width ? x - textWidth - 6 : x + 7;
      context.strokeStyle = '#edf2e8';
      context.lineWidth = 3;
      context.strokeText(name, labelX, y - 7);
      context.fillText(name, labelX, y - 7);
    });

    fleetSample.tracks.forEach(({points}, index) => {
      const position = value * (points.length - 1);
      const left = Math.min(points.length - 2, Math.floor(position));
      const [x, y] = project(points[left].map((coord, axis) => coord + (points[left + 1][axis] - coord) * (position - left)));
      const recent = points.slice(Math.max(0, left - 1), left + 1).map(project);
      context.beginPath();
      context.moveTo(...recent[0]);
      recent.slice(1).forEach(coord => context.lineTo(...coord));
      context.lineTo(x, y);
      context.strokeStyle = colors[index];
      context.lineWidth = 3.2;
      context.stroke();
      context.beginPath();
      context.arc(x, y, width < 205 ? 3.4 : 5, 0, Math.PI * 2);
      context.fillStyle = colors[index];
      context.fill();
      context.strokeStyle = 'white';
      context.lineWidth = 1.7;
      context.stroke();
    });
  }

  const observer = new ResizeObserver(() => draw(progress));
  observer.observe(canvas);
  return {draw, dispose: () => observer.disconnect()};
}
