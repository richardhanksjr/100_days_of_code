import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { CapturePage } from './pages/Capture'
import { DossierPage } from './pages/Dossier'
import { FormationPage } from './pages/Formation'
import { LandscapePage } from './pages/Landscape'
import { LibraryPage } from './pages/Library'
import { MethodPage } from './pages/Method'
import { NowPage } from './pages/Now'
import { PlanPage } from './pages/Plan'
import { TutorPage } from './pages/Tutor'

export const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<NowPage />} />
        <Route path="/capture" element={<CapturePage />} />
        <Route path="/landscape" element={<LandscapePage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/library/:id" element={<DossierPage />} />
        <Route path="/form/:id" element={<FormationPage />} />
        <Route path="/tutor" element={<TutorPage />} />
        <Route path="/tutor/:id" element={<TutorPage />} />
        <Route path="/method" element={<MethodPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
