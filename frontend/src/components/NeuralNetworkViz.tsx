'use client';

import { useState, useEffect } from 'react';

interface LayerInfo {
  id: string;
  name: string;
  category: 'input' | 'cnn' | 'lstm' | 'head' | 'output';
  shape: string;
  params: string;
  activation: string;
  mathFormula: string;
  description: string;
  color: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 'input',
    name: 'Spatiotemporal Patch',
    category: 'input',
    shape: '(B, T=7, C=12, H=15, W=15)',
    params: '0 (Input Tensor)',
    activation: 'Raw Normalized Signals',
    mathFormula: 'X_{t} \\in \\mathbb{R}^{7 \\times 12 \\times 15 \\times 15}',
    description: '7-day sequence of 15×15 spatial patches around each station/grid cell containing satellite AOD, TROPOMI gases, ERA5 met & fire features.',
    color: '#38bdf8',
  },
  {
    id: 'conv1',
    name: 'Spatial Conv2D Block 1',
    category: 'cnn',
    shape: '(B, T, 32, 13, 13)',
    params: '3,488 params',
    activation: 'BatchNorm + ReLU',
    mathFormula: 'H^{(1)}_t = \\text{ReLU}(\\text{BN}(\\text{Conv2D}(X_t, W_1)))',
    description: 'First spatial feature extractor. 32 filters (3×3 kernel) detect localized emission plumes and spatial gradients.',
    color: '#60a5fa',
  },
  {
    id: 'conv2',
    name: 'Spatial Conv2D Block 2',
    category: 'cnn',
    shape: '(B, T, 64, 5, 5)',
    params: '36,928 params',
    activation: 'MaxPool(2) + ReLU',
    mathFormula: 'H^{(2)}_t = \\text{MaxPool}(\\text{ReLU}(\\text{BN}(\\text{Conv2D}(H^{(1)}_t, W_2))))',
    description: 'Deeper spatial abstraction. MaxPool reduces spatial dimension while doubling channels to 64 to capture regional aerosol structures.',
    color: '#818cf8',
  },
  {
    id: 'embed',
    name: 'Spatial Embedding Layer',
    category: 'cnn',
    shape: '(B, T=7, 128)',
    params: '8,320 params',
    activation: 'Linear + Dropout(0.3)',
    mathFormula: 'e_t = \\text{Dropout}(\\text{ReLU}(W_e \\cdot \\text{AvgPool}(H^{(2)}_t)))',
    description: 'Compresses spatial patch into a 128-dimensional latent vector $e_t$ representing the day’s atmospheric spatial state.',
    color: '#7c3aed',
  },
  {
    id: 'lstm',
    name: '2-Layer LSTM Recurrent Cell',
    category: 'lstm',
    shape: '(B, 128)',
    params: '263,168 params',
    activation: 'Sigmoid / Tanh Gates',
    mathFormula: 'h_t, c_t = \\text{LSTM}(e_t, (h_{t-1}, c_{t-1}))',
    description: 'Maintains temporal memory across 7 days. Forget ($f_t$), input ($i_t$) and output ($o_t$) gates control pollution accumulation vs dispersion memory.',
    color: '#a78bfa',
  },
  {
    id: 'dense1',
    name: 'Latent Dense Projection',
    category: 'head',
    shape: '(B, 64)',
    params: '8,256 params',
    activation: 'ReLU',
    mathFormula: 'z = \\text{ReLU}(W_d \\cdot h_T + b_d)',
    description: 'Combines temporal memory state $h_T$ at day 7 to prepare for final multi-pollutant surface concentration regression.',
    color: '#8b5cf6',
  },
  {
    id: 'output',
    name: 'Pollutant Regressor Output',
    category: 'output',
    shape: '(B, 6)',
    params: '390 params',
    activation: 'Linear (Positive Surface Concentrations)',
    mathFormula: '\\hat{C} = [\\text{PM}_{2.5}, \\text{PM}_{10}, \\text{NO}_2, \\text{SO}_2, \\text{CO}, \\text{O}_3]^T',
    description: 'Simultaneously predicts surface concentrations for all 6 CPCB criteria pollutants in physical units (µg/m³ and mg/m³).',
    color: '#6366f1',
  },
];

const POLLUTANTS = [
  { key: 'PM2.5', name: 'Fine Particulate Matter', unit: 'µg/m³', color: '#6366f1', val: '48.2' },
  { key: 'PM10', name: 'Coarse Particulate Matter', unit: 'µg/m³', color: '#8b5cf6', val: '92.6' },
  { key: 'NO₂', name: 'Nitrogen Dioxide', unit: 'µg/m³', color: '#38bdf8', val: '31.4' },
  { key: 'SO₂', name: 'Sulfur Dioxide', unit: 'µg/m³', color: '#7c3aed', val: '14.8' },
  { key: 'CO', name: 'Carbon Monoxide', unit: 'mg/m³', color: '#38bdf8', val: '1.2' },
  { key: 'O₃', name: 'Surface Ozone', unit: 'µg/m³', color: '#06b6d4', val: '42.1' },
];

export function NeuralNetworkViz() {
  const [selectedLayer, setSelectedLayer] = useState<LayerInfo>(LAYERS[4]); // default to LSTM
  const [activePollutant, setActivePollutant] = useState<string | null>('PM2.5');
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const [pulseStep, setPulseStep] = useState<number>(0);

  // Pulse animation stepping
  useEffect(() => {
    if (!isAnimating) return;
    const interval = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % LAYERS.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header bar with controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <div className="label" style={{ color: 'var(--accent)' }}>VALIDATED DEEP LEARNER</div>
          <h3 className="heading-sm" style={{ marginTop: '0.2rem' }}>
            CNN-LSTM Spatiotemporal Neural Architecture
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className="btn-secondary"
            style={{
              padding: '0.4rem 0.85rem',
              fontSize: '0.75rem',
              borderColor: isAnimating ? 'var(--accent)' : 'var(--border)',
              color: isAnimating ? 'var(--accent)' : 'var(--text-2)',
            }}
          >
            {isAnimating ? '❚❚ Pause Impulse' : '▶ Play Impulse'}
          </button>
          <span className="badge accent" style={{ fontSize: '0.65rem' }}>
            320,590 Total Parameters
          </span>
        </div>
      </div>

      {/* Interactive Visualizer Canvas */}
      <div style={{
        position: 'relative',
        padding: '1.5rem',
        background: 'var(--bg-surface)',
        borderRadius: '14px',
        border: '1px solid var(--border)',
        overflowX: 'auto',
      }}>
        {/* Layer Nodes Diagram */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minWidth: '900px',
          gap: '1rem',
          padding: '1rem 0',
        }}>
          {LAYERS.map((layer, idx) => {
            const isSelected = selectedLayer.id === layer.id;
            const isPulsing = pulseStep === idx && isAnimating;

            return (
              <div key={layer.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                {/* Layer Box Node */}
                <div
                  onClick={() => setSelectedLayer(layer)}
                  style={{
                    flex: 1,
                    padding: '1rem 0.75rem',
                    background: isSelected ? `${layer.color}22` : 'var(--bg-card)',
                    border: `1.5px solid ${isSelected ? layer.color : isPulsing ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: '12px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s var(--ease-smooth)',
                    boxShadow: isPulsing || isSelected ? `0 0 20px ${layer.color}44` : 'none',
                    transform: isSelected ? 'scale(1.04)' : 'none',
                    position: 'relative',
                  }}
                >
                  {/* Category Pill */}
                  <div className="mono" style={{
                    fontSize: '0.55rem',
                    color: layer.color,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: '0.35rem',
                    fontWeight: 600,
                  }}>
                    {layer.category}
                  </div>

                  {/* Layer Name */}
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    color: 'var(--text-1)',
                    lineHeight: 1.2,
                  }}>
                    {layer.name}
                  </div>

                  {/* Tensor Shape */}
                  <div className="mono" style={{
                    fontSize: '0.62rem',
                    color: 'var(--text-3)',
                    marginTop: '0.4rem',
                    background: 'var(--bg-primary)',
                    padding: '0.2rem 0.4rem',
                    borderRadius: '4px',
                  }}>
                    {layer.shape}
                  </div>

                  {/* Pulse Dot Indicator */}
                  {isPulsing && (
                    <div style={{
                      position: 'absolute',
                      top: '-5px',
                      right: '-5px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: layer.color,
                      boxShadow: `0 0 12px ${layer.color}`,
                    }} />
                  )}
                </div>

                {/* Connection Lines with Animated Pulses */}
                {idx < LAYERS.length - 1 && (
                  <div style={{
                    width: '32px',
                    height: '2px',
                    background: `linear-gradient(90deg, ${layer.color}88, ${LAYERS[idx + 1].color}88)`,
                    position: 'relative',
                    flexShrink: 0,
                    margin: '0 4px',
                  }}>
                    {/* Signal Impulse Dot */}
                    {isPulsing && (
                      <div style={{
                        position: 'absolute',
                        top: '-3px',
                        left: '0%',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: layer.color,
                        boxShadow: `0 0 10px ${layer.color}`,
                        animation: 'pulse-flow 1.2s linear infinite',
                      }} />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Output Pollutants Selector Row */}
        <div style={{
          marginTop: '1.5rem',
          paddingTop: '1rem',
          borderTop: '1px dashed var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}>
          <span className="label" style={{ fontSize: '0.65rem', marginRight: '0.5rem' }}>
            REGRESSED OUTPUT HEADS:
          </span>
          {POLLUTANTS.map((p) => {
            const isSelected = activePollutant === p.key;
            return (
              <button
                key={p.key}
                onClick={() => setActivePollutant(p.key)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '20px',
                  background: isSelected ? `${p.color}22` : 'var(--bg-card)',
                  border: `1px solid ${isSelected ? p.color : 'var(--border)'}`,
                  color: isSelected ? p.color : 'var(--text-2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s var(--ease-smooth)',
                }}
              >
                <span style={{ fontWeight: 600 }}>{p.key}</span>
                <span style={{ color: 'var(--text-3)', fontSize: '0.65rem' }}>{p.val} {p.unit}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Layer Inspector Drawer */}
      <div className="frost-card no-hover" style={{
        borderColor: selectedLayer.color,
        borderLeftWidth: '4px',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: '1.5rem',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <span className="badge" style={{
              background: `${selectedLayer.color}22`,
              color: selectedLayer.color,
              border: `1px solid ${selectedLayer.color}44`,
            }}>
              {selectedLayer.category.toUpperCase()}
            </span>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>
              {selectedLayer.params}
            </span>
          </div>

          <h3 className="heading-md" style={{ color: 'var(--text-1)' }}>
            {selectedLayer.name}
          </h3>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', marginTop: '0.5rem', lineHeight: 1.6 }}>
            {selectedLayer.description}
          </p>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div>
              <div className="label" style={{ fontSize: '0.6rem' }}>TENSOR SHAPE</div>
              <div className="mono" style={{ fontSize: '0.8rem', color: selectedLayer.color, marginTop: '2px' }}>
                {selectedLayer.shape}
              </div>
            </div>
            <div>
              <div className="label" style={{ fontSize: '0.6rem' }}>ACTIVATION / OPERATION</div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-1)', marginTop: '2px' }}>
                {selectedLayer.activation}
              </div>
            </div>
          </div>
        </div>

        {/* Mathematical Equation Card */}
        <div style={{
          padding: '1rem 1.25rem',
          background: 'var(--bg-primary)',
          borderRadius: '10px',
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
            MATHEMATICAL FORMULATION
          </div>
          <code className="mono" style={{
            fontSize: '0.8rem',
            color: 'var(--accent)',
            lineHeight: 1.6,
            wordBreak: 'break-word',
          }}>
            {selectedLayer.mathFormula}
          </code>
          <div className="mono" style={{
            fontSize: '0.65rem',
            color: 'var(--text-3)',
            marginTop: '0.75rem',
            lineHeight: 1.5,
          }}>
            Evaluated synchronously during forward propagation over the 7-day spatiotemporal window.
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-flow {
          0% { left: 0%; opacity: 1; }
          100% { left: 100%; opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}
