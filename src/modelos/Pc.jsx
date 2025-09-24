import React from 'react'
import { useGLTF } from '@react-three/drei'
import { clone } from "three/examples/jsm/utils/SkeletonUtils";
function  Pc({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1],

}) {
    const { scene } = useGLTF('/modelos/pc.glb')
    return(
        <primitive 
            object={scene}
            position={position}
            rotation={rotation}
            scale={scale}
        />
    );
}
useGLTF.preload('/modelos/pc.glb')

export default Pc;