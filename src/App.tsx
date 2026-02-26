import CampaignDashboard from './components/Campaigndashboard'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

function App() {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <CampaignDashboard></CampaignDashboard>
    </QueryClientProvider>
  )
}

export default App
