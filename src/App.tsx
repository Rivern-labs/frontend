import { Routes, Route, Navigate } from 'react-router-dom'
import MarketingLayout from './marketing/components/MarketingLayout'
import ProductShell from './app/ProductShell'
import AppAssistant from './app/pages/Assistant'
import AppLibrary from './app/pages/Library'
import AppSettings from './app/pages/Settings'

import Home from './marketing/pages/Home'
import Solution from './marketing/pages/Solutions'
import {
  PlatformOverview,
  Assistant,
  Library,
  Research,
  Workflows,
  Integrations,
  Spaces,
  Mobile,
  Agents,
  ContractIntelligence,
  Insights,
} from './marketing/pages/products'
import {
  Customers,
  Security,
  Company,
  LawSchools,
  Newsroom,
  Blog,
  Resources,
  Press,
  Partnerships,
  Legal,
} from './marketing/pages/content'
import ROICalculator, { ContactSales } from './marketing/pages/tools'

export default function App() {
  return (
    <Routes>
      {/* Logged-in product application */}
      <Route path="/app" element={<ProductShell />}>
        <Route index element={<AppAssistant />} />
        <Route path="library" element={<AppLibrary />} />
        <Route path="settings" element={<AppSettings />} />
      </Route>

      {/* Public marketing site */}
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<Home />} />

        {/* Platform */}
        <Route path="/platform" element={<PlatformOverview />} />
        <Route path="/platform/assistant" element={<Assistant />} />
        <Route path="/platform/library" element={<Library />} />
        <Route path="/platform/research" element={<Research />} />
        <Route path="/platform/workflows" element={<Workflows />} />
        <Route path="/platform/integrations" element={<Integrations />} />
        <Route path="/platform/spaces" element={<Spaces />} />
        <Route path="/platform/mobile" element={<Mobile />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/contract-intelligence" element={<ContractIntelligence />} />
        <Route path="/insights" element={<Insights />} />

        {/* Solutions */}
        <Route path="/solutions/:slug" element={<Solution />} />

        {/* Company / trust / content */}
        <Route path="/customers" element={<Customers />} />
        <Route path="/security" element={<Security />} />
        <Route path="/company" element={<Company />} />
        <Route path="/about/law-schools" element={<LawSchools />} />
        <Route path="/newsroom" element={<Newsroom />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/press" element={<Press />} />
        <Route path="/partnerships" element={<Partnerships />} />

        {/* Tools + legal */}
        <Route path="/roi-calculator/:audience" element={<ROICalculator />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/contact-sales" element={<ContactSales />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
