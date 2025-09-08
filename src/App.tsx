import CanvasNetworkGraph from './CanvasNetworkGraph'
import NetworkGraph from './NetworkGraph'
import './App.css'

function App() {
  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh',
      margin: 0,
      padding: 0,
      overflow: 'hidden'
    }}>
      {/* <CanvasNetworkGraph /> */}
      <NetworkGraph />
    </div>
  )
}

export default App
