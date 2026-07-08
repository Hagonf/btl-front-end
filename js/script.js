$(function () {

  /* === KHỞI TẠO DỮ LIỆU TỪ ADMIN (LOCAL STORAGE) === */
  const KhoaLuuTru = 'KhoDuLieuSanPham';
  let DanhSachTatCaSanPham = [];

  function LayDuLieuSanPhamMau() {
    return [
      { id: 1, name: 'Polo Lacoste L.12.12', price: 459000, category: 'Áo Thun / Polo', stock: 42, image: 'img/Polo_Nau.jpg', sizes: ['M', 'L', 'XL'], colors: ['Be', 'Đen'], oldPrice: 550000, badge: 'Hot', gender: 'Nam' },
      { id: 2, name: 'Áo Polo Nam Mắt Chim Ngắn Tay Nẹp Che Cúc', price: 680000, category: 'Áo Thun / Polo', stock: 15, image: 'img/Polo_Cyan.jpg', sizes: ['M', 'L', 'XL'], colors: ['Xanh lam', 'Trắng'], oldPrice: 750000, badge: 'Mới', gender: 'Nam' },
      { id: 3, name: 'Quần Âu Cạp Cài Dáng Slim Ôm Vừa 7175', price: 750000, category: 'Quần', stock: 20, image: 'img/Quan_Au_Den.jpg', sizes: ['36', '37', '38', '39', '40'], colors: ['Đen', 'Xám'], oldPrice: 900000, badge: 'Bán chạy', gender: 'Nam' },
      { id: 4, name: 'Solace - Summer Collection | S"26', price: 520000, category: 'Váy / Đầm', stock: 10, image: 'img/Vay_Be.jpg', sizes: ['S', 'M', 'L'], colors: ['Be', 'Trắng'], badge: 'Giới hạn', gender: 'Nữ' },
      { id: 5, name: 'ĐẦM LINN ĐEN', price: 595000, category: 'Váy / Đầm', stock: 8, image: 'img/Vay_Den.jpg', sizes: ['S', 'M'], colors: ['Đen'], oldPrice: 650000, gender: 'Nữ' },
      { id: 6, name: 'Áo khoác dạ cổ tròn', price: 499000, category: 'Áo Khoác / Len', stock: 25, image: 'img/Ao_Khoac_Xam.jpg', sizes: ['M', 'L', 'XL'], colors: ['Xám', 'Đen'], gender: 'Nữ' },
      { id: 7, name: 'Áo lông cừu cổ bẻ dài tay dáng ngắn', price: 695000, category: 'Áo Khoác / Len', stock: 0, image: 'img/Ao_Khoac_Be.jpg', sizes: ['S', 'M', 'L'], colors: ['Be'], badge: 'Sale', gender: 'Nữ' },
      { id: 8, name: 'Quần bơi nam Swimming Trunks Coolmate', price: 620000, category: 'Đồ Bơi', stock: 30, image: 'img/Quan_Boi_Xanh_Nam.jpg', sizes: ['M', 'L', 'XL'], colors: ['Xanh dương'], gender: 'Nam' }
    ];
  }

  try {
    let DuLieuKho = localStorage.getItem(KhoaLuuTru);
    if (DuLieuKho) {
      DanhSachTatCaSanPham = JSON.parse(DuLieuKho);
    } else {
      DanhSachTatCaSanPham = LayDuLieuSanPhamMau();
      localStorage.setItem(KhoaLuuTru, JSON.stringify(DanhSachTatCaSanPham));
    }
  } catch (e) {
    DanhSachTatCaSanPham = LayDuLieuSanPhamMau();
  }

  /* === DỮ LIỆU GIAO DIỆN (Tĩnh) === */
  const DanhSachDanhMuc = [
    { image: 'img/Hang_moi_ve.png', label: 'HÀNG MỚI VỀ' },
    { image: 'img/Vay_Be.jpg', label: 'BỘ SƯU TẬP SỰ KIỆN' },
    { image: 'img/Top_Ban-Chay.png', label: 'TOP BÁN CHẠY' },
    { image: 'img/Vong_Tay_Pandora_Hong.jpg', label: 'ĐỘC QUYỀN ONLINE' },
    { image: 'img/Ao_Boi_Nu_Den_1.jpg', label: 'BỘ SƯU TẬP ĐỒ BƠI' },
    { image: 'img/Dong_Ho_Nu_Carnival.png', label: 'BỘ SƯU TẬP HỢP TÁC' },
  ];

  const SanPhamXuHuong = [
    { image: 'img/Polo_Nau.jpg', name: 'Polo Lacoste L.12.12', price: '459.000₫' },
    { image: 'img/Polo_Cyan.jpg', name: 'Áo Polo Nam Mắt Chim Ngắn Tay Nẹp Che Cúc', price: '680.000₫' },
    { image: 'img/Quan_Au_Den.jpg', name: 'Quần Âu Cạp Cài Dáng Slim Ôm Vừa 7175', price: '750.000₫' },
    { image: 'img/Vay_Be.jpg', name: 'Solace - Summer Collection | S"26', price: '520.000₫' },
    { image: 'img/Vay_Den.jpg', name: 'ĐẦM LINN ĐEN', price: '595.000₫' },
    { image: 'img/Ao_Khoac_Xam.jpg', name: 'Áo khoác dạ cổ tròn', price: '499.000₫' },
    { image: 'img/Ao_Khoac_Be.jpg', name: 'Áo lông cừu cổ bẻ dài tay dáng ngắn', price: '695.000₫' },
    { image: 'img/Quan_Boi_Xanh_Nam.jpg', name: 'Quần bơi nam Swimming Trunks Coolmate', price: '620.000₫' },
  ];

  const DanhSachMauSac = [
    { ten: 'Trắng', maHex: '#ffffff', vien: '#ccc' },
    { ten: 'Đen', maHex: '#1a1a1a' },
    { ten: 'Đỏ', maHex: '#e03030' },
    { ten: 'Hồng', maHex: '#ff8fab' },
    { ten: 'Xanh lá', maHex: '#2a8c4a' },
    { ten: 'Xanh dương', maHex: '#2563eb' },
    { ten: 'Vàng', maHex: '#f5c842' },
    { ten: 'Tím', maHex: '#9333ea' },
    { ten: 'Be', maHex: '#e8d5b7' },
    { ten: 'Xám', maHex: '#9ca3af' },
    { ten: 'Cam', maHex: '#f97316' },
    { ten: 'Xanh lam', maHex: '#38bdf8' },
  ];

  const DanhSachKichCo = ['XS','S','M','L','XL','XXL','36','37','38','39','40','41','42'];

  const CacDanhMucHienTai = ['Áo Thun / Polo', 'Quần', 'Váy / Đầm', 'Áo Khoác / Len', 'Đồ Bơi', 'Phụ Kiện'];

  const MauSacNhan = {
    'Mới': '#1a6c3c', 'Hot': '#e03030', 'Sale': '#e03030',
    'Bán chạy': '#d97706', 'Giới hạn': '#7c3aed',
  };

  /* === TRẠNG THÁI HIỆN TẠI === */
  let TrangThaiBoLoc = { DanhMuc: 'Tất Cả', KichCo: [], MauSac: [], GiaThap: '', GiaCao: '', GioiTinh: 'Tất Cả', TuKhoa: '' };
  let GiaTriSapXep = 'default';
  let GioHangMua = [];
  let SanPhamChoThanhToan = null, KichCoCho = null;

  const BanDoMauMap = Object.fromEntries(DanhSachMauSac.map(m => [m.ten, m]));
  const DinhDangTien = n => n.toLocaleString('vi-VN') + '₫';

  /* === KHỞI TẠO HIỂN THỊ GIAO DIỆN === */
  $('#categoryGrid').html(DanhSachDanhMuc.map(({ image, label }) =>
    `<div class="category-card"><div class="img-box"><img src="${image}" alt="${label}"></div><div class="label">${label}</div></div>`
  ).join(''));

  $('#trendTrack').html(SanPhamXuHuong.map(({ image, name, price }) =>
    `<div class="product-card"><div class="product-img-box"><img src="${image}" alt="${name}"></div><div class="product-name">${name}</div><div class="product-price">${price}</div></div>`
  ).join(''));

  /* === VÒNG LẶP SẢN PHẨM XU HƯỚNG === */
  const HienThiToiDa = 5;
  let ChiSoXuHuong = 0;
  const LayChieuRongThe = () => { const The = document.querySelector('#trendTrack .product-card'); return The ? The.offsetWidth + 24 : 0; };
  function CapNhatVongLap() {
    const GioiHanMax = Math.max(0, SanPhamXuHuong.length - HienThiToiDa);
    ChiSoXuHuong = Math.min(Math.max(ChiSoXuHuong, 0), GioiHanMax);
    $('#trendTrack').css('transform', `translateX(-${ChiSoXuHuong * LayChieuRongThe()}px)`);
    $('#trendPrev').css('opacity', ChiSoXuHuong === 0  ? '.35' : '1');
    $('#trendNext').css('opacity', ChiSoXuHuong >= GioiHanMax ? '.35' : '1');
  }
  $('#trendNext').on('click', () => { ChiSoXuHuong++; CapNhatVongLap(); });
  $('#trendPrev').on('click', () => { ChiSoXuHuong--; CapNhatVongLap(); });
  $(window).on('resize', CapNhatVongLap);
  CapNhatVongLap();

  /* === GIAO DIỆN BỘ LỌC === */
  const DanhSachGioiTinh = ['Tất Cả', 'Nam', 'Nữ'];
  function TaoGiaoDienBoLoc() {
    let genderHtml = DanhSachGioiTinh.map(gt =>
      `<button class="filter-gender-btn${TrangThaiBoLoc.GioiTinh === gt ? ' active' : ''}" data-gender="${gt}">${gt === 'Tất Cả' ? 'TẤT CẢ' : (gt === 'Nam' ? 'ĐỒ NAM' : 'ĐỒ NỮ')}</button>`
    ).join('');
    $('#genderTabs').html(genderHtml);

    let TheHtmlDanhMuc = `<div class="filter-cat-item${TrangThaiBoLoc.DanhMuc === 'Tất Cả' ? ' active' : ''}" data-cat="Tất Cả"><span>Tất Cả</span><span class="filter-cat-count">${DanhSachTatCaSanPham.length}</span></div>`;
    
    CacDanhMucHienTai.forEach(dm => {
      const SoLuong = DanhSachTatCaSanPham.filter(sp => sp.category === dm).length;
      TheHtmlDanhMuc += `<div class="filter-cat-item${TrangThaiBoLoc.DanhMuc === dm ? ' active' : ''}" data-cat="${dm}"><span>${dm}</span><span class="filter-cat-count">${SoLuong}</span></div>`;
    });
    $('#filterCatList').html(TheHtmlDanhMuc);

    $('#filterSizeGrid').html(DanhSachKichCo.map(KichCo =>
      `<button class="filter-size-btn${TrangThaiBoLoc.KichCo.includes(KichCo) ? ' active' : ''}" data-size="${KichCo}">${KichCo}</button>`
    ).join(''));

    $('#filterColorList').html(DanhSachMauSac.map(({ ten, maHex, vien }) =>
      `<div class="filter-color-btn${TrangThaiBoLoc.MauSac.includes(ten) ? ' active' : ''}" data-color="${ten}" title="${ten}" style="background:${maHex}${vien ? `;border-color:${vien}` : ''}"></div>`
    ).join(''));
  }

  /* === LỌC SẢN PHẨM === */
  function LaySanPhamDaLoc() {
    return [...DanhSachTatCaSanPham]
      .filter(sp => TrangThaiBoLoc.DanhMuc === 'Tất Cả' || sp.category === TrangThaiBoLoc.DanhMuc)
      .filter(sp => TrangThaiBoLoc.GioiTinh === 'Tất Cả' || sp.gender === TrangThaiBoLoc.GioiTinh || !sp.gender)
      .filter(sp => !TrangThaiBoLoc.KichCo.length || TrangThaiBoLoc.KichCo.some(k => sp.sizes && sp.sizes.includes(k)))
      .filter(sp => !TrangThaiBoLoc.MauSac.length || TrangThaiBoLoc.MauSac.some(m => sp.colors && sp.colors.includes(m)))
      .filter(sp => TrangThaiBoLoc.GiaThap === '' || isNaN(TrangThaiBoLoc.GiaThap) || sp.price >= Number(TrangThaiBoLoc.GiaThap))
      .filter(sp => TrangThaiBoLoc.GiaCao === '' || isNaN(TrangThaiBoLoc.GiaCao) || sp.price <= Number(TrangThaiBoLoc.GiaCao))
      .filter(sp => !TrangThaiBoLoc.TuKhoa || sp.name.toLowerCase().includes(TrangThaiBoLoc.TuKhoa.toLowerCase()))
      .sort((a, b) =>
        GiaTriSapXep === 'price-asc'  ? a.price - b.price :
        GiaTriSapXep === 'price-desc' ? b.price - a.price :
        GiaTriSapXep === 'name-asc'   ? a.name.localeCompare(b.name, 'vi') : a.id - b.id
      );
  }

  function HienThiSanPhamRaLuoi() {
    const SanPhamDaLoc = LaySanPhamDaLoc();
    $('#resultCount').text(`${SanPhamDaLoc.length} sản phẩm`);
    if (!SanPhamDaLoc.length) {
      $('#productGrid').html('<div class="no-products"><span>😕</span>Không tìm thấy sản phẩm nào.<br><small>Thử điều chỉnh bộ lọc của bạn.</small></div>');
      return;
    }
    $('#productGrid').html(SanPhamDaLoc.map(sp => {
      const HienThiMauHtml = (sp.colors || []).slice(0,4).map(mau => {
        const ThongTinMau = BanDoMauMap[mau] || {};
        return `<div class="mini-color-dot" title="${mau}" style="background:${ThongTinMau.maHex||'#ccc'}${ThongTinMau.vien?`;border-color:${ThongTinMau.vien}`:''}"></div>`;
      }).join('');
      const NhanKhuyenMaiHtml = sp.badge ? `<div class="grid-product-badge" style="background:${MauSacNhan[sp.badge]||'#1a6c3c'}">${sp.badge}</div>` : '';
      const GiaCuHtml = sp.oldPrice ? `<span class="grid-product-old-price">${DinhDangTien(sp.oldPrice)}</span>` : '';
      
      const DuongDanHinhAnh = sp.image.startsWith('http') ? sp.image : (!sp.image.includes('/') ? `img/${sp.image}` : sp.image);

      return `
        <div class="grid-product-card" data-id="${sp.id}">
          <div class="grid-product-img">
            <img src="${DuongDanHinhAnh}" alt="${sp.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x400?text=Loi+Anh'">
            ${NhanKhuyenMaiHtml}
            <button class="grid-product-quick-add" data-id="${sp.id}">+ Thêm vào giỏ</button>
          </div>
          <div class="grid-product-info">
            <div class="grid-product-category">${sp.category || ''}</div>
            <div class="grid-product-name">${sp.name}</div>
            <div class="grid-product-bottom">
              <div>${GiaCuHtml}<span class="grid-product-price">${DinhDangTien(sp.price)}</span></div>
              <div class="grid-product-colors">${HienThiMauHtml}</div>
            </div>
          </div>
        </div>`;
    }).join(''));
  }

  function HienThiNhanBoLoc() {
    let ChuoiHtml = '';
    if (TrangThaiBoLoc.DanhMuc !== 'Tất Cả') ChuoiHtml += `<div class="filter-tag"> ${TrangThaiBoLoc.DanhMuc}<span class="tag-remove" data-type="category">×</span></div>`;
    if (TrangThaiBoLoc.GioiTinh !== 'Tất Cả') ChuoiHtml += `<div class="filter-tag"> Giới tính: ${TrangThaiBoLoc.GioiTinh}<span class="tag-remove" data-type="gender">×</span></div>`;
    TrangThaiBoLoc.KichCo.forEach(kc => { ChuoiHtml += `<div class="filter-tag"> Size ${kc}<span class="tag-remove" data-type="size" data-val="${kc}">×</span></div>`; });
    TrangThaiBoLoc.MauSac.forEach(ms => { ChuoiHtml += `<div class="filter-tag"> ${ms}<span class="tag-remove" data-type="color" data-val="${ms}">×</span></div>`; });
    if (TrangThaiBoLoc.GiaThap || TrangThaiBoLoc.GiaCao) {
      const NhanGia = (TrangThaiBoLoc.GiaThap ? DinhDangTien(Number(TrangThaiBoLoc.GiaThap)) : '0') + ' – ' + (TrangThaiBoLoc.GiaCao ? DinhDangTien(Number(TrangThaiBoLoc.GiaCao)) : '∞');
      ChuoiHtml += `<div class="filter-tag"> ${NhanGia}<span class="tag-remove" data-type="price">×</span></div>`;
    }
    $('#activeFilters').html(ChuoiHtml);
  }

  function LamMoiGiaoDien() { HienThiNhanBoLoc(); HienThiSanPhamRaLuoi(); }
  function XoaTatCaBoLoc() {
    TrangThaiBoLoc.DanhMuc = 'Tất Cả'; TrangThaiBoLoc.GioiTinh = 'Tất Cả'; TrangThaiBoLoc.KichCo = []; TrangThaiBoLoc.MauSac = [];
    TrangThaiBoLoc.GiaThap = ''; TrangThaiBoLoc.GiaCao = '';
    $('#priceMin, #priceMax').val('');
    TaoGiaoDienBoLoc(); LamMoiGiaoDien();
  }

  /* === SỰ KIỆN BỘ LỌC === */
  $('#genderTabs').on('click', '.filter-gender-btn', function() {
    TrangThaiBoLoc.GioiTinh = $(this).data('gender');
    $('.filter-gender-btn').removeClass('active');
    $(this).addClass('active');
    LamMoiGiaoDien();
  });

  $('#filterCatList').on('click', '.filter-cat-item', function() { TrangThaiBoLoc.DanhMuc = $(this).data('cat'); TaoGiaoDienBoLoc(); LamMoiGiaoDien(); });
  $('#filterSizeGrid').on('click', '.filter-size-btn', function() {
    const kc = $(this).data('size'), ViTri = TrangThaiBoLoc.KichCo.indexOf(kc);
    ViTri === -1 ? TrangThaiBoLoc.KichCo.push(kc) : TrangThaiBoLoc.KichCo.splice(ViTri, 1);
    $(this).toggleClass('active'); LamMoiGiaoDien();
  });
  $('#filterColorList').on('click', '.filter-color-btn', function() {
    const ms = $(this).data('color'), ViTri = TrangThaiBoLoc.MauSac.indexOf(ms);
    ViTri === -1 ? TrangThaiBoLoc.MauSac.push(ms) : TrangThaiBoLoc.MauSac.splice(ViTri, 1);
    $(this).toggleClass('active'); LamMoiGiaoDien();
  });
  $('#btnApplyFilter').on('click', () => { TrangThaiBoLoc.GiaThap = $('#priceMin').val(); TrangThaiBoLoc.GiaCao = $('#priceMax').val(); LamMoiGiaoDien(); });
  $('#btnClearFilter').on('click', XoaTatCaBoLoc);
  $('#activeFilters').on('click', '.tag-remove', function() {
    const { type, val } = $(this).data();
    if (type === 'category') TrangThaiBoLoc.DanhMuc = 'Tất Cả';
    else if (type === 'gender') TrangThaiBoLoc.GioiTinh = 'Tất Cả';
    else if (type === 'size')  TrangThaiBoLoc.KichCo  = TrangThaiBoLoc.KichCo.filter(kc => kc !== val);
    else if (type === 'color') TrangThaiBoLoc.MauSac = TrangThaiBoLoc.MauSac.filter(ms => ms !== val);
    else if (type === 'price') { TrangThaiBoLoc.GiaThap = ''; TrangThaiBoLoc.GiaCao = ''; $('#priceMin, #priceMax').val(''); }
    TaoGiaoDienBoLoc(); LamMoiGiaoDien();
  });
  $('#sortSelect').on('change', function() { GiaTriSapXep = $(this).val(); HienThiSanPhamRaLuoi(); });
  $('#searchInput').on('input', function() { TrangThaiBoLoc.TuKhoa = $(this).val().trim(); HienThiSanPhamRaLuoi(); });

  /* === SỰ KIỆN CLICK NAVBAR ĐƯỜNG DẪN === */
  $('.nav-links').on('click', 'a', function(e) {
    const loai = $(this).data('nav');
    if (!loai) return;

    if (loai === 'nam') {
      TrangThaiBoLoc.GioiTinh = 'Nam';
      TrangThaiBoLoc.DanhMuc = 'Tất Cả';
    } else if (loai === 'nu') {
      TrangThaiBoLoc.GioiTinh = 'Nữ';
      TrangThaiBoLoc.DanhMuc = 'Tất Cả';
    } else if (loai === 'phukien') {
      TrangThaiBoLoc.DanhMuc = 'Phụ Kiện';
      TrangThaiBoLoc.GioiTinh = 'Tất Cả';
    } else if (loai === 'he') {
      TrangThaiBoLoc.DanhMuc = 'Đồ Bơi';
      TrangThaiBoLoc.GioiTinh = 'Tất Cả';
    } else if (loai === 'xuhuong') {
      $('html,body').animate({ scrollTop: $('.trending-section').offset().top - 80 }, 400);
      return;
    } else if (loai === 'uudai') {
      TrangThaiBoLoc.DanhMuc = 'Tất Cả';
      TrangThaiBoLoc.GioiTinh = 'Tất Cả';
    }

    $('html,body').animate({ scrollTop: $('#shopSection').offset().top - 80 }, 400);
    TaoGiaoDienBoLoc(); 
    LamMoiGiaoDien();
  });

  /* === XỬ LÝ GIỎ HÀNG VÀ THANH TOÁN === */
  function CapNhatGiaoDienGioHang() {
    const TongSoLuong = GioHangMua.reduce((Tong, Item) => Tong + Item.qty, 0);
    TongSoLuong ? $('#cartBadge').text(TongSoLuong).show() : $('#cartBadge').hide();
    $('#cartHeaderCount').text(`${TongSoLuong} sản phẩm`);
    if (!GioHangMua.length) { $('#cartEmpty').show(); $('#cartFooter, #cartItems').hide(); return; }
    
    $('#cartEmpty').hide(); $('#cartFooter').show();
    $('#cartItems').show().html(GioHangMua.map((MatHang, ChiSo) => {
      const SpGoc = DanhSachTatCaSanPham.find(x => x.id === MatHang.id);
      return `
        <div class="cart-item" data-idx="${ChiSo}">
          <div class="cart-item-img"><img src="${MatHang.img}" alt="${MatHang.name}"></div>
          <div class="cart-item-info">
            <div class="cart-item-cat">${SpGoc ? SpGoc.category : ''}</div>
            <div class="cart-item-name">${MatHang.name}</div>
            <div class="cart-item-meta">
              <span class="cart-item-tag">Size: ${MatHang.size}</span>
              <span class="cart-item-tag">${MatHang.color}</span>
            </div>
            <div class="cart-item-qty-row">
              <button class="qty-btn qty-minus" data-idx="${ChiSo}">−</button>
              <span class="qty-num">${MatHang.qty}</span>
              <button class="qty-btn qty-plus" data-idx="${ChiSo}">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${DinhDangTien(MatHang.price * MatHang.qty)}</span>
            <button class="cart-item-remove" data-idx="${ChiSo}" title="Xóa">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
            </button>
          </div>
        </div>`;
    }).join(''));
    $('#cartTotal').text(DinhDangTien(GioHangMua.reduce((Tong, Item) => Tong + Item.price * Item.qty, 0)));
  }

  const MoGioHang = () => { $('#cartDrawer, #cartOverlay').addClass('open'); $('body').css('overflow','hidden'); };
  const DongGioHang = () => { $('#cartDrawer, #cartOverlay').removeClass('open'); $('body').css('overflow',''); };

  $('#cartIconWrap').on('click', MoGioHang);
  $('#cartCloseBtn, #cartOverlay, #btnContinue').on('click', DongGioHang);

  $('#cartItems').on('click', '.qty-plus',  function() { GioHangMua[$(this).data('idx')].qty++; CapNhatGiaoDienGioHang(); })
    .on('click', '.qty-minus', function() {
      const ChiSo = $(this).data('idx');
      GioHangMua[ChiSo].qty > 1 ? GioHangMua[ChiSo].qty-- : GioHangMua.splice(ChiSo, 1);
      CapNhatGiaoDienGioHang();
    })
    .on('click', '.cart-item-remove', function() {
      GioHangMua.splice($(this).data('idx'), 1);
      CapNhatGiaoDienGioHang(); HienThiThongBaoToast('Đã xóa sản phẩm khỏi giỏ hàng');
    });

  // ========== LOGIC THANH TOÁN KẾT NỐI VỚI ADMIN ==========
  $('#btnCheckout').on('click', function() {
    if (!GioHangMua.length) return;

    let TenKhachHang = prompt("Vui lòng nhập tên của bạn để hoàn tất đặt hàng:", "Khách Vãng Lai");
    if (TenKhachHang === null || TenKhachHang.trim() === "") return;

    let TongTienDon = GioHangMua.reduce((Tong, Item) => Tong + Item.price * Item.qty, 0);
    
    // Tạo ngày kiểu dd/mm/yyyy
    let NgayHienTai = new Date();
    let NgayFormat = ("0" + NgayHienTai.getDate()).slice(-2) + "/" + ("0" + (NgayHienTai.getMonth() + 1)).slice(-2) + "/" + NgayHienTai.getFullYear();
    let MaDonMoi = 'DH' + Math.floor(Math.random() * 10000); 

    let DonHangMoi = {
      id: MaDonMoi,
      customerName: TenKhachHang,
      total: TongTienDon,
      status: 'Chờ xử lý',
      date: NgayFormat
    };

    // Lưu vào kho Đơn hàng chung của Local Storage
    const KhoaLuuTruDH = 'KhoDuLieuDonHang';
    let DanhSachDonHang = JSON.parse(localStorage.getItem(KhoaLuuTruDH)) || [];
    DanhSachDonHang.unshift(DonHangMoi);
    localStorage.setItem(KhoaLuuTruDH, JSON.stringify(DanhSachDonHang));

    // Lưu vào kho Khách hàng chung của Local Storage
    const KhoaLuuTruKH = 'KhoDuLieuKhachHang';
    let DanhSachKhachHang = JSON.parse(localStorage.getItem(KhoaLuuTruKH)) || [];
    
    let KhachTonTai = DanhSachKhachHang.find(kh => kh.name.toLowerCase() === TenKhachHang.toLowerCase());
    if (KhachTonTai) {
      KhachTonTai.spent += TongTienDon;
    } else {
      DanhSachKhachHang.unshift({
        id: 'KH' + Math.floor(Math.random() * 1000),
        name: TenKhachHang,
        email: 'Chưa cập nhật',
        phone: 'Chưa cập nhật',
        spent: TongTienDon
      });
    }
    localStorage.setItem(KhoaLuuTruKH, JSON.stringify(DanhSachKhachHang));

    // Giảm số lượng tồn kho sản phẩm trong kho hàng
    GioHangMua.forEach(item => {
      let sp = DanhSachTatCaSanPham.find(x => x.id === item.id);
      if (sp) {
        sp.stock = Math.max(0, (sp.stock || 0) - item.qty);
      }
    });
    localStorage.setItem(KhoaLuuTru, JSON.stringify(DanhSachTatCaSanPham));

    alert(`🎉 Đặt hàng thành công!\nMã đơn: #${MaDonMoi}\nTổng tiền: ${DinhDangTien(TongTienDon)}\nĐơn hàng đã được gửi tới Admin!`);
    
    GioHangMua = []; 
    CapNhatGiaoDienGioHang(); 
    DongGioHang();
  });

  /* === CHỌN KÍCH CỠ SẢN PHẨM === */
  function MoBangChonKichCo(SanPham) {
    SanPhamChoThanhToan = SanPham; KichCoCho = null;
    $('#sizeModalProductName').text(SanPham.name);
    const KichCoCuaSp = SanPham.sizes || DanhSachKichCo.slice(0,4);
    $('#sizeModalSizes').html(KichCoCuaSp.map(kc => `<button class="size-modal-btn" data-size="${kc}">${kc}</button>`).join(''));
    $('#btnConfirmAddToCart').prop('disabled', true);
    $('#sizeModalOverlay').addClass('open');
  }
  const DongBangChonKichCo = () => { $('#sizeModalOverlay').removeClass('open'); SanPhamChoThanhToan = KichCoCho = null; };

  $('#sizeModalSizes').on('click', '.size-modal-btn', function() {
    $('.size-modal-btn').removeClass('selected'); $(this).addClass('selected');
    KichCoCho = $(this).data('size'); $('#btnConfirmAddToCart').prop('disabled', false);
  });
  
  $('#btnConfirmAddToCart').on('click', () => { 
    if (SanPhamChoThanhToan && KichCoCho) { 
      ThemVaoGioHang(SanPhamChoThanhToan, KichCoCho); 
      DongBangChonKichCo(); 
    } 
  });
  $('#btnCancelSize, #sizeModalOverlay').on('click', function(e) { if (e.target === this) DongBangChonKichCo(); });

  function ThemVaoGioHang(SanPham, KichCoChon) {
    const MauMacDinh = (SanPham.colors && SanPham.colors[0]) || 'Mặc định';
    const DuongDanAnh = SanPham.image.startsWith('http') ? SanPham.image : (!SanPham.image.includes('/') ? `img/${SanPham.image}` : SanPham.image);
    
    const MatHangTonTai = GioHangMua.find(Item => Item.id === SanPham.id && Item.size === KichCoChon && Item.color === MauMacDinh);
    MatHangTonTai ? MatHangTonTai.qty++ : GioHangMua.push({ id: SanPham.id, name: SanPham.name, img: DuongDanAnh, price: SanPham.price, size: KichCoChon, color: MauMacDinh, qty: 1 });
    
    CapNhatGiaoDienGioHang();
    HienThiThongBaoToast(`✓ Đã thêm "${SanPham.name}" vào giỏ hàng`);
  }

  /* === SỰ KIỆN CLICK LƯỚI SẢN PHẨM === */
  $('#productGrid').on('click', '.grid-product-quick-add', function(e) {
    e.stopPropagation();
    const SpCanThem = DanhSachTatCaSanPham.find(sp => sp.id === Number($(this).data('id')));
    if (SpCanThem) MoBangChonKichCo(SpCanThem);
  }).on('click', '.grid-product-card', function(e) {
    if ($(e.target).hasClass('grid-product-quick-add')) return;
    const SpCanThem = DanhSachTatCaSanPham.find(sp => sp.id === Number($(this).data('id')));
    if (SpCanThem) MoBangChonKichCo(SpCanThem);
  });

  /* === THÔNG BÁO TOAST === */
  function HienThiThongBaoToast(TinNhan) {
    const TheToast = $('#toast').text(TinNhan).addClass('show');
    setTimeout(() => TheToast.removeClass('show'), 2500);
  }

  /* === GIAO DIỆN PHỤ KHÁC === */
  $('.search-bar input')
    .on('focus', function() { $(this).closest('.search-bar').css('border-color','#666'); })
    .on('blur',  function() { $(this).closest('.search-bar').css('border-color','#ccc'); });
  $('#backToTop').hide();
  $(window).on('scroll', function() { $('#backToTop').css('display', $(this).scrollTop() > 300 ? 'flex' : 'none'); });
  $('#backToTop').on('click', () => $('html,body').animate({ scrollTop: 0 }, 400));

  /* === BẮT ĐẦU CHẠY CODE === */
  TaoGiaoDienBoLoc(); 
  LamMoiGiaoDien(); 
  CapNhatGiaoDienGioHang();

});