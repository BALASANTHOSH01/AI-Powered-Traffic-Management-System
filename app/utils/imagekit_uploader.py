from imagekitio import ImageKit
from app.config import Config
import logging

class ImageKitUploader:
    def __init__(self):
        self.imagekit = ImageKit(
            public_key=Config.IMAGEKIT_PUBLIC_KEY,
            private_key=Config.IMAGEKIT_PRIVATE_KEY,
            url_endpoint=Config.IMAGEKIT_URL_ENDPOINT
        )
    
    async def upload_image(self, file_path: str, file_name: str) -> str:
        """
        Upload image to ImageKit and return URL.
        """
        try:
            with open(file_path, "rb") as f:
                response = self.imagekit.upload_file(
                    file=f,
                    file_name=file_name
                )
                return response.url if response.url else ""
        except Exception as e:
            logging.error(f"ImageKit upload failed: {e}")
            return ""