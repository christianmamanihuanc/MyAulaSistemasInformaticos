import { Canvas } from "@react-three/fiber"
import { OrbitControls, SoftShadows } from "@react-three/drei"
import { useState } from "react"
import { GridHelper } from "three"
import Prueba from "./modelos/Prueba"
import MesaPla from "./modelos/MesaPla"
import MesaCua from "./modelos/MesaCua"
import Silla from "./modelos/Silla"
import Laptop from "./modelos/Laptop"
import LaptopG from "./modelos/LaptopG"
import Libro from "./modelos/Libro"
import Cuaderno from "./modelos/Cuaderno"
import Labamano from "./modelos/Labamano"
import MesaVolteada from "./modelos/mesaVolteada"
import Carretilla from "./modelos/Carretilla"
import Escalera from "./modelos/Escalera"
import Meson from "./modelos/Meson"
import ControlMovil from "./ControlMovil"
import Pc from "./modelos/Pc"
import Teclado from "./modelos/Teclado"
import Raton from "./modelos/Raton"
import PcMonitor from "./modelos/PcMonitor"
import Basurero from "./modelos/Basurero"
import Estante from "./modelos/Estante"
import Caja from "./modelos/Caja"
import Papel from "./modelos/Papel"
import Coca from "./modelos/coca"
import Jugo from "./modelos/Jugo"
import Impresora from "./modelos/Impresora"
import Monitor from "./modelos/Monitor"

function App() {
  const [velocidad, setVelocidad] = useState(0.5)
  const [intesidadLuz, setIntensidadLuz] = useState(1)
  const [movimientoActivo, setMovimientoActivo] = useState(false);
  const activarMovimiento = () => {
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      DeviceOrientationEvent.requestPermission()
        .then((state) => {
          if (state === "granted") setMovimientoActivo(true);
          else alert("Permiso de sensor no otorgado");
        })
        .catch(console.error);
    } else {
      setMovimientoActivo(true); // Android y escritorio
    }
  };
  
  return (
    <>
      {/* Control de velocidad e intensidad de luz */}
      <div style={{ 
        position: 'absolute', 
        top: 20, 
        left: 20, 
        zIndex: 1, 
        background: 'rgba(255, 255, 255, 0.8)', 
        padding: 10, 
        borderRadius: 8 
      }}>
        <label style={{margin: 10, display: "block"}}>
          Intensidad de Luz: {intesidadLuz.toFixed(2)}
        </label>
        <input 
          type="range"
          min="0"
          max="2"
          step="0.01"
          value={intesidadLuz}
          onChange={(e) => setIntensidadLuz(parseFloat(e.target.value))}
          style={{width: "100%"}} 
        />
        
      </div>
      <button
        onClick={() =>(movimientoActivo ? 
          setMovimientoActivo(false) : activarMovimiento()
        )}
        style={{
          position: "absolute",
          top: 100,
          left: 20,
          zIndex: 1,
          padding: "8px 12px",
          borderRadius: 5,
          background: movimientoActivo ? "red" : "green",
          color: "white",
          border: "none",
        }}
      >
        {movimientoActivo ? "Desactivar movimiento" : "Activar movimiento"}
      </button>
      
      <Canvas
        shadows
        camera={{ position: [3, 3, 3], fov: 50 }}
        style={{ width: '100vw', height: '100vh', background: '#222' }}
      >
        {/* Configuración de sombras suaves */}
        <SoftShadows />
        
        {/* Luces corregidas */}
        <ambientLight intensity={intesidadLuz * 0.3} />
        
        <directionalLight
          position={[5, 10, 5]}
          intensity={intesidadLuz}
          color="white"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={20}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        
        <directionalLight 
          position={[-5, 5, -5]} 
          intensity={intesidadLuz * 0.4} 
          color="white"
        />
        
        <hemisphereLight 
          intensity={intesidadLuz * 0.2} 
          groundColor="#404040"
        />

        {/* Grid helper */}
        <primitive object={new GridHelper(20, 20)} />
        
        {/* Todos tus modelos - manteniendo las motos y todos los elementos */}
        <Prueba position={[0.1, 0.1, 0.9]} scale={[1.4, 1, 1.6]} />
        <Carretilla position={[-5, 0.5, 8]} scale={[2, 1.5, 1.6]} />
        <Carretilla position={[-5, 1.5, 8]} scale={[2, 1.5, 1.6]} />
        <Escalera position={[9, 3, 6]} scale={[2, 2, 1.6]}/>
        <Basurero position={[-6.5, 0.3, -6]}/>
        {/* Mesa de Lice*/}
        <MesaCua position={[6.5, 0.7, -7.8]} scale={[2, 2, 2.4]}/>
        <Impresora position={[5.5, 0.3, -7.4]} scale={[1, 1, 1]}/>
        <Monitor position={[6.3, 2.3, -9.5]}/>
        <Teclado  position={[6.5, 1.7, -10.5]}  />
        <Meson position={[8.5, 1.8, -10.5]} scale={[1, 1, 1]} />
        <Pc position={[-5.5, -3.3, -7.5]} scale={[1, 1, 1]}/>
        <Teclado  position={[8.5, 1.9, -10]}  />
        <Raton position={[8.5, 2.2, -10]}/>
        <PcMonitor position={[8.6, 3, -10.5]} />
        <MesaCua position={[6.5, 0.7, -10.2]} scale={[2, 2, 2.4]}/>
        <Estante position={[-5.5, -0.2, -2.5]} scale={[1.5, 1.5, 1.5]}/>
        <Cuaderno position={[-6, 1.6, -5]} scale={[3, 3, 3]}/>
        {/* tienda de don Marcus*/}
        <Papel position={[3.5, 0.1, 9.5]}/>
        <Papel position={[3.5, 0.3, 9.5]}/>
        <Papel position={[3.5, 0.5, 9.5]}/>
        <Coca position={[4.5, 0.3, 9.5]}/>
        <Coca position={[4.5, 0.8, 9.5]}/>
        <Coca position={[5.2, 0.3, 9.5]}/>
        <Jugo position={[1, 1.3, 9]} scale={[0.5, 0.5, 0.5]} />
        
        {/* Mesa de Cristian*/}
        <MesaCua position={[-5, 0.5, -2.5]} scale={[1.9, 1.6, 2.1]}/>
        <Silla  position={[-4.9, 0.7, -1]} scale={[2, 1.8, 2]}/>
        <LaptopG position={[-5, 1.3, -2]} scale={[0.3, 0.3, 0.4]}/>
        <Libro position={[-5.5, 1.3, -3]} scale={[0.3, 0.3, 0.4]}/>
        <Cuaderno position={[-4.5, 1.3, -3]} scale={[2, 1.5, 2]}/>
        {/* Mesa de Karen*/}
        <MesaCua position={[6, 0.5, -2]} scale={[1.9, 1.6, 2.1]}/>
        <Silla  position={[5.9, 0.7, -0.7]} scale={[2, 1.8, 2]}/>
        <LaptopG position={[6, 1.3, -1.5]} scale={[0.3, 0.3, 0.4]} />
        <Libro position={[6.3, 1.3, -2.3]} scale={[0.3, 0.3, 0.4]} />
        <Cuaderno position={[5.5, 1.3, -2.5]} scale={[2, 1.5, 2]}/>
        {/* Mesa de Fernando*/}
        <MesaCua position={[0.3, 0.5, -1]} scale={[1.9, 1.6, 2.1]}/>
        <Silla  position={[0.3, 0.7, 0.3]} scale={[2, 1.8, 2]}/>
        <Laptop position={[-1.6, 0.3, -2.5]} scale={[2, 1.8, 2]} />
        <Cuaderno position={[-0.2, 1.3, -1.5]} scale={[2, 1.5, 2]}/>
        {/* Mesa de Acho*/}
        <MesaCua position={[-5, 0.5, 3]} scale={[1.9, 1.6, 2.1]}/>
        <Silla  position={[-5, 0.7, 4.2]} scale={[2, 1.8, 2]}/>
        <Laptop position={[-6.8, 0.3, 1.4]} scale={[2, 1.8, 2]} />
        <Cuaderno position={[-4.5, 1.3,2.5]} scale={[2, 1.5, 2]}/>
        {/* Mesa de Santos*/}       
        <MesaCua position={[6, 0.5, 3]} scale={[1.9, 1.6, 2.1]}/>
        <Silla  position={[5.9, 0.7, 4.2]} scale={[2, 1.8, 2]}/>
        <Laptop position={[4, 0.3, 1.5]} scale={[2, 1.8, 2]} />
        <Cuaderno position={[6.3, 1.3, 2.5]} scale={[2, 1.5, 2]}/>


        {/* Mesa de Plastico*/}
        <MesaVolteada position={[-0.5, 2, 9]} scale={[1.9, 1.6, 2]} />
        <MesaPla position={[-0.5, 0.5, 9]} scale={[1.9, 1.6, 2]}  />
        <MesaPla position={[1.5, 0.5, 9]} scale={[1.9, 1.6, 2]}  />

        <Labamano position={[9.7, 1.1, 8]} scale={[1, 1, 1.3]}  />
        {/* Controles de cámara */}
        <OrbitControls />
        {/* Controles de camara */}
        {movimientoActivo ? (
          <ControlMovil activo={movimientoActivo} />
        ) : (
          <OrbitControls enableDamping={true} enablePan={true} />
        )}
        
        {/* Suelo para recibir sombras */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.5, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="white" />
        </mesh>
      </Canvas>
    </>
  )
}

export default App