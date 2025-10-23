from fastapi import FastAPI
from app.routers import video, tracking
from app.utils.logger import setup_logging
import uvicorn

# Setup logging
setup_logging()

# Initialize FastAPI app
app = FastAPI(title="Smart Surveillance System")

# Include routers
app.include_router(video.router, prefix="/api")
app.include_router(tracking.router, prefix="/ws")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)