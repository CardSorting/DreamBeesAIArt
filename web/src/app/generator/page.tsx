'use client';

/**
 * [LAYER: INFRASTRUCTURE]
 * Mirrored from Lite app to provide generation features in Next.js web app.
 */
import React, { useEffect, useMemo, useState, useRef } from 'react';
import Link from 'next/link';
import { useLite } from '@/contexts/LiteContext';
import { getOptimizedImageUrl } from '@/lib/lite-utils';
import DreamInput from '@/components/DreamInput';
import PictureThumb from '@/components/PictureThumb';
import PreviewImage from '@/components/PreviewImage';
import {
  AspectRatio,
  DEFAULT_ASPECT_RATIO,
  aspectRatioOptions,
  getAspectRatioOption,
  normalizeAspectRatio,
  toCssAspectRatio,
} from '@/lib/aspectRatios';
import { formatElapsed, formatPendingTimeRemaining, historyThumbUrl, messageForStage, STAGE_ORDER } from '@/lib/generationFlow';
import { DreamTrailMode } from '@/lib/dreamtrail';
import { IconImage, IconLoader, IconMagic, IconZap, IconChevronLeft } from '@/components/icons';
import './Generator.css';

const quickIdeas = [
  { label: 'Cute bee', prompt: 'A cute bee mascot, playful sticker style' },
  { label: 'Cozy studio', prompt: 'A cozy bee studio inside a sunflower, soft morning light' },
  { label: 'Honey jar', prompt: 'A premium honey jar, golden studio light' },
] as const;

const getStoredAspectRatio = (): AspectRatio => {
  if (typeof window === 'undefined') return DEFAULT_ASPECT_RATIO;
  return normalizeAspectRatio(window.localStorage.getItem('generator_aspect_ratio'));
};

export default function Generator() {
  const [prompt, setPrompt] = useState('');
  const [dreamTrailMode, setDreamTrailMode] = useState<DreamTrailMode>('balanced');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(getStoredAspectRatio);

  const {
    selectedModel, generate, generating, generationStage, generationProgress,
    generationPreviewUrl, activeGeneration, pendingGeneration, displayHistory, generateStartTime,
    currentUser, isOffline, zaps, dismissStuckPending, loading
  } = useLite();

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const [, setElapsedTick] = useState(0);
  useEffect(() => {
    if (!generating || !generateStartTime) return;
    const id = setInterval(() => setElapsedTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [generating, generateStartTime]);

  const cleanPrompt = prompt.trim();
  const latestImage = displayHistory[0];
  const recentImages = displayHistory.slice(1, 9);
  const latestAspectRatio =
    latestImage?.aspectRatio ||
    latestImage?.params?.aspectRatio ||
    latestImage?.params?.size;
  const previewAspectRatio = toCssAspectRatio(
    activeGeneration?.aspectRatio ||
      pendingGeneration?.aspectRatio ||
      (typeof latestAspectRatio === 'string' ? latestAspectRatio : aspectRatio)
  );
  const selectedRatioOption = getAspectRatioOption(aspectRatio) || aspectRatioOptions[0];

  const hasCredits = zaps === 'unlimited' || zaps > 0;
  const awaitingPending = Boolean(pendingGeneration && !generating);
  const pendingTimeHint = pendingGeneration ? formatPendingTimeRemaining(pendingGeneration) : null;
  const canGenerate = Boolean(
    cleanPrompt && selectedModel && currentUser && !isOffline && !generating && !awaitingPending && hasCredits
  );

  const greeting = useMemo(() => {
    const firstName = currentUser?.displayName?.split(' ')[0];
    return firstName ? `Hi ${firstName}!` : 'Create a picture';
  }, [currentUser]);

  const creditsText = useMemo(() => {
    if (!currentUser) return null;
    if (zaps === 'unlimited') return 'Unlimited credits';
    if (typeof zaps === 'number') return `${Math.max(0, Math.floor(zaps))} credits left`;
    return null;
  }, [currentUser, zaps]);

  const progressLabel = generating ? messageForStage(generationStage) : null;
  const stageIndex = generating ? STAGE_ORDER.indexOf(generationStage as any) : -1;
  const previewSharpen = generationProgress >= 88;
  const elapsedText =
    generating && generateStartTime ? formatElapsed(Date.now() - generateStartTime) : null;

  const handleGenerate = async () => {
    if (!canGenerate) return;
    const success = await generate(prompt, { aspectRatio });
    if (success) setPrompt('');
  };

  const selectAspectRatio = (ratio: AspectRatio) => {
    setAspectRatio(ratio);
    localStorage.setItem('generator_aspect_ratio', ratio);
  };

  const handleAspectRatioKey = (e: React.KeyboardEvent) => {
    const currentIndex = aspectRatioOptions.findIndex((opt) => opt.id === aspectRatio);
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % aspectRatioOptions.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + aspectRatioOptions.length) % aspectRatioOptions.length;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      selectAspectRatio(aspectRatioOptions[nextIndex].id as AspectRatio);
    }
  };

  if (loading && !currentUser) {
    return (
      <div className="generator-page loading flex items-center justify-center">
        <IconLoader className="animate-spin text-amber-500" size={32} />
      </div>
    );
  }

  return (
    <div className="generator-page">
      <header className="generator-header">
        <div className="header-left">
          <Link href="/dashboard" className="back-button">
            <IconChevronLeft size={20} />
          </Link>
          <div className="header-titles">
            <h1>{greeting}</h1>
            {creditsText && <p className="credits-badge"><IconZap size={12} fill="currentColor" /> {creditsText}</p>}
          </div>
        </div>
        
        <div className="header-right">
            <Link href="/downloads" className="desktop-link">
                <span className="desktop-text">Install Studio</span>
                <span className="desktop-icon">💻</span>
            </Link>
        </div>
      </header>

      <main className="generator-main">
        <div className="preview-container" style={{ aspectRatio: previewAspectRatio }}>
            {awaitingPending ? (
                <div className="pending-overlay">
                    <div className="pending-card">
                        <IconLoader size={32} className="spin" />
                        <h3>Picture in progress</h3>
                        <p>We're finishing your previous request.</p>
                        {pendingTimeHint && <p className="time-hint">{pendingTimeHint}</p>}
                        <button className="dismiss-button" onClick={dismissStuckPending}>
                            Start fresh
                        </button>
                    </div>
                </div>
            ) : generating ? (
                <div className="preview-loading" role="status" aria-live="polite">
                  {generationPreviewUrl ? (
                    <img
                      src={
                        generationPreviewUrl.startsWith('data:')
                          ? generationPreviewUrl
                          : (getOptimizedImageUrl(generationPreviewUrl) || generationPreviewUrl)
                      }
                      alt=""
                      className={previewSharpen ? 'preview-sharp' : 'preview-blur'}
                      decoding="async"
                    />
                  ) : (
                    <div className="preview-skeleton" aria-hidden />
                  )}
                  <div className="preview-overlay">
                    <IconLoader size={44} className="spin" />
                    <span>{progressLabel}</span>
                    {activeGeneration?.prompt ? (
                      <p className="preview-prompt">“{activeGeneration.prompt}”</p>
                    ) : null}
                    {elapsedText ? <p className="elapsed-line">{elapsedText}</p> : null}
                    <div className="progress-track preview-progress" aria-hidden>
                      <div className="progress-fill" style={{ width: `${generationProgress}%` }} />
                    </div>
                  </div>
                </div>
            ) : latestImage ? (
                <figure className="latest-figure">
                    <PreviewImage
                        src={historyThumbUrl(latestImage) || latestImage.imageUrl}
                        alt={latestImage.prompt || 'Generated image'}
                    />
                    {latestImage.prompt ? <figcaption>{latestImage.prompt}</figcaption> : null}
                </figure>
            ) : (
                <div className="latest-empty">
                    <IconImage size={36} />
                    <span>Your picture shows here</span>
                </div>
            )}
        </div>

        <div className="controls-container">
          <div className="style-selector">
            <div className="style-header">
              <IconMagic size={16} />
              <span>Style: {selectedModel?.name || 'Loading styles...'}</span>
            </div>
          </div>

          <div className="aspect-ratio-selector" onKeyDown={handleAspectRatioKey}>
            {aspectRatioOptions.map((option) => (
              <button
                key={option.id}
                className={`ratio-button ${aspectRatio === option.id ? 'active' : ''}`}
                onClick={() => selectAspectRatio(option.id as AspectRatio)}
                title={option.label}
              >
                <div className="ratio-box" style={{ aspectRatio: option.id === 'auto' ? '1/1' : toCssAspectRatio(option.id as AspectRatio) }} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <div className="input-wrapper">
            <DreamInput
              id="generator-input"
              value={prompt}
              onChange={setPrompt}
              onSubmit={handleGenerate}
              mode={dreamTrailMode}
              placeholder="What do you want to see?"
            />
            <button
              className={`generate-button ${canGenerate ? 'can-generate' : ''}`}
              onClick={handleGenerate}
              disabled={!canGenerate}
            >
              {generating ? (
                <IconLoader className="spin" size={20} />
              ) : (
                <IconZap size={20} fill="currentColor" />
              )}
              <span>{generating ? 'Creating...' : 'Create'}</span>
            </button>
          </div>

          <div className="quick-ideas">
            {quickIdeas.map((idea) => (
              <button
                key={idea.label}
                className="idea-pill"
                onClick={() => setPrompt(idea.prompt)}
              >
                {idea.label}
              </button>
            ))}
          </div>
        </div>

        <section className="history-section">
          <div className="section-header">
            <IconImage size={18} />
            <h2>Recent Creations</h2>
          </div>
          <div className="history-grid">
            {recentImages.map((item) => (
              <PictureThumb
                key={item.id}
                imageUrl={historyThumbUrl(item)}
                aspectRatio={toCssAspectRatio(item.aspectRatio || item.params?.aspectRatio || '1:1')}
                onClick={() => {}} // TODO: Detail view
              />
            ))}
            {recentImages.length === 0 && !generating && (
              <div className="history-empty">
                <p>Your recent pictures will appear here.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
