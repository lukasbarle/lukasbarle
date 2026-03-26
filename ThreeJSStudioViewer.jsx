import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { useLoader } from '@react-three/fiber';

const ThreeJSStudioViewer = ({ modelPath }) => {
    const modelRef = useRef();
    const gltf = useLoader(GLTFLoader, modelPath);

    useEffect(() => {
        if (modelRef.current) {
            modelRef.current.scene.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });
        }
    }, [gltf]);

    return (
        <Canvas shadows>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} castShadow />
            <hemisphereLight intensity={0.35} />
            <primitive ref={modelRef} object={gltf.scene} />
            <OrbitControls />
        </Canvas>
    );
};

export default ThreeJSStudioViewer;