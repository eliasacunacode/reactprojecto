import { useState } from 'react';
import '../css/contacto.css';

const Contact = () => {
  // Estado para los datos
  const initialFormState = {
    nombre: '',
    email: '',
    telefono: '',
    comentario: '',
    motivo: 'consulta',
    contacto: '',
    servicios: []
  };

  const [formData, setFormData] = useState(initialFormState);

  // Estado para los errores
  const [errors, setErrors] = useState({});

  // Maneja los cambios en los inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      let updatedServicios = [...formData.servicios];
      if (checked) {
        updatedServicios.push(value);
      } else {
        updatedServicios = updatedServicios.filter((item) => item !== value);
      }
      setFormData({ ...formData, [name]: updatedServicios });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleReset = () => {
    setFormData(initialFormState); // Restaura los datos a blanco
    setErrors({});
  };

  // Función de validación estricta y limitada a lo que el campo del formulario requiere
  const validate = () => {
    let newErrors = {};

    // 1. Nombre: Solo letras y espacios
    const nombreRegex = /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio.";
    } else if (!nombreRegex.test(formData.nombre)) {
      newErrors.nombre = "Solo se permiten letras (sin números ni símbolos).";
    }

    // 2. Email: Debe tener @ y punto
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "El email es obligatorio.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Debe ser un email válido (con @ y punto).";
    }

    // 3. Teléfono: Solo números
    const telefonoRegex = /^[0-9]+$/;
    if (formData.telefono) {
      if (!telefonoRegex.test(formData.telefono)) {
        newErrors.telefono = "Solo se permiten números (sin guiones ni espacios).";
      }
    }

    // 4. Comentario: Obligatorio
    if (!formData.comentario.trim()) {
      newErrors.comentario = "El comentario es obligatorio.";
    }

    setErrors(newErrors);
    // Devuelve true si no hay errores
    return Object.keys(newErrors).length === 0;
  };

  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita recarga

    // Si la validación pasa (es true), enviamos
    if (validate()) {
      console.log("Enviando datos...", formData);
      alert("¡Formulario enviado correctamente!");
      // Opcional: limpiar formulario
      setErrors({});
    } else {
      // Si falla, la función validate llena el estado 'errors' y se mostrarán los mensajes
      console.log("Errores en el formulario");
    }
  };

  return (
    <section id="Contacto">
      <h1>Contacto</h1>
      
      <form className="form-contacto" onSubmit={handleSubmit}>

        <label htmlFor="nombre">Nombre:</label>
        <input 
          type="text" 
          id="nombre" 
          name="nombre" 
          placeholder="Escriba su nombre" 
          value={formData.nombre}
          onChange={handleChange}
          className={errors.nombre ? 'input-error' : ''}
        />
        {errors.nombre && <span className="error-msg">{errors.nombre}</span>}

        <label htmlFor="email">Email:</label>
        <input 
          type="text" 
          id="email"
          name="email"
          placeholder="correo@ejemplo.com" 
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-msg">{errors.email}</span>}

        <label htmlFor="telefono">Teléfono:</label>
        <input 
          type="text" 
          id="telefono"
          name="telefono" 
          placeholder="Ej: 1112345678" 
          value={formData.telefono}
          onChange={handleChange}
          className={errors.telefono ? 'input-error' : ''}
        />
        {errors.telefono && <span className="error-msg">{errors.telefono}</span>}

        <label htmlFor="comentario">Comentario:</label>
        <textarea 
          id="comentario" 
          name="comentario" 
          rows="4" 
          placeholder="Escriba su mensaje aquí"
          value={formData.comentario}
          onChange={handleChange}
          className={errors.comentario ? 'input-error' : ''}
        ></textarea>
        {errors.comentario && <span className="error-msg">{errors.comentario}</span>}

        <label htmlFor="motivo">Motivo de contacto:</label>
        <select id="motivo" name="motivo" value={formData.motivo} onChange={handleChange}>
          <option value="consulta">Consulta</option>
          <option value="visita">Solicitar visita</option>
          <option value="trabajo">Oportunidad laboral</option>
          <option value="otro">Otro</option>
        </select>

        <p>¿Cómo prefiere ser contactado?</p>
        <label><input type="radio" name="contacto" value="email" onChange={handleChange} /> Email</label>
        <label><input type="radio" name="contacto" value="telefono" onChange={handleChange} /> Teléfono</label>

        <p>Servicios de interés:</p>
        <label><input type="checkbox" name="servicios" value="residencia" onChange={handleChange} /> Residencia</label>
        <label><input type="checkbox" name="servicios" value="servicios" onChange={handleChange} /> Servicios</label>
        <label><input type="checkbox" name="servicios" value="instalaciones" onChange={handleChange} /> Instalaciones</label>

        <div className="form-botones">
          <button type="submit">Enviar</button>
          <button type="button" onClick={handleReset} className="btn-reset">
            Borrar todo
          </button>
        </div>

      </form>
    </section>
  );
};

export default Contact;