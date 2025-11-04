// src/components/RemoteModel.jsx
import React, { useEffect, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';

// Replace with your actual model URL
const MODEL_URL = 'https://storage.googleapis.com/search-ar-edu/periodic-table/element_025_manganese/element_025_manganese.glb'; 

export default function GLBModel(props) {
  const group = useRef();
  // The useGLTF hook loads the GLB file and its animation data.
  const { scene, animations } = useGLTF(MODEL_URL);
  
  // The useAnimations hook takes the animation data and a ref to the object.
  const { actions } = useAnimations(animations, group);

  // Play the animation once the component is mounted.
  useEffect(() => {
    // Check if there are any animations and play the first one.
    if (actions && Object.keys(actions).length > 0) {
      // You can get the animation name from the `animations` array, e.g., animations[0].name.
      // Here, we'll just get the first action key.
      const actionToPlay = Object.values(actions)[0];
      if (actionToPlay) {
        actionToPlay.play();
      }
    }
  }, [actions]);

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);