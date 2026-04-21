import AppRouter from "./router/Approuter.jsx";
import { OrderProvider } from "./context/Ordercontext.jsx";

function App() {
  return (
    <OrderProvider>
      <AppRouter />
    </OrderProvider>
  );
}

export default App;
