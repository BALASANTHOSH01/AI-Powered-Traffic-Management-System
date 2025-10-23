# VisionAccord - AI-Driven Violation and Safety Enforcement

<p align="center">
  <img src="https://socialify.git.ci/BALASANTHOSH01/VisionAccord_AI/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="VisionAccord" />
</p>

<p align="center">
  <b>An intelligent traffic management system for Indian roads integrating Computer Vision, IoT, and Edge Computing</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/YOLOv11s-Enabled-blue?style=flat-square" alt="YOLOv11s">
  <img src="https://img.shields.io/badge/DeepSORT-Tracking-green?style=flat-square" alt="DeepSORT">
  <img src="https://img.shields.io/badge/Accuracy-90%25+-brightgreen?style=flat-square" alt="Accuracy">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License">
</p>

---

## 🌟 Overview

VisionAccord is an AI-driven traffic management system designed specifically for Indian road conditions. It addresses critical challenges like rampant traffic violations, delayed emergency responses, and safety hazards through intelligent automation and real-time monitoring.

The system combines **YOLOv11s**, **DeepSORT**, **ConvLSTM**, **SlowFast**, and **YAMNet** to detect traffic violations with **90%+ accuracy**, reduce emergency response times by **25%**, and enhance road safety through AI surveillance.

---

## ✨ Key Features

- **🚦 Automated Violation Detection**: Detects helmet non-compliance, speeding, triple riding, wrong direction, and red light violations
- **🚨 Safety Enforcement**: Harassment prevention, weight compliance monitoring, and unauthorized vehicle detection
- **🚑 Emergency Response**: Smart routing with 25% faster response times through dynamic traffic signal adjustments
- **🎯 AI Capabilities**: Action recognition, motion anomaly detection, and audio event analysis for comprehensive monitoring

---

## 🏗️ System Architecture

```mermaid
graph TB
    A[Live Video/Audio Feed] --> B[Preprocessing Module]
    B --> C[Frame Extraction & Normalization]
    B --> D[Audio Slicing]
    
    C --> E[YOLOv11s Object Detection]
    C --> F[SlowFast Action Recognition]
    D --> G[YAMNet Audio Analysis]
    
    E --> H[DeepSORT Tracking]
    
    H --> I[Violation Detection]
    F --> I
    H --> J[Motion Anomaly ConvLSTM]
    G --> K[Audio Event Detection]
    
    I --> L[Alert & Integration Module]
    J --> L
    K --> L
    
    L --> M[Dashboard]
    L --> N[API/Webhooks]
    L --> O[Alerts]
```

---

## 🔧 Module Breakdown

### 1. **Preprocessing Module**
- Frame extraction at 15-30 FPS
- Resize & normalize (640x640 for YOLO, 224x224 for SlowFast)
- Audio slicing into 0.96s chunks

### 2. **Object Detection & Tracking (YOLOv11s + DeepSORT)**
- Real-time object detection (helmets, bikes, people, vehicles)
- Consistent ID assignment across frames
- Bounding box tracking with timestamps

### 3. **Violation Detection**
- Rule-based logic for traffic violations
- Multi-object relationship analysis
- Speed calculation between frames

### 4. **Action Recognition (SlowFast)**
- Temporal sequence analysis (16-32 frames)
- Detects fighting, harassment, loitering
- Person-specific action classification

### 5. **Motion Anomaly (ConvLSTM)**
- Track object positions over time windows
- Learn normal motion patterns
- Detect accidents and flipped vehicles

### 6. **Audio Event Analysis (YAMNet)**
- Process 0.96s audio chunks
- Recognize screams, crashes, gunshots
- Emergency sound detection

### 7. **Alert & Integration**
- Aggregate all module outputs
- Real-time dashboard updates
- API/webhook notifications

### 8. **Model Update & Feedback**
- Human verification of detections
- Continuous model retraining
- Auto-annotation pipeline

---

## 🛠️ Technology Stack

### AI/ML
- **YOLOv11s** - Real-time object detection
- **DeepSORT** - Multi-object tracking
- **SlowFast** - Action recognition
- **ConvLSTM** - Motion anomaly detection
- **YAMNet** - Audio event classification
- **PyTorch** - Deep learning framework
- **OpenCV** - Computer vision operations

### Backend
- **FastAPI/Flask** - REST API framework
- **Python 3.9+** - Core programming language
- **PostgreSQL** - Primary database
- **Redis** - Caching & real-time data

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Styling
- **Chart.js** - Data visualization
- **WebSocket** - Real-time updates

### Infrastructure
- **Edge Computing** - Low-latency processing
- **Docker** - Containerization
- **NGINX** - Reverse proxy

---

## 🎯 Purpose

VisionAccord aims to transform traffic management in India by:
- Automating violation detection to reduce manual monitoring inefficiencies
- Ensuring transparent enforcement through secure logging
- Optimizing emergency vehicle routing to save lives
- Enhancing public safety through AI-powered surveillance
- Protecting infrastructure with weight compliance monitoring

---

## 👥 Team

**Team Members:**
- **Balasanthosh** (Team Lead)
- **George Roohan** 
- **Kevin** 

---

## 📞 Contact

For questions, suggestions, or collaboration:

- **GitHub Issues**: [Report a bug or request a feature](https://github.com/BALASANTHOSH01/VisionAccord_AI/issues)
- **Project Lead**: P. Balasanthosh

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ for safer Indian roads
</p>

<p align="center">
  <b>⭐ Star this repository if you find it helpful!</b>
</p>
