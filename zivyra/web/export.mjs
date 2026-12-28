import { vn, STEM_VN, BRANCH_VN } from './labels.mjs';
// One A4 page. Embed a raster to preserve Vietnamese glyphs without remote fonts.
async function pdf(canvas) {
  const image = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.95));
  const bytes = await image.arrayBuffer(),
    parts = [],
    offsets = [0];
  let length = 0;
  function write(s) {
    const data = typeof s === 'string' ? new TextEncoder().encode(s) : s;
    parts.push(data);
    length += data.byteLength;
  }
  function obj(s) {
    offsets.push(length);
    write(offsets.length - 1 + ' 0 obj\n' + s + '\nendobj\n');
  }
  write('%PDF-1.4\n');
  obj('<< /Type /Catalog /Pages 2 0 R >>');
  obj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(
    '<< /Type /Page /Parent 2 0 R /Resources << /XObject << /P 5 0 R >> >> /MediaBox [0 0 595 842] /Contents 4 0 R >>',
  );
  const stream = 'q 595 0 0 842 0 0 cm /P Do Q\n';
  obj('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
  offsets.push(length);
  write(
    '5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' +
      canvas.width +
      ' /Height ' +
      canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' +
      bytes.byteLength +
      ' >>\nstream\n',
  );
  write(bytes);
  write('\nendstream\nendobj\n');
  const xref = length;
  write('xref\n0 6\n0000000000 65535 f \n');
  for (const n of offsets.slice(1)) write(String(n).padStart(10, '0') + ' 00000 n \n');
  write('trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n' + xref + '\n%%EOF\n');
  return new Blob(parts, { type: 'application/pdf' });
}
export async function download(chart, format, name = '') {
  const face = getComputedStyle(document.documentElement).getPropertyValue('--serif').trim();
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1488;
  canvas.height = 2105;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7f3e8';
  ctx.fillRect(0, 0, 1488, 2105);
  function line(s, x, y, size, color = '#292822', width = 1360) {
    ctx.fillStyle = color;
    ctx.font = size + 'px ' + face;
    ctx.fillText(s, x, y, width);
  }
  const red = '#963f36',
    n = chart.normalized;
  line('Z I V Y R A    /    T H I Ê N   T H Ư', 64, 100, 27, red);
  line(
    'Bàn số   ·   ' +
      STEM_VN[chart.yearStem] +
      ' ' +
      BRANCH_VN[chart.yearBranch] +
      '   ·   ' +
      vn(chart.fiveElementsClass),
    64,
    180,
    52,
  );
  line(chart.engineVersion + '   /   ' + chart.policyId + '   /   ' + n.calendarProfile, 64, 242, 25);
  line(
    'Giờ ' +
      BRANCH_VN[n.branch] +
      '   ·   ' +
      (n.genderForChart === 'male' ? 'Nam' : 'Nữ') +
      '   ·   Lược đồ chính tinh và tứ hóa',
    64,
    290,
    26,
  );
  const order = [5, 6, 7, 8, 4, -1, -1, 9, 3, -1, -1, 10, 2, 1, 0, 11];
  order.forEach((branch, i) => {
    if (branch < 0) return;
    const p = chart.palaces[branch],
      x = 64 + (i % 4) * 340,
      y = 365 + Math.floor(i / 4) * 365;
    ctx.strokeStyle = '#b49a65';
    ctx.strokeRect(x, y, 340, 365);
    const row = (s, dy, size = 25, c) => line(s, x + 20, y + dy, size, c, 300);
    row(vn(p.id) + (p.isThan ? ' · Thân' : ''), 58, 31, red);
    row(STEM_VN[p.stem] + ' ' + BRANCH_VN[branch] + '   /   ' + p.decade.join('–'), 103, 22);
    const stars = p.stars.filter((s) => s.type === 'major' || s.transformation);
    if (!stars.some((s) => s.type === 'major')) row('Vô chính diệu', 146, 22);
    stars.forEach((s, j) =>
      row(vn(s.id) + (s.transformation ? ' · Hóa ' + vn(s.transformation) : ''), 185 + 32 * j, 23),
    );
  });
  ctx.textAlign = 'center';
  line('Thiên Thư', 744, 1080, 77, red, 630);
  if (name) line(name, 744, 1170, 43, '#292822', 620);
  ctx.textAlign = 'start';
  line('Bản thử nghiệm   ·   Chỉ dùng để chiêm nghiệm văn hóa', 64, 1940, 29, red);
  line('Đã lược ngày sinh và giờ đồng hồ. Lá số vẫn là dữ liệu riêng tư.', 64, 1990, 24);
  const blob =
    format === 'pdf'
      ? await pdf(canvas)
      : await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  saveBlob(blob, 'zivyra.' + format);
}
function saveBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export async function slip(data) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1754;
  const g = canvas.getContext('2d');
  g.fillStyle = '#fbf6e9';
  g.fillRect(0, 0, 1240, 1754);
  g.strokeStyle = '#af8841';
  g.lineWidth = 2;
  for (const n of [46, 56]) g.strokeRect(n, n, 1240 - 2 * n, 1754 - 2 * n);
  g.textAlign = 'center';
  function line(text, y, size = 30, color = '#282019', x = 620, w = 1040) {
    g.fillStyle = color;
    g.font = size + 'px system-ui';
    g.fillText(text, x, y, w);
  }
  const red = '#923c31',
    gold = '#866224';
  line('Z I V Y R A     ✦     T H I Ê N   T H Ư', 152, 27, gold);
  line('PHIẾU XĂM KINH DỊCH', 256, 62, red);
  line(data.origin + ' · ' + data.time, 322, 27);
  const wrap = (text, size) => {
    g.font = size + 'px system-ui';
    const rows = [''];
    for (const word of text.split(/\s+/)) {
      const more = (rows.at(-1) + ' ' + word).trim();
      if (rows.at(-1) && g.measureText(more).width > 1000) rows.push(word);
      else rows[rows.length - 1] = more;
    }
    return rows;
  };
  wrap(data.question, 27).forEach((t, i) => line(t, 390 + i * 35, 27));
  const figures = [data.main, data.support, data.next].filter(Boolean);
  for (const [i, part] of figures.entries()) {
    const x = 620 + (i - (figures.length - 1) / 2) * 355;
    line(['QUẺ CHỦ', 'QUẺ HỖ', 'QUẺ BIẾN'][i], 602, 24, gold, x);
    line(part.title, 655, 32, red, x, 330);
    line(part.pair, 704, 23, gold, x, 330);
    part.bits.forEach((yang, j) => {
      g.fillStyle = !i && data.moving.includes(j + 1) ? red : '#302a23';
      const y = 953 - 39 * j;
      if (yang) g.fillRect(x - 108, y, 216, 19);
      else for (const dx of [-108, 12]) g.fillRect(x + dx, y, 96, 19);
    });
  }
  line(
    'Hào từ dưới lên   ·   ' +
      data.values.join('   ') +
      '       |       Động   ·   ' +
      (data.moving.join(', ') || 'Không có'),
    1042,
    28,
  );
  line(data.order, 1099, 26, red);
  line('GỢI Ý CHIÊM NGHIỆM', 1170, 25, gold);
  const content = [
    data.note || data.main.text,
    data.note ? null : data.next?.text,
    data.method,
    data.advice,
  ].filter(Boolean);
  let size = 26;
  const layout = () => content.map((t) => wrap(t, size));
  while (layout().flat().length * (size + 6) + content.length * 13 > 387 && size > 16) size--;
  let y = 1216;
  for (const rows of layout()) {
    for (const t of rows) {
      line(t, y, size);
      y += size + 6;
    }
    y += 13;
  }
  line('Gợi ý do ZIVYRA biên soạn để tham khảo, không dự báo kết quả.', 1630, 24, gold);
  saveBlob(await pdf(canvas), 'zivyra-phieu-xam.pdf');
}
