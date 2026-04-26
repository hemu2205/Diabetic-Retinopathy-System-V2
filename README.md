<div align="center">

# 🔬 Diabetic Retinopathy Detection System

### Dilated Neural Networks for Improving Microaneurysm Detection in Fundus Images

[![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Django](https://img.shields.io/badge/Django-4.2-092E20?style=for-the-badge&logo=django&logoColor=white)](https://djangoproject.com)
[![OpenCV](https://img.shields.io/badge/OpenCV-4.8-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)](https://opencv.org)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://tensorflow.org)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://mysql.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

<p align="center">
  <em>A full-stack clinical decision support system that leverages <strong>Dilated Residual Networks (DRN)</strong> and <strong>OpenCV</strong> to detect microaneurysms in retinal fundus images — enabling early diagnosis and progression tracking of Diabetic Retinopathy.</em>
</p>

---

[Features](#-features) · [Architecture](#-architecture) · [Quick Start](#-quick-start) · [Usage](#-usage-workflow) · [Project Structure](#-project-structure) · [Contributing](#-contributing)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧠 **DRN-Based Detection** | Dilated Residual Network with ROI layer for high-accuracy microaneurysm detection |
| 🔍 **OpenCV Fallback** | Lightweight blob detector ensures detection works even without a trained DRN model |
| 🛡️ **Non-Fundus Filtering** | Heuristic-based image validation rejects non-fundus uploads before analysis |
| 📊 **Progression Tracking** | Longitudinal charts (MA count, lesion area, confidence) track disease over time |
| 📋 **Patient Management** | Full CRUD for patients, visits, treatment plans, and medical history |
| 📄 **PDF Reports** | Auto-generated clinical reports via ReportLab |
| 🔐 **Role-Based Access** | Clinician, Ophthalmologist, and Admin roles with scoped permissions |
| 📡 **Real-Time Updates** | Server-Sent Events (SSE) push new detection results to the dashboard |

---

## 🏗 Architecture

```mermaid
flowchart TB
    subgraph Client["🖥️ Client - Browser"]
        UI["Bootstrap 5 · Chart.js · SSE Listener"]
    end

    subgraph Django["⚙️ Django Application"]
        direction TB
        subgraph Modules["Application Modules"]
            direction LR
            Dashboard["📊 Dashboard"]
            Images["🖼️ Images"]
            Users["👤 Users"]
            Admin["⚙️ Custom Admin"]
        end

        subgraph Detection["🔬 Detection Engine"]
            direction LR
            OpenCV["OpenCV Blob Detector"]
            DRN["DRN Deep Learning"]
            OpenCV --> Predict["predict_image()"]
            DRN --> Predict
        end

        subgraph Support["Supporting Modules"]
            direction LR
            Tracking["📈 Tracking"]
            Reports["📄 Reports - PDF · Excel"]
        end

        Modules --> Detection
        Detection --> Support
    end

    subgraph DB["🗄️ Database"]
        MySQL["MySQL / SQLite"]
    end

    Client <-->|HTTP / SSE| Django
    Django <--> DB

    style Client fill:#E3F2FD,stroke:#1565C0
    style Django fill:#FFF3E0,stroke:#E65100
    style Detection fill:#E8F5E9,stroke:#2E7D32
    style DB fill:#F3E5F5,stroke:#7B1FA2
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Python 3.8+, Django 4.2 |
| **Deep Learning** | TensorFlow / Keras (DRN architecture) |
| **Computer Vision** | OpenCV 4.8, Pillow, NumPy |
| **Database** | MySQL 8.0 (SQLite supported for dev) |
| **Frontend** | Django Templates, Bootstrap 5, Chart.js |
| **Reports** | ReportLab (PDF), OpenPyXL (Excel) |
| **Config** | python-decouple (`.env` based) |

---

## 🚀 Quick Start

### Prerequisites

- **Python** 3.8+ &nbsp;·&nbsp; **MySQL** 8.0+ &nbsp;·&nbsp; **Git**

### Setup

```bash
# 1. Clone
git clone https://github.com/hemu2205/Diabetic-Retinopathy-System.git
cd Diabetic-Retinopathy-System

# 2. Virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Linux/macOS

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment
copy .env.example .env       # Windows
# cp .env.example .env       # Linux/macOS
# Edit .env with your database credentials

# 5. Create MySQL database
# mysql -u root -p -e "CREATE DATABASE retinopathy_db;"

# 6. Run migrations
python manage.py makemigrations
python manage.py migrate

# 7. Create admin user
python manage.py createsuperuser

# 8. Collect static files
python manage.py collectstatic --noinput

# 9. Start server
python manage.py runserver
```

🎉 Open **http://127.0.0.1:8000/** in your browser.

> **💡 Tip:** On Windows, you can also run `setup.bat` to automate steps 2–8.

---

## 📖 Usage Workflow

```mermaid
flowchart TD
    A[🔐 Login / Register] --> B[🏠 Dashboard]
    B --> C[👤 Register Patient]
    C --> D[📤 Upload Fundus Image]
    D --> E{🛡️ Fundus Validation}
    E -->|Non-Fundus| F[⚠️ Flagged as Non-Fundus]
    E -->|Valid Fundus| G[🧠 Run Detection]
    G --> H{Model Available?}
    H -->|DRN Trained| I[DRN Inference]
    H -->|No Model| J[OpenCV Blob Detection]
    I --> K[📊 View Detection Results]
    J --> K
    K --> L[📈 Track Progression]
    L --> M[📋 Record Visit & Treatment Plan]
    M --> N[📄 Generate Report PDF]

    style A fill:#4CAF50,color:#fff
    style G fill:#2196F3,color:#fff
    style K fill:#FF9800,color:#fff
    style N fill:#9C27B0,color:#fff
```

| Step | Action | Route |
|---|---|---|
| 1 | Register / Login | `/users/register/` · `/users/login/` |
| 2 | Add Patient | `/images/patient/create/` |
| 3 | Upload Fundus Image | `/images/upload/` |
| 4 | Run Detection | `/detection/detect/<image_id>/` |
| 5 | View Results | `/detection/result/<result_id>/` |
| 6 | Track Progression | `/tracking/progress/<patient_id>/` |
| 7 | Generate Report | `/reports/` |

---

## 🧠 DRN Model Architecture

```
Input (512×512×3)
    │
    ▼
  Initial Conv (7×7) → BN → ReLU → MaxPool → 256×256×32
    │
  DRN Block 1 (dilation=1) → MaxPool → 128×128×64
  DRN Block 2 (dilation=2) → MaxPool →  64×64×128
  DRN Block 3 (dilation=4) →            64×64×256
    │
  ROI Layer (28×28 patches, 16 regions)
    │
  Dense(256) → Dropout(0.4) → Dense(128) → Dropout(0.3)
    │
    ├── MA Probability (sigmoid)
    ├── Bounding Box (linear)
    └── Confidence (sigmoid)
```

| Component | Purpose |
|---|---|
| **Dilated Residual Blocks** | Expand receptive field without losing resolution (dilation 1→2→4) |
| **ROI Layer** | 28×28 patch processing for fine-grained small lesion detection |
| **Skip Connections** | 1×1 convolutions for gradient flow and residual learning |
| **Multi-Head Output** | Simultaneous MA probability, bbox regression, and confidence |

---

## 📂 Project Structure

```
Diabetic-Retinopathy-System/
├── manage.py
├── requirements.txt
├── .env.example
├── setup.bat / setup.sh
│
├── retinopathy_system/
├── users/
├── dashboard/
├── images/
├── detection/
│   ├── model.py
│   ├── model_drn.py
│   ├── train.py / train_drn.py
│   └── models/
├── tracking/
├── reports/
├── custom_admin/
├── templates/
├── static/
└── media/
```

---

## 🖼 Image Specifications

| Property | Requirement |
|---|---|
| **Formats** | JPEG, PNG, TIFF |
| **Resolution** | 800×600 to 2000×1500 px (recommended) |
| **File Size** | Under 10 MB |

> Non-fundus images are automatically detected and flagged — no false positives.

---

## 🔧 Troubleshooting

<details>
<summary><strong>❌ <code>mysqlclient</code> installation fails</strong></summary>

**Windows:** `pip install mysqlclient --only-binary :all:`

**Linux:** `sudo apt-get install python3-dev default-libmysqlclient-dev build-essential`
</details>

<details>
<summary><strong>❌ Charts not rendering</strong></summary>

Run `python manage.py collectstatic --noinput` and hard-refresh (Ctrl+F5).
</details>

<details>
<summary><strong>❌ Database migration errors</strong></summary>

Verify MySQL is running, `.env` credentials are correct, and the database exists:
```sql
CREATE DATABASE retinopathy_db;
```
</details>

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature`
3. **Commit** changes: `git commit -m "feat: description"`
4. **Push** & open a **Pull Request**

---

## 📄 License

Developed as a **Final Year Project** for academic purposes.

---

## 🙏 Acknowledgements

- **Research:** *"Dilated Neural Networks for Improving Microaneurysm Detection in Fundus Images"*
- **Frameworks:** [Django](https://djangoproject.com) · [TensorFlow](https://tensorflow.org) · [OpenCV](https://opencv.org) · [Bootstrap 5](https://getbootstrap.com) · [Chart.js](https://chartjs.org) · [ReportLab](https://reportlab.com)

---

<div align="center">

**Built with ❤️ for early detection of Diabetic Retinopathy**

⭐ *Star this repo if you find it useful!*

</div>
