import React from 'react'
import { useGLTF } from '@react-three/drei'
import { clone } from "three/examples/jsm/utils/SkeletonUtils";

function Carretilla({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1],

}) {
    const { scene } = useGLTF('/modelos/carretilla.glb')
    const clonedScene = clone (scene);
    return(
        <primitive 
            object={clonedScene}
            position={position}
            rotation={rotation}
            scale={scale}
        />
    );
}
useGLTF.preload('/modelos/carretilla.glb')

export default Carretilla;