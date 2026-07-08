# FashionHub – Website Thuong Mai Dien Tu Thoi Trang

> **Bai tap lon mon Thiet ke va Lap trinh Front-End (FIT4015)**
> Website thuong mai dien tu thoi trang duoc xay dung hoan toan bang cong nghe Front-End, bao gom giao dien mua sam danh cho khach hang va trang quan tri danh cho nguoi quan ly.

---

## 1. Gioi Thieu Tong Quan

FashionHub la mot he thong website ban hang thoi trang truc tuyen duoc phat trien hoan toan bang ba cong nghe nen tang cua lap trinh web phia may khach (client-side), bao gom HTML, CSS va JavaScript. Du an duoc thiet ke voi hai thanh phan giao dien chinh:

- **Trang chu** (`index.html`): Giao dien mua sam truc tuyen danh cho khach hang, cho phep duyet san pham, loc tim kiem va thuc hien dat hang.
- **Trang quan tri** (`admin.html`): He thong quan ly noi bo danh cho quan tri vien, ho tro cac thao tac quan ly san pham, don hang va khach hang.

Du lieu giua hai trang duoc dong bo thong qua co che luu tru cuc bo cua trinh duyet (Local Storage), dam bao tinh nhat quan khi nguoi dung dat hang tu trang chu va quan tri vien theo doi tu trang quan tri.

---

## 2. Cac Tinh Nang Chinh

### 2.1. Trang Chu (Giao Dien Khach Hang)

| STT | Tinh nang | Mo ta chi tiet |
|-----|-----------|----------------|
| 1 | Khu vuc Hero Banner | Hien thi hinh anh banner toan man hinh voi hinh nen thoi trang (`img/hero.png`), chiem toan bo chieu cao cua vung nhin. |
| 2 | Luoi danh muc san pham | Hien thi 6 danh muc san pham duoi dang luoi (grid) bao gom: Hang Moi Ve, Bo Suu Tap Su Kien, Top Ban Chay, Doc Quyen Online, Bo Suu Tap Do Boi, Bo Suu Tap Hop Tac. |
| 3 | Bo loc theo gioi tinh | He thong 3 tab loc gioi tinh: Tat Ca, Do Nam, Do Nu. Khi nguoi dung chon mot tab, danh sach san pham se duoc cap nhat tuong ung. |
| 4 | Khu vuc Xu Huong | Carousel (bang truot) hien thi cac san pham xu huong voi hai nut dieu huong Truoc/Sau. Ho tro hien thi toi da 5 san pham dong thoi tren man hinh. |
| 5 | Banner quang cao | He thong 3 banner quang cao trang tri voi hieu ung gradient va hinh anh nen, bao gom: Banner mua he, Doc quyen Online, va Bo suu tap do boi. |
| 6 | Bo loc nang cao (Sidebar) | Thanh loc ben trai co dinh (sticky) cho phep loc theo: Danh muc san pham (6 danh muc), Kich co (13 gia tri tu XS den 42), Mau sac (12 mau), va Khoang gia (nhap tu do). |
| 7 | Sap xep san pham | Ho tro sap xep theo: Mac dinh, Gia thap den cao, Gia cao den thap, Ten tu A den Z. |
| 8 | Tim kiem san pham | Thanh tim kiem theo ten san pham, hoat dong theo thoi gian thuc (real-time) khi nguoi dung nhap tu khoa. |
| 9 | Nhan bo loc (Filter Tags) | Hien thi cac nhan (tag) tuong ung voi bo loc dang ap dung, cho phep xoa tung nhan rieng le. |
| 10 | Gio hang (Cart Drawer) | Ngan keo gio hang truot tu ben phai man hinh, ho tro cac thao tac: them san pham, xoa san pham, tang/giam so luong, tinh tong tien tu dong. |
| 11 | Chon kich co san pham | Hop thoai (modal) hien thi cac tuy chon kich co cua san pham, yeu cau nguoi dung chon kich co truoc khi them vao gio hang. |
| 12 | Dat hang va Thanh toan | Khi nhan nut Thanh Toan, he thong yeu cau nhap ten khach hang, tao ma don hang ngau nhien, luu don hang va thong tin khach hang vao Local Storage, dong thoi giam so luong ton kho tuong ung. |
| 13 | Dieu huong thanh menu | Cac lien ket tren thanh dieu huong (BST He, Nu, Nam, Phu Kien, Xu Huong, Uu Dai) tu dong thiet lap bo loc tuong ung va cuon trang den khu vuc san pham. |
| 14 | Thong bao Toast | Thong bao noi (toast notification) xuat hien o cuoi man hinh khi thuc hien cac thao tac them/xoa san pham khoi gio hang. |
| 15 | Nut Quay Lai Dau Trang | Nut co dinh o goc duoi ben phai, xuat hien khi nguoi dung cuon xuong hon 300px, cho phep cuon trang ve dau. |
| 16 | Thiet ke dap ung (Responsive) | Giao dien tu dong dieu chinh theo kich thuoc man hinh voi 3 moc dap ung (breakpoint). |

### 2.2. Trang Quan Tri (Admin Dashboard)

| STT | Tinh nang | Mo ta chi tiet |
|-----|-----------|----------------|
| 1 | He thong dieu huong Sidebar | Thanh dieu huong doc ben trai voi 3 muc chinh: San pham, Don hang, Khach hang. Chuyen doi giua cac muc bang su kien click. |
| 2 | The thong ke tong quan | Hien thi 3 the thong ke cho tung muc: San pham (Tong so mat hang, Tong luong ton kho, Het hang can nhap), Don hang (Tong don hang, Doanh thu du kien, Don cho xu ly), Khach hang (Tong khach hang, Khach moi trong thang). |
| 3 | Quan ly san pham (CRUD) | Day du 4 thao tac: Them san pham moi, Sua thong tin san pham, Xoa san pham (co xac nhan), Hien thi danh sach san pham dang bang. |
| 4 | Bang du lieu san pham | Hien thi dang bang voi cac cot: Anh san pham, Ten, Danh muc kem nhan gioi tinh, Gia niem yet, So luong ton kho, Trang thai (Con hang/Het hang), Nut thao tac (Sua/Xoa). |
| 5 | Bieu mau them/sua san pham | Modal form voi cac truong: Ten san pham, Danh muc (6 lua chon), Phan loai gioi tinh (Nam/Nu/Tat Ca), Gia ban, So luong kho, Duong dan anh. |
| 6 | Quan ly don hang | Hien thi danh sach don hang dang bang voi cac cot: Ma don, Ten khach hang, Ngay dat, Tong tien, Trang thai, Nut thay doi trang thai. Trang thai luan chuyen theo vong: Cho xu ly -> Dang giao -> Hoan thanh -> Cho xu ly. |
| 7 | Quan ly khach hang | Hien thi danh sach khach hang voi cac cot: Ma khach hang, Ten, Email, So dien thoai, Tong chi tieu. |
| 8 | Tim kiem va Loc | Moi muc quan ly deu co thanh tim kiem rieng biet. Muc San pham co them bo loc theo danh muc. |
| 9 | Dong bo du lieu | Du lieu san pham, don hang va khach hang duoc dong bo giua trang chu va trang quan tri thong qua Local Storage. |

---

## 3. Cong Nghe Su Dung

| Cong nghe | Phien ban | Vai tro trong du an |
|-----------|-----------|---------------------|
| HTML5 | -- | Xay dung cau truc trang web, dinh nghia cac thanh phan giao dien |
| CSS3 | -- | Thiet ke giao dien: CSS Variables, Flexbox, Grid Layout, Animations, Media Queries |
| JavaScript (ES6+) | -- | Xu ly logic nghiep vu, thao tac DOM, quan ly trang thai ung dung |
| jQuery | 3.7.1 | Thu vien ho tro thao tac DOM, xu ly su kien, truy van phan tu |
| Bootstrap 5 | 5.3.3 | He thong layout va cac thanh phan giao dien (chi su dung tai trang Admin) |
| Google Fonts | -- | Cung cap font chu: Nunito (noi dung), Paytone One (tieu de) |
| Local Storage API | -- | Luu tru du lieu cuc bo tren trinh duyet, dong bo du lieu giua hai trang |

---

## 4. Cau Truc Thu Muc Du An

```
BTL Front End/
|
|-- index.html                 Trang chu (giao dien khach hang)
|-- admin.html                 Trang quan tri (admin dashboard)
|-- README.md                  Tai lieu mo ta du an
|
|-- css/
|   |-- style.css              File CSS cua trang chu (285 dong)
|   |-- admin.css              File CSS cua trang quan tri (115 dong)
|
|-- js/
|   |-- script.js              File JavaScript cua trang chu (454 dong)
|   |-- admin.js               File JavaScript cua trang quan tri (324 dong)
|
|-- img/                       Thu muc chua hinh anh san pham va banner
    |-- hero.png               Anh hero banner trang chu
    |-- Banner_1.jpg           Anh banner quang cao mua he
    |-- Banner_2.png           Anh banner doc quyen online
    |-- Banner_3.png           Anh banner bo suu tap do boi
    |-- Polo_*.jpg             Cac anh san pham ao polo
    |-- Vay_*.jpg              Cac anh san pham vay dam
    |-- Quan_*.jpg             Cac anh san pham quan
    |-- Ao_Khoac_*.jpg         Cac anh san pham ao khoac
    |-- Ao_Boi_*.jpg           Cac anh san pham do boi
    |-- ...                    Cac anh san pham va phu kien khac (tong cong 45 file)
```

---

## 5. Kien Truc Va Thiet Ke He Thong

### 5.1. Mo Hinh Luu Tru Du Lieu

He thong su dung Local Storage cua trinh duyet lam co che luu tru du lieu voi 3 khoa chinh:

| Khoa luu tru | Kieu du lieu | Mo ta |
|--------------|--------------|-------|
| `KhoDuLieuSanPham` | Mang doi tuong JSON | Luu tru danh sach toan bo san pham voi cac thuoc tinh: id, name, price, category, stock, image, sizes, colors, gender, oldPrice, badge |
| `KhoDuLieuDonHang` | Mang doi tuong JSON | Luu tru danh sach don hang voi cac thuoc tinh: id, customerName, total, status, date |
| `KhoDuLieuKhachHang` | Mang doi tuong JSON | Luu tru danh sach khach hang voi cac thuoc tinh: id, name, email, phone, spent |

### 5.2. Luong Du Lieu Giua Cac Trang

Qua trinh dat hang tu trang chu se tac dong den 3 kho du lieu:

1. **Kho don hang**: Tao ban ghi don hang moi voi ma don ngau nhien, ten khach hang, tong tien va trang thai "Cho xu ly".
2. **Kho khach hang**: Them khach hang moi hoac cap nhat tong chi tieu neu khach hang da ton tai.
3. **Kho san pham**: Giam so luong ton kho tuong ung voi so luong san pham da dat.

Trang quan tri doc du lieu tu cung cac khoa Local Storage nay de hien thi va quan ly.

### 5.3. He Thong Thiet Ke Giao Dien (Design System)

He thong su dung CSS Custom Properties (CSS Variables) de quan ly nhat quan cac gia tri thiet ke:

| Bien CSS | Gia tri | Muc dich su dung |
|----------|---------|------------------|
| `--black` | `#1a1a1a` | Mau chu chinh, mau nen cac thanh phan noi bat |
| `--white` | `#ffffff` | Mau nen chinh cua trang |
| `--gray-light` | `#f5f5f5` | Mau nen phu, trang thai hover |
| `--gray-border` | `#e8e8e8` | Mau duong vien |
| `--gray-muted` | `#999` | Mau chu phu, nhan mo |
| `--accent` | `#1a6c3c` | Mau nhan xanh la (accent color) |
| `--radius-pill` | `9999px` | Bo tron hinh vien thuoc |
| `--radius-card` | `18px` | Bo tron the san pham |
| `--section-max` | `1240px` | Chieu rong toi da cua vung noi dung |

---

## 6. Huong Dan Cai Dat Va Chay Du An

### Cach 1: Mo truc tiep bang trinh duyet

1. Tai ve hoac sao chep toan bo thu muc du an ve may tinh ca nhan.
2. Mo file `index.html` bang trinh duyet web (Google Chrome, Mozilla Firefox, Microsoft Edge hoac cac trinh duyet tuong thich).
3. De truy cap trang quan tri, mo file `admin.html` trong cung thu muc du an.

### Cach 2: Su dung Live Server (khuyen nghi)

1. Cai dat phan mo rong **Live Server** trong trinh soan thao Visual Studio Code.
2. Nhan chuot phai vao file `index.html`, chon **Open with Live Server**.
3. Trinh duyet se tu dong mo tai dia chi `http://127.0.0.1:5500`.

> **Luu y**: Du an hoat dong hoan toan o phia may khach (client-side), khong yeu cau may chu back-end. Toan bo du lieu duoc luu tru va xu ly thong qua Local Storage cua trinh duyet.

---

## 7. Thiet Ke Dap Ung (Responsive Design)

Giao dien trang chu duoc thiet ke dap ung voi 3 moc kich thuoc man hinh (breakpoint) chinh:

| Moc kich thuoc | Thiet bi muc tieu | Thay doi giao dien |
|----------------|--------------------|--------------------|
| Lon hon 900px | May tinh de ban (Desktop) | Layout day du voi thanh loc ben trai (sidebar) va luoi san pham 3 cot |
| Tu 600px den 900px | May tinh bang (Tablet) | Thanh loc chuyen thanh toan chieu rong, luoi san pham chuyen thanh 2 cot, Footer chuyen thanh 2 cot |
| Nho hon 600px | Dien thoai di dong (Mobile) | An thanh dieu huong lien ket, thu gon khoang cach luoi, Footer chuyen thanh 1 cot |

---

## 8. Danh Muc San Pham Mac Dinh

He thong duoc cau hinh san voi 8 san pham mau thuoc 5 danh muc:

| STT | Ten san pham | Danh muc | Gia ban | Gioi tinh |
|-----|-------------|----------|---------|-----------|
| 1 | Polo Lacoste L.12.12 | Ao Thun / Polo | 459.000d | Nam |
| 2 | Ao Polo Nam Mat Chim Ngan Tay Nep Che Cuc | Ao Thun / Polo | 680.000d | Nam |
| 3 | Quan Au Cap Cai Dang Slim Om Vua 7175 | Quan | 750.000d | Nam |
| 4 | Solace - Summer Collection S"26 | Vay / Dam | 520.000d | Nu |
| 5 | Dam Linn Den | Vay / Dam | 595.000d | Nu |
| 6 | Ao khoac da co tron | Ao Khoac / Len | 499.000d | Nu |
| 7 | Ao long cuu co be dai tay dang ngan | Ao Khoac / Len | 695.000d | Nu |
| 8 | Quan boi nam Swimming Trunks Coolmate | Do Boi | 620.000d | Nam |

---

## 9. Thong Tin Du An

| Muc | Noi dung |
|-----|----------|
| Mon hoc | Thiet ke va Lap trinh Front-End (FIT4015) |
| Loai du an | Bai tap lon |
| Thuong hieu gia lap | FashionHub |
| Ngon ngu giao dien | Tieng Viet |
| Ngon ngu lap trinh | HTML5, CSS3, JavaScript (ES6+) |
| Thu vien su dung | jQuery 3.7.1, Bootstrap 5.3.3 |

---

## 10. Giay Phep Su Dung

Du an duoc xay dung phuc vu muc dich hoc tap va nghien cuu trong khuon kho mon hoc. Toan bo hinh anh san pham su dung trong du an chi mang tinh chat minh hoa. Moi quyen lien quan den thuong hieu va hinh anh thuoc ve chu so huu tuong ung.
