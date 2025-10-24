import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./DocumentView.css";

const DocumentView = () => {
  const { drawerId, docId } = useParams();
  const [doc, setDoc] = useState(null);

  useEffect(() => {
    const drawers = JSON.parse(localStorage.getItem("drawers")) || [];
    const drawer = drawers.find((d) => d.id === drawerId);
    const foundDoc = drawer?.documents?.find((doc) => doc.id === docId);
    if (foundDoc) setDoc(foundDoc);
  }, [drawerId, docId]);

  if (!doc) return <div>No se encontró el documento.</div>;

  return (
    <div className="document-view">
      <Link className="back-link" to={`/drawer/${drawerId}`}>← Volver</Link>
      <h1>{doc.title}</h1>
      <div className="document-content">
        {doc.content.split("\n").map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
};

export default DocumentView;
