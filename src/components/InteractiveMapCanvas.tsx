"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { MapPin, Compass, Eye, Maximize } from "lucide-react";

interface MarkerData {
  id: string;
  name: string;
  position: [number, number, number];
  description: string;
  tagline: string;
}

const mapMarkers: MarkerData[] = [
  {
    id: "nainital",
    name: "Nainital",
    position: [1.8, 0.1, 0.6],
    description: "The emerald-green Naini Lake nestled in steep hills.",
    tagline: "Lake District",
  },
  {
    id: "mussoorie",
    name: "Mussoorie",
    position: [-1.8, 0.1, -0.4],
    description: "Misty ridges overlooking the rolling Doon Valley.",
    tagline: "Queen of Hills",
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    position: [-1.2, 0.1, 0.4],
    description: "Holy Ganges River rushing down from the Himalayas.",
    tagline: "Spiritual sanctuary",
  },
  {
    id: "auli",
    name: "Auli",
    position: [0.3, 0.1, -0.8],
    description: "Pristine white snow slopes and skiing heights.",
    tagline: "Ski Paradise",
  },
  {
    id: "valley-of-flowers",
    name: "Valley of Flowers",
    position: [1.2, 0.1, -1.3],
    description: "Endless fields of rare wild alpine blooms.",
    tagline: "Floral Valley",
  },
];

// Helper to draw connecting bezier curves between markers
const createCurvePoints = (start: [number, number, number], end: [number, number, number]) => {
  const pStart = new THREE.Vector3(...start);
  const pEnd = new THREE.Vector3(...end);
  const mid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
  // Add height to curve
  mid.y += 0.8;
  const curve = new THREE.QuadraticBezierCurve3(pStart, mid, pEnd);
  return curve.getPoints(30);
};

// Component to handle smooth camera panning when a marker is clicked
function CameraController({ targetPosition }: { targetPosition: [number, number, number] | null }) {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (targetPosition) {
      // Move camera closer to the selected marker
      const targetCam = new THREE.Vector3(
        targetPosition[0],
        targetPosition[1] + 2.5,
        targetPosition[2] + 3.0
      );
      camera.position.lerp(targetCam, 0.05);
      
      const targetMarker = new THREE.Vector3(...targetPosition);
      targetLook.current.lerp(targetMarker, 0.05);
      camera.lookAt(targetLook.current);
    } else {
      // Return to default camera view
      const defaultCam = new THREE.Vector3(0, 5, 6);
      camera.position.lerp(defaultCam, 0.03);
      
      const defaultLook = new THREE.Vector3(0, 0, 0);
      targetLook.current.lerp(defaultLook, 0.03);
      camera.lookAt(targetLook.current);
    }
  });

  return null;
}

// Interactive 3D Marker Pin
function MarkerPin({
  marker,
  activeMarker,
  setActiveMarker,
  setTargetPosition,
}: {
  marker: MarkerData;
  activeMarker: string | null;
  setActiveMarker: (id: string | null) => void;
  setTargetPosition: (pos: [number, number, number] | null) => void;
}) {
  const pinRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const isActive = activeMarker === marker.id;

  useFrame((state) => {
    if (pinRef.current) {
      // Gentle bobbing up and down
      pinRef.current.position.y = marker.position[1] + Math.sin(state.clock.getElapsedTime() * 2 + marker.position[0]) * 0.05;
      // Rotation
      pinRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={pinRef} position={[marker.position[0], marker.position[1], marker.position[2]]}>
      {/* Glow aura */}
      <mesh>
        <sphereGeometry args={[hovered || isActive ? 0.25 : 0.15, 16, 16]} />
        <meshBasicMaterial
          color={isActive ? "#d4a373" : hovered ? "#95d5b2" : "#2d6a4f"}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Main core pin */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          if (isActive) {
            setActiveMarker(null);
            setTargetPosition(null);
          } else {
            setActiveMarker(marker.id);
            setTargetPosition(marker.position);
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <coneGeometry args={[0.08, 0.3, 4]} />
        <meshStandardMaterial
          color={isActive ? "#d4a373" : hovered ? "#95d5b2" : "#1B4332"}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* HTML tooltip overlay */}
      {(hovered || isActive) && (
        <Html distanceFactor={6} position={[0, 0.6, 0]} center>
          <div className="w-56 p-4 rounded-xl glass-panel text-theme-primary border border-white/20 shadow-xl pointer-events-none select-none">
            <span className="text-[10px] uppercase font-bold tracking-widest text-theme-accent">
              {marker.tagline}
            </span>
            <h4 className="text-sm font-bold font-serif mt-0.5">{marker.name}</h4>
            <p className="text-xs font-light text-theme-primary/80 mt-1.5 leading-relaxed">
              {marker.description}
            </p>
            {isActive && (
              <div className="mt-2.5 pt-2 border-t border-theme-primary/10 text-[9px] font-semibold text-theme-accent flex items-center gap-1">
                <Compass className="w-3 h-3 animate-spin" /> Click map to reset view
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

// 3D Connecting Paths Component
function RoutePaths() {
  const linePoints = [
    createCurvePoints(mapMarkers[1].position, mapMarkers[2].position), // Mussoorie -> Rishikesh
    createCurvePoints(mapMarkers[2].position, mapMarkers[3].position), // Rishikesh -> Auli
    createCurvePoints(mapMarkers[3].position, mapMarkers[4].position), // Auli -> Valley of Flowers
    createCurvePoints(mapMarkers[4].position, mapMarkers[0].position), // Valley of Flowers -> Nainital
  ];

  return (
    <group>
      {linePoints.map((points, idx) => {
        const curve = new THREE.CatmullRomCurve3(points);
        return (
          <mesh key={idx}>
            <tubeGeometry args={[curve, 64, 0.015, 8, false]} />
            <meshBasicMaterial color="#d4a373" transparent opacity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
}

// Floating State Plate Mesh
function StatePlate() {
  // Let's create a stylized extruded hexagon shape to act as the state boundary plate
  const shape = new THREE.Shape();
  const radius = 3.5;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const x = Math.cos(angle) * radius * (1 + Math.sin(angle * 2) * 0.15); // Add organic deformations
    const z = Math.sin(angle) * radius * (1 + Math.cos(angle * 2) * 0.15);
    if (i === 0) shape.moveTo(x, z);
    else shape.lineTo(x, z);
  }
  shape.closePath();

  return (
    <group rotation={[Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
      {/* Extruded Platform */}
      <mesh receiveShadow>
        <extrudeGeometry
          args={[
            shape,
            { depth: 0.3, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.05, bevelSegments: 3 },
          ]}
        />
        <meshStandardMaterial
          color="#FAF3E0"
          roughness={0.6}
          metalness={0.15}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Glowing outline edge */}
      <mesh position={[0, 0, -0.01]}>
        <extrudeGeometry
          args={[
            shape,
            { depth: 0.05, bevelEnabled: false },
          ]}
        />
        <meshBasicMaterial color="#95d5b2" wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export default function InteractiveMapCanvas() {
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [targetPosition, setTargetPosition] = useState<[number, number, number] | null>(null);

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 5, 6], fov: 45 }}
        onPointerDown={() => {
          // Reset camera view on clicking empty canvas
          setActiveMarker(null);
          setTargetPosition(null);
        }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />

        {/* Dynamic camera panning control */}
        <CameraController targetPosition={targetPosition} />

        {/* 3D Map Objects */}
        <StatePlate />
        <RoutePaths />

        {/* Interactive Pins */}
        {mapMarkers.map((marker) => (
          <MarkerPin
            key={marker.id}
            marker={marker}
            activeMarker={activeMarker}
            setActiveMarker={setActiveMarker}
            setTargetPosition={setTargetPosition}
          />
        ))}

        {/* Standard Orbit Controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2.3} // Lock rotation from going underneath
          minDistance={3.5}
          maxDistance={10}
          enableZoom={true}
        />
      </Canvas>

      {/* Floating map controls instruction overlay */}
      <div className="absolute bottom-6 left-6 p-4 rounded-xl glass-panel text-theme-primary flex items-center gap-3 border border-white/10 shadow-lg pointer-events-none select-none">
        <div className="p-2 rounded-lg bg-theme-primary/10 text-theme-accent">
          <Maximize className="w-5 h-5" />
        </div>
        <div>
          <h5 className="text-xs font-bold font-serif uppercase tracking-wider">Interactive 3D Canvas</h5>
          <p className="text-[10px] text-theme-primary/70 font-light mt-0.5 leading-relaxed">
            Drag to Rotate. Scroll to Zoom. Click pins to explore details and focus camera.
          </p>
        </div>
      </div>
    </div>
  );
}
