import { ConfigProvider } from 'antd';
import FrontendAuth from './router/FrontendAuth';
import { BrowserRouter as Router } from 'react-router-dom';
import RouterMap from "./router/subRouter";

function App() {
  return <Router>
  <ConfigProvider
    theme={{
      components: {
       
      },
      token: {

      },
    }}
  >
    <FrontendAuth routerConfig={RouterMap} />
  </ConfigProvider>
</Router>
}

export default App;
