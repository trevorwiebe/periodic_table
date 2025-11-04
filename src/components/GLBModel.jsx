import { useEffect, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';

export default function GLBModel({ url, ...props }) {
  const group = useRef();
  
  const { scene, animations } = useGLTF(url);
  
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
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