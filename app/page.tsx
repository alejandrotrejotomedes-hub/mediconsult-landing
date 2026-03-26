'use client'

import { useState } from 'react'

const BLUE = '#0EA5E9'
const NAVY = '#0F172A'
const SLATE = '#475569'
const LIGHT = '#F0F9FF'
const GREEN = '#22C55E'

function Nav() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 24px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <span style={{ color: '#fff', fontWeight: 700, fontSize: 20, letterSpacing: '-0.5px' }}>
        Medi<span style={{ color: BLUE }}>Consult</span>
      </span>
      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        <a href="#como-funciona" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Cómo funciona</a>
        <a href="#precios" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Precios</a>
        <a href="#lista-espera" style={{
          background: BLUE, color: '#fff', padding: '8px 18px',
          borderRadius: 8, fontSize: 14, fontWeight: 600,
        }}>Unirse gratis</a>
      </div>
    </nav>
  )
}

function Calculator() {
  const [consultas, setConsultas] = useState(20)
  const [precio, setPrecio] = useState(600)
  const noShowRate = 0.25
  const perdidaMes = Math.round(consultas * 4 * noShowRate * precio)
  const recuperacion = Math.round(perdidaMes * 0.7)
  const costoMediconsult = 399

  return (
    <div style={{
      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: 16, padding: 28, maxWidth: 420,
    }}>
      <p style={{ color: BLUE, fontWeight: 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
        Calculadora de pérdidas
      </p>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <label style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Consultas por semana</label>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{consultas}</span>
        </div>
        <input type="range" min={5} max={60} value={consultas} onChange={e => setConsultas(+e.target.value)}
          style={{ width: '100%', accentColor: BLUE }} />
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <label style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Precio por consulta</label>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>${precio} MXN</span>
        </div>
        <input type="range" min={200} max={2000} step={50} value={precio} onChange={e => setPrecio(+e.target.value)}
          style={{ width: '100%', accentColor: BLUE }} />
      </div>

      <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '12px 16px', marginBottom: 12 }}>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>Pierdes al mes por inasistencias</p>
        <p style={{ color: '#EF4444', fontWeight: 800, fontSize: 28 }}>
          ${perdidaMes.toLocaleString('es-MX')} <span style={{ fontSize: 14, fontWeight: 400 }}>MXN</span>
        </p>
      </div>

      <div style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 10, padding: '12px 16px' }}>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>Con MediConsult recuperas ~70%</p>
        <p style={{ color: GREEN, fontWeight: 800, fontSize: 22 }}>
          +${recuperacion.toLocaleString('es-MX')} <span style={{ fontSize: 13, fontWeight: 400 }}>MXN/mes</span>
        </p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 6 }}>
          vs. $399/mes de MediConsult → ganancia neta ${(recuperacion - costoMediconsult).toLocaleString('es-MX')} MXN
        </p>
      </div>
    </div>
  )
}

function WaitlistForm() {
  const [form, setForm] = useState({ nombre: '', especialidad: '', email: '', telefono: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Error')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '40px 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
        <h3 style={{ color: NAVY, fontSize: 22, fontWeight: 700, marginBottom: 8 }}>¡Ya estás en la lista!</h3>
        <p style={{ color: SLATE }}>Te avisaremos cuando MediConsult esté listo. Serás de los primeros en acceder.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {[
        { key: 'nombre', label: 'Nombre completo', type: 'text', placeholder: 'Dr. Juan García', required: true },
        { key: 'especialidad', label: 'Especialidad', type: 'text', placeholder: 'Medicina General, Pediatría...', required: true },
        { key: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'dr.garcia@ejemplo.com', required: true },
        { key: 'telefono', label: 'WhatsApp (opcional)', type: 'tel', placeholder: '+52 55 1234 5678', required: false },
      ].map(f => (
        <div key={f.key}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 6 }}>{f.label}</label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            required={f.required}
            value={form[f.key as keyof typeof form]}
            onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 8,
              border: '1.5px solid #E2E8F0', fontSize: 14, color: NAVY,
              outline: 'none', background: '#fff',
            }}
          />
        </div>
      ))}
      <button type="submit" disabled={status === 'loading'} style={{
        background: BLUE, color: '#fff', border: 'none', borderRadius: 10,
        padding: '14px', fontSize: 16, fontWeight: 700, cursor: 'pointer',
        marginTop: 4, opacity: status === 'loading' ? 0.7 : 1,
      }}>
        {status === 'loading' ? 'Enviando...' : 'Quiero acceso anticipado →'}
      </button>
      {status === 'error' && (
        <p style={{ color: '#EF4444', fontSize: 13, textAlign: 'center' }}>
          Algo salió mal. Escríbenos directamente al WhatsApp.
        </p>
      )}
      <p style={{ color: '#94A3B8', fontSize: 12, textAlign: 'center' }}>
        Sin tarjeta. Sin compromiso. 21 días gratis cuando lancemos.
      </p>
    </form>
  )
}

export default function Home() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 64 }}>

        {/* HERO */}
        <section style={{
          background: NAVY, color: '#fff', padding: '80px 24px',
          display: 'flex', justifyContent: 'center',
        }}>
          <div style={{ maxWidth: 1100, width: '100%', display: 'flex', gap: 60, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 300 }}>
              <div style={{
                display: 'inline-block', background: 'rgba(14,165,233,0.15)',
                border: '1px solid rgba(14,165,233,0.3)', borderRadius: 20,
                padding: '4px 14px', fontSize: 13, color: BLUE, marginBottom: 24,
              }}>
                Lista de espera abierta · Acceso gratis 21 días
              </div>
              <h1 style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.15, marginBottom: 20, letterSpacing: '-1px' }}>
                Tu consultorio,<br />
                <span style={{ color: BLUE }}>sin no-shows.</span>
              </h1>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 32, maxWidth: 480 }}>
                MediConsult elimina las inasistencias con recordatorios automáticos por WhatsApp y digitaliza tu agenda en menos de 15 minutos.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#lista-espera" style={{
                  background: BLUE, color: '#fff', padding: '14px 28px',
                  borderRadius: 10, fontWeight: 700, fontSize: 16, display: 'inline-block',
                }}>
                  Quiero acceso anticipado →
                </a>
                <a href="#como-funciona" style={{
                  background: 'rgba(255,255,255,0.08)', color: '#fff', padding: '14px 28px',
                  borderRadius: 10, fontWeight: 600, fontSize: 16, display: 'inline-block',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}>
                  Cómo funciona
                </a>
              </div>
            </div>
            <div style={{ flexShrink: 0 }}>
              <Calculator />
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF BAR */}
        <section style={{
          background: LIGHT, borderTop: `3px solid ${BLUE}`, borderBottom: '1px solid #E2E8F0',
          padding: '20px 24px', display: 'flex', justifyContent: 'center',
        }}>
          <div style={{ maxWidth: 900, width: '100%', display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            {[
              { num: '20–30%', label: 'de citas se pierden sin recordatorios' },
              { num: '90 min', label: 'diarios en gestión manual' },
              { num: '$5,700+', label: 'MXN perdidos/mes en promedio' },
              { num: '90k', label: 'médicos sin digitalizar en México' },
            ].map(s => (
              <div key={s.num} style={{ textAlign: 'center' }}>
                <p style={{ color: NAVY, fontWeight: 800, fontSize: 22 }}>{s.num}</p>
                <p style={{ color: SLATE, fontSize: 13 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section id="como-funciona" style={{ padding: '80px 24px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: 900, width: '100%', textAlign: 'center' }}>
            <p style={{ color: BLUE, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Simple desde el día 1</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: NAVY, marginBottom: 12 }}>Funciona en 3 pasos</h2>
            <p style={{ color: SLATE, fontSize: 17, marginBottom: 56 }}>Sin instalaciones. Sin cursos. Sin soporte técnico.</p>
            <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                { n: '1', title: 'Configura tu agenda', desc: 'Registra tus horarios, precio de consulta y datos de contacto. En menos de 15 minutos tienes tu perfil listo.' },
                { n: '2', title: 'Comparte tu link', desc: 'Tu paciente entra a tu enlace personalizado y reserva su cita sin llamarte, sin WhatsApp, sin intermediarios.' },
                { n: '3', title: 'Nosotros les recordamos', desc: 'MediConsult envía un mensaje de WhatsApp 24h y 2h antes. Tú no haces nada. Los no-shows caen al 8%.' },
              ].map(s => (
                <div key={s.n} style={{ flex: 1, minWidth: 240, maxWidth: 280, textAlign: 'left' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%', background: BLUE,
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, fontWeight: 800, marginBottom: 16,
                  }}>{s.n}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: NAVY, marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ color: SLATE, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section style={{ background: '#F8FAFC', padding: '80px 24px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: 1000, width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <p style={{ color: BLUE, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Todo lo que necesitas</p>
              <h2 style={{ fontSize: 36, fontWeight: 800, color: NAVY }}>Un sistema. Sin complicaciones.</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
              {[
                { icon: '📅', title: 'Agenda pública', desc: 'Link único para que tus pacientes reserven sin llamarte. Tú controlas los horarios.' },
                { icon: '💬', title: 'Recordatorios WhatsApp', desc: 'Mensajes automáticos 24h y 2h antes de cada cita. Reduce no-shows de 25% a 8%.' },
                { icon: '🗓️', title: 'Google Calendar sync', desc: 'Todas las citas aparecen en tu Google Calendar automáticamente. Bidireccional.' },
                { icon: '📋', title: 'Notas por paciente', desc: 'Registra lo importante de cada consulta. Sin complicaciones de expediente oficial.' },
                { icon: '💰', title: 'Dashboard de ingresos', desc: 'Ve cuánto cobraste hoy, esta semana, este mes. Claridad financiera en segundos.' },
                { icon: '🔒', title: 'Privado y seguro', desc: 'Tus datos y los de tus pacientes son solo tuyos. Sin directorios públicos.' },
              ].map(f => (
                <div key={f.title} style={{
                  background: '#fff', border: '1px solid #E2E8F0', borderRadius: 14,
                  padding: '24px', transition: 'box-shadow 0.2s',
                }}>
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: NAVY, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ color: SLATE, lineHeight: 1.6, fontSize: 15 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: '80px 24px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: 1000, width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <p style={{ color: BLUE, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Lo que dicen los médicos</p>
              <h2 style={{ fontSize: 36, fontWeight: 800, color: NAVY }}>El problema es real</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
              {[
                { q: '"Tenía 8 pacientes agendados y solo llegaron 5. Pierdo casi $1,500 al día así."', name: 'Dr. Martínez', esp: 'Medicina General, CDMX' },
                { q: '"Paso más tiempo coordinando por WhatsApp que consultando. Necesito algo que lo haga solo."', name: 'Dra. Hernández', esp: 'Ginecología, Guadalajara' },
                { q: '"Ya probé Doctoralia pero me cobran $2,970 al mes y no controlo nada. Hay que haber algo mejor."', name: 'Dr. Ramírez', esp: 'Pediatría, Monterrey' },
              ].map(t => (
                <div key={t.name} style={{
                  background: LIGHT, border: `1px solid ${BLUE}22`,
                  borderLeft: `4px solid ${BLUE}`, borderRadius: 14, padding: '24px',
                }}>
                  <p style={{ color: NAVY, fontSize: 15, lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>{t.q}</p>
                  <div>
                    <p style={{ fontWeight: 700, color: NAVY, fontSize: 14 }}>{t.name}</p>
                    <p style={{ color: SLATE, fontSize: 13 }}>{t.esp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="precios" style={{ background: NAVY, padding: '80px 24px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: 1000, width: '100%', textAlign: 'center' }}>
            <p style={{ color: BLUE, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Precios</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: '#fff', marginBottom: 12 }}>Sin sorpresas. Sin contratos.</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 17, marginBottom: 56 }}>21 días gratis · Sin tarjeta · Cancela cuando quieras</p>
            <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                {
                  name: 'Básico', price: '$399', highlight: false,
                  features: ['Agenda pública con link propio', 'Recordatorios WhatsApp automáticos', 'Sync Google Calendar', 'Hasta 100 citas/mes'],
                },
                {
                  name: 'Pro', price: '$699', highlight: true,
                  features: ['Todo de Básico', 'Notas por paciente', 'Dashboard de ingresos', 'Citas ilimitadas', 'Soporte prioritario'],
                },
                {
                  name: 'Clínica', price: '$1,199', highlight: false,
                  features: ['Todo de Pro', 'Hasta 5 médicos', 'Reportes avanzados', 'CFDI (próximamente)', 'Onboarding dedicado'],
                },
              ].map(p => (
                <div key={p.name} style={{
                  background: p.highlight ? BLUE : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${p.highlight ? BLUE : 'rgba(255,255,255,0.12)'}`,
                  borderRadius: 16, padding: '32px 28px', minWidth: 240, flex: 1, maxWidth: 300,
                  position: 'relative',
                }}>
                  {p.highlight && (
                    <div style={{
                      position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                      background: GREEN, color: '#fff', fontSize: 12, fontWeight: 700,
                      padding: '4px 14px', borderRadius: 20,
                    }}>MÁS POPULAR</div>
                  )}
                  <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{p.name}</h3>
                  <p style={{ color: '#fff', fontSize: 36, fontWeight: 800, marginBottom: 4 }}>{p.price}</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 24 }}>MXN / mes</p>
                  <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: 28 }}>
                    {p.features.map(f => (
                      <li key={f} style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, marginBottom: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                        <span style={{ color: GREEN, fontWeight: 700 }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#lista-espera" style={{
                    display: 'block', textAlign: 'center',
                    background: p.highlight ? '#fff' : 'rgba(255,255,255,0.1)',
                    color: p.highlight ? BLUE : '#fff',
                    padding: '12px', borderRadius: 10, fontWeight: 700, fontSize: 15,
                    border: p.highlight ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  }}>
                    Empezar gratis
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LISTA DE ESPERA */}
        <section id="lista-espera" style={{ padding: '80px 24px', display: 'flex', justifyContent: 'center', background: LIGHT }}>
          <div style={{ maxWidth: 560, width: '100%', textAlign: 'center' }}>
            <p style={{ color: BLUE, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Lista de espera</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: NAVY, marginBottom: 12 }}>Sé el primero en acceder</h2>
            <p style={{ color: SLATE, fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
              MediConsult está en desarrollo activo. Los primeros 50 médicos en registrarse obtienen 21 días gratis y precio especial de lanzamiento.
            </p>
            <div style={{
              background: '#fff', border: '1px solid #E2E8F0',
              borderRadius: 16, padding: '32px', textAlign: 'left',
            }}>
              <WaitlistForm />
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          background: NAVY, color: 'rgba(255,255,255,0.5)',
          padding: '32px 24px', textAlign: 'center', fontSize: 14,
        }}>
          <p style={{ marginBottom: 8 }}>
            <span style={{ color: '#fff', fontWeight: 700 }}>Medi<span style={{ color: BLUE }}>Consult</span></span>
            {' · '}Software de gestión para médicos independientes en México
          </p>
          <p>contacto@mediconsult.mx · Hecho con ❤️ en México</p>
        </footer>

      </main>
    </>
  )
}
