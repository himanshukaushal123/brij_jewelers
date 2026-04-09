import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshWobbleMaterial, PerspectiveCamera, PresentationControls, Stage, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Category } from '../../types';

interface MaterialConfig {
  color?: string;
  metalness?: number;
  roughness?: number;
  envMapIntensity?: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  reflectivity?: number;
  transmission?: number;
  thickness?: number;
  ior?: number;
  dispersion?: number;
  sheen?: number;
  sheenRoughness?: number;
  sheenColor?: string;
  iridescence?: number;
  iridescenceIOR?: number;
}

interface JewelleryModelProps {
  category: Category;
  materialProps?: MaterialConfig;
}

export default function JewelleryModel({ 
  category, 
  materialProps = { 
    color: '#FFD700', 
    metalness: 1, 
    roughness: 0.1, 
    envMapIntensity: 2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    reflectivity: 1,
    transmission: 0,
    thickness: 0,
    ior: 1.5,
    dispersion: 0
  } 
}: JewelleryModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  const MetalMaterial = () => (
    <meshPhysicalMaterial 
      {...materialProps}
    />
  );

  const renderModel = () => {
    switch (category) {
      case 'Rings':
        return (
          <group>
            <mesh castShadow receiveShadow>
              <torusGeometry args={[1, 0.12, 32, 100]} />
              <MetalMaterial />
            </mesh>
            {/* Diamond Setting */}
            <group position={[0, 1.05, 0]}>
              {/* Prongs */}
              {[0, 90, 180, 270].map((angle) => (
                <mesh key={angle} rotation={[0, (angle * Math.PI) / 180, 0]} position={[0.15 * Math.cos((angle * Math.PI) / 180), 0.1, 0.15 * Math.sin((angle * Math.PI) / 180)]}>
                  <cylinderGeometry args={[0.02, 0.02, 0.3]} />
                  <MetalMaterial />
                </mesh>
              ))}
              {/* Main Stone */}
              <mesh position={[0, 0.2, 0]}>
                <octahedronGeometry args={[0.35, 0]} />
                <meshPhysicalMaterial 
                  color="#ffffff" 
                  transmission={1} 
                  thickness={1} 
                  roughness={0} 
                  ior={2.4} 
                  reflectivity={1}
                  clearcoat={1}
                  dispersion={0.5}
                />
              </mesh>
            </group>
          </group>
        );
      case 'Necklaces':
        return (
          <group>
            <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2, 0.05, 16, 100, Math.PI]} />
              <MetalMaterial />
            </mesh>
            <mesh position={[0, -2, 0]}>
              <coneGeometry args={[0.4, 0.8, 4]} />
              <MetalMaterial />
            </mesh>
          </group>
        );
      case 'Earrings':
        return (
          <group>
            <mesh position={[-1, 0, 0]} castShadow>
              <sphereGeometry args={[0.3, 32, 32]} />
              <MetalMaterial />
            </mesh>
            <mesh position={[1, 0, 0]} castShadow>
              <sphereGeometry args={[0.3, 32, 32]} />
              <MetalMaterial />
            </mesh>
          </group>
        );
      case 'Bangles':
        return (
          <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.5, 0.1, 16, 100]} />
            <MetalMaterial />
          </mesh>
        );
      default:
        return null;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        {renderModel()}
        <Sparkles count={20} scale={3} size={2} speed={0.4} color={materialProps.color} />
      </group>
    </Float>
  );
}
