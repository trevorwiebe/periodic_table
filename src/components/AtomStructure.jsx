import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import GLBModel from './GLBModel';

import "./AtomStructure.css"

function AtomStructure({url}){
  return (
    <div className="AtomStructure">
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
            <Suspense fallback={null}>
            <Stage environment="city" intensity={0.5}> 
                {url && <GLBModel url={url}/> }
            </Stage>
            <OrbitControls enableZoom enablePan />
            </Suspense>
        </Canvas>
    </div>
  );
};

export default AtomStructure;