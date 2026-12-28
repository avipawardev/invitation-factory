"use client";
import { useEffect, useRef, useState } from "react";

export default function Video({ canvas }: { canvas: HTMLCanvasElement }) {
  const [busy, setBusy] = useState(false);
  const [message, status] = useState("");
  const [extension, setExtension] = useState("webm");
  const [url, setUrl] = useState("");
  const [music, audio] = useState<File>();
  const [volume, setVolume] = useState(0.7);
  const player = useRef<HTMLVideoElement>(null);
  const cancelled = useRef(false);
  useEffect(() => {
    cancelled.current = false;
    return () => {
      cancelled.current = true;
    };
  }, []);
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  async function record() {
    if (!window.MediaRecorder || !canvas.captureStream) {
      status(
        "Video recording is unavailable in this browser. Try Chrome or download the PNG.",
      );
      return;
    }
    setBusy(true);
    status("");
    setUrl("");
    let stream: MediaStream | undefined,
      context: AudioContext | undefined,
      frame = 0;
    try {
      const output = document.createElement("canvas");
      const wide = canvas.width > canvas.height;
      const w = (output.width = wide ? 1080 : 720);
      const h = (output.height = wide ? 720 : 1080);
      const ctx = output.getContext("2d")!;
      const still = document.createElement("canvas");
      still.width = canvas.width;
      still.height = canvas.height;
      still.getContext("2d")!.drawImage(canvas, 0, 0);
      stream = output.captureStream(25);
      let track: AudioBufferSourceNode | undefined;
      if (music) {
        context = new AudioContext();
        await context.resume();
        const dest = context.createMediaStreamDestination();
        track = context.createBufferSource();
        track.buffer = await context.decodeAudioData(await music.arrayBuffer());
        track.loop = true;
        const gain = context.createGain();
        gain.gain.value = volume;
        track.connect(gain).connect(dest);
        stream.addTrack(dest.stream.getAudioTracks()[0]);
      }
      const mimeType = ["video/webm", "video/mp4"].find((t) =>
        MediaRecorder.isTypeSupported(t),
      );
      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );
      const chunks: Blob[] = [];
      await new Promise<void>((resolve, reject) => {
        recorder.ondataavailable = (e) => chunks.push(e.data);
        recorder.onerror = reject;
        recorder.onstop = () => resolve();
        const start = performance.now();
        function animate() {
          const t = Math.min(1, (performance.now() - start) / 8000);
          const zoom = 1 + 0.12 * (1 - t) ** 3;
          ctx.fillStyle = "#301822";
          ctx.fillRect(0, 0, w, h);
          ctx.save();
          ctx.globalAlpha = Math.min(1, t * 9);
          ctx.translate(w / 2, h / 2);
          ctx.scale(zoom, zoom);
          ctx.drawImage(still, -w / 2, -h / 2, w, h);
          ctx.restore();
          ctx.fillStyle = "#ffeba7";
          for (let i = 0; i < 38; i++) {
            ctx.globalAlpha = 0.48 * Math.sin(Math.PI * t) ** 2;
            ctx.beginPath();
            ctx.arc(
              (i % 2 ? w - 68 : 0) + ((i * 39) % 68),
              (i * 67 + h * (1 - t)) % h,
              2 + (i % 4),
              0,
              7,
            );
            ctx.fill();
          }
          if (t === 1 || cancelled.current) recorder.stop();
          else frame = requestAnimationFrame(animate);
        }
        recorder.start();
        track?.start();
        animate();
      });
      if (cancelled.current) return;
      const blob = new Blob(chunks, { type: recorder.mimeType });
      if (!blob.size) throw Error();
      setExtension(blob.type.includes("mp4") ? "mp4" : "webm");
      setUrl(URL.createObjectURL(blob));
    } catch {
      status("Recording failed. Try Chrome or remove the audio file.");
    } finally {
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      context?.close();
      setBusy(false);
    }
  }
  return (
    <div className="movie">
      <label>
        Optional audio
        <input
          type="file"
          accept="audio/*"
          disabled={busy}
          onChange={(e) => audio(e.target.files?.[0])}
        />
      </label>
      {music && (
        <label>
          Volume
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(+e.target.value)}
          />
        </label>
      )}
      <button className="primary" disabled={busy} onClick={record}>
        {busy ? "Recording…" : "Create 8-second video"}
      </button>
      <p role="status">{message}</p>
      {url && (
        <>
          <video ref={player} controls playsInline src={url} />
          <a href={url} download={"invitation." + extension}>
            Download recorded video
          </a>
          <p>Record again to include new edits.</p>
        </>
      )}
    </div>
  );
}
