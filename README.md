<div align="center">

  <h1>🌌 RetinaDetect AI</h1>
  
  <p>
    <strong>A production-grade, AI-powered diagnostic platform for clinicians and ophthalmologists.</strong>
  </p>

  <p>
    <a href="#features"><img src="https://img.shields.io/badge/UI-Dark%20Cosmos-00DCC8?style=for-the-badge&logoColor=white" alt="UI Theme" /></a>
    <a href="#tech-stack"><img src="https://img.shields.io/badge/Python-3.9%2B-6450FF?style=for-the-badge&logo=python&logoColor=white" alt="Python Version" /></a>
    <a href="#tech-stack"><img src="https://img.shields.io/badge/Django-4.2-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django" /></a>
    <a href="#tech-stack"><img src="https://img.shields.io/badge/Three.js-r160-black?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" /></a>
  </p>

  <p>
    RetinaDetect leverages advanced convolutional neural networks to detect microaneurysms and assess diabetic retinopathy severity with sub-pixel precision—all wrapped in a breathtaking, hardware-accelerated 3D interface.
  </p>

</div>

---

## ✨ Why RetinaDetect?

Medical software doesn't have to look like it was built in 1995. RetinaDetect combines **clinical-grade deep learning** with a Vercel-inspired **"Dark Cosmos" design system** to bring trust, clarity, and speed to retinopathy screening.

| 🧠 **AI Diagnostics** | 🎨 **Dark Cosmos UI** | 📈 **Clinical Workflows** |
| :--- | :--- | :--- |
| Deep learning analysis of retinal fundus images for haemorrhages & exudates. | Premium glassmorphism, glowing accents, and `Outfit` / `Space Mono` typography. | Generate comprehensive, customizable PDF reports via ReportLab. |
| Severity grading & confidence-scored risk assessments. | Real-time `Three.js` Cybernetic Eye & interactive DNA helixes. | Complete patient registry with longitudinal tracking & visit history. |

<br>

## 🛠️ Technology Stack

<details>
  <summary>Click to expand full architecture</summary>

### Backend & AI
- **Framework**: Django 4.x
- **Language**: Python 3.9+
- **Computer Vision**: OpenCV, NumPy, Pandas
- **PDF Generation**: ReportLab
- **Database**: MySQL (Prod) / SQLite (Dev)

### Frontend Engine
- **Styling**: Pure Vanilla CSS3 (Custom Variables, CSS Grid/Flexbox)
- **UI Architecture**: BEM-style utility classes, Glassmorphism backdrop filters
- **WebGL/3D**: Three.js (r160)
- **Typography**: Google Fonts (Outfit, Space Mono, Inter)

</details>

<br>

## 🚀 Quick Start

Get the system up and running on your local machine in under 3 minutes.

### Prerequisites
Make sure you have Python 3.9+ installed on your system. A virtual environment is highly recommended.

### 1. Clone & Install
```bash
git clone https://github.com/hemu2205/Diabetic-Retinopathy-System.git
cd Diabetic-Retinopathy-System

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Database Setup
```bash
# Apply Django migrations
python manage.py migrate

# Create your admin account
python manage.py createsuperuser
```

### 3. Launch
```bash
python manage.py runserver
```
Visit `http://127.0.0.1:8000/` in your browser. Prepare to be amazed by the 3D landing page!

<br>

## 🌍 Production Deployment

Ready to take RetinaDetect live? We recommend **Gunicorn** paired with **Nginx**.

1. Set `DEBUG = False` and configure `ALLOWED_HOSTS` in your `.env` file.
2. Collect static assets:
   ```bash
   python manage.py collectstatic --noinput
   ```
3. Start the Gunicorn server:
   ```bash
   gunicorn retinopathy_system.wsgi:application --bind 0.0.0.0:8000 --workers 3
   ```
4. Configure Nginx to proxy port `8000` and directly serve the `/static/` and `/media/` directories. **Security Note:** Ensure your `/media/` folder is strictly secured to protect patient data from unauthorized direct access.

<br>

## 🤝 Contributing

We love contributions! Whether you're optimizing the AI model, adding new UI micro-interactions, or fixing bugs, your help is welcome.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

<div align="center">
  <p>Built for clinicians. Powered by deep learning.</p>
  <p><i>Developed as part of the Diabetic Retinopathy Advanced Detection Project.</i></p>
</div>
