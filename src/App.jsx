import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import DrawerView from "./views/DrawerView";
import DocumentView from "./views/DocumentView";
import NoteView from "./NoteView"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DrawerMenu />} />
        <Route path="/drawer/:drawerId" element={<DrawerView />} />
        <Route path="/note/:drawerId/:noteId" element={<NoteView />} />
      </Routes>
    </Router>
  )
}
