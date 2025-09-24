import React from 'react'
import { useGLTF } from '@react-three/drei'

function  Caja({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1],

}) {
    const { scene } = useGLTF('/modelos/caja.glb')
    return(
        <primitive 
            object={scene}
            position={position}
            rotation={rotation}
            scale={scale}
        />
    );
}
useGLTF.preload('/modelos/caja.glb')

export default Caja;