import { Component, Suspense, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Rig from '../Rig';
import Carousel from '../Carousel';
import Banner from '../Banner';
import '../../util/bentPlaneGeometry';
import { IconArrowRight } from '../common/Icons';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function HeroStaticFallback() {
  return (
    <div className="hero-fallback-collage" aria-hidden="true">
      <div className="hero-col-card card-a">
        <img src="/images/acrylic-led-sign.jpg" alt="Acrylic LED sign" />
      </div>
      <div className="hero-col-card card-b">
        <img src="/Business-card.jpg" alt="Luxury visiting cards" />
      </div>
      <div className="hero-col-card card-c">
        <img src="/images/uv-acrylic-gift.jpg" alt="UV printed acrylic gift" />
      </div>
    </div>
  );
}

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const cameraSettings = useMemo(
    () =>
      isMobile
        ? { position: [0, 0.45, 7.2], fov: 25 }
        : { position: [0, 0.35, 8.2], fov: 19 },
    [isMobile]
  );

  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        {/* Left Copy */}
        <div className="hero-copy animate-fade-in">
          <h1 className="hero-title">
            Premium Printing &amp; <span className="text-gradient">Custom Creations</span> Made Effortless
          </h1>
          <p className="hero-subtitle">
            From razor-sharp visiting cards and personalized photo frames to glowing Acrylic LED
            signage and vibrant UV-printed gifts — designed to elevate your brand and spaces.
          </p>

          <div className="hero-cta-row">
            <Link to="/store" className="btn btn-primary btn-sm">
              Explore Store <IconArrowRight size={13} />
            </Link>
            <a href="#categories-start" className="btn btn-outline-dark btn-sm">
              Browse Categories
            </a>
          </div>
        </div>

        {/* Right Interactive 3D Showcase (preserving existing Three.js carousel!) */}
        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />
          <div className="hero-canvas-card">
            <CanvasErrorBoundary fallback={<HeroStaticFallback />}>
              <Suspense fallback={<HeroStaticFallback />}>
                <Canvas camera={cameraSettings} dpr={[1, 1.5]}>
                  <fog attach="fog" args={['#f8fafc', 7.2, 11.4]} />
                  <Rig
                    rotation={[0, 0, 0.14]}
                    pointerStrength={isMobile ? 1.1 : 1.7}
                    baseCameraY={isMobile ? 1.05 : 1.25}
                  >
                    <Carousel radius={isMobile ? 1.18 : 1.38} />
                  </Rig>
                  <Banner position={[0, isMobile ? -0.08 : -0.15, 0]} />
                  <Environment preset="sunset" blur={0.35} />
                </Canvas>
              </Suspense>
            </CanvasErrorBoundary>
            <div className="hero-canvas-badge">Move cursor to explore 3D showcase</div>
          </div>
        </div>
      </div>

      {/* Subtle quick category jump pills */}
      <div className="container hero-quick-strip">
        <span className="quick-strip-label">Popular:</span>
        <Link to="/store?category=printing-services&sub=visiting-cards" className="quick-pill">
          Visiting Cards
        </Link>
        <Link to="/store?category=acrylic-cnc&sub=acrylic-led-signs" className="quick-pill">
          Acrylic LED Signs
        </Link>
        <Link to="/store?category=uv-printing&sub=uv-printed-photo-panels" className="quick-pill">
          UV Photo Panels
        </Link>
        <Link to="/store?category=photo-gifts&sub=canvas-prints" className="quick-pill">
          Canvas Prints
        </Link>
        <Link to="/store?category=acrylic-cnc&sub=acrylic-name-plates" className="quick-pill">
          Name Plates
        </Link>
        <Link to="/store?category=uv-printing&sub=uv-printed-keychains" className="quick-pill">
          UV Keychains
        </Link>
      </div>
    </section>
  );
}
