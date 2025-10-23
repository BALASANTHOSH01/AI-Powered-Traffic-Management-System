import ffmpeg
import logging

async def extract_audio(video_path: str, audio_path: str):
    """
    Extract audio from video using FFmpeg.
    """
    try:
        stream = ffmpeg.input(video_path)
        stream = ffmpeg.output(stream, audio_path, format='wav')
        ffmpeg.run(stream)
    except ffmpeg.Error as e:
        logging.error(f"Audio extraction failed: {e}")
        raise