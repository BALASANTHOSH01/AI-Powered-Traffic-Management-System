// app/live/page.tsx or your live stream component
export default function LivePage() {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <img
          src="http://172.20.10.2:8080/video"
          alt="Live stream"
          className="w-full max-w-3xl border rounded"
        />
      </div>
    );
  }
  