/* Song ngữ Việt – Anh cho giao diện. Chữ gốc là tiếng Việt; khi chọn EN, mọi chữ hiển thị
   (kể cả chữ do mã sinh ra và chữ trên biểu đồ) được dịch qua bảng dưới đây. */
(function () {
  const D = {
    // màn tải, đăng nhập
    'DIGITAL TWIN BỜ BIỂN MỸ KHÊ': 'MY KHE BEACH DIGITAL TWIN',
    'Trường Đại học Thủy lợi': 'Thuyloi University',
    'Trường Đại học Thủy lợi · Đà Nẵng': 'Thuyloi University · Da Nang',
    'Đăng nhập': 'Sign in',
    'Tài khoản': 'Username', 'Mật khẩu': 'Password',
    'Đang tải dữ liệu địa hình và mô phỏng…': 'Loading terrain and simulation data…',
    'Dữ liệu đã sẵn sàng — mời đăng nhập': 'Data ready — please sign in',
    'Sai tài khoản hoặc mật khẩu': 'Wrong username or password',
    // thanh đầu
    '▶ Trình chiếu': '▶ Present',
    '💧 Ẩn nước': '💧 Hide water', '🏔 Hiện nước': '🏔 Show water',
    'Bắc 0°': 'North 0°', 'Ngang bờ': 'Cross-shore',
    // kịch bản
    'Dòng rip ngày 15/03/2026': 'Rip current on 15 Mar 2026',
    'Đường trôi của phao 15/03/2026': 'Drifter tracks, 15 Mar 2026',
    'Dòng chảy tầng mặt': 'Surface-layer current',
    'Dòng ngầm sát đáy': 'Near-bed undertow',
    'Trường sóng ven bờ': 'Nearshore wave field',
    'Gió mùa Đông Bắc — xói bồi bãi': 'Northeast monsoon — beach erosion and accretion',
    'Bão mạnh (giả định)': 'Severe typhoon (hypothetical)',
    'Mùa hè sóng êm': 'Calm summer waves',
    'Sóng cao 2,15 m, chu kỳ 11 giây, gió 8,5 m/s · mô phỏng minh hoạ, chưa kiểm định độc lập': 'Wave height 2.15 m, period 11 s, wind 8.5 m/s · illustrative simulation, not independently validated',
    'Dòng chảy có tính phần trôi do sóng · so với phao GPS thực đo còn sai khác · minh hoạ': 'Current including wave-induced drift · still differs from measured GPS drifters · illustrative',
    'Mô phỏng chi tiết từng con sóng trong 12 phút · tầng mặt · minh hoạ': 'Wave-resolving simulation over 12 minutes · surface layer · illustrative',
    'Dòng sát đáy chảy ngược ra biển dưới sóng đổ · minh hoạ': 'Near-bed return flow heading offshore under breaking waves · illustrative',
    'Sóng lan truyền từ ngoài khơi vào bờ · chưa khớp tốt với số đo tại trạm B · minh hoạ': 'Waves propagating from offshore to the beach · does not yet match measurements at Station B well · illustrative',
    'Kịch bản gió mùa Đông Bắc, sóng cao 2,8 m · xói – bồi chỉ để minh hoạ': 'Northeast monsoon scenario, wave height 2.8 m · erosion and accretion shown for illustration only',
    'Sóng cao 4,2 m, nước dâng 0,85 m · xói bãi chỉ để minh hoạ': 'Wave height 4.2 m, storm surge 0.85 m · beach erosion shown for illustration only',
    'Sóng thấp 0,85 m, chu kỳ 6,5 giây · dòng rip yếu, bãi ổn định': 'Low waves 0.85 m, period 6.5 s · weak rip currents, stable beach',
    'NGUY HIỂM CAO': 'HIGH DANGER', 'DÒNG TẦNG MẶT MẠNH': 'STRONG SURFACE CURRENT', 'DÒNG NGẦM MẠNH': 'STRONG UNDERTOW',
    'SÓNG VỠ MẠNH': 'HEAVY BREAKING WAVES', 'XÓI LỞ GIÓ MÙA': 'MONSOON EROSION', 'CẤM BIỂN': 'BEACH CLOSED', 'TƯƠNG ĐỐI AN TOÀN': 'RELATIVELY SAFE',
    // bảng số liệu
    'Số liệu tại điểm & góc nhìn': 'Point data & views',
    '✕ Đóng': '✕ Close',
    '🗺 Toàn cảnh 4,4 km': '🗺 Overview 4.4 km', '🎯 Lạch rip chính': '🎯 Main rip channel',
    '📡 Trạm đo sóng': '📡 Wave stations', '🏙 Đô thị 3D': '🏙 3D city',
    'Di chuột lên mặt biển để đọc số liệu tại điểm.': 'Move the pointer over the sea to read values at a point.',
    'Mực nước': 'Water level', 'Độ sâu nước': 'Water depth', 'Tốc độ dòng chảy': 'Current speed',
    'Dòng ngang bờ (+ ra biển)': 'Cross-shore (+ offshore)', 'Chiều cao sóng': 'Wave height',
    'Xói (−) / bồi (+) đáy': 'Bed change (− erosion)', 'Cao độ đáy (đo 01/2025)': 'Bed level (Jan 2025)',
    'Nguồn địa hình': 'Terrain source', 'Mô phỏng': 'Model', 'Đo': 'Measured',
    'Đo sâu hồi âm': 'Echo sounding', 'Quét LiDAR': 'LiDAR scan', 'Ngoài khơi': 'Offshore', 'Trên cạn': 'On land',
    '✂ Chọn 2 điểm trên mặt biển hoặc bấm mặt cắt mẫu:': '✂ Pick 2 points on the sea, or use a preset section:',
    'Qua lạch rip': 'Across the rip channel', 'Qua mũi bãi': 'Across the cusp horn',
    'Mặt cắt qua lạch rip': 'Section across the rip channel', 'Mặt cắt qua mũi bãi': 'Section across the cusp horn',
    '🗺 Bản đồ vị trí': '🗺 Location map', 'Bấm lên bản đồ con để di chuyển nhanh': 'Tap the map to jump there',
    // bảng lớp hiển thị
    '🎨 Lớp hiển thị': '🎨 Display layers',
    'Nền': 'Base', 'Kịch bản': 'Scenario', 'Màu nước': 'Colour', 'Lưới tính': 'Grid',
    'Ảnh vệ tinh 0,5 m': 'Satellite image 0.5 m', 'Địa hình đo 01/2025': 'Surveyed terrain Jan 2025', 'Địa hình đo 05/2024': 'Surveyed terrain May 2024',
    'Thay đổi địa hình giữa hai đợt đo': 'Terrain change between the two surveys', 'Nguồn số liệu địa hình': 'Terrain data sources',
    'Dòng ra biển (đỏ) / vào bờ (xanh)': 'Offshore (red) / onshore (blue) current', 'Xói – bồi đáy (mô phỏng)': 'Bed erosion – accretion (model)',
    'Mặt biển tự nhiên': 'Natural sea surface',
    'Tắt': 'Off', 'Lưới mô phỏng dòng ven bờ': 'Nearshore current model grid', 'Lưới mô phỏng từng con sóng': 'Wave-resolving model grid',
    'Lưới mô phỏng sóng vùng rộng': 'Regional wave model grid', 'Cả ba vùng tính': 'All three model domains',
    'Tốc độ dòng chảy (mô phỏng)': 'Current speed (model)', 'Chiều cao sóng (mô phỏng)': 'Wave height (model)',
    'Dòng ngang bờ (xanh: vào bờ · đỏ: ra biển)': 'Cross-shore current (blue: onshore · red: offshore)',
    'Xói – bồi đáy mô phỏng (xanh: xói · đỏ: bồi)': 'Modelled bed change (blue: erosion · red: accretion)',
    'Mặt biển tự nhiên và bọt sóng vỡ': 'Natural sea surface and breaking-wave foam',
    'Cao độ địa hình đo 01/2025': 'Surveyed elevation Jan 2025', 'Cao độ địa hình đo 05/2024': 'Surveyed elevation May 2024',
    'Ảnh vệ tinh phủ trên địa hình': 'Satellite image draped on terrain',
    '−1,2 m (Xói)': '−1.2 m (erosion)', '+1,2 m (Bồi)': '+1.2 m (accretion)', '0,0 m (bờ)': '0.0 m (shore)',
    'Đáy biển': 'Seabed', 'Bãi cát': 'Beach', 'Đô thị': 'City', 'Đới vỡ sóng': 'Surf zone', 'Bọt trắng': 'White foam',
    'Số vệt': 'Streaks', 'Độ sáng': 'Brightness', 'Tốc độ': 'Speed', 'Độ cao': 'Height',
    'Bầu trời & Thời tiết': 'Sky & weather',
    'Sáng sớm': 'Dawn', '☀ Ban ngày': '☀ Day', '🌅 Hoàng hôn': '🌅 Sunset', 'Chiều muộn': 'Dusk', '✨ Đêm': '✨ Night', '🌧 Mưa bão': '🌧 Storm rain',
    'Ban ngày': 'Day', 'Hoàng hôn': 'Sunset', 'Đêm': 'Night',
    '💧 Hiện mặt nước': '💧 Water surface', 'Vệt dòng': 'Flow streaks', 'Sóng vỡ': 'Breaking waves', '💨 Gió': '💨 Wind',
    'Nhà 3D': '3D buildings', 'Dừa, chòi & phao': 'Palms, huts & buoys', 'Trạm đo': 'Stations', 'Tên lạch rip': 'Rip channel names',
    'Điểm trích mô phỏng': 'Model output points',
    // mặt cắt, số đo
    '✂ Mặt cắt địa hình, chiều cao sóng và dòng ngang bờ': '✂ Section: terrain, wave height and cross-shore current',
    '📊 Số đo hiện trường và so sánh với mô phỏng': '📊 Field measurements compared with the model',
    'Sóng đo và mô phỏng 05/2024': 'Waves: measured vs model, May 2024', 'Sóng đo và mô phỏng 01/2024': 'Waves: measured vs model, Jan 2024',
    'Dao động mặt nước (mô phỏng)': 'Water surface oscillation (model)', 'Phổ sóng': 'Wave spectrum',
    'Dòng chảy đo 15/03/2026': 'Measured current, 15 Mar 2026', 'Khí hậu sóng 24 năm': '24-year wave climate',
    '▬ Địa hình': '▬ Terrain', '▬ Chiều cao sóng': '▬ Wave height', '┄ Tầng mặt | ▬ Sát đáy': '┄ Surface | ▬ Near bed',
    '▬ Dòng ngang bờ (+ ra biển)': '▬ Cross-shore current (+ offshore)',
    '●— Trạm B: tương quan 0,83 · sai số 0,08 m': '●— Station B: correlation 0.83 · error 0.08 m',
    '●— Trạm C: tương quan 0,81': '●— Station C: correlation 0.81', '┄ Thuỷ triều đo': '┄ Measured tide',
    '●— Trạm B, 01/2024: tương quan 0,79 · sai số 0,13 m': '●— Station B, Jan 2024: correlation 0.79 · error 0.13 m',
    '270 giây': '270 s', '— xa bờ': '— offshore', '— điểm 2': '— point 2', '— điểm 4': '— point 4', '— gần bờ': '— near shore',
    '— Dòng ngang bờ đo được (m/s)': '— Measured cross-shore current (m/s)',
    '■ Rip dạng xoáy kín (%)': '■ Closed-cell rips (%)', '■ Rip uốn khúc (%) — số liệu sóng 24 năm': '■ Meandering rips (%) — 24-year wave data',
    // thanh kịch bản
    'Dòng rip 15/03': 'Rip 15 Mar', 'Phao trôi': 'Drifters', 'Tầng mặt': 'Surface', 'Dòng ngầm': 'Undertow', 'Sóng': 'Waves',
    'Gió mùa Đông Bắc': 'NE monsoon', 'Bão': 'Typhoon',
    '✂ Mặt cắt': '✂ Section', '📊 Số đo': '📊 Measurements', '🛟 Thả phao': '🛟 Release float', '↻ Quay': '↻ Orbit',
    'Lớp': 'Layers', 'Số liệu': 'Data', 'Bản đồ': 'Map',
    // nhãn 3D
    'Lạch rip chính (đo 15/03/2026)': 'Main rip channel (measured 15 Mar 2026)', 'Lạch rip': 'Rip channel', 'Mũi bãi': 'Cusp horn',
    'Phao đo sóng': 'Wave buoy', 'Điểm trích': 'Output point', 'Máy đo dòng chảy': 'Current meter',
    // nhãn tin cậy
    'Trình diễn nghiên cứu · mô phỏng minh hoạ · ⓘ': 'Research demo · illustrative simulation · ⓘ',
    'Bản trình diễn nghiên cứu · Đới sóng đổ (cách bờ 0–200 m) chưa có số đo đáy: địa hình ở dải này là nội suy · Trường dòng/sóng là mô phỏng minh hoạ, chưa kiểm định độc lập · Không thay thế cảnh báo chính thức':
      'Research demonstration · No bed survey exists in the surf zone (0–200 m from shore): terrain there is interpolated · Current and wave fields are illustrative simulations, not independently validated · Not a substitute for official warnings',
    'Bản trình diễn nghiên cứu · đới sóng đổ 0–200 m là địa hình nội suy · trường dòng/sóng là mô phỏng minh hoạ':
      'Research demonstration · surf-zone terrain (0–200 m) is interpolated · current and wave fields are illustrative simulations',
    // trình chiếu
    '✕ Thoát': '✕ Exit',
    'Bờ biển Mỹ Khê — Đà Nẵng': 'My Khe Beach — Da Nang',
    'Ảnh vệ tinh 0,5 m · địa hình đo thực tế · đô thị 3D': 'Satellite image 0.5 m · surveyed terrain · 3D city',
    'Dòng rip tại lạch chính — đo ngày 15/03/2026': 'Rip current at the main channel — measured 15 Mar 2026',
    'Sóng cao 2,15 m · chu kỳ 11 giây · vệt màu: tốc độ dòng chảy (mô phỏng)': 'Wave height 2.15 m · period 11 s · colour streaks: current speed (model)',
    'Vùng sóng đổ và bãi tắm': 'Surf zone and bathing beach',
    'Máy đo dòng chảy · phao trôi GPS · phao đo sóng ngày 15/03/2026': 'Current meter · GPS drifters · wave buoy on 15 Mar 2026',
    'Trạm đo sóng – dòng chảy A, B, C': 'Wave and current stations A, B, C',
    '4 đợt đo 10/2022 – 12/2024 · sóng ngoài khơi truyền vào bờ': '4 field campaigns Oct 2022 – Dec 2024 · offshore waves travelling to the beach',
    'Hoàng hôn trên Mỹ Khê': 'Sunset over My Khe',
    'Đô thị ven biển và tuyến bãi tắm 4,4 km': 'The seafront city and 4.4 km of bathing beach',
    'Hoàn lưu ven bờ vẫn hoạt động khi sóng gió mùa Đông Bắc': 'Nearshore circulation stays active under northeast monsoon waves',
    'Mỹ Khê về đêm': 'My Khe by night',
    'Digital twin: số đo · địa hình · mô phỏng trên cùng một nền': 'Digital twin: measurements · terrain · simulation on one base',
    // thuộc tính
    'Về màn hình mở đầu': 'Back to the opening view', 'Bấm kim la bàn để đặt hướng Bắc lên trên': 'Click the needle to put north up',
    'Bấm vào vị trí bất kỳ để bay camera tới đó': 'Click anywhere to fly the camera there',
    'Cảnh trước': 'Previous scene', 'Tạm dừng / tiếp tục': 'Pause / resume', 'Cảnh sau': 'Next scene',
    'Digital Twin bờ biển Mỹ Khê — Đà Nẵng': 'My Khe Beach Digital Twin — Da Nang'
  };
  const so = s => s.replace(/(\d),(\d)/g, '$1.$2');
  const R = [
    [/^MINH HOẠ · (.+)$/, m => 'ILLUSTRATIVE · ' + (D[m[1]] || m[1])],
    [/^(.+) · sóng cao ([\d,]+) m$/, m => (D[m[1]] || m[1]) + ' · wave height ' + so(m[2]) + ' m'],
    [/^Toạ độ VN-2000: (\d+) m Đông, (\d+) m Bắc$/, m => 'VN-2000 coordinates: E ' + m[1] + ' m, N ' + m[2] + ' m'],
    [/^✂ Mặt cắt dài (\d+) m — địa hình · chiều cao sóng · dòng ngang bờ$/, m => '✂ Section ' + m[1] + ' m long — terrain · wave height · cross-shore current'],
    [/^Dao động mặt nước tại điểm sâu ([\d.,]+) m · chiều cao sóng ([\d.,]+) m · sóng dài chiếm ([\d.,]+)%$/, m => 'Water surface oscillation at ' + so(m[1]) + ' m depth · wave height ' + so(m[2]) + ' m · long waves ' + so(m[3]) + '%'],
    [/^Sâu ([\d.,]+) m$/, m => 'Depth ' + so(m[1]) + ' m'],
    [/^Trạm ([A-Z]) \(sâu ([\d.,]+) m\)$/, m => 'Station ' + m[1] + ' (depth ' + so(m[2]) + ' m)'],
    [/^v(\d+) · ([\d\/]+) · Ảnh nền: Esri World Imagery$/, m => 'v' + m[1] + ' · ' + m[2] + ' · Imagery: Esri World Imagery'],
    [/^(.+) — (.+)$/, m => (D[m[1]] && D[m[2]]) ? D[m[1]] + ' — ' + D[m[2]] : null]
  ];
  const coDau = /[À-ÖØ-öø-ỹ]/;
  function dich(s) {
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), k = m[2].replace(/\s+/g, ' ');
    if (!k) return s;
    let t = D[k];
    if (t === undefined) for (const [re, f] of R) { const x = k.match(re); if (x) { t = f(x); if (t != null) break; t = undefined; } }
    if (t === undefined) { if (coDau.test(k)) return s; t = so(k); }
    return m[1] + t + m[3];
  }
  let LANG = 'vi';
  try { LANG = localStorage.getItem('mk_lang') || 'vi'; } catch (e) {}
  if (/[?&]lang=en/.test(location.search)) LANG = 'en';
  if (/[?&]lang=vi/.test(location.search)) LANG = 'vi';
  window.NGON_NGU = () => LANG;

  function xuChu(n) {
    const cur = n.nodeValue;
    if (n.__en === cur) return;
    n.__vi = cur; n.__en = undefined;
    if (LANG === 'en') { const t = dich(cur); if (t !== cur) { n.__en = t; n.nodeValue = t; } }
  }
  const THUOC = ['placeholder', 'title', 'alt'];
  function xuPhanTu(el) {
    if (el.nodeType !== 1) return;
    THUOC.forEach(a => {
      if (!el.hasAttribute(a)) return;
      const key = '__vi_' + a;
      if (el[key] === undefined) el[key] = el.getAttribute(a);
      el.setAttribute(a, LANG === 'en' ? dich(el[key]) : el[key]);
    });
  }
  function quet(goc) {
    if (goc.nodeType === 3) { xuChu(goc); return; }
    if (goc.nodeType !== 1 || goc.tagName === 'SCRIPT' || goc.tagName === 'STYLE') return;
    xuPhanTu(goc); goc.querySelectorAll('[placeholder],[title],[alt]').forEach(xuPhanTu);
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const ds = []; while (w.nextNode()) ds.push(w.currentNode);
    ds.forEach(xuChu);
  }
  function veViet(goc) {
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
    const ds = []; while (w.nextNode()) ds.push(w.currentNode);
    ds.forEach(n => { if (n.__en !== undefined && n.__en === n.nodeValue) { n.__en = undefined; n.nodeValue = n.__vi; } });
  }
  function capNhatNut() {
    document.documentElement.lang = LANG;
    document.title = LANG === 'en' ? D['Digital Twin bờ biển Mỹ Khê — Đà Nẵng'] : 'Digital Twin bờ biển Mỹ Khê — Đà Nẵng';
    document.querySelectorAll('.nut-ngon-ngu').forEach(b => { b.textContent = LANG === 'en' ? 'Tiếng Việt' : 'English'; b.__khongDich = true; });
  }
  window.doiNgonNgu = to => {
    LANG = to || (LANG === 'en' ? 'vi' : 'en');
    try { localStorage.setItem('mk_lang', LANG); } catch (e) {}
    if (LANG === 'vi') veViet(document.body);
    quet(document.body); capNhatNut();
    window.dispatchEvent(new Event('doi-ngon-ngu'));
  };

  // chữ trên biểu đồ (canvas)
  const ft = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (t, ...a) { return ft.call(this, (LANG === 'en' && typeof t === 'string') ? dich(t) : t, ...a); };

  function khoiDong() {
    quet(document.body); capNhatNut();
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') { if (!(m.target.parentNode && m.target.parentNode.__khongDich)) xuChu(m.target); }
        else m.addedNodes.forEach(n => { if (!(n.parentNode && n.parentNode.__khongDich)) quet(n); });
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  if (document.body) khoiDong(); else document.addEventListener('DOMContentLoaded', khoiDong);
  document.addEventListener('DOMContentLoaded', capNhatNut);
})();
