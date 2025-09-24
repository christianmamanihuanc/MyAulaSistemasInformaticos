import React from 'react'
import { useGLTF } from '@react-three/drei'

function Labamano({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1],

}) {
    const { scene } = useGLTF('/modelos/labamano.glb')
    return(
        <primitive 
            object={scene}
            position={position}
            rotation={rotation}
            scale={scale}
        />
    );
}
useGLTF.preload('/modelos/labamano.glb')

export default Labamano;