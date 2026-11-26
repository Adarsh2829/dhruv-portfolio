import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/team';
import { sound } from '../utils/audio';

export const MeetTheTeam = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);
  const activeMember = TEAM_MEMBERS[currentIndex] || TEAM_MEMBERS[0];

  const nameParts = (activeMember.name || 'Varad Pimple').split(' ');
  const firstName = nameParts[0] || 'Varad';
  const lastName = nameParts.slice(1).join(' ') || 'Pimple';

  // Automatic audio playback at 50% volume whenever this page is opened
  useEffect(() => {
    const audio = new Audio('/audio/miami-walk.mp3');
    audio.volume = 0.5; // Play automatically at 50% volume
    audio.loop = true;
    audioRef.current = audio;

    let hasStarted = false;

    const startPlayback = () => {
      if (hasStarted) return;
      audio.play().then(() => {
        hasStarted = true;
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay may wait for user gesture according to browser policies
      });
    };

    // Attempt automatic playback immediately
    startPlayback();

    // In case browser policy deferred autoplay, start on first user interaction
    const handleFirstClick = () => {
      if (!hasStarted && audioRef.current) {
        startPlayback();
      }
    };

    window.addEventListener('click', handleFirstClick, { once: true });
    window.addEventListener('pointerdown', handleFirstClick, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstClick);
      window.removeEventListener('pointerdown', handleFirstClick);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const toggleAudio = (e) => {
    e.stopPropagation();
    sound.playClick();
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleSelectMember = (idx) => {
    sound.playClick();
    setCurrentIndex(idx);
  };

  return (
    <div id="team" className="team-container">
      {/* Accent dots */}
      <div className="team-accent team-accent-dot" aria-hidden="true" />
      <div className="team-accent team-accent-ring" aria-hidden="true" />

      {/* LEFT: Portrait — full-height, flush to left edge */}
      <div className="team-portrait-col">
        <div className="team-portrait-glow" aria-hidden="true" />
        <img
          key={activeMember.id}
          className={`team-portrait ${activeMember.id === 'adarsh' ? 'team-portrait-adarsh' : ''}`}
          src={activeMember.image || '/team/Varad.png'}
          alt={`Portrait of ${activeMember.name}`}
        />
      </div>

      {/* RIGHT: Info */}
      <section className="team-info" aria-label="Team member information">
        <p className="team-eyebrow">Hello, I'm</p>
        <h1 className="team-name">
          <span className="team-name-first">{firstName}</span>
          <span className="team-name-last">{lastName}</span>
        </h1>
        <p className="team-description">{activeMember.description}</p>
        {activeMember.resumeUrl ? (
          <a
            className="team-resume-btn"
            href={activeMember.resumeUrl}
            download={decodeURIComponent(activeMember.resumeUrl.split('/').pop())}
            onClick={() => sound.playClick()}
          >
            Download Resume
            <span className="team-resume-icon" aria-hidden="true">↓</span>
          </a>
        ) : (
          <button className="team-resume-btn" disabled>
            Download Resume
            <span className="team-resume-icon" aria-hidden="true">↓</span>
          </button>
        )}
      </section>

      {/* Bottom member switcher and audio control */}
      <div className="team-switcher" style={{ pointerEvents: 'auto' }}>
        {/* Sound toggle at 50% volume */}
        <button
          onClick={toggleAudio}
          className={`team-audio-btn ${isPlaying ? 'active' : ''}`}
          title={isPlaying ? 'Mute Theme Music (Miami Walk)' : 'Play Theme Music (Miami Walk - 50%)'}
          aria-label={isPlaying ? 'Mute Music' : 'Play Music'}
        >
          {isPlaying ? (
            <Volume2 className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-red-300" />
          )}
          <span className="text-[10px] uppercase font-mono tracking-wider">
            {isPlaying ? '50% Sound' : 'Muted'}
          </span>
        </button>

        <div className="w-[1px] h-3.5 bg-white/20 mx-0.5" />

        {TEAM_MEMBERS.map((member, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={member.id}
              onClick={() => handleSelectMember(idx)}
              className={`team-switcher-btn${isActive ? ' active' : ''}`}
            >
              <span>0{idx + 1}</span>
              <span className="team-switcher-name">{member.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MeetTheTeam;
