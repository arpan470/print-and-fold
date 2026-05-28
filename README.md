# ✦ Print & Fold — Stationery Supplies
### A Complete Static Website for Amazon AWS S3 Hosting

---

## 📁 Project Structure

```
print-and-fold/
│
├── index.html          ← Main homepage (all sections)
├── error.html          ← Custom 404 error page
│
├── css/
│   └── style.css       ← Complete stylesheet
│
├── js/
│   └── main.js         ← All interactivity & product data
│
└── README.md           ← This file
```

---

## 🌟 Website Features

### Sections & Modules
| Module | Description |
|---|---|
| 🔄 Loader Screen | Animated brand loader with progress bar |
| 🧭 Sticky Navbar | Fixed top nav with scroll effects + mobile hamburger |
| 🔍 Live Search Overlay | Instant product search with results |
| 🦸 Hero Section | Full-screen hero with floating cards & animated stats |
| 📢 Ticker Strip | Scrolling promotional announcements |
| 📂 Category Grid | 6 product categories with hover effects |
| 🏆 Product Grid | 24 products with filter, badges & animations |
| 🛒 Cart Sidebar | Slide-in cart with qty controls, total & checkout |
| 🎟️ Promo Banner | Discount code section |
| 💬 Testimonials Slider | Auto-rotating customer reviews |
| 💎 Why Us Grid | 6 trust badges with hover effects |
| 📧 Newsletter Form | Email subscription with success state |
| 🏢 About Section | Brand story with animated stat boxes |
| 📬 Contact Form | Full form with success feedback |
| 🔔 Toast Notifications | Animated feedback for all actions |
| ⬆️ Back to Top | Smooth scroll button |
| 📱 Responsive Design | Mobile-first, works on all screen sizes |

---

## 🚀 Deploying to Amazon AWS S3

### Step 1 — Create an S3 Bucket
1. Log in to **AWS Console** → Go to **S3**
2. Click **"Create bucket"**
3. Name it: `print-and-fold` (must be globally unique — try `print-and-fold-2025`)
4. **Region**: Select your nearest region (e.g. `ap-south-1` for India)
5. **Uncheck** "Block all public access"
6. Acknowledge the warning → Click **"Create bucket"**

### Step 2 — Enable Static Website Hosting
1. Open your bucket → Go to **Properties** tab
2. Scroll down to **"Static website hosting"** → Click **Edit**
3. Enable it → Set:
   - **Index document**: `index.html`
   - **Error document**: `error.html`
4. Click **Save changes**

### Step 3 — Set Bucket Policy (Public Access)
1. Go to **Permissions** tab → **Bucket policy** → Click **Edit**
2. Paste this policy (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```
3. Click **Save changes**

### Step 4 — Upload Files
1. Go to **Objects** tab → Click **Upload**
2. Upload ALL files **maintaining folder structure**:
   - `index.html`
   - `error.html`
   - `css/style.css`
   - `js/main.js`
3. Click **Upload**

### Step 5 — Access Your Website
1. Go to **Properties** tab → Scroll to **Static website hosting**
2. Copy the **Bucket website endpoint** URL
3. Example: `http://print-and-fold.s3-website.ap-south-1.amazonaws.com`
4. 🎉 Your website is live!

---

## ⚡ Optional: Add CloudFront (CDN + HTTPS)

For faster loading and HTTPS support:
1. Go to **CloudFront** → **Create Distribution**
2. Origin domain: Select your S3 website endpoint
3. Viewer Protocol Policy: **Redirect HTTP to HTTPS**
4. Default Root Object: `index.html`
5. Click **Create Distribution**
6. Wait ~10 minutes → Use the CloudFront domain URL

---

## 🌐 Optional: Custom Domain with Route 53

1. Register a domain in **Route 53** (e.g. `printandfold.in`)
2. Create a **Hosted Zone**
3. Add an **A Record** pointing to your CloudFront distribution
4. Request an **ACM SSL Certificate** for HTTPS

---

## 📊 Tech Stack

- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript (no frameworks)
- **Fonts**: Google Fonts (Playfair Display, DM Sans, Abril Fatface)
- **Hosting**: Amazon AWS S3 Static Website Hosting
- **CDN (optional)**: Amazon CloudFront
- **No backend required** — fully static, zero dependencies

---

## 💡 Customization Tips

- **Products**: Edit the `allProducts` array in `js/main.js`
- **Colors**: Change CSS variables at top of `css/style.css`
- **Content**: All text is directly in `index.html`
- **Images**: Replace emoji with `<img>` tags pointing to your S3 image URLs

---

Made with ❤️ for Cloud Computing Project
**Print & Fold — Where Ideas Come to Life on Paper**
