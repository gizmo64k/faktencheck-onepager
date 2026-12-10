// Seitenspezifische Aufrufe. DT ist das eingebettete data.json.
var R = DT.reihe;
var serien = [
  {name: 'Beschwerden insgesamt', color: C.blue, v: R.beschwerden},
  {name: 'davon nachts', color: C.orange, v: R.nachts}
];
function draw() {
  tsChart('ch-1', {
    x: R.jahre,
    series: serien,
    scale: {min: 0, top: 5000, step: 1000},
    tick: yTick(2015, 2, 5),
    fmt: fmt,
    unit: '',
    aria: 'Liniendiagramm: Lärmbeschwerden in Beispielstadt 2015 bis 2025, insgesamt und nachts'
  });
}
legend('lg-1', serien);
hbars('ch-2', DT.vergleich, function (v) { return f1(v); }, 70);
table('tb-1', ['Jahr', 'Beschwerden', 'davon nachts'], R.jahre.map(function (y, i) {
  return [String(y), R.beschwerden[i], R.nachts[i]];
}));
draw();
var rt;
window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(draw, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
