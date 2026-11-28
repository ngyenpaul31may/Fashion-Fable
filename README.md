<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/images/logo-full-dark.svg" />
    <img src="src/assets/images/logo-full-light.svg" alt="FashionFable Logo" width="240" />
  </picture>
</p>

# FashionFable — Luxury Fashion & Editorial Storefront

<p align="center">
  <b>Nền tảng thời trang biên tập &amp; thương mại điện tử cao cấp (Hỗ trợ đa ngôn ngữ i18n, mặc định Tiếng Anh)</b><br>
  <i>Luxury Fashion Editorial &amp; E-Commerce Storefront (Multi-language i18n, English Default)</i>
</p>

<p align="center">
  <a href="https://github.com/ngyenpaul31may/Fashion-Fable"><img src="https://img.shields.io/badge/Repo-Fashion--Fable-111111?style=flat-square&logo=github" alt="Repository"></a>
  <img src="https://img.shields.io/badge/Branch-main-blue?style=flat-square" alt="Branch">
  <img src="https://img.shields.io/badge/Tech-HTML5%20%C2%B7%20CSS3%20%C2%B7%20Vanilla%20JS-orange?style=flat-square" alt="Tech Stack">
  <img src="https://img.shields.io/badge/i18n-EN%20Default%20%C2%B7%20VI-green?style=flat-square" alt="i18n English Default and Vietnamese">
  <img src="https://img.shields.io/badge/Themes-Light%20Default%20%C2%B7%20Dark-8C6A4A?style=flat-square" alt="Light Default and Dark Themes">
</p>

<p align="center">
  <img src="src/assets/images/hero-fw24.jpg" alt="FashionFable Men's Fall Winter 2024 Editorial Hero" width="760" />
</p>

---

## Giới thiệu & Thành phần giao diện chính (About & UI Highlights)

**FashionFable** là ứng dụng web tĩnh (**HTML5 / CSS3 / Vanilla JavaScript**, không phụ thuộc framework) theo phong cách thương mại điện tử thời trang cao cấp, hỗ trợ đa ngôn ngữ (**i18n**) với **Tiếng Anh (`en`) mặc định**, **2 giao diện Sáng / Tối** và triển khai tự động lên GitHub Pages.

- **Top Utility Bar & Sticky Black Navbar:** Thanh thông báo miễn phí vận chuyển (`FREE SHIPPING ON ORDERS $70+` kèm modal chi tiết), liên kết tiện ích (`Find a Store`, `Help`, `Log in`, `Sign up`), bộ chuyển ngôn ngữ `EN / VI`, nút chuyển giao diện `Light / Dark` và thanh điều hướng đen cố định (`#111111`) tích hợp **Live Search**, **Wishlist** và **Shopping Bag** kèm huy hiệu đếm số lượng.
- **Full-Bleed Editorial Hero (`#home`):** Ảnh chiến dịch Thu Đông toàn khung (`hero-fw24.jpg`) với chữ biểu trưng **`FashionFable`** khổ lớn kiểu serif (`Playfair Display`), tiêu đề *Men's Fall Winter 2024* và nút vuông sắc nét `EXPLORE THE COLLECTION ›`.
- **Explore Our Collection (`#collections`):** 3 thẻ biên tập tỷ lệ `3:4` (*Men's*, *Women's*, *Kid's Collection*) hiển thị dạng lưới 3 cột trên desktop và cuộn ngang snap kèm thẻ kế tiếp hé lộ trên mobile.
- **Tabbed Product Showcase (`#featured`):** 4 tab tương tác ARIA (*Best Seller*, *Trending*, *New*, *One off*) hiển thị sản phẩm kèm nút yêu thích, thanh `QUICK VIEW`, và modal xem nhanh (`#quickview-modal`) hỗ trợ chọn cỡ (`XS–XL`) cùng focus trap.
- **Dual Editorial Promo Banners (`#editorial`):** Khối chia bất đối xứng `1.55fr / 1fr` trên desktop (*Pilgrim Favorites* & *Choose Yourself*), tự động xếp dọc gọn gàng trên mobile.
- **Shop by Classics (`#classics`) & Sustainability Banner (`#mission`):** Bộ sưu tập kinh điển (*Elliot Featherlight Polo*, *Martine Featherlight*, *Shane Cashmere*, *Camila Featherlight*) và banner phát triển bền vững toàn chiều rộng (`banner-sustainable.jpg`) mở modal *Our Mission*.
- **Interactive Shopping Bag, Wishlist & Footer:** Ngăn kéo giỏ hàng trượt bên (`#bag-drawer`) có thanh tiến độ miễn phí vận chuyển `$70+`, lưu trạng thái `localStorage` (`fashionfable_cart`, `fashionfable_wishlist`), và footer 4 cột kèm biểu mẫu đăng ký bản tin có kiểm tra email phía client.

---

## Đa ngôn ngữ (i18n) & Giao diện Sáng / Tối (Themes)

### Đa ngôn ngữ (`src/js/i18n.js`)
- **Ngôn ngữ mặc định:** Tiếng Anh (`en`), khai báo `<html lang="en">`.
- **Tệp bản dịch:** `src/i18n/en.json` (chuẩn mặc định) và `src/i18n/vi.json` (đồng bộ toàn bộ khóa dịch giữa hai ngôn ngữ).
- **Cơ chế hoạt động:** Hỗ trợ tham số `?lang=en|vi`, lưu lựa chọn vào `localStorage` (`fashionfable_lang`), tự động cập nhật `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, metadata trang (`title`, `description`, `og:*`), phát sự kiện `fashionfable:langchange` để cập nhật các thành phần động và fallback an toàn về `en`. API toàn cục: `window.FashionFableI18n`.

### 2 Giao diện Sáng / Tối (`src/js/theme.js`)
- **Giao diện mặc định:** **Light** (`data-theme="light"`) ở lần truy cập đầu tiên để đồng bộ với thiết kế biên tập chính, cho phép chuyển đổi sang **Dark** (`data-theme="dark"`).
- **Chống nháy giao diện (Anti-FOUC):** Script inline trong `<head>` đọc `localStorage` (`fashionfable_theme`) trước khi render stylesheet; `theme.js` cập nhật `data-theme`, `colorScheme`, nhãn nút, phát sự kiện `fashionfable:themechange` và đồng bộ theo sự kiện `fashionfable:langchange`. API toàn cục: `window.FashionFableTheme`.

---

## Hệ thống nhận diện & Design Tokens (Brand & Design Tokens)

| Thành phần | Giá trị / Mô tả |
| :--- | :--- |
| **Bảng màu chính (Monochrome Luxury)** | Obsidian `#111111` · Warm Ivory `#FAF9F6` · Warm Bronze Accent `#8C6A4A` (Light) / `#C49B72` (Dark) |
| **Nền giao diện (Canvas & Surface)** | Light `#FAF9F6` / `#FFFFFF` / Navbar `#111111` · Dark `#0D0D0F` / `#16161A` / Navbar `#09090B` |
| **Chữ chính & phụ** | Light `#111111` / `#555555` · Dark `#F5F3EF` / `#A8A49D` |
| **Typography** | `Playfair Display` (`600–900`, tiêu đề & wordmark `FashionFable`) · `Plus Jakarta Sans` (`400–700`, UI & giá) |
| **Bộ logo SVG đồng bộ** | `logo-mark.svg`, `logo-full-light.svg`, `logo-full-dark.svg`, `favicon.svg` |

---

## Cấu trúc thư mục (Repository Structure)

```text
Fashion-Fable/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions triển khai ./src lên GitHub Pages
├── src/
│   ├── assets/
│   │   └── images/             # Bộ logo SVG & 13 ảnh biên tập/sản phẩm (.jpg)
│   ├── css/
│   │   └── style.css           # Design Tokens (Light/Dark), editorial grids, modals & drawer
│   ├── i18n/
│   │   ├── en.json             # Bản dịch Tiếng Anh (mặc định)
│   │   └── vi.json             # Bản dịch Tiếng Việt
│   ├── js/
│   │   ├── i18n.js             # Bộ xử lý đa ngôn ngữ (window.FashionFableI18n)
│   │   ├── theme.js            # Bộ chuyển đổi Light/Dark (window.FashionFableTheme)
│   │   └── main.js             # Tabs, Quick-View, Bag Drawer, Wishlist, Live Search & Modals
│   └── index.html              # Trang chủ HTML5 (lang="en") kèm script anti-FOUC
└── README.md                   # Tài liệu tổng quan dự án
```

---

## Lộ trình phát triển (Roadmap)

- [x] Khởi tạo Git repository (`main`), workflow GitHub Pages và tài liệu `README.md`.
- [x] Xây dựng bộ nhận diện `FashionFable` SVG (`logo-mark`, `logo-full-light/dark`, `favicon`) và Design Tokens.
- [x] Thiết kế & hoàn thiện giao diện responsive với Hero toàn khung, Collection, Showcase Tabs, Promo Split, Classics & Sustainability Banner (`src/index.html`, `src/css/style.css`).
- [x] Hoàn thiện hệ thống đa ngôn ngữ `i18n` mặc định Tiếng Anh (`en`) và Tiếng Việt (`vi`) (`src/i18n/`, `src/js/i18n.js`).
- [x] Hoàn thiện 2 giao diện Light (mặc định) / Dark chống FOUC (`src/js/theme.js`).
- [x] Xây dựng Quick-View modal, Shopping Bag drawer (thanh miễn phí vận chuyển `$70+`), Wishlist, Live Search & Info modal (`src/js/main.js`).
- [ ] Tích hợp backend thương mại điện tử & cổng thanh toán thực tế.

---

## Cài đặt & Sử dụng (Getting Started)

```bash
git clone https://github.com/ngyenpaul31may/Fashion-Fable.git
cd Fashion-Fable
```

Chạy qua một static server cục bộ để trình duyệt `fetch` các file `src/i18n/*.json` ổn định:

```bash
npx serve src
# hoặc
python -m http.server 8000 --directory src
```

---

## Liên kết (Repository)

- **GitHub:** [ngyenpaul31may/Fashion-Fable](https://github.com/ngyenpaul31may/Fashion-Fable)
