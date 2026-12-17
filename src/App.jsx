import React, { useState } from 'react';
import fotoHero from './assets/dra-lorena-1.jpg';
import fotoConsultorio from './assets/dra-lorena-consultorio.avif';
// Si deseas usar íconos, puedes instalar 'lucide-react' más adelante, 
// por ahora usaremos SVGs integrados para que corra de inmediato.

export default function App() {
  // Estado para controlar qué pregunta del acordeón está abierta
  const [openFaq, setOpenFaq] = useState(null);

  // Estados para el formulario de agendamiento
  const [selectedDay, setSelectedDay] = useState('Lunes');
  const [formData, setFormData] = useState({
    nombre: '',
    cedula: '',
    telefono: '',
    motivo: 'Consulta General / Limpieza',
    otroMotivo: '',
  });

  // Función para abrir WhatsApp con los datos del formulario ya cargados
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const motivoFinal = formData.motivo === 'Otro motivo'
      ? (formData.otroMotivo.trim() || 'Otro motivo')
      : formData.motivo;
    const mensaje = `Hola! Quisiera solicitar un turno.%0A%0A*Mis Datos:*%0A- Nombre: ${formData.nombre}%0A- Cédula/Pasaporte: ${formData.cedula}%0A- Teléfono: ${formData.telefono}%0A- Motivo: ${motivoFinal}%0A- Día preferido: ${selectedDay}`;
    
    // Cambia este número por el WhatsApp real de la doctora/clínica
    window.open(`https://wa.me/595981123456?text=${mensaje}`, '_blank');
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  return (
    <div className="min-h-screen bg-medicalBg text-medicalDark font-sans antialiased">
      
      {/* --- BARRA DE NAVEGACIÓN (NAVBAR) --- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-medicalMint/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          
          {/* Logo e Identidad */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 bg-gradient-to-br from-medicalMint to-medicalDark rounded-[10px] sm:rounded-xl flex items-center justify-center font-bold text-[10px] sm:text-xs text-white shadow-sm">
              LZ
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-bold text-sm sm:text-lg tracking-tight text-medicalDark whitespace-nowrap">
                Dra. Lorena Zalazar
              </span>
              <span className="hidden sm:block text-[10px] sm:text-[11px] font-medium text-medicalMint tracking-wide uppercase">
                Odontología & Estética
              </span>
            </div>
          </div>

          {/* Enlaces Centrales (Ocultos en móvil, visibles en desktop) */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-medicalSlate">
            <a href="#sobre-mi" className="hover:text-medicalDark transition-colors">Sobre Mí</a>
            <a href="#servicios" className="hover:text-medicalDark transition-colors">Servicios</a>
            <a href="#ubicacion" className="hover:text-medicalDark transition-colors">Ubicación</a>
          </nav>

          {/* Botón de Acción */}
          <div className="flex-shrink-0">
            <a 
              href="#agendar" 
              className="inline-flex items-center justify-center whitespace-nowrap bg-gradient-to-r from-medicalDark to-medicalMid text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm hover:opacity-95 transition-all shadow-md shadow-medicalDark/20"
            >
              Agendar turno
            </a>
          </div>

        </div>
      </header>

      {/* --- SECCIÓN PRINCIPAL (HERO SECTION) --- */}
      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-medicalPlum/5 via-medicalBg to-medicalMint/10 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-medicalMint/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 -left-16 w-64 h-64 bg-medicalDark/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
            
            {/* Columna Izquierda: Textos y Acciones */}
            <div className="space-y-6 sm:space-y-8 max-w-xl">
              
              <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-medicalMint">
                <span className="w-8 h-px bg-medicalMint"></span>
                Clínica Codas · Asunción
              </p>

              {/* Título Principal */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-medicalDark">
                Una sonrisa sana,
                <span className="block text-medicalMint">con calma y confianza.</span>
              </h1>

              {/* Descripción corta */}
              <p className="text-medicalSlate text-base sm:text-lg leading-relaxed">
                Atención odontológica cercana y mínimamente invasiva con la 
                <strong className="text-medicalDark font-semibold"> Dra. Lorena Zalazar</strong>. 
                Cuidamos tu salud bucal con detalle, tecnología y un trato humano en cada visita.
              </p>

              {/* Botones de Acción */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <a 
                  href="https://wa.me/595981123456" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-gradient-to-r from-medicalDark to-medicalMid text-white px-5 py-3.5 sm:px-7 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:opacity-95 transition-all shadow-lg shadow-medicalDark/20"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.948 0c3.179.001 6.165 1.24 8.413 3.488 2.248 2.248 3.486 5.236 3.486 8.414 0 6.55-5.339 11.897-11.89 11.897-2.003-.001-3.973-.508-5.729-1.474L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.405 0 9.801-4.394 9.804-9.793.001-2.615-1.017-5.074-2.868-6.927-1.851-1.852-4.31-2.87-6.925-2.872-5.407 0-9.804 4.396-9.806 9.797-.001 1.649.46 3.255 1.334 4.678l-.101.163-1.012 3.693 3.785-.993.168.1z"/>
                  </svg>
                  Agendar evaluación
                </a>

                <a 
                  href="#servicios" 
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border-2 border-medicalMint/40 text-medicalDark px-5 py-3.5 sm:px-7 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-white/70 transition-all"
                >
                  Conocer servicios
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Confianza / métricas */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-medicalMint/15">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-medicalDark">5.0 ★</p>
                  <p className="text-[11px] sm:text-xs text-medicalSlate mt-1">Calificación en Google</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-medicalDark">Cercana</p>
                  <p className="text-[11px] sm:text-xs text-medicalSlate mt-1">Atención personalizada</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-medicalDark">Cuidado</p>
                  <p className="text-[11px] sm:text-xs text-medicalSlate mt-1">Enfoque mínimamente invasivo</p>
                </div>
              </div>

            </div>

            {/* Columna Derecha: Imagen con Badge Absoluto */}
            <div className="relative justify-self-center lg:justify-self-end w-full max-w-md lg:max-w-lg">
              <div className="absolute -inset-4 bg-gradient-to-tr from-medicalMint/20 via-transparent to-medicalPlum/10 rounded-[3rem] blur-sm pointer-events-none"></div>
              
              {/* Contenedor de la foto */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-medicalDark/15 aspect-[4/5] bg-gradient-to-br from-medicalMid/20 to-medicalPlum/20 border border-white">
                <img
                  src={fotoHero}
                  alt="Dra. Lorena Zalazar"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-medicalDark/20 via-transparent to-transparent pointer-events-none"></div>
              </div>

              {/* Badge Flotante */}
              <div className="absolute -bottom-5 left-3 sm:left-4 md:-left-8 bg-white p-3 sm:p-4 rounded-2xl shadow-lg border border-medicalMint/15 flex items-center gap-3 max-w-[240px] sm:max-w-[260px]">
                <div className="w-10 h-10 rounded-full bg-medicalMint/10 text-medicalMint flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-5m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-medicalSlate font-medium">Atención personalizada</p>
                  <p className="text-sm font-bold text-medicalDark">Confort en cada consulta</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
      
      {/* --- SECCIÓN DE PROPUESTA DE VALOR --- */}
      <section className="bg-white py-12 sm:py-16 md:py-24 border-y border-medicalMint/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-medicalMint mb-3">Por qué elegirnos</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-medicalDark leading-snug">
                Odontología moderna, con resultados que se notan.
              </h2>
            </div>
            <p className="text-medicalSlate max-w-md text-sm md:text-base leading-relaxed">
              Un enfoque profesional y cercano para que cada tratamiento sea claro, cómodo y efectivo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-gradient-to-b from-medicalBg to-white p-5 sm:p-7 rounded-3xl border border-medicalMint/15 space-y-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-medicalDark/5 transition-all">
              <div className="w-11 h-11 rounded-2xl bg-medicalMint/10 text-medicalMint flex items-center justify-center font-bold">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="font-bold text-lg text-medicalDark">Atención personalizada</h3>
              <p className="text-sm text-medicalSlate leading-relaxed">
                Cada consulta se adapta a vos, con explicaciones claras y un trato cercano en cada paso.
              </p>
            </div>

            <div className="bg-gradient-to-b from-medicalBg to-white p-5 sm:p-7 rounded-3xl border border-medicalMint/15 space-y-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-medicalDark/5 transition-all">
              <div className="w-11 h-11 rounded-2xl bg-medicalMint/10 text-medicalMint flex items-center justify-center font-bold">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.5 5 5.5.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.5-.8L12 3z" /></svg>
              </div>
              <h3 className="font-bold text-lg text-medicalDark">Mínimamente invasiva</h3>
              <p className="text-sm text-medicalSlate leading-relaxed">
                Técnicas modernas para tratamientos más precisos, suaves y con mejor recuperación.
              </p>
            </div>

            <div className="bg-gradient-to-b from-medicalBg to-white p-5 sm:p-7 rounded-3xl border border-medicalMint/15 space-y-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-medicalDark/5 transition-all">
              <div className="w-11 h-11 rounded-2xl bg-medicalMint/10 text-medicalMint flex items-center justify-center font-bold">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-5M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z" /></svg>
              </div>
              <h3 className="font-bold text-lg text-medicalDark">Materiales de calidad</h3>
              <p className="text-sm text-medicalSlate leading-relaxed">
                Insumos de alta durabilidad para lograr resultados estéticos y funcionales duraderos.
              </p>
            </div>

            <div className="bg-gradient-to-b from-medicalDark to-medicalMid p-5 sm:p-7 rounded-3xl border border-medicalDark space-y-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-medicalDark/20 transition-all text-white">
              <div className="w-11 h-11 rounded-2xl bg-white/15 text-white flex items-center justify-center font-bold">
                ★
              </div>
              <h3 className="font-bold text-lg">5.0 en Google</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                La confianza de nuestros pacientes respalda la experiencia en Clínica Codas.
              </p>
            </div>
          </div>
        </div>
      </section>          
      
      {/* --- SECCIÓN SOBRE MÍ --- */}
      <section id="sobre-mi" className="py-12 sm:py-16 md:py-24 bg-medicalBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Columna Izquierda: Foto */}
            <div className="relative justify-self-center lg:justify-self-start w-full max-w-md lg:max-w-none">
              <div className="absolute -top-4 -left-4 w-28 h-28 bg-medicalMint/15 rounded-3xl -z-0"></div>
              <div className="absolute -bottom-4 -right-2 w-36 h-36 bg-medicalPlum/10 rounded-full -z-0"></div>

              <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl aspect-[4/5] bg-gradient-to-br from-medicalMid/15 to-medicalPlum/15 border border-white">
                <img
                  src={fotoConsultorio}
                  alt="Dra. Lorena Zalazar en el consultorio"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg border border-medicalMint/15 max-w-[240px]">
                <p className="text-sm font-bold text-medicalDark leading-tight">
                  Odontología de vanguardia
                </p>
                <p className="text-xs text-medicalSlate font-medium mt-1">
                  Protocolos modernos y atención humana
                </p>
              </div>
            </div>

            {/* Columna Derecha: Información */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-medicalMint mb-3">Sobre mí</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-medicalDark tracking-tight leading-tight">
                  Dra. Lorena Zalazar
                </h2>
                <div className="w-16 h-1.5 bg-gradient-to-r from-medicalMint to-medicalDark rounded-full mt-4"></div>
              </div>

              <p className="text-medicalSlate leading-relaxed text-base md:text-lg">
                Soy odontóloga apasionada por la salud bucal y la estética natural. Mi enfoque combina 
                <strong className="text-medicalDark font-semibold"> técnica, precisión y calidez</strong> para que cada paciente se sienta seguro/a desde la primera consulta.
              </p>

              <p className="text-medicalSlate leading-relaxed text-sm md:text-base">
                Trabajo con protocolos actualizados y una mirada mínimamente invasiva: buscar el mejor resultado, cuidando siempre tu confort y la salud a largo plazo de tu sonrisa.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-medicalDark font-medium">
                {[
                  'Egresada en Odontología',
                  'Rehabilitación Estética Dental',
                  'Terapia mínimamente invasiva',
                  'Atención cálida y personalizada',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-medicalMint/10">
                    <span className="w-6 h-6 rounded-full bg-medicalMint/10 text-medicalMint flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a 
                  href="https://wa.me/595981123456?text=Hola%20Dra.%20Lorena,%20quisiera%20conversar%20directamente%20con%20usted" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-medicalDark to-medicalMid text-white px-7 py-4 rounded-full font-bold text-sm md:text-base hover:opacity-95 transition-all shadow-md shadow-medicalDark/15"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.948 0c3.179.001 6.165 1.24 8.413 3.488 2.248 2.248 3.486 5.236 3.486 8.414 0 6.55-5.339 11.897-11.89 11.897-2.003-.001-3.973-.508-5.729-1.474L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.405 0 9.801-4.394 9.804-9.793.001-2.615-1.017-5.074-2.868-6.927-1.851-1.852-4.31-2.87-6.925-2.872-5.407 0-9.804 4.396-9.806 9.797-.001 1.649.46 3.255 1.334 4.678l-.101.163-1.012 3.693 3.785-.993.168.1z"/>
                  </svg>
                  Hablar por WhatsApp
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>          

      {/* --- SECCIÓN DE SERVICIOS --- */}
      <section id="servicios" className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-medicalMint mb-3">Servicios</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-medicalDark tracking-tight">
                Tratamientos pensados para vos
              </h2>
            </div>
            <p className="text-medicalSlate max-w-md text-sm md:text-base leading-relaxed">
              Soluciones claras y personalizadas para cuidar la salud y estética de tu sonrisa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: 'Consulta y Limpieza',
                desc: 'Evaluación completa y limpieza profesional para mantener tu boca sana y prevenir problemas.',
                msg: 'Hola,%20quisiera%20consultar%20sobre%20Consulta%20y%20Limpieza',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75h4.5m-6 3h7.5M8.25 6.75h7.5l-.75 12a1.5 1.5 0 01-1.5 1.5h-3a1.5 1.5 0 01-1.5-1.5l-.75-12z" />
                ),
              },
              {
                title: 'Odontología General',
                desc: 'Prevención y tratamientos restauradores con tecnología moderna para devolver función y confort.',
                msg: 'Hola,%20quisiera%20consultar%20sobre%20Odontología%20General',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m5-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
              },
              {
                title: 'Cirugía Bucal',
                desc: 'Procedimientos seguros y planificados, con protocolos de máximo confort y recuperación guiada.',
                msg: 'Hola,%20quisiera%20consultar%20sobre%20Cirugía%20Bucal',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m8-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
              },
            ].map((service, index) => (
              <div
                key={service.title}
                className={`rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-8 border transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-medicalDark/5 ${
                  index === 1
                    ? 'bg-gradient-to-br from-medicalDark to-medicalPlum text-white border-medicalDark'
                    : 'bg-medicalBg/60 border-medicalMint/15 text-medicalDark'
                }`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${index === 1 ? 'bg-white/15 text-white' : 'bg-medicalMint/10 text-medicalMint'}`}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      {service.icon}
                    </svg>
                  </div>
                  <h3 className={`text-2xl font-bold ${index === 1 ? 'text-white' : 'text-medicalDark'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${index === 1 ? 'text-white/80' : 'text-medicalSlate'}`}>
                    {service.desc}
                  </p>
                </div>

                <a 
                  href={`https://wa.me/595981123456?text=${service.msg}`}
                  target="_blank" 
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all ${
                    index === 1
                      ? 'bg-white text-medicalDark hover:bg-white/90'
                      : 'border border-medicalMint/30 text-medicalDark hover:bg-medicalMint/10'
                  }`}
                >
                  Consultar por WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* --- SECCIÓN DE PREGUNTAS FRECUENTES --- */}
      <section className="py-12 sm:py-16 md:py-20 bg-medicalBg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-[2rem] p-5 sm:p-8 md:p-12 border border-medicalMint/10 shadow-sm">
            <div className="text-center space-y-3 mb-10">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-medicalMint">Dudas comunes</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-medicalDark tracking-tight">
                Preguntas frecuentes
              </h2>
              <p className="text-medicalSlate text-sm">
                Resolvemos tus dudas antes de tu primera consulta.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: '¿La primera consulta tiene costo?',
                  a: 'La primera consulta incluye un diagnóstico completo y la planificación de tu tratamiento personalizado. Consulta las tarifas actualizadas al momento de agendar.',
                },
                {
                  q: '¿Dónde queda la clínica?',
                  a: 'La atención se realiza en Clínica Codas, Asunción. Al agendar te compartimos la ubicación exacta y los detalles de acceso.',
                },
                {
                  q: '¿Genera molestias el blanqueamiento?',
                  a: 'Utilizamos técnicas de vanguardia y geles desensibilizantes que reducen al mínimo cualquier molestia durante y después del procedimiento.',
                },
              ].map((item, index) => (
                <div key={item.q} className="bg-medicalBg/60 rounded-2xl border border-medicalMint/10 overflow-hidden transition-all">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left font-bold text-medicalDark flex items-center justify-between gap-3 sm:gap-4 text-sm sm:text-base md:text-lg"
                  >
                    <span>{item.q}</span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-lg font-medium flex-shrink-0 ${openFaq === index ? 'bg-medicalDark text-white' : 'bg-white text-medicalMint border border-medicalMint/20'}`}>
                      {openFaq === index ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === index && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm text-medicalSlate border-t border-medicalMint/10 pt-4 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN TURNO / UBICACIÓN --- */}
      <section id="agendar" className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            
            {/* Info lateral */}
            <div id="ubicacion" className="lg:col-span-2 space-y-6">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-medicalMint mb-3">Contacto</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-medicalDark tracking-tight leading-tight">
                  Agenda tu cita con la Dra. Lorena Zalazar
                </h2>
                <p className="text-medicalSlate mt-4 leading-relaxed">
                  Completa el formulario y recepción te confirmará la fecha exacta por WhatsApp.
                </p>
              </div>

              <div className="bg-gradient-to-br from-medicalDark to-medicalPlum text-white rounded-3xl p-5 sm:p-7 space-y-5 shadow-lg shadow-medicalDark/15">
                <div>
                  <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">Ubicación</p>
                  <p className="font-semibold mt-1">Clínica Codas, Asunción</p>
                  <p className="text-sm text-white/75 mt-1">Atención con cita previa</p>
                </div>
                <div className="h-px bg-white/15"></div>
                <div>
                  <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">Atención</p>
                  <p className="font-semibold mt-1">Lunes · Miércoles · Viernes · Sábado</p>
                  <p className="text-sm text-white/75 mt-1">Horarios sujetos a disponibilidad</p>
                </div>
              </div>

              <p className="text-xs text-medicalSlate">
                * Al enviar, se abrirá WhatsApp con tus datos para coordinar el turno.
              </p>
            </div>

            {/* Formulario */}
            <div className="lg:col-span-3">
              <div className="bg-medicalBg border border-medicalMint/15 rounded-3xl p-5 sm:p-8 space-y-6 shadow-sm">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="bg-white p-5 sm:p-6 rounded-2xl border border-medicalMint/10 space-y-5">
                    <div className="flex items-center gap-3 border-b border-medicalMint/10 pb-3">
                      <span className="w-7 h-7 rounded-full bg-medicalMint/10 text-medicalMint text-xs font-bold flex items-center justify-center">1</span>
                      <h3 className="font-bold text-medicalDark text-base">Tus datos</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-medicalDark">Nombre y Apellido</label>
                        <input
                          type="text"
                          required
                          placeholder="Ej: Juan Pérez"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-medicalMint focus:ring-2 focus:ring-medicalMint/10 bg-gray-50/50"
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-medicalDark">N° de Cédula o Pasaporte</label>
                        <input
                          type="text"
                          required
                          placeholder="Ej: 1234567"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-medicalMint focus:ring-2 focus:ring-medicalMint/10 bg-gray-50/50"
                          value={formData.cedula}
                          onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-medicalDark">Teléfono / WhatsApp</label>
                        <input
                          type="tel"
                          required
                          placeholder="Ej: 0981 123 456"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-medicalMint focus:ring-2 focus:ring-medicalMint/10 bg-gray-50/50"
                          value={formData.telefono}
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-medicalDark">Motivo de consulta</label>
                        <select
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-medicalMint focus:ring-2 focus:ring-medicalMint/10 bg-gray-50/50 text-gray-700"
                          value={formData.motivo}
                          onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                        >
                          <option value="Consulta General / Limpieza">Consulta General / Limpieza</option>
                          <option value="Odontología Estética">Odontología Estética</option>
                          <option value="Cirugía Bucal">Cirugía Bucal</option>
                          <option value="Otro motivo">Otro motivo</option>
                        </select>
                        {formData.motivo === 'Otro motivo' && (
                          <input
                            type="text"
                            required
                            placeholder="Escribe el motivo de tu consulta"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-medicalMint focus:ring-2 focus:ring-medicalMint/10 bg-gray-50/50 mt-2"
                            value={formData.otroMotivo}
                            onChange={(e) => setFormData({ ...formData, otroMotivo: e.target.value })}
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 sm:p-6 rounded-2xl border border-medicalMint/10 space-y-4">
                    <div className="flex items-center gap-3 border-b border-medicalMint/10 pb-3">
                      <span className="w-7 h-7 rounded-full bg-medicalMint/10 text-medicalMint text-xs font-bold flex items-center justify-center">2</span>
                      <h3 className="font-bold text-medicalDark text-base">Disponibilidad</h3>
                    </div>

                    <p className="text-xs font-bold text-medicalDark">¿Qué día prefieres consultar?</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['Lunes', 'Miércoles', 'Viernes', 'Sábado'].map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                            selectedDay === day
                              ? 'border-medicalMint bg-medicalMint/10 text-medicalDark shadow-sm ring-2 ring-medicalMint/10'
                              : 'border-gray-200 text-gray-500 hover:border-medicalMint/40 hover:text-medicalDark bg-white'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-medicalDark to-medicalMid text-white py-3.5 sm:py-4 rounded-2xl font-bold text-sm sm:text-base hover:opacity-95 transition-all shadow-lg shadow-medicalDark/15 flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.948 0c3.179.001 6.165 1.24 8.413 3.488 2.248 2.248 3.486 5.236 3.486 8.414 0 6.55-5.339 11.897-11.89 11.897-2.003-.001-3.973-.508-5.729-1.474L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.405 0 9.801-4.394 9.804-9.793.001-2.615-1.017-5.074-2.868-6.927-1.851-1.852-4.31-2.87-6.925-2.872-5.407 0-9.804 4.396-9.806 9.797-.001 1.649.46 3.255 1.334 4.678l-.101.163-1.012 3.693 3.785-.993.168.1z"/>
                    </svg>
                    <span className="sm:hidden">Enviar por WhatsApp</span>
                    <span className="hidden sm:inline">Enviar solicitud por WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-medicalPlum text-white/75 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Identidad */}
          <div className="flex flex-col gap-4 text-sm md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center font-bold text-xs text-white">LZ</div>
              <span className="font-semibold text-white">Dra. Lorena Zalazar</span>
            </div>
            <a
              href="https://www.instagram.com/dra.lorenazalazar/?hl=es"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-medicalSoft hover:text-white transition-all w-fit"
              aria-label="Instagram de la Dra. Lorena Zalazar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <p className="text-white/50 text-xs">© {new Date().getFullYear()} · Todos los derechos reservados.</p>
          </div>

          {/* Ubicación a la derecha */}
          <div className="w-full md:col-span-2 overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left text-white">
            <div className="flex flex-col sm:flex-row">
              <div className="flex-1 p-6 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-medicalSoft">Ubicación</p>

                <div className="flex items-start gap-2 text-xs text-white/70">
                  <svg className="w-4 h-4 text-medicalSoft mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 4.5-7.5 11-7.5 11s-7.5-6.5-7.5-11a7.5 7.5 0 1115 0z" />
                  </svg>
                  <span>
                    <span className="block font-semibold text-white">Juan de Salazar 463</span>
                    <span className="block">Clínica Codas · Asunción</span>
                  </span>
                </div>

                <div className="flex items-start gap-2 text-xs text-white/70">
                  <svg className="w-4 h-4 text-medicalSoft mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Lun · Mié · Vie · Sáb</span>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Codas%20Juan%20de%20Salazar%20463%20Asunci%C3%B3n"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-medicalSoft hover:text-white transition-all"
                >
                  Cómo llegar
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              <div className="relative min-h-[160px] sm:min-h-full sm:w-2/5 flex-shrink-0 border-t border-white/10 sm:border-t-0 sm:border-l bg-medicalPlum">
                <iframe
                  title="Mapa de Clínica Codas, Asunción"
                  src="https://www.google.com/maps?q=Cl%C3%ADnica%20Codas%20Juan%20de%20Salazar%20463%20Asunci%C3%B3n&output=embed"
                  className="absolute inset-0 w-full h-full border-0 saturate-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Botón flotante de WhatsApp permanente */}
      <a
        href="https://wa.me/595962187002"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-medicalMint text-white p-3.5 sm:p-4 rounded-full shadow-2xl shadow-medicalDark/25 hover:scale-105 hover:bg-medicalDark transition-all flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.948 0c3.179.001 6.165 1.24 8.413 3.488 2.248 2.248 3.486 5.236 3.486 8.414 0 6.55-5.339 11.897-11.89 11.897-2.003-.001-3.973-.508-5.729-1.474L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.405 0 9.801-4.394 9.804-9.793.001-2.615-1.017-5.074-2.868-6.927-1.851-1.852-4.31-2.87-6.925-2.872-5.407 0-9.804 4.396-9.806 9.797-.001 1.649.46 3.255 1.334 4.678l-.101.163-1.012 3.693 3.785-.993.168.1z"/>
        </svg>
      </a>

    </div>
  );
}