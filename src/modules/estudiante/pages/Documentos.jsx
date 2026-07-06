import { useEffect, useState } from "react";
import "../styles/Documentos.css";

function Documentos() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  const [documentos, setDocumentos] = useState([]);
  const [form, setForm] = useState({
    tipo: "Carta de aceptación",
    nombre: "",
  });

  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem("documentosSistema")) || [];
    setDocumentos(guardados);
  }, []);

  const documentosEstudiante = documentos.filter(
    (doc) => doc.estudianteId === usuarioActivo.id
  );

  const guardarDocumento = (e) => {
    e.preventDefault();

    const nuevoDocumento = {
      id: Date.now(),
      estudianteId: usuarioActivo.id,
      tipo: form.tipo,
      nombre: form.nombre,
      estado: "Pendiente",
      fecha: new Date().toLocaleDateString(),
    };

    const nuevaLista = [...documentos, nuevoDocumento];

    setDocumentos(nuevaLista);
    localStorage.setItem("documentosSistema", JSON.stringify(nuevaLista));

    setForm({
      tipo: "Carta de aceptación",
      nombre: "",
    });
  };

  const eliminarDocumento = (id) => {
    const confirmar = confirm("¿Deseas eliminar este documento?");
    if (!confirmar) return;

    const nuevaLista = documentos.filter((doc) => doc.id !== id);

    setDocumentos(nuevaLista);
    localStorage.setItem("documentosSistema", JSON.stringify(nuevaLista));
  };

  return (
    <div className="documentos-page">
      <section className="documentos-header">
        <div>
          <p>Gestión documental</p>
          <h1>Mis documentos</h1>
          <span>Registra los documentos requeridos para tus prácticas.</span>
        </div>
      </section>

      <section className="documentos-grid">
        <form className="documentos-form" onSubmit={guardarDocumento}>
          <h2>Subir documento</h2>

          <select
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value })}
          >
            <option>Carta de aceptación</option>
            <option>Plan de trabajo</option>
            <option>Informe mensual</option>
            <option>Informe final</option>
            <option>Certificado empresarial</option>
          </select>

          <input
            type="text"
            placeholder="Nombre del archivo o documento"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />

          <button type="submit">Registrar documento</button>
        </form>

        <section className="documentos-lista">
          <h2>Documentos registrados</h2>

          {documentosEstudiante.length === 0 ? (
            <p className="empty-text">No tienes documentos registrados.</p>
          ) : (
            documentosEstudiante.map((doc) => (
              <div className="documento-card" key={doc.id}>
                <div>
                  <h3>{doc.tipo}</h3>
                  <p>{doc.nombre}</p>
                  <span>Fecha: {doc.fecha}</span>
                </div>

                <div className="documento-actions">
                  <span className="doc-badge">{doc.estado}</span>
                  <button onClick={() => eliminarDocumento(doc.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </section>
    </div>
  );
}

export default Documentos;