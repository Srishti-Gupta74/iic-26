'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Types
type ActivationType = 'relu' | 'tanh' | 'sigmoid';
type DatasetType = 'circles' | 'xor' | 'gauss' | 'spiral';

interface DataPoint {
  x1: number;
  x2: number;
  label: number; // -1 or 1
}

interface FeatureDef {
  id: string;
  label: string;
  fn: (x1: number, x2: number) => number;
  enabled: boolean;
}

// Default features
const INITIAL_FEATURES: FeatureDef[] = [
  { id: 'x1', label: 'X₁ (AOD)', fn: (x1) => x1, enabled: true },
  { id: 'x2', label: 'X₂ (NO₂)', fn: (x2) => x2, enabled: true },
  { id: 'x1_sq', label: 'X₁²', fn: (x1) => x1 * x1, enabled: false },
  { id: 'x2_sq', label: 'X₂²', fn: (x1, x2) => x2 * x2, enabled: false },
  { id: 'x1_x2', label: 'X₁X₂', fn: (x1, x2) => x1 * x2, enabled: false },
  { id: 'sin_x1', label: 'sin(X₁)', fn: (x1) => Math.sin(x1), enabled: false },
  { id: 'sin_x2', label: 'sin(X₂)', fn: (x2) => Math.sin(x2), enabled: false },
];

// Activation Functions & Derivatives
function activate(x: number, type: ActivationType): number {
  if (type === 'relu') return Math.max(0, x);
  if (type === 'tanh') return Math.tanh(x);
  if (type === 'sigmoid') return 1 / (1 + Math.exp(-x));
  return x;
}

function activateDeriv(output: number, type: ActivationType): number {
  if (type === 'relu') return output > 0 ? 1 : 0;
  if (type === 'tanh') return 1 - output * output;
  if (type === 'sigmoid') return output * (1 - output);
  return 1;
}

// Generate Datasets
function generateDataset(type: DatasetType, numPoints = 200): DataPoint[] {
  const points: DataPoint[] = [];
  const radius = 5;

  for (let i = 0; i < numPoints; i++) {
    if (type === 'circles') {
      const r = Math.random() * radius;
      const angle = Math.random() * 2 * Math.PI;
      const x1 = r * Math.cos(angle);
      const x2 = r * Math.sin(angle);
      const label = r < 2.5 ? 1 : -1;
      points.push({ x1, x2, label });
    } else if (type === 'xor') {
      const x1 = (Math.random() - 0.5) * 10;
      const x2 = (Math.random() - 0.5) * 10;
      const label = x1 * x2 > 0 ? 1 : -1;
      points.push({ x1, x2, label });
    } else if (type === 'gauss') {
      const isPos = Math.random() > 0.5;
      const cx = isPos ? 2 : -2;
      const cy = isPos ? 2 : -2;
      const x1 = cx + (Math.random() - 0.5) * 3;
      const x2 = cy + (Math.random() - 0.5) * 3;
      points.push({ x1, x2, label: isPos ? 1 : -1 });
    } else if (type === 'spiral') {
      const n = numPoints / 2;
      const isPos = i < n;
      const ix = isPos ? i : i - n;
      const r = (ix / n) * radius;
      const t = (1.75 * ix / n) * 2 * Math.PI + (isPos ? 0 : Math.PI);
      const x1 = r * Math.sin(t) + (Math.random() - 0.5) * 0.4;
      const x2 = r * Math.cos(t) + (Math.random() - 0.5) * 0.4;
      points.push({ x1, x2, label: isPos ? 1 : -1 });
    }
  }
  return points;
}

export function NeuralPlayground() {
  // Playground State
  const [features, setFeatures] = useState<FeatureDef[]>(INITIAL_FEATURES);
  const [layers, setLayers] = useState<number[]>([4, 2]); // 2 hidden layers with 4 and 2 neurons
  const [activation, setActivation] = useState<ActivationType>('tanh');
  const [datasetType, setDatasetType] = useState<DatasetType>('circles');
  const [learningRate, setLearningRate] = useState<number>(0.03);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [epoch, setEpoch] = useState<number>(0);
  const [trainLoss, setTrainLoss] = useState<number>(0.5);
  const [hoveredNeuron, setHoveredNeuron] = useState<{ layerIndex: number; neuronIndex: number } | null>(null);

  // Data & Network Weights
  const datasetRef = useRef<DataPoint[]>([]);
  const weightsRef = useRef<number[][][]>([]); // weights[layerIndex][toNeuron][fromNeuron]
  const biasesRef = useRef<number[][]>([]);  // biases[layerIndex][neuronIndex]
  const animFrameRef = useRef<number | null>(null);

  // Canvas Refs for rendering heatmaps
  const outputCanvasRef = useRef<HTMLCanvasElement>(null);
  const neuronCanvasRefs = useRef<Map<string, HTMLCanvasElement>>(new Map());

  // Initialize Data
  useEffect(() => {
    datasetRef.current = generateDataset(datasetType);
    setEpoch(0);
    initializeNetwork();
  }, [datasetType]);

  // Re-initialize Network Weights when Topology/Features change
  const initializeNetwork = useCallback(() => {
    const activeFeatures = features.filter((f) => f.enabled);
    const numInputs = activeFeatures.length;
    if (numInputs === 0) return;

    const topology = [numInputs, ...layers, 1];
    const newWeights: number[][][] = [];
    const newBiases: number[][] = [];

    for (let l = 0; l < topology.length - 1; l++) {
      const fromCount = topology[l];
      const toCount = topology[l + 1];
      const layerW: number[][] = [];
      const layerB: number[] = [];

      for (let j = 0; j < toCount; j++) {
        const neuronW: number[] = [];
        for (let i = 0; i < fromCount; i++) {
          // Xavier/He initialization
          neuronW.push((Math.random() - 0.5) * Math.sqrt(2 / fromCount));
        }
        layerW.push(neuronW);
        layerB.push(0);
      }
      newWeights.push(layerW);
      newBiases.push(layerB);
    }

    weightsRef.current = newWeights;
    biasesRef.current = newBiases;
    setEpoch(0);
  }, [features, layers]);

  useEffect(() => {
    initializeNetwork();
  }, [initializeNetwork]);

  // Forward Pass for a single input vector
  const forwardPass = useCallback((inputVals: number[], w: number[][][], b: number[][]) => {
    const activations: number[][] = [inputVals];

    for (let l = 0; l < w.length; l++) {
      const prev = activations[l];
      const layerW = w[l];
      const layerB = b[l];
      const next: number[] = [];

      for (let j = 0; j < layerW.length; j++) {
        let sum = layerB[j];
        for (let i = 0; i < prev.length; i++) {
          sum += prev[i] * layerW[j][i];
        }
        const isLastLayer = l === w.length - 1;
        const act = isLastLayer ? Math.tanh(sum) : activate(sum, activation);
        next.push(act);
      }
      activations.push(next);
    }
    return activations;
  }, [activation]);

  // Train One Step (SGD Backprop)
  const trainStep = useCallback(() => {
    const activeFeats = features.filter((f) => f.enabled);
    if (activeFeats.length === 0) return;

    const data = datasetRef.current;
    const w = weightsRef.current;
    const b = biasesRef.current;
    if (w.length === 0) return;

    let totalLoss = 0;

    // Accumulate gradients over mini-batch
    for (const point of data) {
      const inputs = activeFeats.map((f) => f.fn(point.x1, point.x2));
      const activations = forwardPass(inputs, w, b);
      const output = activations[activations.length - 1][0];
      const target = point.label;

      const loss = 0.5 * Math.pow(output - target, 2);
      totalLoss += loss;

      // Backpropagate error
      const deltas: number[][] = [];
      const outputErr = output - target;
      const outputDelta = outputErr * (1 - output * output); // tanh derivative
      deltas.unshift([outputDelta]);

      // Hidden layers backprop
      for (let l = w.length - 2; l >= 0; l--) {
        const nextDeltas = deltas[0];
        const nextW = w[l + 1];
        const currentActs = activations[l + 1];
        const currentDeltas: number[] = [];

        for (let i = 0; i < currentActs.length; i++) {
          let err = 0;
          for (let j = 0; j < nextDeltas.length; j++) {
            err += nextDeltas[j] * nextW[j][i];
          }
          const delta = err * activateDeriv(currentActs[i], activation);
          currentDeltas.push(delta);
        }
        deltas.unshift(currentDeltas);
      }

      // Update weights & biases
      for (let l = 0; l < w.length; l++) {
        const prevActs = activations[l];
        for (let j = 0; j < w[l].length; j++) {
          for (let i = 0; i < prevActs.length; i++) {
            w[l][j][i] -= learningRate * deltas[l][j] * prevActs[i];
          }
          b[l][j] -= learningRate * deltas[l][j];
        }
      }
    }

    setTrainLoss(totalLoss / data.length);
    setEpoch((prev) => prev + 1);
  }, [features, forwardPass, activation, learningRate]);

  // Render Heatmaps onto Canvases
  const renderHeatmaps = useCallback(() => {
    const activeFeats = features.filter((f) => f.enabled);
    if (activeFeats.length === 0 || weightsRef.current.length === 0) return;

    const gridSize = 30;
    const step = 10 / gridSize; // domain [-5, 5]

    // Render Output Decision Boundary Canvas
    const outCanvas = outputCanvasRef.current;
    if (outCanvas) {
      const ctx = outCanvas.getContext('2d');
      if (ctx) {
        const imgData = ctx.createImageData(gridSize, gridSize);
        let ptr = 0;

        for (let y = 0; y < gridSize; y++) {
          const x2 = 5 - y * step;
          for (let x = 0; x < gridSize; x++) {
            const x1 = -5 + x * step;
            const inputs = activeFeats.map((f) => f.fn(x1, x2));
            const acts = forwardPass(inputs, weightsRef.current, biasesRef.current);
            const val = acts[acts.length - 1][0]; // in [-1, 1]

            // Color interpolation: -1 -> Orange (#a78bfa), 0 -> dark (#e8edf5), +1 -> Cyan (#7c3aed)
            let r = 232, g = 237, b = 245;
            if (val > 0) {
              r = Math.round(232 + val * (124 - 232));
              g = Math.round(237 + val * (58 - 237));
              b = Math.round(245 + val * (237 - 245));
            } else {
              const absVal = Math.abs(val);
              r = Math.round(232 + absVal * (167 - 232));
              g = Math.round(237 + absVal * (139 - 237));
              b = Math.round(245 + absVal * (250 - 245));
            }

            imgData.data[ptr] = r;
            imgData.data[ptr + 1] = g;
            imgData.data[ptr + 2] = b;
            imgData.data[ptr + 3] = 220;
            ptr += 4;
          }
        }
        ctx.putImageData(imgData, 0, 0);

        // Draw Data Points Overlay
        const scaleX = outCanvas.width / 10;
        const scaleY = outCanvas.height / 10;
        for (const pt of datasetRef.current) {
          const cx = (pt.x1 + 5) * scaleX;
          const cy = (5 - pt.x2) * scaleY;
          ctx.beginPath();
          ctx.arc(cx, cy, 3.5, 0, 2 * Math.PI);
          ctx.fillStyle = pt.label === 1 ? '#7c3aed' : '#a78bfa';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    // Render Neuron Heatmap Thumbnails
    neuronCanvasRefs.current.forEach((canvas, key) => {
      const [lIdxStr, nIdxStr] = key.split('-');
      const layerIdx = parseInt(lIdxStr);
      const neuronIdx = parseInt(nIdxStr);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const nGrid = 16;
      const nStep = 10 / nGrid;
      const imgData = ctx.createImageData(nGrid, nGrid);
      let ptr = 0;

      for (let y = 0; y < nGrid; y++) {
        const x2 = 5 - y * nStep;
        for (let x = 0; x < nGrid; x++) {
          const x1 = -5 + x * nStep;
          const inputs = activeFeats.map((f) => f.fn(x1, x2));

          let val = 0;
          if (layerIdx === -1) {
            // Feature input node
            val = inputs[neuronIdx] ?? 0;
            val = Math.max(-1, Math.min(1, val / 3));
          } else {
            // Hidden layer neuron
            const acts = forwardPass(inputs, weightsRef.current, biasesRef.current);
            const layerAct = acts?.[layerIdx + 1];
            if (!layerAct || layerAct[neuronIdx] === undefined) continue;
            val = layerAct[neuronIdx];
          }

          let r = 232, g = 237, b = 245;
          if (val > 0) {
            r = Math.round(232 + Math.min(1, val) * (124 - 232));
            g = Math.round(237 + Math.min(1, val) * (58 - 237));
            b = Math.round(245 + Math.min(1, val) * (237 - 245));
          } else {
            const absVal = Math.abs(Math.max(-1, val));
            r = Math.round(232 + absVal * (167 - 232));
            g = Math.round(237 + absVal * (139 - 237));
            b = Math.round(245 + absVal * (250 - 245));
          }

          imgData.data[ptr] = r;
          imgData.data[ptr + 1] = g;
          imgData.data[ptr + 2] = b;
          imgData.data[ptr + 3] = 240;
          ptr += 4;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    });
  }, [features, forwardPass]);

  // Main Training Loop
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      renderHeatmaps();
      return;
    }

    const loop = () => {
      trainStep();
      renderHeatmaps();
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, trainStep, renderHeatmaps]);

  // Render heatmaps once initialized
  useEffect(() => {
    renderHeatmaps();
  }, [renderHeatmaps]);

  // Layer & Neuron Modifiers
  const addLayer = () => {
    if (layers.length < 4) setLayers([...layers, 3]);
  };
  const removeLayer = () => {
    if (layers.length > 1) setLayers(layers.slice(0, -1));
  };
  const addNeuron = (layerIdx: number) => {
    if (layers[layerIdx] < 6) {
      const next = [...layers];
      next[layerIdx] += 1;
      setLayers(next);
    }
  };
  const removeNeuron = (layerIdx: number) => {
    if (layers[layerIdx] > 1) {
      const next = [...layers];
      next[layerIdx] -= 1;
      setLayers(next);
    }
  };
  const toggleFeature = (id: string) => {
    const updated = features.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f));
    if (updated.some((f) => f.enabled)) setFeatures(updated);
  };

  const activeFeatures = features.filter((f) => f.enabled);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Control Panel */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        padding: '1.25rem 1.5rem',
        background: 'var(--bg-surface)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
      }}>
        {/* Play/Pause & Reset */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="btn-primary"
            style={{
              padding: '0.5rem 1.25rem',
              fontSize: '0.85rem',
              background: isPlaying ? 'linear-gradient(135deg, #a78bfa, #6366f1)' : undefined,
            }}
          >
            {isPlaying ? '❚❚ Pause Training' : '▶ Play Training'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              datasetRef.current = generateDataset(datasetType);
              initializeNetwork();
            }}
            className="btn-secondary"
            style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
          >
            ↺ Reset
          </button>
        </div>

        {/* Hyperparameter Selectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          {/* Epoch Counter */}
          <div>
            <div className="label" style={{ fontSize: '0.6rem' }}>EPOCH</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-1)' }}>
              {String(epoch).padStart(4, '0')}
            </div>
          </div>

          {/* Training Loss */}
          <div>
            <div className="label" style={{ fontSize: '0.6rem' }}>TRAIN LOSS</div>
            <div className="mono" style={{ fontSize: '1rem', fontWeight: 600, color: trainLoss < 0.1 ? 'var(--accent-success)' : 'var(--accent-warm)' }}>
              {trainLoss.toFixed(4)}
            </div>
          </div>

          {/* Dataset Selector */}
          <div>
            <div className="label" style={{ fontSize: '0.6rem', marginBottom: '4px' }}>DATASET</div>
            <select
              value={datasetType}
              onChange={(e) => setDatasetType(e.target.value as DatasetType)}
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-1)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                outline: 'none',
              }}
            >
              <option value="circles">AQI Concentric Belts</option>
              <option value="spiral">Stubble Fire Spiral</option>
              <option value="gauss">Pollutant Clusters</option>
              <option value="xor">Ozone Non-linear XOR</option>
            </select>
          </div>

          {/* Activation Selector */}
          <div>
            <div className="label" style={{ fontSize: '0.6rem', marginBottom: '4px' }}>ACTIVATION</div>
            <select
              value={activation}
              onChange={(e) => setActivation(e.target.value as ActivationType)}
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-1)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                outline: 'none',
              }}
            >
              <option value="tanh">Tanh</option>
              <option value="relu">ReLU</option>
              <option value="sigmoid">Sigmoid</option>
            </select>
          </div>

          {/* Learning Rate */}
          <div>
            <div className="label" style={{ fontSize: '0.6rem', marginBottom: '4px' }}>LEARNING RATE</div>
            <select
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
              style={{
                background: 'var(--bg-card)',
                color: 'var(--text-1)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '0.35rem 0.65rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                outline: 'none',
              }}
            >
              <option value="0.003">0.003</option>
              <option value="0.01">0.01</option>
              <option value="0.03">0.03</option>
              <option value="0.1">0.1</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Interactive Neural Network Visualizer Area */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '220px 1fr 240px',
        gap: '1.5rem',
        background: 'var(--bg-surface)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        position: 'relative',
        minHeight: '520px',
        overflowX: 'auto',
      }}>

        {/* ── COLUMN 1: FEATURES (Inputs) ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="label" style={{ color: 'var(--accent)' }}>FEATURES</span>
            <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>
              {activeFeatures.length} Active
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {features.map((f, fIdx) => (
              <div
                key={f.id}
                onClick={() => toggleFeature(f.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '10px',
                  background: f.enabled ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                  border: `1px solid ${f.enabled ? 'var(--accent)' : 'transparent'}`,
                  cursor: 'pointer',
                  opacity: f.enabled ? 1 : 0.4,
                  transition: 'all 0.2s var(--ease-smooth)',
                }}
              >
                {/* Feature Heatmap Thumbnail */}
                <canvas
                  ref={(el) => {
                    if (el) neuronCanvasRefs.current.set(`-1-${fIdx}`, el);
                    else neuronCanvasRefs.current.delete(`-1-${fIdx}`);
                  }}
                  width={32}
                  height={32}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 600, color: f.enabled ? 'var(--text-1)' : 'var(--text-3)' }}>
                    {f.label}
                  </div>
                  <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)' }}>
                    {f.enabled ? 'Enabled' : 'Off'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COLUMN 2: DYNAMIC HIDDEN LAYERS & NEURONS ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Hidden Layer Controls Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="label" style={{ color: 'var(--accent-warm)' }}>
                {layers.length} HIDDEN LAYERS
              </span>
              <div style={{ display: 'flex', gap: '0.3rem' }}>
                <button
                  onClick={addLayer}
                  style={{
                    width: '24px', height: '24px', borderRadius: '6px', background: 'var(--bg-card)',
                    border: '1px solid var(--border)', color: 'var(--text-1)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem',
                  }}
                >
                  +
                </button>
                <button
                  onClick={removeLayer}
                  style={{
                    width: '24px', height: '24px', borderRadius: '6px', background: 'var(--bg-card)',
                    border: '1px solid var(--border)', color: 'var(--text-1)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem',
                  }}
                >
                  -
                </button>
              </div>
            </div>
            <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>
              Weight lines: Cyan (+) / Orange (-)
            </span>
          </div>

          {/* Hidden Layers Topology Render */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            flex: 1,
            position: 'relative',
            padding: '1rem 0',
          }}>

            {/* SVG Dynamic Connection Lines */}
            <svg
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            >
              {weightsRef.current.map((layerW, lIdx) => {
                const isFirstLayer = lIdx === 0;
                const isLastLayer = lIdx === weightsRef.current.length - 1;
                if (isLastLayer) return null; // Output layer handled separately

                const fromCount = layerW[0].length;
                const toCount = layerW.length;

                return layerW.map((neuronW, toIdx) => {
                  return neuronW.map((wVal, fromIdx) => {
                    const absW = Math.abs(wVal);
                    const strokeWidth = Math.max(0.5, Math.min(4, absW * 2.5));
                    const strokeColor = wVal >= 0 ? '#7c3aed' : '#a78bfa';

                    // Compute start and end relative positions %
                    const numLayers = layers.length;
                    const fromX = ((lIdx + 0.5) / numLayers) * 100;
                    const toX = ((lIdx + 1.5) / numLayers) * 100;

                    const fromY = ((fromIdx + 0.5) / fromCount) * 100;
                    const toY = ((toIdx + 0.5) / toCount) * 100;

                    return (
                      <path
                        key={`${lIdx}-${fromIdx}-${toIdx}`}
                        d={`M ${fromX}% ${fromY}% C ${fromX + 10}% ${fromY}%, ${toX - 10}% ${toY}%, ${toX}% ${toY}%`}
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        strokeOpacity={Math.max(0.2, Math.min(0.85, absW))}
                        fill="none"
                      />
                    );
                  });
                });
              })}
            </svg>

            {/* Render Neuron Columns for each Hidden Layer */}
            {layers.map((neuronCount, lIdx) => (
              <div
                key={lIdx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                  height: '100%',
                  zIndex: 2,
                  position: 'relative',
                }}
              >
                {/* Per-Layer Neuron Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                  <button
                    onClick={() => addNeuron(lIdx)}
                    style={{
                      width: '20px', height: '20px', borderRadius: '4px', background: 'var(--bg-card)',
                      border: '1px solid var(--border)', color: 'var(--accent)', cursor: 'pointer',
                      fontSize: '0.75rem', lineHeight: 1,
                    }}
                  >
                    +
                  </button>
                  <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-2)' }}>
                    {neuronCount}
                  </span>
                  <button
                    onClick={() => removeNeuron(lIdx)}
                    style={{
                      width: '20px', height: '20px', borderRadius: '4px', background: 'var(--bg-card)',
                      border: '1px solid var(--border)', color: 'var(--accent-warm)', cursor: 'pointer',
                      fontSize: '0.75rem', lineHeight: 1,
                    }}
                  >
                    -
                  </button>
                </div>

                {/* Layer Neurons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'center' }}>
                  {Array.from({ length: neuronCount }).map((_, nIdx) => (
                    <div
                      key={nIdx}
                      onMouseEnter={() => setHoveredNeuron({ layerIndex: lIdx, neuronIndex: nIdx })}
                      onMouseLeave={() => setHoveredNeuron(null)}
                      style={{
                        padding: '4px',
                        background: 'var(--bg-card)',
                        border: '1.5px solid var(--border)',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        position: 'relative',
                      }}
                    >
                      <canvas
                        ref={(el) => {
                          if (el) neuronCanvasRefs.current.set(`${lIdx}-${nIdx}`, el);
                          else neuronCanvasRefs.current.delete(`${lIdx}-${nIdx}`);
                        }}
                        width={44}
                        height={44}
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '6px',
                          display: 'block',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COLUMN 3: OUTPUT DECISION BOUNDARY ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="label" style={{ color: 'var(--accent-success)' }}>OUTPUT</span>
            <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>
              2D Decision Field
            </span>
          </div>

          {/* Decision Boundary Canvas */}
          <div className="frost-card no-hover" style={{ padding: '0.75rem', textAlign: 'center' }}>
            <canvas
              ref={outputCanvasRef}
              width={180}
              height={180}
              style={{
                width: '100%',
                maxWidth: '180px',
                height: '180px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                margin: '0 auto',
                display: 'block',
              }}
            />

            {/* Legend Scale */}
            <div style={{ marginTop: '0.75rem' }}>
              <div style={{
                height: '8px',
                borderRadius: '4px',
                background: 'linear-gradient(90deg, #a78bfa 0%, #e8edf5 50%, #7c3aed 100%)',
                marginBottom: '4px',
              }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }} className="mono">
                <span style={{ fontSize: '0.6rem', color: '#a78bfa' }}>-1.0</span>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-3)' }}>0.0</span>
                <span style={{ fontSize: '0.6rem', color: '#7c3aed' }}>+1.0</span>
              </div>
            </div>
          </div>

          {/* Hovered Neuron Info Box */}
          <div style={{
            padding: '0.75rem 1rem',
            background: 'var(--bg-card)',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            minHeight: '80px',
          }}>
            {hoveredNeuron ? (
              <div>
                <div className="label" style={{ fontSize: '0.6rem', color: 'var(--accent)' }}>NEURON INSPECTOR</div>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-1)', marginTop: '2px' }}>
                  Layer {hoveredNeuron.layerIndex + 1} · Neuron {hoveredNeuron.neuronIndex + 1}
                </div>
                <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '4px' }}>
                  Bias: {biasesRef.current[hoveredNeuron.layerIndex]?.[hoveredNeuron.neuronIndex]?.toFixed(3) || '0.000'}
                </div>
              </div>
            ) : (
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-3)', lineHeight: 1.5 }}>
                Hover any neuron heatmap to inspect live bias & weight connections.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
