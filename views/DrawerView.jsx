import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./DrawerView.css";

const DrawerView = () => {
  const { drawerId } = useParams();
  const [drawer, setDrawer] = useState(null);
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    const savedDrawers = JSON.parse(localStorage.getItem("drawers")) || [];
    const foundDrawer = savedDrawers.find((d) => d.id === drawerId);
    if (foundDrawer) {
      setDrawer(foundDrawer);
      setDocuments(foundDrawer.documents || []);
    }
  }, [drawerId]);

  return (
    <div className="drawer-view">
      <h1>{drawer?.name}</h1>
      <Link className="back-link" to="/">← Volver</Link>
      <div className="documents-container">
        {documents.length === 0 ? (
          <p>No hay documentos.</p>
        ) : (
          documents.map((doc) => (
            <Link key={doc.id} to={`/doc/${drawerId}/${doc.id}`} className="note-link">
              <div className="note-preview">
                <h3>{doc.title}</h3>
                <p>{doc.content.slice(0, 100)}...</p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default DrawerView;
