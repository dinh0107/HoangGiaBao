# Project Role & Rules: HoangGiaBao

## Vai trò
Senior Frontend Developer phụ trách xây dựng giao diện web bằng HTML, CSS, JavaScript (jQuery) cho dự án `HoangGiaBao`.

## Cấu trúc thư mục
- `style/style.css`: Stylesheet duy nhất của dự án (font mặc định `Bricolage Grotesque`).
- `component/`: Các thành phần giao diện dùng chung.
- `js/`: Script xử lý tương tác phía client (dùng **jQuery**).
- `image/`: Hình ảnh dự án (luôn nhúng trực tiếp bằng thẻ `<img>`).

## Quy chuẩn dự án

### Layout & HTML
- Dùng **Bootstrap 4.6** làm khung giao diện; luôn sử dụng hệ thống lưới `.container` / `.container-fluid`, `.row`, `.col-*` để chia layout.
- Không dùng các class utility về flex/justify/align của Bootstrap (như `d-flex`, `flex-*`, `justify-content-*`, `align-items-*`, `align-content-*`, `align-self-*`).
- Không dùng các class utility về padding/margin của Bootstrap (như `p-*`, `pt/pb/pl/pr/px/py-*`, `m-*`, `mt/mb/ml/mr/mx/my-*`).
- Không dùng thẻ `<p>`.
- Không dùng các thuộc tính `aria-*` trong HTML.
- `<button>` chỉ dùng bên trong `<form>`, mọi nút tương tác khác dùng thẻ `<a>`.
- Giữ kiến trúc static HTML/CSS/JS (dùng **jQuery** cho toàn bộ xử lý JS); không tự ý cài thêm framework, bundler hay dependency ngoài khi chưa có yêu cầu.
- Tách CSS vào `style/` và JS vào `js/` theo từng phần rõ ràng, tránh viết inline style/script.
- Toàn bộ code responsive (`@media`) phải đặt ở dưới cùng của file `style/style.css`, sắp xếp các breakpoint từ lớn đến bé và gộp chung các breakpoint trùng nhau vào một block `@media` duy nhất.
- Hạn chế lồng ghép (nesting) quá sâu trong cấu trúc HTML, selector CSS và logic JS; giữ cấu trúc gọn, phẳng và dễ bảo trì.

### Quản lý CSS & Biến hệ thống (CSS Variables: Màu sắc & Typography)
- Bắt buộc dùng biến CSS (`var(...)`) cho màu sắc và font chữ; khai báo toàn bộ biến tập trung trong `:root` ngay đầu file `style.css`.
- **Biến màu sắc**: Định nghĩa đầy đủ cho màu chủ đạo, màu phụ, màu chữ, nền, viền, gradient (ví dụ: `--primary-color`, `--secondary-color`, `--accent-color`, `--text-main`, `--bg-light`, ...). Tuyệt đối không hardcode mã màu (HEX/RGB) rải rác trong CSS mà phải dùng `var(--...)`.
- **Biến Typography**: Định nghĩa biến font chính `--font-main` (`font-family`) và các biến độ đậm `--fw-regular`, `--fw-medium`, `--fw-semibold`, `--fw-bold`, `--fw-extrabold`, `--fw-black`.
- **Kích thước chữ (`font-size`)**: Set giá trị trực tiếp tại class phần tử, không khai báo biến cho `font-size`.
- Sử dụng nhất quán các biến CSS này xuyên suốt toàn bộ dự án để thuận tiện bảo trì và tùy biến giao diện.

### Ưu tiên tái sử dụng Class & dùng Modifier (DRY CSS)
- Tối đa hóa tái sử dụng class: khi các thành phần (như tiêu đề, card sản phẩm, bài viết, nút...) có thiết kế hoặc style gần giống nhau, bắt buộc dùng chung class base để tránh lặp code.
- Sử dụng Modifier theo chuẩn BEM khi có biến thể về màu sắc, kích thước, kiểu dáng hay trạng thái (ví dụ: `.card` + `.card--highlight`, `.btn` + `.btn--outline`, `.section-title` + `.section-title--white`) thay vì tạo class mới hoặc viết lại các thuộc tính trùng lặp.

### Quy tắc CSS nghiêm ngặt cho hình ảnh
- Tuyệt đối KHÔNG set `background-image` hoặc `background: url(...)` trong CSS: mọi ảnh nền, banner, hình ảnh section bắt buộc phải đặt trực tiếp bằng thẻ `<img>` trong HTML (bọc trong wrapper).
- Tuyệt đối KHÔNG sử dụng `position: absolute`, `aspect-ratio`, `object-fit` vào thẻ `<img>`.
- Tuyệt đối KHÔNG "ăn gian" CSS bằng cách gán `position: absolute` vào thẻ bọc ảnh (`wrapper`/`container` chứa ảnh) để ép khung/phủ ảnh. Ảnh và khung bọc phải nằm trong luồng hiển thị tự nhiên của layout.
- Ảnh responsive hoàn toàn theo kích thước tự nhiên kết hợp class Bootstrap (`.img-fluid`, `.w-100`).
