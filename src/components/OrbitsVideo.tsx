// Il video delle orbite dei pianeti rocciosi, con un lettore che ha i suoi pulsanti.
import { useRef, useState } from 'react';
import { formatTime } from '../format.ts';
import { publicUrl } from '../publicUrl.ts';

export function OrbitsVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video === null) {
      return;
    }
    if (video.paused) {
      // play restituisce una promessa, che fallisce se il browser rifiuta la riproduzione.
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (video !== null) {
      const target = Math.min(Math.max(seconds, 0), duration);
      video.currentTime = target;
      // Subito anche lo stato: timeupdate arriverebbe un attimo dopo, e il cursore tornerebbe indietro.
      setTime(target);
    }
  };

  const toggleMuted = () => {
    const video = videoRef.current;
    if (video !== null) {
      video.muted = !muted;
      setMuted(!muted);
    }
  };

  const toggleCaptions = () => {
    const track = videoRef.current?.textTracks[0];
    if (track !== undefined) {
      track.mode = captions ? 'hidden' : 'showing';
      setCaptions(!captions);
    }
  };

  return (
    <figure className="orbits-video">
      <video
        ref={videoRef}
        preload="metadata"
        poster={publicUrl('media/orbite.jpg')}
        width={640}
        height={360}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      >
        <source src={publicUrl('media/orbite.webm')} type="video/webm" />
        <source src={publicUrl('media/orbite.mp4')} type="video/mp4" />
        <track
          kind="captions"
          src={publicUrl('media/orbite.it.vtt')}
          srcLang="it"
          label="Italiano"
          default
        />
        <p>
          Il tuo browser non riproduce questo video. Puoi <a href={publicUrl('media/orbite.mp4')}>scaricarlo</a>.
        </p>
      </video>
      <div className="player" role="group" aria-label="Controlli del video">
        <button type="button" onClick={togglePlay}>
          {playing ? 'Pausa' : 'Riproduci'}
        </button>
        <button type="button" onClick={() => seek(time - 5)}>
          Indietro di 5 s
        </button>
        <button type="button" onClick={() => seek(time + 5)}>
          Avanti di 5 s
        </button>
        <input
          type="range"
          min={0}
          max={duration}
          step={1}
          value={time}
          aria-label="Posizione nel video"
          aria-valuetext={`${formatTime(time)} di ${formatTime(duration)}`}
          onChange={(event) => seek(Number(event.target.value))}
        />
        <span className="player-time" aria-hidden="true">
          {formatTime(time)} / {formatTime(duration)}
        </span>
        <button type="button" aria-pressed={!muted} onClick={toggleMuted}>
          Audio
        </button>
        <button type="button" aria-pressed={captions} onClick={toggleCaptions}>
          Sottotitoli
        </button>
      </div>
      <figcaption>
        Le orbite dei quattro pianeti rocciosi, con le distanze e le velocità in scala. Ogni nota segna
        un giro completo.
      </figcaption>
    </figure>
  );
}