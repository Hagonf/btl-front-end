$(function() {
  /* === BỘ NHỚ LƯU TRỮ VÀ BIẾN TOÀN CỤC === */
  const KhoaLuuTruSP = 'KhoDuLieuSanPham';
  const KhoaLuuTruDH = 'KhoDuLieuDonHang';
  const KhoaLuuTruKH = 'KhoDuLieuKhachHang';

  let DanhSachTatCaSanPham = [];
  let DanhSachDonHang = [];
  let DanhSachKhachHang = [];

  // Logic chuyển tab sidebar
  $('.sidebar-item').on('click', function() {
    $('.sidebar-item').removeClass('active');
    $(this).addClass('active');
    let TheGiaoDien = $(this).data('target');
    $('.view-section').removeClass('active-view');
    $('#' + TheGiaoDien).addClass('active-view');
  });

  // Ràng buộc sự kiện tìm kiếm
  $('#searchProduct').on('input', HienThiBangSanPham);
  $('#filterCategory').on('change', HienThiBangSanPham);
  $('#searchOrder').on('input', HienThiBangDonHang);
  $('#searchCustomer').on('input', HienThiBangKhachHang);

  // Sự kiện Form Sản Phẩm
  $('#btnAddNew').on('click', function() {
    $('#modalTitle').text('Thêm Sản Phẩm Mới');
    $('#productForm')[0].reset();
    $('#fId').val('');
  });

  $('#productForm').on('submit', function(e) {
    e.preventDefault();
    XulyLuuFormSanPham();
  });

  $('#productTableBody').on('click', '.btn-delete', function() {
    XulyXoaSanPham($(this).data('id'));
  });
  
  $('#productTableBody').on('click', '.btn-edit', function() {
    MoModalSuaSanPham($(this).data('id'));
  });

  // Sự kiện thay đổi trạng thái đơn hàng (Mô phỏng)
  $('#orderTableBody').on('click', '.btn-update-order', function() {
    let IdDonHang = $(this).data('id');
    let DonHang = DanhSachDonHang.find(dh => dh.id === IdDonHang);
    if(DonHang) {
      if(DonHang.status === 'Chờ xử lý') DonHang.status = 'Đang giao';
      else if(DonHang.status === 'Đang giao') DonHang.status = 'Hoàn thành';
      else DonHang.status = 'Chờ xử lý';
      localStorage.setItem(KhoaLuuTruDH, JSON.stringify(DanhSachDonHang));
      HienThiBangDonHang();
    }
  });

  // Khởi động toàn bộ dữ liệu
  KhoiTaoHeThongAdmin();

  function KhoiTaoHeThongAdmin() {
    // Khởi tạo Sản Phẩm
    try {
      let DuLieuSP = localStorage.getItem(KhoaLuuTruSP);
      if (DuLieuSP) {
        DanhSachTatCaSanPham = JSON.parse(DuLieuSP);
      } else {
        DanhSachTatCaSanPham = LayDuLieuSanPhamMau();
        localStorage.setItem(KhoaLuuTruSP, JSON.stringify(DanhSachTatCaSanPham));
      }
    } catch (e) {
      DanhSachTatCaSanPham = LayDuLieuSanPhamMau();
    }

    // Khởi tạo Đơn Hàng
    try {
      let DuLieuDH = localStorage.getItem(KhoaLuuTruDH);
      if (DuLieuDH) {
        DanhSachDonHang = JSON.parse(DuLieuDH);
      } else {
        DanhSachDonHang = LayDuLieuDonHangMau();
        localStorage.setItem(KhoaLuuTruDH, JSON.stringify(DanhSachDonHang));
      }
    } catch (e) {
      DanhSachDonHang = LayDuLieuDonHangMau();
    }

    // Khởi tạo Khách Hàng
    try {
      let DuLieuKH = localStorage.getItem(KhoaLuuTruKH);
      if (DuLieuKH) {
        DanhSachKhachHang = JSON.parse(DuLieuKH);
      } else {
        DanhSachKhachHang = LayDuLieuKhachHangMau();
        localStorage.setItem(KhoaLuuTruKH, JSON.stringify(DanhSachKhachHang));
      }
    } catch (e) {
      DanhSachKhachHang = LayDuLieuKhachHangMau();
    }
    
    HienThiBangSanPham();
    HienThiBangDonHang();
    HienThiBangKhachHang();
  }

  /* ================= CÁC HÀM XỬ LÝ SẢN PHẨM ================= */
  function LayLopCssDanhMuc(TenDanhMuc) {
    const BanDoLopCss = { 
      'Áo Thun / Polo': 'ao-phong', 
      'Quần': 'quan', 
      'Váy / Đầm': 'vay', 
      'Áo Khoác / Len': 'ao-khoac', 
      'Đồ Bơi': 'do-boi', 
      'Phụ Kiện': 'phu-kien' 
    };
    return BanDoLopCss[TenDanhMuc] || 'other';
  }

  function HienThiBangSanPham() {
    let TuKhoaTimKiem = $('#searchProduct').val().toLowerCase().trim();
    let DanhMucBoLoc = $('#filterCategory').val();
    let TongLuongTonKho = 0, SoMatHangHetHang = 0, ThongTinBangHtml = '';

    DanhSachTatCaSanPham.forEach(sp => {
      let KhopTen = (sp.name || "").toLowerCase().includes(TuKhoaTimKiem);
      let KhopDanhMuc = (DanhMucBoLoc === "") || (sp.category === DanhMucBoLoc);
      if(!KhopTen || !KhopDanhMuc) return;

      let LuongTon = parseInt(sp.stock) || 0;
      TongLuongTonKho += LuongTon;
      if (LuongTon === 0) SoMatHangHetHang++;

      let LopTrangThai = LuongTon > 0 ? 'instock' : 'outofstock';
      let VanBanTrangThai = LuongTon > 0 ? 'Còn hàng' : 'Hết hàng';
      let DuongDanHinhAnh = sp.image.startsWith('http') ? sp.image : (!sp.image.includes('/') ? `img/${sp.image}` : sp.image);

      let NhanGioiTinhCss = sp.gender === 'Nam' ? 'bg-primary' : (sp.gender === 'Nữ' ? 'bg-danger' : 'bg-secondary');
      let VanBanGioiTinh = sp.gender || 'Tất Cả';

      ThongTinBangHtml += `
        <tr>
          <td><img src="${DuongDanHinhAnh}" class="prod-img" onerror="this.src='https://via.placeholder.com/44?text=Loi'"/></td>
          <td class="fw-bold">${sp.name || "Không tên"}</td>
          <td>
            <span class="badge-cat ${LayLopCssDanhMuc(sp.category)}">${sp.category || "Khác"}</span>
            <span class="badge ${NhanGioiTinhCss} text-white ms-1" style="font-size: 10px; padding: 3px 6px; border-radius: 4px; font-weight: 800;">${VanBanGioiTinh}</span>
          </td>
          <td class="fw-bold text-success">${parseInt(sp.price || 0).toLocaleString('vi-VN')}đ</td>
          <td>${LuongTon}</td>
          <td><span class="badge-status ${LopTrangThai}">${VanBanTrangThai}</span></td>
          <td style="text-align: right;">
            <button class="btn btn-light btn-action btn-edit me-1" data-id="${sp.id}">Sửa</button>
            <button class="btn btn-outline-danger btn-action btn-delete" data-id="${sp.id}">Xóa</button>
          </td>
        </tr>`;
    });

    $('#productTableBody').html(ThongTinBangHtml);
    $('#statTotalItems').text(DanhSachTatCaSanPham.length);
    $('#statTotalStock').text(TongLuongTonKho);
    $('#statOutOfStock').text(SoMatHangHetHang);
  }

  function XulyLuuFormSanPham() {
    let IdSanPhan = $('#fId').val();
    let TenSanPham = $('#fName').val().trim();
    let DanhMucSp = $('#fCategory').val();
    let GiaBanSp = parseInt($('#fPrice').val()) || 0;
    let TonKhoSp = parseInt($('#fStock').val()) || 0;
    let DuongDanAnh = $('#fImage').val().trim();
    let GioiTinhSp = $('#fGender').val();

    if (DuongDanAnh.length > 500) { alert("⚠️ LỖI: Đường dẫn ảnh quá dài!"); return; }

    if (IdSanPhan) {
      let ChiSo = DanhSachTatCaSanPham.findIndex(sp => sp.id == IdSanPhan);
      if (ChiSo !== -1) {
        DanhSachTatCaSanPham[ChiSo].name = TenSanPham; 
        DanhSachTatCaSanPham[ChiSo].category = DanhMucSp;
        DanhSachTatCaSanPham[ChiSo].price = GiaBanSp; 
        DanhSachTatCaSanPham[ChiSo].stock = TonKhoSp; 
        DanhSachTatCaSanPham[ChiSo].image = DuongDanAnh;
        DanhSachTatCaSanPham[ChiSo].gender = GioiTinhSp;
      }
    } else {
      let IdMoi = DanhSachTatCaSanPham.length > 0 ? Math.max(...DanhSachTatCaSanPham.map(p => p.id)) + 1 : 1;
      DanhSachTatCaSanPham.unshift({ 
        id: IdMoi, 
        name: TenSanPham, 
        category: DanhMucSp, 
        price: GiaBanSp, 
        stock: TonKhoSp, 
        image: DuongDanAnh, 
        gender: GioiTinhSp,
        sizes: ['M', 'L', 'XL'], 
        colors: ['Trắng'], 
        createdAt: new Date().toISOString() 
      });
    }

    try {
      localStorage.setItem(KhoaLuuTruSP, JSON.stringify(DanhSachTatCaSanPham)); 
      HienThiBangSanPham();
      bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).hide();
    } catch (e) { alert("❌ Lỗi lưu trữ!"); }
  }

  function MoModalSuaSanPham(Id) {
    let Sp = DanhSachTatCaSanPham.find(sp => sp.id == Id);
    if (!Sp) return;
    $('#modalTitle').text('Chỉnh Sửa Sản Phẩm'); 
    $('#fId').val(Sp.id); 
    $('#fName').val(Sp.name); 
    $('#fCategory').val(Sp.category);
    $('#fPrice').val(Sp.price); 
    $('#fStock').val(Sp.stock); 
    $('#fImage').val(Sp.image);
    $('#fGender').val(Sp.gender || 'Tất Cả');
    bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).show();
  }

  function XulyXoaSanPham(Id) {
    if (confirm('Xóa sản phẩm này?')) {
      DanhSachTatCaSanPham = DanhSachTatCaSanPham.filter(sp => sp.id != Id);
      localStorage.setItem(KhoaLuuTruSP, JSON.stringify(DanhSachTatCaSanPham)); 
      HienThiBangSanPham();
    }
  }

  /* ================= CÁC HÀM XỬ LÝ ĐƠN HÀNG ================= */
  function LayLopCssTrangThaiDH(TrangThai) {
    if(TrangThai === 'Hoàn thành') return 'hoan-thanh';
    if(TrangThai === 'Đang giao') return 'dang-giao';
    if(TrangThai === 'Đã hủy') return 'huy';
    return 'cho-xu-ly';
  }

  function HienThiBangDonHang() {
    let TuKhoa = $('#searchOrder').val().toLowerCase().trim();
    let Html = '', DoanhThu = 0, ChoXuLy = 0;

    DanhSachDonHang.forEach(dh => {
      let KhopDuLieu = dh.id.toLowerCase().includes(TuKhoa) || dh.customerName.toLowerCase().includes(TuKhoa);
      if(!KhopDuLieu) return;

      DoanhThu += dh.total;
      if(dh.status === 'Chờ xử lý') ChoXuLy++;

      Html += `
        <tr>
          <td class="fw-bold">#${dh.id}</td>
          <td>${dh.customerName}</td>
          <td>${dh.date}</td>
          <td class="fw-bold text-success">${dh.total.toLocaleString('vi-VN')}đ</td>
          <td><span class="badge-status ${LayLopCssTrangThaiDH(dh.status)}">${dh.status}</span></td>
          <td style="text-align: right;">
            <button class="btn btn-light btn-action btn-update-order" data-id="${dh.id}">Đổi Trạng Thái</button>
          </td>
        </tr>`;
    });
    $('#orderTableBody').html(Html);
    $('#statTotalOrders').text(DanhSachDonHang.length);
    $('#statRevenue').text(DoanhThu.toLocaleString('vi-VN') + 'đ');
    $('#statPendingOrders').text(ChoXuLy);
  }

  /* ================= CÁC HÀM XỬ LÝ KHÁCH HÀNG ================= */
  function HienThiBangKhachHang() {
    let TuKhoa = $('#searchCustomer').val().toLowerCase().trim();
    let Html = '';

    DanhSachKhachHang.forEach(kh => {
      let KhopDuLieu = kh.name.toLowerCase().includes(TuKhoa) || kh.phone.includes(TuKhoa);
      if(!KhopDuLieu) return;

      Html += `
        <tr>
          <td class="fw-bold">#${kh.id}</td>
          <td><span style="font-weight:700;">${kh.name}</span></td>
          <td>${kh.email}</td>
          <td>${kh.phone}</td>
          <td class="fw-bold text-primary">${kh.spent.toLocaleString('vi-VN')}đ</td>
        </tr>`;
    });
    $('#customerTableBody').html(Html);
    $('#statTotalCustomers').text(DanhSachKhachHang.length);
  }

  /* ================= DỮ LIỆU MẪU BAN ĐẦU ================= */
  function LayDuLieuDonHangMau() {
    return [
      { id: 'DH881', customerName: 'Hoàng Thùy Linh', total: 1250000, status: 'Hoàn thành', date: '01/05/2026' },
      { id: 'DH882', customerName: 'Nguyễn Văn Toàn', total: 890000, status: 'Đang giao', date: '03/05/2026' },
      { id: 'DH883', customerName: 'Trần Thị Nhã', total: 459000, status: 'Chờ xử lý', date: '04/05/2026' },
      { id: 'DH884', customerName: 'Phạm Đức Huy', total: 3200000, status: 'Chờ xử lý', date: '05/05/2026' },
      { id: 'DH885', customerName: 'Lê Minh Phát', total: 185000, status: 'Đã hủy', date: '05/05/2026' }
    ];
  }

  function LayDuLieuKhachHangMau() {
    return [
      { id: 'KH01', name: 'Hoàng Thùy Linh', email: 'linh.ht@gmail.com', phone: '0987123456', spent: 5400000 },
      { id: 'KH02', name: 'Nguyễn Văn Toàn', email: 'toan.nv99@yahoo.com', phone: '0905112233', spent: 890000 },
      { id: 'KH03', name: 'Trần Thị Nhã', email: 'nhatran.123@gmail.com', phone: '0933445566', spent: 1250000 },
      { id: 'KH04', name: 'Phạm Đức Huy', email: 'huy.pham_it@gmail.com', phone: '0912789012', spent: 3200000 },
      { id: 'KH05', name: 'Lê Minh Phát', email: 'phat_le88@outlook.com', phone: '0901998877', spent: 0 }
    ];
  }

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
});
