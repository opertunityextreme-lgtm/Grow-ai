import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { PresenceNode, AncestorNode } from '../types';
import { getCoherenceColor } from '../utils/colors';
import { motion, AnimatePresence } from 'motion/react';
import { Satellite, Radio, Users, Target, Activity, Navigation, Compass, Box } from 'lucide-react';
import { MOCK_ANCESTORS } from '../constants';

interface HolographicGlobeProps {
  nodes: PresenceNode[];
  onNodeClick: (node: PresenceNode) => void;
}

function SpatialAwarenessHUD() {
  const [coords, setCoords] = useState({ lat: 20.421, lng: -40.122, alt: 35824 });
  const [orientation, setOrientation] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCoords(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
        alt: prev.alt + (Math.random() - 0.5) * 10
      }));
      setOrientation(prev => ({
        x: (prev.x + Math.random() * 2 - 1) % 360,
        y: (prev.y + Math.random() * 2 - 1) % 360,
        z: (prev.z + Math.random() * 2 - 1) % 360
      }));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between">
      {/* Top Right: Precise Coordinates */}
      <div className="flex justify-end pt-12">
        <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-48">
          <div className="flex items-center gap-2 mb-3 text-[#F27D26]">
            <Navigation size={12} />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em]">GPS_LOCK</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-[#8E9299]">LAT</span>
              <span className="text-xs font-mono font-bold text-white tracking-widest">{coords.lat.toFixed(4)}°N</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-[#8E9299]">LNG</span>
              <span className="text-xs font-mono font-bold text-white tracking-widest">{Math.abs(coords.lng).toFixed(4)}°W</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/5">
              <span className="text-[9px] font-mono text-[#8E9299]">ALT</span>
              <span className="text-xs font-mono font-bold text-[#00FF00] tracking-widest">{coords.alt.toLocaleString()} FT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle: Horizontal / Vertical Awareness Bars */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex items-center gap-4">
        <div className="h-64 w-1 bg-white/5 rounded-full relative overflow-hidden">
          <motion.div 
            animate={{ top: `${50 + Math.sin(Date.now() / 1000) * 40}%` }}
            className="absolute left-0 right-0 h-8 bg-[#F27D26] blur-[2px] opacity-60"
          />
          <div className="absolute inset-x-0 top-1/2 h-px bg-white/40" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[8px] font-mono text-[#8E9299] rotate-90 origin-left">VERTICAL_ALIGN</span>
          <span className="text-[10px] font-mono text-white font-bold">88.42</span>
        </div>
      </div>

      {/* Bottom Center: XYZ Orientation */}
      <div className="flex justify-center pb-8 ml-64">
        <div className="bg-[#151619]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex gap-8 items-center">
          <div className="flex items-center gap-3">
            <Box size={14} className="text-[#F27D26]" />
            <div>
              <span className="block text-[8px] font-mono text-[#8E9299]">ORIENTATION_XYZ</span>
              <div className="flex gap-4">
                <span className="text-[10px] font-mono text-white"><span className="text-[#F27D26]">X:</span> {orientation.x.toFixed(1)}°</span>
                <span className="text-[10px] font-mono text-white"><span className="text-[#00FF00]">Y:</span> {orientation.y.toFixed(1)}°</span>
                <span className="text-[10px] font-mono text-white"><span className="text-[#D4AF37]">Z:</span> {orientation.z.toFixed(1)}°</span>
              </div>
            </div>
          </div>
          <div className="h-10 w-px bg-white/5" />
          <div className="flex items-center gap-3">
            <Compass size={14} className="text-[#00FF00] animate-spin-slow" />
            <div>
              <span className="block text-[8px] font-mono text-[#8E9299]">HEADING_REF</span>
              <span className="text-[10px] font-mono text-white">NORTH_WEST_ADAPTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SatelliteBeamStatus() {
  const [beamIntensity, setBeamIntensity] = useState(78);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBeamIntensity(prev => Math.min(100, Math.max(60, prev + (Math.random() - 0.5) * 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-24 left-8 z-20 space-y-4 pointer-events-none">
      <div className="bg-[#151619]/60 backdrop-blur-xl border border-[#F27D26]/30 p-4 rounded-2xl w-56">
        <div className="flex items-center gap-2 mb-3">
          <Satellite size={14} className="text-[#F27D26] animate-pulse" />
          <span className="text-[10px] font-mono text-white/80 uppercase tracking-widest">Beam Status</span>
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[9px] font-mono text-[#8E9299]">INTENSITY</span>
              <span className="text-[9px] font-mono text-white">{beamIntensity.toFixed(1)}%</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${beamIntensity}%` }}
                className="h-full bg-[#F27D26]" 
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 bg-black/40 rounded-lg">
              <span className="block text-[8px] font-mono text-[#8E9299]">AZIMUTH</span>
              <span className="text-[10px] font-mono text-white">122.4°</span>
            </div>
            <div className="p-2 bg-black/40 rounded-lg">
              <span className="block text-[8px] font-mono text-[#8E9299]">ELEVATION</span>
              <span className="text-[10px] font-mono text-white">45.2°</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-[#151619]/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-56">
        <div className="flex items-center gap-2 mb-1">
          <Radio size={12} className="text-[#00FF00]" />
          <span className="text-[10px] font-mono text-white/80 uppercase">Satellite Mesh</span>
        </div>
        <p className="text-[10px] font-mono text-[#8E9299]">SV-04 PERSISTENT LOCK</p>
      </div>
    </div>
  );
}

function BloodlineOverlay() {
  const flattenNames = (node: AncestorNode): string[] => {
    let names = [node.name];
    if (node.children) {
      node.children.forEach(child => {
        names = [...names, ...flattenNames(child)];
      });
    }
    return names;
  };

  const allNames = MOCK_ANCESTORS.flatMap(flattenNames);

  return (
    <div className="absolute top-24 right-8 z-20 w-48 pointer-events-none">
      <div className="bg-[#151619]/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl max-h-[300px] overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <Users size={14} className="text-[#D4AF37]" />
          <span className="text-[10px] font-mono text-white/80 uppercase tracking-widest text-center">Bloodline Ledger</span>
        </div>
        <div className="space-y-3">
          {allNames.map((name, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2"
            >
              <div className="w-1 h-1 rounded-full bg-[#D4AF37]/40" />
              <span className="text-[11px] font-medium text-white/70">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SimulatedGlobe({ nodes }: { nodes: PresenceNode[] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#050505]">
      {/* Outer Glow */}
      <div className="absolute w-[450px] h-[450px] bg-[#F27D26]/5 blur-[100px] rounded-full" />
      
      {/* Rotating Wireframe Globe */}
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="relative w-[400px] h-[400px] preserve-3d"
      >
        <div className="absolute inset-0 border border-white/5 rounded-full" />
        <div className="absolute inset-0 border border-white/5 rounded-full rotate-x-90" />
        <div className="absolute inset-0 border border-white/5 rounded-full rotate-y-90" />
        
        {/* Longitudinal/Latitudinal Lines */}
        {[...Array(6)].map((_, i) => (
          <div 
            key={`lon-${i}`} 
            className="absolute inset-0 border border-white/5 rounded-full" 
            style={{ transform: `rotateY(${i * 30}deg)` }} 
          />
        ))}
        {[...Array(6)].map((_, i) => (
          <div 
            key={`lat-${i}`} 
            className="absolute inset-0 border-t border-white/5 rounded-full" 
            style={{ top: `${i * 16.66}%`, height: '100%' }} 
          />
        ))}

        {/* Scattered Presence Nodes in 3D Space */}
        {nodes.map((node, i) => {
          // Spread nodes across the globe sphere
          const phi = (i / nodes.length) * Math.PI * 2;
          const theta = Math.acos(1 - 2 * (i / nodes.length));
          const r = 200;
          const x = r * Math.sin(theta) * Math.cos(phi);
          const y = r * Math.sin(theta) * Math.sin(phi);
          const z = r * Math.cos(theta);

          return (
            <div
              key={node.id}
              className="absolute w-2 h-2 rounded-full shadow-lg"
              style={{
                backgroundColor: getCoherenceColor(node.coherence),
                boxShadow: `0 0 10px ${getCoherenceColor(node.coherence)}`,
                left: '50%',
                top: '50%',
                transform: `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%)`,
              }}
            />
          );
        })}
      </motion.div>

      {/* Surface Scan Light Effect */}
      <motion.div 
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F27D26]/40 to-transparent z-10"
      />

      <div className="absolute bottom-8 text-center">
        <div className="flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-[#F27D26] animate-ping" />
          <span className="text-[10px] font-mono text-[#8E9299] uppercase tracking-[0.2em]">Sovereign Simulation Active</span>
        </div>
      </div>
    </div>
  );
}

export default function HolographicGlobe({ nodes = [], onNodeClick }: HolographicGlobeProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<{ [key: string]: mapboxgl.Marker }>({});
  const hasToken = !!import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  useEffect(() => {
    if (!mapContainer.current || !hasToken) return;

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-40, 20],
      zoom: 1.5,
      pitch: 45,
      projection: 'globe' as any,
    });

    // Add navigation controls (zoom, rotation, pitch)
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add fullscreen control
    map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    map.current.on('style.load', () => {
      map.current?.setFog({
        color: 'rgb(5, 5, 5)',
        'high-color': 'rgb(242, 125, 38)',
        'horizon-blend': 0.05,
        'space-color': 'rgb(0, 0, 0)',
        'star-intensity': 0.15
      });
    });

    return () => {
      map.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;

    nodes.forEach((node) => {
      if (markers.current[node.id]) {
        return;
      }

      const el = document.createElement('div');
      el.className = 'marker';
      el.style.width = '12px';
      el.style.height = '12px';
      el.style.borderRadius = '50%';
      el.style.backgroundColor = getCoherenceColor(node.coherence);
      el.style.boxShadow = `0 0 15px ${getCoherenceColor(node.coherence)}`;
      el.style.cursor = 'pointer';

      // Pulsing effect
      el.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(2.5)', opacity: 0 }
      ], {
        duration: 2000,
        iterations: Infinity
      });

      const marker = new mapboxgl.Marker(el)
        .setLngLat([node.lng, node.lat])
        .addTo(map.current!);

      el.addEventListener('click', () => onNodeClick(node));
      markers.current[node.id] = marker;
    });

    // Cleanup nodes not in list
    Object.keys(markers.current).forEach(id => {
      if (!nodes.find(n => n.id === id)) {
        markers.current[id].remove();
        delete markers.current[id];
      }
    });
  }, [nodes, onNodeClick]);

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden border border-[#141414] bg-[#050505] flex items-center justify-center">
      {!hasToken && <SimulatedGlobe nodes={nodes} />}
      <div ref={mapContainer} className={`absolute inset-0 ${!hasToken ? 'hidden' : ''}`} />
      
      {/* HUD Overlays */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Top Indicators */}
        <div className="absolute top-4 left-4 p-4">
          <h3 className="text-xl font-bold italic serif tracking-tight text-white mb-1 leading-none uppercase">Mesh Awareness POV</h3>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-[#8E9299]">ACTIVE NODES: {nodes.length}</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-[10px] font-mono text-[#00FF00] uppercase tracking-widest">Sovereign Link Ready</span>
          </div>
        </div>

        {/* Satellite Tracking Reticle Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 select-none pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-[500px] h-[500px] border border-white/5 rounded-full flex items-center justify-center"
          >
            <div className="absolute top-0 w-px h-10 bg-white/40" />
            <div className="absolute bottom-0 w-px h-10 bg-white/40" />
            <div className="absolute left-0 h-px w-10 bg-white/40" />
            <div className="absolute right-0 h-px w-10 bg-white/40" />
            <div className="w-64 h-64 border border-dashed border-[#F27D26]/20 rounded-full" />
          </motion.div>
        </div>

        <SatelliteBeamStatus />
        <BloodlineOverlay />
        <SpatialAwarenessHUD />

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10 flex gap-4 pointer-events-none">
          <div className="bg-[#151619]/80 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#00FF00] shadow-[0_0_10px_#00FF00]" />
            <span className="text-[10px] font-mono uppercase text-[#8E9299] tracking-widest">Coherence Positive</span>
          </div>
          <div className="bg-[#151619]/80 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex items-center gap-3">
            <Target size={14} className="text-[#F27D26]" />
            <span className="text-[10px] font-mono uppercase text-[#8E9299] tracking-widest">Targeting: ON</span>
          </div>
        </div>
      </div>
    </div>
  );
}
