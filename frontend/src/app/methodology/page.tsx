'use client';

import { StatCard } from '@/components/StatCard';
import { PipelineViz, ModelDiagram } from '@/components/PipelineViz';
import { NeuralNetworkViz } from '@/components/NeuralNetworkViz';
import { NeuralPlayground } from '@/components/NeuralPlayground';

const VALIDATION = [
  { pollutant: 'PM2.5', randomR2: 0.53, spatialR2: 0.03, rmse: '60 µg/m³' },
  { pollutant: 'PM10', randomR2: 0.58, spatialR2: 0.02, rmse: '92 µg/m³' },
  { pollutant: 'NO₂', randomR2: 0.71, spatialR2: -0.15, rmse: '—' },
  { pollutant: 'O₃', randomR2: 0.66, spatialR2: 0.05, rmse: '—' },
  { pollutant: 'SO₂', randomR2: 0.46, spatialR2: -0.96, rmse: '—' },
  { pollutant: 'CO', randomR2: 0.69, spatialR2: 0.19, rmse: '—' },
];

const INSIGHTS = [
  { big: 'The Indo-Gangetic Plain is a persistent reactive corridor.', small: 'Highest sustained AQI & HCHO, year on year.' },
  { big: 'Stubble burning prints onto the air within days.', small: 'Oct–Nov fire peaks track HCHO and PM2.5 surges.' },
  { big: 'Hotspots are stable, not random.', small: 'PHV / Gi* / DBSCAN agree across 2019–2022.' },
  { big: 'Transport links source and city.', small: 'Punjab fires reach Delhi\'s boundary layer in 36–48h.' },
];

const DATA_SOURCES = [
  { name: 'INSAT-3D Imager L2B', variable: 'AOD at 550 nm', resolution: '10 km, 30-min', source: 'MOSDAC (ISRO/SAC)' },
  { name: 'Sentinel-5P TROPOMI', variable: 'NO₂, SO₂, CO, O₃, HCHO', resolution: '~5.5 km', source: 'GEE Copernicus' },
  { name: 'CPCB CAAQMS', variable: 'PM2.5, PM10, NO₂, SO₂, O₃, CO', resolution: 'Station-level', source: 'CPCB / OpenAQ' },
  { name: 'ERA5 / ERA5-Land', variable: 'T2m, wind, precip, BLH', resolution: '0.1–0.25°', source: 'ECMWF / CDS' },
  { name: 'MODIS Active Fire', variable: 'FireMask, MaxFRP', resolution: '1 km', source: 'GEE MODIS' },
  { name: 'VIIRS Active Fire', variable: 'FRP, confidence', resolution: '375 m', source: 'NASA FIRMS' },
];

export default function MethodologyPage() {
  return (
    <>
      {/* Header */}
      <div className="page-header">
        <div className="label" style={{ color: 'var(--accent)' }}>METHODOLOGY</div>
        <h1 className="heading-lg" style={{ marginTop: '0.5rem' }}>From raw signal to insight.</h1>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          Six observation streams are fused, quality-screened, gridded and converted into
          AQI maps, HCHO anomaly layers and source-attribution hypotheses.
        </p>
      </div>

      {/* Pipeline Visualization */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>DATA PIPELINE</div>
        <h2 className="heading-md">The complete data flow.</h2>
        <div className="frost-card no-hover" style={{ marginTop: '1rem', padding: '1.5rem' }}>
          <PipelineViz />
        </div>
      </section>

      <div className="section-divider" />

      {/* Data Sources Table */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>DATA SOURCES</div>
        <h2 className="heading-md">Six satellite + ground streams.</h2>

        <div className="frost-card no-hover" style={{ marginTop: '1rem', padding: 0, overflow: 'hidden' }}>
          {/* Table header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1.3fr 0.8fr 1fr',
            gap: '1rem',
            padding: '0.75rem 1.25rem',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-surface)',
          }}>
            {['Dataset', 'Variable', 'Resolution', 'Source'].map((h) => (
              <span key={h} className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {h}
              </span>
            ))}
          </div>
          {DATA_SOURCES.map((ds) => (
            <div key={ds.name} style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1.3fr 0.8fr 1fr',
              gap: '1rem',
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border)',
              transition: 'background 0.15s',
              cursor: 'default',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.85rem' }}>{ds.name}</span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-2)' }}>{ds.variable}</span>
              <span className="badge accent">{ds.resolution}</span>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>{ds.source}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Model Architecture */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>MODEL ARCHITECTURE</div>
        <h2 className="heading-md">How the model reads the sky.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem', marginBottom: '1rem' }}>
          The operational predictor is a per-pollutant Random Forest, optionally combined
          with kriged station residuals for a regression-kriging hybrid.
        </p>
        <div className="frost-card no-hover" style={{ padding: '1.5rem' }}>
          <ModelDiagram />
        </div>
      </section>

      <div className="section-divider" />

      {/* Deep Learning Architecture - Neural Network Visualizer */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>DEEP LEARNING ARCHITECTURE</div>
        <h2 className="heading-md">Interactive CNN-LSTM Network Visualizer.</h2>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem', marginBottom: '1rem' }}>
          Explore the 4-stage deep spatiotemporal neural network designed for satellite grid regression.
          Click any layer node to inspect tensor shapes, mathematical formulations, and parameter counts.
        </p>
        <div className="frost-card no-hover" style={{ padding: '1.5rem' }}>
          <NeuralNetworkViz />
        </div>
      </section>

      <div className="section-divider" />

      {/* Interactive Neural Network Playground (TensorFlow Style) */}
      <section>
        <div className="label" style={{ color: 'var(--accent-warm)' }}>INTERACTIVE PLAYGROUND</div>
        <h2 className="heading-md">Live Neural Network Simulator.</h2>
        <p className="body-md" style={{ maxWidth: '680px', marginTop: '0.5rem', marginBottom: '1rem' }}>
          Simulate a real-time Multi-Layer Perceptron (MLP) neural network right in your browser!
          Toggle input features (X₁, X₂, X₁², X₂², sin(X₁)), modify hidden layer topology, adjust learning rate, and watch the 2D decision boundary train live.
        </p>
        <NeuralPlayground />
      </section>

      <div className="section-divider" />

      {/* Validation Results */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>VALIDATION</div>
        <h2 className="heading-md">Validated against the ground.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          Predicted surface concentrations checked against 161 real CPCB stations two ways:
          random CV (held-out days) and spatial CV (held-out regions).
        </p>

        <div className="content-grid cols-4" style={{ marginTop: '1.25rem', marginBottom: '1.5rem' }}>
          <StatCard label="R² PM2.5 · Random CV" value={0.53} sub="Interpolation skill" accentColor="var(--accent)" animate={false} />
          <StatCard label="R² NO₂ · Random CV" value={0.71} sub="Near India target 0.83" accentColor="var(--accent)" animate={false} />
          <StatCard label="R² O₃ · Random CV" value={0.66} sub="Beats target 0.60" accentColor="var(--accent-success)" animate={false} />
          <StatCard label="CPCB Stations" value={161} sub="Oct–Dec 2025" accentColor="var(--accent-warm)" />
        </div>

        {/* Validation table */}
        <div className="frost-card no-hover" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr',
            gap: '1rem',
            padding: '0.75rem 1.25rem',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-surface)',
          }}>
            {['Pollutant', 'Random-CV R²', 'Spatial-CV R²', 'RMSE'].map((h) => (
              <span key={h} className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {h}
              </span>
            ))}
          </div>
          {VALIDATION.map((v) => (
            <div key={v.pollutant} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr',
              gap: '1rem',
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border)',
            }}>
              <span className="heading-sm" style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{v.pollutant}</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: v.randomR2 >= 0.6 ? 'var(--accent-success)' : 'var(--text-1)' }}>
                {v.randomR2.toFixed(2)}
              </span>
              <span style={{
                fontFamily: 'var(--font-heading)', fontWeight: 600,
                color: v.spatialR2 < 0 ? 'var(--accent-danger)' : v.spatialR2 < 0.1 ? 'var(--accent-warm)' : 'var(--accent-success)',
              }}>
                {v.spatialR2.toFixed(2)}
              </span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{v.rmse}</span>
            </div>
          ))}
        </div>

        <div className="mono" style={{
          fontSize: '0.7rem',
          color: 'var(--text-3)',
          marginTop: '1rem',
          lineHeight: 1.6,
          maxWidth: '700px',
        }}>
          The large random→spatial drop is the spatial-autocorrelation leakage the whole validation
          framework is built to expose: random CV measures interpolation at known stations, spatial CV
          measures honest extrapolation to unmonitored regions.
        </div>
      </section>

      <div className="section-divider" />

      {/* Research Insights */}
      <section style={{ marginBottom: '2rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>DISCOVERIES</div>
        <h2 className="heading-md">What the data revealed.</h2>

        <div style={{ marginTop: '1.25rem' }}>
          {INSIGHTS.map((insight, i) => (
            <div key={i} style={{
              padding: '1.5rem 0',
              borderTop: i === 0 ? 'none' : '1px solid var(--border)',
            }}>
              <h3 className="heading-md" style={{ lineHeight: 1.3 }}>{insight.big}</h3>
              <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>
                {insight.small}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
