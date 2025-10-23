class Config:
    # ImageKit credentials (replace with your own)
    IMAGEKIT_PUBLIC_KEY = "your_public_key"
    IMAGEKIT_PRIVATE_KEY = "your_private_key"
    IMAGEKIT_URL_ENDPOINT = "your_url_endpoint"
    
    # Sample video URL (replace with a real Indian traffic video)
    SAMPLE_VIDEO_URL = "https://www.pexels.com/video/busy-indian-street-traffic-123456/download"
    
    # Paths
    VIDEO_DIR = "data/videos"
    OUTPUT_DIR = "data/outputs"
    DB_PATH = "violations.db"
    
    # Model paths (replace with actual paths to your pre-trained models)
    YOLO_MODEL_PATH = "models/yolov11s.pt"
    DEEPSORT_MODEL_PATH = "models/deepsort.pt"
    CONVLSTM_MODEL_PATH = "models/convlstm.h5"
    SLOWFAST_MODEL_PATH = "models/slowfast.pt"
    YAMNET_MODEL_PATH = "models/yamnet.h5"
    
    # Processing settings
    FRAME_RATE = 30
    FRAME_SIZE = (640, 640)
    BATCH_SIZE = 10