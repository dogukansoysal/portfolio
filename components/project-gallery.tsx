'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowUpRight,
  Monitor,
  Play,
  Smartphone,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { projects, type Project } from '@/lib/projects';
import { assetPath } from '@/lib/asset-path';

function HoverVideo({ slug }: { slug: string }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.src = assetPath(`/projects/${slug}.mp4`);
      video.muted = true;
      void video.play().catch(() => {
        // Keep the poster visible if the browser blocks autoplay.
      });
    }
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [slug]);

  return (
    <video
      ref={videoRef}
      className={`project-preview ${playing ? 'is-playing' : ''}`}
      src={assetPath(`/projects/${slug}.mp4`)}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onError={() => setPlaying(false)}
    />
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <article
      className={`project-card project-${project.slug} ${project.platform === 'Mobile' ? 'project-card-mobile' : ''} ${index < 4 ? 'project-featured' : ''}`}
      data-reveal
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen')
          setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          className="project-cover"
          aria-label={`Watch ${project.title}`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          <Image
            src={assetPath(`/projects/${project.slug}.jpg`)}
            alt={`${project.title} gameplay`}
            width={960}
            height={540}
            unoptimized
          />
          {(hovered || focused) && !open && <HoverVideo slug={project.slug} />}
          <span className="project-number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="project-play">
            <Play size={18} fill="currentColor" aria-hidden="true" /> Open video
          </span>
          {project.comingSoon && (
            <span className="project-status">
              <span /> Coming soon
            </span>
          )}
        </DialogTrigger>
        <DialogContent className="project-dialog" showCloseButton={false}>
          <div className="project-dialog-heading">
            <div>
              <p className="project-genre">{project.genre}</p>
              <DialogTitle className="project-dialog-title">
                {project.title}
              </DialogTitle>
              {project.comingSoon && (
                <p className="dialog-status">Coming soon</p>
              )}
            </div>
            <DialogClose className="project-close" aria-label="Close video">
              <X aria-hidden="true" size={22} />
            </DialogClose>
          </div>
          {open && (
            // Source recordings have no caption files. Keep their audio intact;
            // the adjacent description provides the project's written overview.
            // oxlint-disable-next-line jsx-a11y/media-has-caption
            <video
              key={project.slug}
              className="project-video"
              src={assetPath(`/projects/${project.slug}.mp4`)}
              poster={assetPath(`/projects/${project.slug}.jpg`)}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.title} video`}
            />
          )}
          <DialogDescription className="project-dialog-description">
            {project.description}
          </DialogDescription>
          {project.credit && (
            <div className="project-role">
              <span>My role</span>
              <strong>{project.credit.role}</strong>
              {project.credit.responsibilities && (
                <p>{project.credit.responsibilities}</p>
              )}
            </div>
          )}
          {project.steam && (
            <a
              className="project-store"
              href={project.steam}
              target="_blank"
              rel="noreferrer"
            >
              Explore on Steam <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </DialogContent>
      </Dialog>
      <div className="project-copy">
        <div className="project-heading">
          <h4>{project.title}</h4>
          {project.steam && (
            <a
              href={project.steam}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on Steam`}
            >
              Steam <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags" aria-label="Genres">
          {project.genre.split(' / ').map((genre) => (
            <span key={genre}>{genre}</span>
          ))}
        </div>
        {project.credit && (
          <p className="project-credit">
            {project.credit.studio && (
              <>
                {project.credit.studio} <span>↗</span>{' '}
              </>
            )}
            {project.credit.role}
          </p>
        )}
      </div>
    </article>
  );
}

export function ProjectGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (
      !gallery ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const cards = gallery.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="work-gallery" ref={galleryRef}>
      <div className="work-toolbar">
        <div className="work-jump-links" aria-label="Project groups">
          <a href="#mobile-games">
            <Smartphone size={17} aria-hidden="true" /> Mobile <span>02</span>
          </a>
          <a href="#pc-games">
            <Monitor size={17} aria-hidden="true" /> PC <span>13</span>
          </a>
        </div>
        <p>
          <span className="live-dot" /> Hover to play. Click to explore.
        </p>
      </div>
      {(['Mobile', 'PC'] as const).map((platform, groupIndex) => (
        <section
          className={`project-group group-${platform.toLowerCase()}`}
          id={`${platform.toLowerCase()}-games`}
          key={platform}
          aria-labelledby={`${platform.toLowerCase()}-heading`}
        >
          <div className="project-group-heading" data-reveal>
            <div>
              <span className="group-index">
                0{groupIndex + 1} /{' '}
                {platform === 'Mobile' ? 'TOUCH & PLAY' : 'WORLDS TO STEP INTO'}
              </span>
              <h3 id={`${platform.toLowerCase()}-heading`}>
                {platform} games<span>.</span>
              </h3>
            </div>
            <ArrowDownRight size={52} strokeWidth={1} aria-hidden="true" />
          </div>
          <div className="project-grid">
            {projects
              .filter((project) => project.platform === platform)
              .map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
