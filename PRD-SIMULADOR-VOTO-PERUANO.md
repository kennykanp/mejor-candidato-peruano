# PRD: Simulador de Voto Peruano
## Product Requirements Document

**Versión**: 1.0  
**Fecha**: 26 de Octubre, 2024  
**Última Actualización**: 26 de Octubre, 2024  
**Autor**: Equipo de Desarrollo  
**Estado**: Draft → Aprobación Pendiente

---

## 📋 Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Objetivos del Proyecto](#2-objetivos-del-proyecto)
3. [Context & Background](#3-context--background)
4. [Target Users](#4-target-users)
5. [Key Features & Scope](#5-key-features--scope)
6. [User Stories & Journey](#6-user-stories--journey)
7. [Technical Architecture](#7-technical-architecture)
8. [Data Model](#8-data-model)
9. [Security & Compliance](#9-security--compliance)
10. [Monetization Strategy](#10-monetization-strategy)
11. [Success Metrics (KPIs)](#11-success-metrics-kpis)
12. [Implementation Plan](#12-implementation-plan)
13. [Budget & Cost Estimation](#13-budget--cost-estimation)
14. [Risks & Mitigation](#14-risks--mitigation)
15. [Appendix](#15-appendix)

---

## 1. Executive Summary

### 1.1 Project Vision
**Simulador de Voto Peruano** es una aplicación web educativa que permite a los ciudadanos peruanos simular su voto electoral antes de las elecciones presidenciales del 12 de abril de 2026, recibiendo una evaluación objetiva basada en 15 criterios fundamentales sobre si su elección representa un "buen candidato" según estándares de transparencia, experiencia y propuestas viables.

### 1.2 Problem Statement
Los votantes peruanos frecuentemente acuden a las urnas sin información suficiente sobre los candidatos, sus propuestas o sus antecedentes. Esta falta de información contribuye a decisiones electorales desinformadas que impactan negativamente en la gobernabilidad del país.

### 1.3 Proposed Solution
Una plataforma web interactiva que:
- Replica la experiencia de votación oficial del JNE
- Pre-evalúa a 22 candidatos presidenciales según 15 criterios objetivos
- Proporciona feedback inmediato sobre la calidad del candidato elegido
- Muestra estadísticas en tiempo real sobre las tendencias de votación simulada
- Educa a la ciudadanía mediante información verificada

### 1.4 Business Model
Monetización mediante Google AdSense (contenido no político) para cubrir costos de infraestructura AWS y generar sostenibilidad del proyecto.

### 1.5 Key Constraints
- **Timeline**: 4 semanas de desarrollo (lanzamiento 3+ meses antes de elecciones)
- **Budget**: $0 inicial, free tier + monetización por anuncios
- **Capacidad**: Debe soportar hasta 100K usuarios concurrentes
- **Neutralidad**: Evaluaciones basadas en hechos verificables, no ideología

---

## 2. Objetivos del Proyecto

### 2.1 Objetivos de Negocio
| Objetivo | Métrica | Target |
|----------|---------|--------|
| **Alcance** | Usuarios únicos | 500K - 1M antes de elecciones |
| **Engagement** | Votos simulados | 1M+ simulaciones |
| **Monetización** | Ingresos AdSense | Cubrir costos AWS ($200-500/mes) |
| **Impacto Social** | Compartidos en RRSS | 50K+ shares |
| **Disponibilidad** | Uptime | 99.9% (SLA) |

### 2.2 Objetivos de Usuario
- ✅ **Informar**: Proporcionar información objetiva sobre candidatos
- ✅ **Educar**: Enseñar criterios para evaluar candidatos
- ✅ **Empoderar**: Permitir decisiones informadas
- ✅ **Transparencia**: Mostrar fuentes y metodología de evaluación

### 2.3 Objetivos Técnicos
- ⚡ Latencia < 1 segundo en operaciones críticas
- 📈 Escalabilidad horizontal automática
- 🛡️ Protección contra ataques DDoS y bots
- 💰 Optimización de costos (free tier + pay-as-you-go)
- 🔍 Observabilidad básica (logs, métricas, tracing)

---

## 3. Context & Background

### 3.1 Electoral Context
- **Fecha de Elecciones**: 12 de abril de 2026 (Primera Vuelta)
- **Candidatos Oficiales**: 22 fórmulas presidenciales registradas ante el JNE
- **Total de Candidatos**: 66 personas (22 presidenciales + 44 vicepresidenciales)
- **Fuente**: Jurado Nacional de Elecciones (JNE), Infobae, La República

### 3.2 Market Opportunity
- **Población Electoral**: ~25 millones de votantes habilitados
- **Penetración Internet**: ~70% en zonas urbanas
- **Redes Sociales**: Alta viralización en época electoral
- **Competencia**: Baja (no existen simuladores similares en Perú)

### 3.3 Technical Context
- **Proyecto Nuevo**: Desarrollo desde cero
- **Timeline Ajustado**: Lanzamiento antes del 12 de enero de 2026 (3 meses antes)
- **Stack Definido**: Angular 19 + Quarkus Native + DynamoDB
- **Infraestructura**: AWS (CloudFront, Lambda, DynamoDB) + CloudFlare

---

## 4. Target Users

### 4.1 User Personas

#### Persona 1: "María - La Votante Consciente"
- **Edad**: 28 años
- **Ocupación**: Profesional independiente
- **Ubicación**: Lima, Perú
- **Comportamiento**: 
  - Quiere informarse antes de votar
  - Usa redes sociales activamente
  - Desconfía de medios tradicionales
- **Motivación**: "No quiero votar por el menos peor, quiero elegir bien"
- **Pain Point**: "Hay mucha información contradictoria, no sé en quién confiar"

#### Persona 2: "Carlos - El Escéptico Político"
- **Edad**: 42 años
- **Ocupación**: Comerciante
- **Ubicación**: Arequipa, Perú
- **Comportamiento**: 
  - Históricamente vota en blanco o viciado
  - Cree que "todos los políticos son iguales"
  - Accede a internet desde móvil
- **Motivación**: "Quiero ver si realmente hay algún candidato decente"
- **Pain Point**: "No tengo tiempo para investigar a cada candidato"

#### Persona 3: "Ana - La Activista Digital"
- **Edad**: 22 años
- **Ocupación**: Estudiante universitaria
- **Ubicación**: Cusco, Perú
- **Comportamiento**: 
  - Activista en redes sociales
  - Primera vez votando
  - Comparte contenido político
- **Motivación**: "Quiero que mis amigos voten informados"
- **Pain Point**: "Necesito herramientas para educar a mi círculo"

### 4.2 User Segmentation
- **Primario (60%)**: Votantes urbanos, 25-45 años, uso activo de internet
- **Secundario (30%)**: Jóvenes 18-24 años, primeros votantes
- **Terciario (10%)**: Adultos 45+ años, usuarios móviles

---

## 5. Key Features & Scope

### 5.1 MVP Features (Phase 1 - Weeks 1-2)

#### 5.1.1 Core Voting Simulation
**Priority**: P0 (Must Have)

- **Interfaz de Votación**
  - Replica visual de cédula electoral oficial del JNE (primera columna)
  - 22 fórmulas presidenciales con fotos
  - Cada fórmula muestra: Presidente + 2 Vicepresidentes
  - Logo y nombre del partido político
  - Animación de "hoja de papel" al simular voto
  - Interacción táctil/click para marcar candidato

- **Sistema de Evaluación**
  - 15 criterios predefinidos (ver TEST-BEST-CANDIDAT.md)
  - Evaluación pre-calculada para 22 candidatos presidenciales
  - Score de 0-100% (cada criterio = 6.67%)
  - Categorización automática:
    - 80-100%: Muy buen candidato
    - 60-79%: Buen candidato con áreas de mejora
    - 40-59%: Alertas importantes
    - 0-39%: NO recomendado

- **Resultado Inmediato**
  - Pantalla de resultado post-voto
  - Score visual (gauge chart o barra de progreso)
  - Desglose de 15 criterios con ✅/❌
  - Explicación breve de cada criterio
  - Fuentes de información citadas
  - Botón "Votar de nuevo"
  - Botón "Compartir resultado" (RRSS)

#### 5.1.2 User Tracking & Rate Limiting
**Priority**: P0 (Must Have)

- **Identificación de Usuario Único**
  - Cookie persistente (UUID)
  - IP Address hashing
  - Browser fingerprinting básico (canvas, WebGL, fonts)
  - Combinación de 3 factores para ID único
  - Solo cuenta último voto del usuario (sobrescribe anteriores)

- **Rate Limiting**
  - Máximo 10 votos por hora por usuario único
  - Mensaje amigable al exceder límite
  - Reset automático cada hora

- **Anti-Bot Protection**
  - hCaptcha en primer voto (invisible)
  - Análisis de patrón de clicks (honeypot)
  - Bloqueo temporal por comportamiento sospechoso

#### 5.1.3 Data Layer
**Priority**: P0 (Must Have)

- **Candidatos**
  - 22 registros presidenciales con evaluación completa
  - 44 registros vicepresidenciales con data básica
  - Campos: nombre, foto, partido, logo, bio, evaluación (JSON)
  - Actualización manual vía admin

- **Votos**
  - Registro por usuario único + timestamp
  - Candidato elegido + score recibido
  - Metadata: user_id, ip_hash, browser_fingerprint
  - TTL: 6 meses post-elecciones

- **Reportes**
  - Usuario puede reportar info incorrecta
  - Campos: candidato_id, criterio, descripción, evidencia (link)
  - Estado: pendiente/revisado/aplicado
  - Revisión manual del administrador

### 5.2 Phase 2 Features (Week 3)

#### 5.2.1 Real-Time Dashboard
**Priority**: P1 (Should Have)

- **Estadísticas Públicas**
  - Total de simulaciones realizadas
  - Top 10 candidatos más votados (barra horizontal)
  - Top 10 mejor evaluados (independiente de votos)
  - Comparación: Popularidad vs Calidad
  - Gráfico "Boca de Urna" (pie chart con colores de partidos)
  - Actualización vía Server-Sent Events (SSE) cada 5 segundos

- **Filtros Avanzados**
  - Ordenar por: más votados, menos votados, mejor evaluados, peor evaluados
  - Filtrar por partido político
  - Búsqueda por nombre de candidato
  - Ver todos los candidatos (no solo top 10)

#### 5.2.2 Monetization Integration
**Priority**: P1 (Should Have)

- **Google AdSense**
  - 3-4 espacios publicitarios:
    - Header (728x90 leaderboard)
    - Sidebar (300x250 medium rectangle)
    - Between results (responsive)
  - **Restricción**: NO anuncios políticos (configuración AdSense)
  - Lazy loading de anuncios (performance)
  - AdBlocker detection con mensaje amigable

#### 5.2.3 Observability
**Priority**: P1 (Should Have)

- **Logging**: CloudWatch Logs (errores, eventos críticos)
- **Metrics**: 
  - Requests per second
  - Latency (p50, p95, p99)
  - Error rate
  - Cache hit rate
- **Alerting**: Email/SMS si error rate > 5% o latency > 2s

### 5.3 Phase 3 Features (Week 4)

#### 5.3.1 Advanced Features
**Priority**: P2 (Nice to Have)

- **Crowdsourcing de Evaluaciones**
  - Usuarios verificados pueden proponer evaluaciones
  - Sistema de reputación (karma points)
  - Moderación manual antes de publicar
  - Múltiples fuentes por criterio

- **Candidate Deep Dive**
  - Página individual por candidato
  - Timeline de noticias relevantes
  - Links a fuentes oficiales
  - Propuestas de gobierno (si disponibles)

- **Social Features**
  - Comentarios moderados por candidato
  - "Mi voto cambió de X a Y porque..."
  - Encuestas rápidas (polls)

### 5.4 Out of Scope (v1.0)

❌ **NO incluido en MVP**:
- Senadores, congresistas, parlamentarios andinos (solo presidencia)
- Geolocalización por región (sin presupuesto para API)
- Mobile apps nativas (solo PWA responsive)
- Machine Learning para análisis de noticias (sin presupuesto LLM)
- Multilenguaje (solo español)
- Notificaciones push
- Login/registro de usuarios (acceso público anónimo)
- Foros o chat comunitario

---

## 6. User Stories & Journey

### 6.1 Epic 1: Votación Simulada

#### User Story 1.1: Ver Candidatos
```
Como votante peruano
Quiero ver la lista completa de candidatos presidenciales con sus fotos y partidos
Para familiarizarme con mis opciones antes de simular mi voto

Criterios de Aceptación:
- Veo 22 fórmulas presidenciales en formato visual similar a cédula oficial
- Cada fórmula muestra: foto del presidente, nombres de 2 vices, logo de partido
- Puedo hacer scroll para ver todos los candidatos
- Las fotos son claras y actualizadas (2025-2026)
- El diseño es responsive (mobile y desktop)
```

#### User Story 1.2: Simular Voto
```
Como votante indeciso
Quiero marcar mi candidato preferido en una interfaz realista
Para simular la experiencia de votación real

Criterios de Aceptación:
- Click/tap en un candidato lo marca visualmente (checkbox, highlight)
- Solo puedo marcar un candidato a la vez
- Botón "Confirmar Voto" se activa solo con selección
- Animación al confirmar voto (transición suave)
- Puedo cambiar mi selección antes de confirmar
```

#### User Story 1.3: Ver Resultado de Evaluación
```
Como votante que completó la simulación
Quiero ver si mi candidato elegido es considerado "bueno" según criterios objetivos
Para validar o reconsiderar mi decisión

Criterios de Aceptación:
- Veo score numérico (0-100%) con código de color
- Veo mensaje interpretativo (Muy bueno / Bueno / Alertas / NO recomendado)
- Veo desglose de 15 criterios con ✅ o ❌
- Cada criterio tiene tooltip explicativo
- Veo links a fuentes de información
- Puedo compartir resultado en Twitter, Facebook, WhatsApp
```

#### User Story 1.4: Votar Múltiples Veces
```
Como usuario que quiere explorar diferentes opciones
Quiero poder simular votos por diferentes candidatos
Para comparar evaluaciones antes de decidir mi voto real

Criterios de Aceptación:
- Botón "Simular otro voto" me regresa a lista de candidatos
- Mi voto anterior es reemplazado (no se cuenta duplicado)
- Tengo límite de 10 simulaciones por hora
- Si excedo límite, veo mensaje con countdown timer
- Mi último voto es el que cuenta en estadísticas públicas
```

### 6.2 Epic 2: Dashboard Público

#### User Story 2.1: Ver Tendencias
```
Como usuario curioso
Quiero ver qué candidatos están siendo más votados en el simulador
Para entender las tendencias de opinión pública

Criterios de Aceptación:
- Veo Top 10 candidatos más votados con porcentajes
- Veo gráfico "Boca de Urna" tipo pie/donut chart
- Los colores corresponden a los partidos políticos
- Datos se actualizan automáticamente cada 5-10 segundos
- Veo total de simulaciones realizadas
```

#### User Story 2.2: Comparar Popularidad vs Calidad
```
Como analista o periodista
Quiero comparar qué candidatos son populares vs cuáles tienen mejor evaluación
Para identificar discrepancias entre percepción y realidad

Criterios de Aceptación:
- Veo tabla/gráfico comparativo de "Más votados" vs "Mejor evaluados"
- Puedo identificar candidatos populares pero mal evaluados
- Puedo identificar candidatos bien evaluados pero poco votados
- Puedo filtrar y ordenar por diferentes métricas
```

### 6.3 Epic 3: Transparencia y Feedback

#### User Story 3.1: Reportar Información Incorrecta
```
Como usuario que detecta un error
Quiero reportar información incorrecta sobre un candidato
Para ayudar a mantener la precisión de la plataforma

Criterios de Aceptación:
- Botón "Reportar error" visible en página de cada candidato
- Formulario con campos: criterio afectado, descripción, link a evidencia
- Confirmación de envío exitoso
- Mi reporte queda almacenado para revisión del admin
```

#### User Story 3.2: Entender Metodología
```
Como usuario escéptico
Quiero entender cómo se evalúan los candidatos
Para confiar en la objetividad de la plataforma

Criterios de Aceptación:
- Página "Metodología" explica los 15 criterios
- Link a fuentes de información utilizadas
- Disclaimer sobre limitaciones y sesgos potenciales
- Información sobre quién mantiene la plataforma
```

### 6.4 User Journey Map

```
┌─────────────────────────────────────────────────────────────────┐
│                    SIMULADOR DE VOTO PERUANO                    │
│                         User Journey                             │
└─────────────────────────────────────────────────────────────────┘

FASE 1: DESCUBRIMIENTO
┌──────────────────────┐
│ Usuario llega vía:   │
│ - Redes sociales     │ → Landing page atractiva
│ - Búsqueda Google    │   "Simula tu voto 2026"
│ - Recomendación      │
└──────────────────────┘
         ↓
FASE 2: EXPLORACIÓN
┌──────────────────────┐
│ Ve lista candidatos  │ → Animación "hoja electoral"
│ Lee brevemente bios  │   Fotos de calidad
│ Reconoce partidos    │   UX familiar
└──────────────────────┘
         ↓
FASE 3: ACCIÓN
┌──────────────────────┐
│ Selecciona candidato │ → Click/tap intuitivo
│ Confirma voto        │   Feedback visual
└──────────────────────┘
         ↓
FASE 4: RESULTADO (Momento Crítico ⭐)
┌──────────────────────┐
│ Ve score: 45%        │ → 😟 "Alertas importantes"
│ Lee criterios ❌     │   Usuario reflexiona
│ "Wow, no sabía..."   │   
└──────────────────────┘
         ↓
FASE 5: DECISIÓN
┌──────────────────────┐
│ Opción A: Vota otra  │ → Regresa a lista
│          vez         │   Explora alternativas
│                      │
│ Opción B: Comparte   │ → RRSS viralización
│          resultado   │   Marketing orgánico
│                      │
│ Opción C: Ve stats   │ → Dashboard público
│          generales   │   Engagement extendido
└──────────────────────┘
         ↓
FASE 6: RETENCIÓN
┌──────────────────────┐
│ Usuario regresa para │ → Bookmark
│ ver actualizaciones  │   Notificaciones
│ de estadísticas      │   Contenido fresco
└──────────────────────┘
```

---

## 7. Technical Architecture

### 7.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                  CLOUDFLARE (CDN + DDoS Protection)             │
│  - Free Tier                                                     │
│  - SSL/TLS Termination                                          │
│  - Rate Limiting (first layer)                                  │
│  - WAF Rules (basic)                                            │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│                    AWS CLOUDFRONT (CDN)                         │
│  - Cache static assets (Angular app, images, JS/CSS)           │
│  - Edge locations (latency < 50ms en Perú)                     │
│  - Origin: S3 + API Gateway                                    │
└────────────┬────────────────────────────────┬───────────────────┘
             ↓                                ↓
    ┌────────────────┐              ┌──────────────────────┐
    │   S3 BUCKET    │              │   API GATEWAY        │
    │  (Frontend)    │              │  (REST + WebSocket)  │
    │                │              │                      │
    │  - Angular 19  │              │  - Rate limiting     │
    │  - SSR build   │              │  - API Key mgmt      │
    │  - Gzip/Brotli │              │  - CORS config       │
    └────────────────┘              └──────────┬───────────┘
                                               ↓
                          ┌────────────────────────────────────┐
                          │   AWS LAMBDA (Quarkus Native)     │
                          │                                    │
                          │  Functions:                        │
                          │  - POST /vote                      │
                          │  - GET /candidates                 │
                          │  - GET /statistics                 │
                          │  - POST /report                    │
                          │  - SSE /stream (real-time stats)   │
                          │                                    │
                          │  Runtime: Custom AL2 (GraalVM)    │
                          │  Memory: 512MB - 1GB              │
                          │  Timeout: 30s                      │
                          │  Concurrency: 1000 (reserved)     │
                          └─────────┬──────────────────────────┘
                                    ↓
                   ┌────────────────────────────────────┐
                   │        DYNAMODB                    │
                   │                                    │
                   │  Tables:                           │
                   │  - Candidates (22 items)           │
                   │  - Votes (millions, TTL enabled)   │
                   │  - Reports (hundreds)              │
                   │                                    │
                   │  - On-demand billing               │
                   │  - DAX cache (if needed)          │
                   │  - Point-in-time backup            │
                   └────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                       OBSERVABILITY                              │
│                                                                  │
│  CloudWatch:                    X-Ray:                          │
│  - Logs (Lambda, API GW)        - Distributed tracing           │
│  - Metrics (custom)             - Performance bottlenecks       │
│  - Alarms (error rate)          - Cold start analysis           │
└─────────────────────────────────────────────────────────────────┘
```

### 7.2 Technology Stack

#### 7.2.1 Frontend
```yaml
Framework: Angular 19
  - Standalone components (no NgModules)
  - Signals for reactivity
  - SSR (Server-Side Rendering) for SEO
  - Lazy loading routes
  
UI/UX:
  - TailwindCSS (utility-first)
  - Angular Material (components básicos)
  - Custom animations (GSAP o Angular Animations)
  
State Management:
  - NgRx Signals (lightweight)
  - LocalStorage para user tracking
  
Build & Deploy:
  - Angular CLI
  - Vite (experimental, considerar)
  - Output: static files → S3
  
Performance:
  - Image optimization (WebP, lazy loading)
  - Bundle size < 500KB (gzipped)
  - Lighthouse score > 90
```

#### 7.2.2 Backend
```yaml
Framework: Quarkus 3.x (Java 21)
  - Quarkus Native (GraalVM)
  - Reactive Stack (Mutiny)
  - RESTEasy Reactive
  - Quarkus Lambda extension
  
Key Libraries:
  - Hibernate Reactive (if needed for complex queries)
  - SmallRye JWT (si agregamos auth)
  - Quarkus Cache (Caffeine)
  - Quarkus OpenTelemetry
  
Build:
  - Native compilation (GraalVM 21)
  - Docker multistage (Alpine base)
  - Build time: ~5min (GitHub Actions)
  
Performance Targets:
  - Cold start: < 500ms
  - Warm requests: < 100ms
  - Memory: < 128MB per instance
```

#### 7.2.3 Infrastructure (AWS)
```yaml
Compute:
  - AWS Lambda (Quarkus Native)
  - Provisioned Concurrency: 5 (warm instances)
  - Max Concurrency: 1000
  
Storage:
  - S3 Standard (frontend assets)
  - DynamoDB On-Demand
  - (Optional) DAX cache for hot reads
  
Networking:
  - CloudFront (CDN)
  - API Gateway HTTP API (cheaper than REST)
  - VPC: No (reduce costos, Lambda público)
  
Security:
  - IAM Roles (least privilege)
  - Secrets Manager (API keys)
  - CloudFlare WAF (primera capa)
  
Monitoring:
  - CloudWatch Logs (7 days retention)
  - CloudWatch Metrics
  - X-Ray sampling (10%)
  - (No Datadog/NewRelic por costos)
```

### 7.3 Data Flow Diagrams

#### 7.3.1 Vote Submission Flow
```
┌──────────┐
│  User    │
│ Browser  │
└────┬─────┘
     │ 1. Select candidate + Confirm
     ↓
┌─────────────────┐
│  Angular App    │
│  (Client-side)  │
└────┬────────────┘
     │ 2. Generate user fingerprint
     │    - Cookie UUID
     │    - Canvas fingerprint
     │    - IP (from API)
     ↓
     │ 3. POST /api/vote
     │    Body: { 
     │      candidateId, 
     │      userId, 
     │      fingerprint,
     │      timestamp 
     │    }
     ↓
┌─────────────────┐
│  CloudFlare     │ 4. DDoS check
│  (Rate Limit)   │    Block if suspicious
└────┬────────────┘
     │ 5. Forward to AWS
     ↓
┌─────────────────┐
│  API Gateway    │ 6. Validate API key
└────┬────────────┘    Check rate limit (10/hour)
     │ 7. Invoke Lambda
     ↓
┌──────────────────────────────┐
│  Lambda: VoteHandler         │
│                              │
│  Steps:                      │
│  a. Validate request schema  │
│  b. Check rate limit (Redis?)│
│  c. Query DynamoDB:          │
│     - Get existing vote      │
│  d. If exists: UPDATE        │
│     If not: INSERT           │
│  e. Increment counters       │
│  f. Return candidate score   │
└────┬─────────────────────────┘
     │ 8. Write to DynamoDB
     ↓
┌─────────────────┐
│   DynamoDB      │
│                 │
│  PK: userId     │
│  SK: timestamp  │
│  Attrs:         │
│   - candidateId │
│   - fingerprint │
│   - ipHash      │
└────┬────────────┘
     │ 9. Response: 200 OK
     │    { 
     │      score: 85, 
     │      category: "Muy bueno",
     │      criteria: [...] 
     │    }
     ↓
┌─────────────────┐
│  Angular App    │ 10. Show result screen
│  (Result View)  │     Confetti animation 🎉
└─────────────────┘
```

#### 7.3.2 Real-Time Statistics Flow (SSE)
```
┌──────────┐
│  User    │ 1. Open Dashboard
│ Browser  │
└────┬─────┘
     │ 2. GET /api/stream/statistics
     ↓
┌─────────────────┐
│  API Gateway    │ 3. WebSocket upgrade (SSE)
└────┬────────────┘
     │ 4. Invoke Lambda (long-lived)
     ↓
┌──────────────────────────────┐
│  Lambda: StatisticsStreamer  │
│                              │
│  Loop (every 5 seconds):     │
│  - Query DynamoDB aggregates │
│  - Calculate Top 10          │
│  - Format SSE message        │
│  - Send to client            │
│  - Sleep 5s                  │
│  - Repeat until disconnect   │
└────┬─────────────────────────┘
     │ 5. Periodic DynamoDB queries
     ↓
┌─────────────────┐
│   DynamoDB      │ GSI: candidateId-timestamp
│   (Aggregates)  │ Pre-computed counts
└────┬────────────┘
     │ 6. SSE event stream
     ↓
┌─────────────────┐
│  Angular App    │ 7. Update charts
│  (Dashboard)    │    (Chart.js / ngx-charts)
└─────────────────┘
```

### 7.4 Security Architecture

#### 7.4.1 Defense Layers
```
Layer 1: CloudFlare (Public Edge)
  ✓ DDoS protection (unlimited free)
  ✓ Rate limiting: 100 req/min per IP
  ✓ WAF rules: block known attack patterns
  ✓ Bot detection (heuristics)
  ✓ SSL/TLS 1.3

Layer 2: API Gateway (AWS Edge)
  ✓ API Key validation
  ✓ Request throttling: 10K req/sec (burst)
  ✓ IP whitelist (admin endpoints)
  ✓ CORS policy (only own domain)

Layer 3: Lambda (Application)
  ✓ Input validation (JSON schema)
  ✓ SQL injection prevention (parameterized queries)
  ✓ XSS sanitization (output encoding)
  ✓ CSRF tokens (for mutation operations)
  ✓ Rate limiting per user (10 votes/hour)

Layer 4: DynamoDB (Data)
  ✓ IAM roles (Lambda can only write to Votes table)
  ✓ Encryption at rest (AWS managed keys)
  ✓ Encryption in transit (TLS)
  ✓ Point-in-time recovery (backup)
  ✓ TTL for PII data (6 months)
```

#### 7.4.2 User Tracking Anti-Fraud
```javascript
// Client-side fingerprinting (free, open source)
function generateFingerprint() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = "top";
  ctx.font = "14px 'Arial'";
  ctx.fillText("fingerprint", 2, 2);
  const canvasHash = canvas.toDataURL().slice(-50);
  
  const fingerprint = {
    canvas: canvasHash,
    webgl: getWebGLFingerprint(),
    fonts: detectFonts(),
    plugins: navigator.plugins.length,
    screen: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    platform: navigator.platform,
    cookieEnabled: navigator.cookieEnabled,
    doNotTrack: navigator.doNotTrack
  };
  
  return hashObject(fingerprint); // SHA-256
}

// Server-side validation
function isUniqueUser(fingerprint, ipHash, cookie) {
  // Combinación de 3 factores
  const userId = hash(`${fingerprint}-${ipHash}-${cookie}`);
  
  // Query DynamoDB: check if voted in last hour
  const recentVote = queryVotesByUserId(userId, last1Hour);
  
  if (recentVote && recentVote.count >= 10) {
    throw new RateLimitError("Max 10 votes per hour");
  }
  
  return userId;
}
```

### 7.5 Scalability Strategy

#### 7.5.1 Auto-Scaling Configuration
```yaml
Lambda:
  Provisioned Concurrency: 5 (always warm)
  Reserved Concurrency: 1000 (hard limit)
  Memory: 512MB (balance cost/performance)
  Timeout: 30s
  
  Auto-scaling triggers:
    - Concurrent executions > 80% → scale out
    - Cold start rate > 10% → increase provisioned
    - Error rate > 5% → alert + investigate
    
DynamoDB:
  Billing Mode: On-Demand (elastic)
  Auto-scaling: Built-in (no config needed)
  
  Performance targets:
    - Read: 100K RCU (burst)
    - Write: 50K WCU (burst)
    - Latency: p99 < 10ms
    
  Optimization:
    - GSI for common queries (candidateId, timestamp)
    - DAX cache if read-heavy (adds $0.15/hour)
    
CloudFront:
  Cache TTL:
    - Static assets: 1 year (immutable)
    - API responses: 0s (no cache, dynamic)
    - Candidate data: 5 minutes (semi-static)
```

#### 7.5.2 Load Testing Plan
```bash
# Pre-launch load test (K6 o Locust)
Scenario 1: Normal Load
  - 10K concurrent users
  - 100K requests/hour
  - Mix: 70% reads, 30% writes
  - Duration: 1 hour
  - Target: latency p95 < 500ms, error rate < 1%

Scenario 2: Spike (viral traffic)
  - 0 → 50K users in 5 minutes
  - 500K requests/hour peak
  - Duration: 30 minutes
  - Target: no errors, latency < 2s

Scenario 3: Sustained High Load (election day)
  - 100K concurrent users
  - 1M requests/hour
  - Duration: 6 hours
  - Target: uptime 99.9%, latency < 1s
```

---

## 8. Data Model

### 8.1 DynamoDB Tables

#### 8.1.1 Table: `Candidates`
```json
{
  "TableName": "Candidates",
  "BillingMode": "PAY_PER_REQUEST",
  "KeySchema": [
    { "AttributeName": "candidateId", "KeyType": "HASH" }
  ],
  "AttributeDefinitions": [
    { "AttributeName": "candidateId", "AttributeType": "S" }
  ],
  
  "Item": {
    "candidateId": "PRES-001",
    "type": "PRESIDENTE",
    "fullName": "Juan Pérez López",
    "party": {
      "name": "Partido Nacional",
      "logo": "https://cdn.simulador.pe/logos/partido-nacional.png",
      "color": "#FF5733"
    },
    "photo": "https://cdn.simulador.pe/candidates/juan-perez.jpg",
    "bio": "Breve biografía de 200 caracteres...",
    "formula": {
      "presidente": "PRES-001",
      "vicePresidente1": "VICE-001",
      "vicePresidente2": "VICE-002"
    },
    "evaluation": {
      "totalScore": 85,
      "category": "MUY_BUENO",
      "criteria": [
        {
          "id": 1,
          "question": "¿Presenta propuestas económicas claras y viables?",
          "value": true,
          "sources": [
            {
              "title": "Plan de Gobierno 2026",
              "url": "https://jne.gob.pe/...",
              "date": "2025-12-01"
            }
          ],
          "lastUpdated": "2025-12-15T10:00:00Z"
        },
        // ... 14 more criteria
      ]
    },
    "metadata": {
      "createdAt": "2025-11-01T00:00:00Z",
      "updatedAt": "2025-12-15T10:00:00Z",
      "source": "JNE",
      "verified": true
    }
  }
}
```

#### 8.1.2 Table: `Votes`
```json
{
  "TableName": "Votes",
  "BillingMode": "PAY_PER_REQUEST",
  "KeySchema": [
    { "AttributeName": "userId", "KeyType": "HASH" },
    { "AttributeName": "timestamp", "KeyType": "RANGE" }
  ],
  "GlobalSecondaryIndexes": [
    {
      "IndexName": "candidateId-timestamp-index",
      "KeySchema": [
        { "AttributeName": "candidateId", "KeyType": "HASH" },
        { "AttributeName": "timestamp", "KeyType": "RANGE" }
      ]
    }
  ],
  "TimeToLiveSpecification": {
    "Enabled": true,
    "AttributeName": "expiresAt"
  },
  
  "Item": {
    "userId": "fp-8a7b9c1d2e3f4g5h",
    "timestamp": "2026-03-15T14:30:45Z",
    "candidateId": "PRES-001",
    "candidateScore": 85,
    "trackingData": {
      "fingerprint": "8a7b9c1d2e3f4g5h",
      "ipHash": "hash-of-190.117.x.x",
      "cookieId": "uuid-1234-5678-90ab-cdef",
      "userAgent": "Mozilla/5.0...",
      "screenResolution": "1920x1080",
      "timezone": "America/Lima"
    },
    "metadata": {
      "previousVote": "PRES-005",
      "voteChanges": 3,
      "referrer": "https://facebook.com",
      "sessionDuration": 120
    },
    "expiresAt": 1698768000
  }
}
```

#### 8.1.3 Table: `Reports`
```json
{
  "TableName": "Reports",
  "BillingMode": "PAY_PER_REQUEST",
  "KeySchema": [
    { "AttributeName": "reportId", "KeyType": "HASH" }
  ],
  "GlobalSecondaryIndexes": [
    {
      "IndexName": "candidateId-status-index",
      "KeySchema": [
        { "AttributeName": "candidateId", "KeyType": "HASH" },
        { "AttributeName": "status", "KeyType": "RANGE" }
      ]
    }
  ],
  
  "Item": {
    "reportId": "rep-uuid-1234",
    "candidateId": "PRES-001",
    "criteriaId": 4,
    "reportType": "INCORRECT_INFO",
    "description": "El candidato sí tiene investigaciones pendientes en fiscalía",
    "evidence": [
      {
        "type": "URL",
        "value": "https://larepublica.pe/...",
        "title": "Fiscal abre investigación contra candidato"
      }
    ],
    "reportedBy": {
      "userId": "fp-anonymous",
      "timestamp": "2026-02-10T18:20:00Z",
      "contact": "usuario@example.com"
    },
    "status": "PENDING",
    "adminNotes": null,
    "resolvedAt": null,
    "createdAt": "2026-02-10T18:20:00Z"
  }
}
```

### 8.2 Aggregates & Caching

#### 8.2.1 Pre-computed Statistics (DynamoDB)
```json
{
  "TableName": "Statistics",
  "Item": {
    "statId": "daily-2026-03-15",
    "totalVotes": 1250000,
    "uniqueUsers": 780000,
    "topCandidates": [
      { "candidateId": "PRES-003", "votes": 180000, "percentage": 14.4 },
      { "candidateId": "PRES-007", "votes": 165000, "percentage": 13.2 },
      // ... top 10
    ],
    "bestEvaluated": [
      { "candidateId": "PRES-015", "score": 92, "votes": 45000 },
      // ... top 10
    ],
    "lastUpdated": "2026-03-15T14:35:00Z"
  }
}
```

#### 8.2.2 Lambda In-Memory Cache (Caffeine)
```java
@ApplicationScoped
public class CandidateService {
    
    @Inject
    DynamoDbClient dynamoDB;
    
    // Cache candidates for 5 minutes (rarely change)
    @CacheResult(cacheName = "candidates")
    public List<Candidate> getAllCandidates() {
        return dynamoDB.scan(ScanRequest.builder()
            .tableName("Candidates")
            .build())
            .items();
    }
    
    // Cache statistics for 10 seconds (frequently change)
    @CacheResult(cacheName = "statistics", lockTimeout = 10000)
    public Statistics getLatestStatistics() {
        // Compute from Votes table
        return computeStatistics();
    }
}
```

### 8.3 Data Migration & Seeding

#### 8.3.1 Initial Data Load (Manual CSV → DynamoDB)
```bash
# candidates.csv (prepared manually)
candidateId,type,fullName,party,photo,bio,criterion1,criterion2,...,criterion15
PRES-001,PRESIDENTE,Juan Pérez,Partido Nacional,url,bio,true,true,...,false
VICE-001,VICEPRESIDENTE_1,María García,Partido Nacional,url,bio,,,,,
...

# Import script (AWS CLI + jq)
aws dynamodb batch-write-item \
  --request-items file://candidates.json
```

#### 8.3.2 Backup Strategy
```yaml
DynamoDB Backups:
  Point-in-Time Recovery: Enabled
  On-Demand Backups: 
    - Pre-launch
    - Weekly during campaign
    - Post-elections
  
  Retention: 30 days
  
S3 Export (cold storage):
  Frequency: Monthly
  Format: JSON
  Lifecycle: Glacier after 90 days
```

---

## 9. Security & Compliance

### 9.1 Threat Model

#### 9.1.1 Identified Threats
| Threat | Likelihood | Impact | Mitigation |
|--------|-----------|--------|------------|
| **DDoS Attack** | High | High | CloudFlare + AWS Shield + Rate Limiting |
| **Vote Manipulation** | Medium | High | Fingerprinting + Rate Limiting + Analysis |
| **Data Breach** | Low | Medium | Encryption + IAM + No PII storage |
| **Fake News Injection** | High | High | Manual review + Reporting system |
| **SQL Injection** | Low | Low | NoSQL (DynamoDB) + Input validation |
| **XSS** | Medium | Medium | Output sanitization + CSP headers |
| **Political Hacking** | High | Critical | Multi-layer defense + Monitoring |

### 9.2 Security Controls

#### 9.2.1 Application Security (OWASP Top 10)
```typescript
// Angular: Content Security Policy
// index.html <meta> tag
Content-Security-Policy: 
  default-src 'self'; 
  script-src 'self' 'unsafe-inline' https://googleads.g.doubleclick.net;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: https:;
  font-src 'self' https://fonts.gstatic.com;
  connect-src 'self' https://api.simulador.pe;
  frame-ancestors 'none';
```

```java
// Quarkus: Input Validation
@POST
@Path("/vote")
@Consumes(MediaType.APPLICATION_JSON)
public Response submitVote(@Valid VoteRequest request) {
    // @Valid triggers Bean Validation
    
    // Additional sanitization
    String sanitizedCandidateId = sanitize(request.candidateId);
    
    // Rate limiting check
    if (rateLimiter.isExceeded(request.userId)) {
        return Response.status(429)
            .entity("Rate limit exceeded")
            .build();
    }
    
    // Process vote...
}

@Data
public class VoteRequest {
    @NotNull
    @Pattern(regexp = "^PRES-\\d{3}$")
    private String candidateId;
    
    @NotNull
    @Size(min = 16, max = 64)
    private String userId;
    
    @NotNull
    @Size(min = 32, max = 128)
    private String fingerprint;
}
```

#### 9.2.2 Infrastructure Security
```yaml
IAM Policies (Least Privilege):
  LambdaExecutionRole:
    - dynamodb:PutItem (Votes table only)
    - dynamodb:Query (Votes, Candidates tables)
    - dynamodb:GetItem (Candidates table)
    - logs:CreateLogGroup
    - logs:PutLogEvents
    - xray:PutTraceSegments
  
  S3FrontendBucket:
    - Public read (static assets only)
    - No write from internet
    - Only CloudFront can access

  DynamoDB Encryption:
    - At rest: AWS managed CMK
    - In transit: TLS 1.2+
    - Backup encryption: Enabled

Secrets Management:
  - API keys → AWS Secrets Manager
  - Database credentials → N/A (IAM roles)
  - Google AdSense → Secrets Manager
  - Rotation: 90 days
```

#### 9.2.3 DDoS Protection
```yaml
CloudFlare (Layer 7):
  - Under Attack Mode: Manual activation if needed
  - Rate Limiting Rules:
      * /api/vote: 10 req/hour per user
      * /api/*: 100 req/min per IP
      * Static assets: unlimited (cached)
  - Challenge Pages: CAPTCHA for suspicious IPs
  - Bot Fight Mode: Enabled (free tier)

AWS Shield Standard (Layer 3/4):
  - Automatic protection (no config)
  - Protection against:
      * SYN/ACK floods
      * UDP reflection attacks
      * HTTP floods
  - No cost

API Gateway Throttling:
  - Burst: 10,000 requests
  - Steady-state: 5,000 req/sec
  - Per-user quota: 10,000 req/day
```

### 9.3 Privacy & Data Protection

#### 9.3.1 Data Minimization
```
Collected Data:
  ✅ Candidate voted (necessary for feature)
  ✅ Timestamp (necessary for stats)
  ✅ Fingerprint hash (fraud prevention)
  ✅ IP hash (NOT full IP) (fraud prevention)
  ✅ User agent (technical debugging)
  
NOT Collected:
  ❌ Name, email (anonymous voting)
  ❌ Government ID
  ❌ Full IP address (only hashed)
  ❌ Precise geolocation (only country)
  ❌ Browsing history
  ❌ Cross-site tracking
```

#### 9.3.2 Data Retention & Deletion
```yaml
Retention Policy:
  Votes Table:
    - TTL: 6 months post-elections
    - Auto-delete via DynamoDB TTL
    - Aggregated stats retained (anonymized)
  
  Reports Table:
    - Retention: 1 year
    - PII redacted after resolution
  
  Logs:
    - CloudWatch: 7 days
    - S3 Archive: 30 days (if needed)
    - No PII in logs (masked)

User Rights (if requested):
  - Right to access: Provide vote history by userId
  - Right to deletion: Delete user's votes from DB
  - Right to rectification: Update reported errors
  - Process: Email to admin (manual handling)
```

#### 9.3.3 Legal Disclaimers
```markdown
Privacy Policy (summary):
  - We collect anonymous voting data for statistics
  - No personal information is stored
  - Cookies used for fraud prevention only
  - Data deleted 6 months after elections
  - Third-party: Google AdSense (has own privacy policy)

Terms of Service (summary):
  - This is an educational simulation, not official
  - Not affiliated with JNE or any political party
  - Evaluations based on public information (sources cited)
  - Users must not manipulate votes via bots
  - Users can report incorrect information
  - Platform owner reserves right to moderate content

Disclaimer:
  "Este simulador NO es oficial del JNE. Las evaluaciones 
   son informativas y basadas en fuentes públicas verificables. 
   El usuario final es responsable de su decisión electoral."
```

---

## 10. Monetization Strategy

### 10.1 Revenue Model

#### 10.1.1 Google AdSense Configuration
```yaml
Ad Placements:
  1. Header (Desktop):
      - Format: 728x90 Leaderboard
      - Position: Below navigation
      - Load: Eager
      
  2. Sidebar (Desktop):
      - Format: 300x250 Medium Rectangle
      - Position: Right sidebar (sticky)
      - Load: Lazy
      
  3. In-content (Mobile & Desktop):
      - Format: Responsive
      - Position: Between result details
      - Load: Lazy
      
  4. Footer (Mobile):
      - Format: 320x50 Mobile Banner
      - Position: Bottom sticky
      - Load: Lazy

Content Restrictions:
  - Block political ads (Category: Politics)
  - Block misleading ads
  - Block adult content
  - Allow: Technology, Education, E-commerce
  
Optimization:
  - Auto ads: Disabled (manual control)
  - Ad balance: 100% (maximize revenue initially)
  - A/B testing: Test ad positions after 1 week
```

#### 10.1.2 Revenue Projections
```
Assumptions:
  - 500K unique users (conservative)
  - 2M page views total
  - Ad RPM: $2 (Peru CPM is low)
  - AdBlocker rate: 30%
  
Calculation:
  Impressions = 2M * 0.7 (no blocker) = 1.4M
  Revenue = (1.4M / 1000) * $2 = $2,800
  
Best Case (viral):
  - 2M unique users
  - 10M page views
  - RPM: $3
  Revenue = (10M * 0.7 / 1000) * $3 = $21,000
  
Costs (projected):
  - AWS (100K concurrentes): $200-500
  - Domain + CloudFlare: $15
  - Total: ~$500
  
Net Profit (conservative): $2,300
Net Profit (best case): $20,500
```

### 10.2 Cost Optimization

#### 10.2.1 AWS Free Tier Maximization
```yaml
Compute (Lambda):
  Free Tier: 1M requests/month + 400K GB-sec
  Expected Usage: 5-10M requests (over free tier)
  Cost: $0.20 per 1M requests = $1-2
  
Storage (S3):
  Free Tier: 5GB storage + 20K GET requests
  Expected: 1GB frontend + 100K GET (cached by CDN)
  Cost: $0
  
Database (DynamoDB):
  Free Tier: 25GB storage + 25 RCU + 25 WCU
  Expected: 5GB storage + high RCU/WCU (on-demand)
  Cost: $0.25 per 1M read requests = $10-50
  
CDN (CloudFront):
  Free Tier: 1TB transfer + 10M requests (12 months)
  Expected: 500GB transfer (images, JS)
  Cost: $0.085/GB after 1TB = $0 (under limit)
  
Total Estimated Cost (month 1): $20-100
Total Estimated Cost (viral month): $200-500
```

#### 10.2.2 Cost Monitoring & Alerts
```yaml
CloudWatch Billing Alarms:
  - Alert if > $50/day
  - Alert if > $200/month
  - Daily cost report via email
  
Budget Actions:
  - If cost > $500: Reduce Lambda concurrency
  - If cost > $1000: Enable aggressive caching
  - If cost > $2000: Throttle API requests
  
Optimization Strategies:
  - Increase CloudFront cache TTL
  - Implement API response caching
  - Use Lambda@Edge for static rendering
  - Consider migrating to Fargate if consistently high load
```

---

## 11. Success Metrics (KPIs)

### 11.1 Product Metrics

#### 11.1.1 Adoption Metrics
| Metric | Target (Week 1) | Target (Month 1) | Target (Pre-Election) |
|--------|----------------|------------------|----------------------|
| **Unique Users** | 10K | 100K | 500K |
| **Total Votes** | 30K | 500K | 2M |
| **Avg Session Duration** | 2 min | 3 min | 4 min |
| **Return User Rate** | 20% | 30% | 40% |
| **Share Rate** | 5% | 10% | 15% |

#### 11.1.2 Engagement Metrics
```yaml
Primary Metrics:
  - Votes per User: Target 2.5 (indicates comparison behavior)
  - Dashboard Views: 40% of voters (indicates interest in trends)
  - Report Submissions: 1% of users (quality control participation)
  - Social Shares: 10% of voters (virality indicator)

Secondary Metrics:
  - Candidate Detail Page Views: 30% (deep engagement)
  - Methodology Page Views: 5% (trust-building)
  - Bounce Rate: < 40% (quality traffic)
  - Page Load Time: < 2s (performance)
```

#### 11.1.3 Business Metrics
```yaml
Revenue:
  - Ad Impressions: 5 per user session
  - Ad CTR: 0.5% (industry average)
  - Revenue per User: $0.005
  - Total Revenue: $2,500 (500K users)

Costs:
  - AWS: $300
  - Domain: $15
  - Total: $315

ROI: ($2,500 - $315) / $315 = 693% 🎉
```

### 11.2 Technical Metrics

#### 11.2.1 Performance (SLIs)
```yaml
Availability: 99.9%
  - Downtime allowed: 43 minutes/month
  - Measurement: CloudWatch Synthetics (ping every 1 min)

Latency:
  - p50: < 200ms
  - p95: < 500ms
  - p99: < 1000ms
  - Measurement: X-Ray traces

Error Rate: < 1%
  - 4xx errors: < 5% (client errors, acceptable)
  - 5xx errors: < 0.1% (server errors, critical)
  - Measurement: API Gateway logs

Throughput: 5K req/sec sustained, 10K burst
  - Measurement: CloudWatch metrics
```

#### 11.2.2 Quality Metrics
```yaml
Code Quality:
  - Test Coverage: > 70%
  - Linter Warnings: 0
  - Security Vulnerabilities: 0 (Snyk scan)

Frontend (Lighthouse):
  - Performance: > 90
  - Accessibility: > 95
  - Best Practices: > 90
  - SEO: > 95

Backend (SonarQube):
  - Maintainability: A
  - Reliability: A
  - Security: A
```

### 11.3 Data Quality Metrics

```yaml
Candidate Data Accuracy:
  - Source Verification: 100% (all criteria have sources)
  - Update Frequency: Weekly during campaign
  - Report Resolution Time: < 48 hours
  - User Report Rate: < 2% (low = high quality)

Vote Data Integrity:
  - Duplicate Vote Rate: < 1% (fingerprinting effectiveness)
  - Bot Detection Rate: < 5% (security effectiveness)
  - Data Loss: 0% (DynamoDB reliability)
```

---

## 12. Implementation Plan

### 12.1 Sprint Breakdown (4 Weeks)

#### **Week 1: Foundation (Sprint 1)**
**Goal**: Core voting simulation MVP

**Backend (Quarkus)**
- [ ] Day 1-2: Project setup
  - Initialize Quarkus Native project
  - Configure GraalVM build
  - Setup DynamoDB local for development
  - Configure OpenTelemetry
  
- [ ] Day 3-4: Core API endpoints
  - `GET /api/candidates` (list all with evaluation)
  - `POST /api/vote` (submit vote + validation)
  - `GET /api/candidates/{id}` (single candidate detail)
  - Input validation & error handling
  
- [ ] Day 5: Security & Rate Limiting
  - Implement fingerprinting validation
  - Rate limiter (10 votes/hour)
  - CORS configuration
  
- [ ] Day 6-7: Testing & Deployment
  - Unit tests (80% coverage)
  - Integration tests (DynamoDB)
  - Lambda deployment (CDK script)
  - API Gateway configuration

**Frontend (Angular)**
- [ ] Day 1-2: Project setup
  - Angular 19 with SSR
  - TailwindCSS configuration
  - Routing structure
  - HTTP client setup
  
- [ ] Day 3-5: Voting UI
  - Candidate list component (cédula design)
  - Candidate card (photo, name, party)
  - Vote selection interaction
  - Confirmation modal
  - Fingerprinting service (client-side)
  
- [ ] Day 6-7: Result Screen
  - Score display (gauge chart)
  - Criteria breakdown (accordion)
  - Source links
  - Share buttons (RRSS)
  - "Vote again" flow

**Data**
- [ ] Day 1-7: Manual data entry
  - Research 22 presidential candidates
  - Evaluate 15 criteria per candidate (330 evaluations)
  - Collect photos, logos, bios
  - Verify sources (links to news, JNE)
  - Create candidates.json
  - Import to DynamoDB

**Deliverable**: Working simulation (localhost)

---

#### **Week 2: Integration & Polish (Sprint 2)**
**Goal**: End-to-end flow + deployment to AWS

**Backend**
- [ ] Day 8-9: Statistics endpoint
  - `GET /api/statistics` (aggregated data)
  - Compute top 10 most voted
  - Compute top 10 best evaluated
  - Implement caching (Caffeine)
  
- [ ] Day 10: Reports system
  - `POST /api/report` (user report incorrect info)
  - Store in DynamoDB Reports table
  - Admin review interface (basic)
  
- [ ] Day 11: Performance optimization
  - Lambda cold start optimization
  - DynamoDB query optimization (GSIs)
  - Response compression
  
- [ ] Day 12-14: AWS Infrastructure
  - CloudFormation/CDK templates
  - S3 bucket for frontend
  - CloudFront distribution
  - API Gateway + Lambda integration
  - DynamoDB tables creation
  - IAM roles configuration
  - Domain configuration (if purchased)

**Frontend**
- [ ] Day 8-9: Dashboard page
  - Top 10 most voted (chart)
  - Top 10 best evaluated (chart)
  - Total votes counter
  - Polling every 10 seconds
  
- [ ] Day 10-11: Polish & UX
  - Loading states (skeletons)
  - Error handling (user-friendly messages)
  - Animations (page transitions)
  - Mobile responsive (test on devices)
  - Accessibility (ARIA labels, keyboard nav)
  
- [ ] Day 12-14: SEO & Performance
  - Meta tags (OG, Twitter Card)
  - Sitemap.xml
  - Robots.txt
  - Image optimization (WebP)
  - Lazy loading
  - Bundle size optimization
  - Lighthouse audit (target 90+)

**DevOps**
- [ ] Day 12-14: CI/CD Pipeline
  - GitHub Actions workflow
  - Backend: Build native image → Deploy to Lambda
  - Frontend: Build Angular SSR → Deploy to S3 → Invalidate CloudFront
  - Automated testing in pipeline
  - Environment variables management

**Deliverable**: Deployed to AWS (staging environment)

---

#### **Week 3: Monetization & Real-Time (Sprint 3)**
**Goal**: AdSense + real-time dashboard

**Backend**
- [ ] Day 15-16: Server-Sent Events (SSE)
  - `GET /api/stream/statistics` (SSE endpoint)
  - Real-time vote count updates
  - Long-lived Lambda configuration
  - Connection management (max 5 min)
  
- [ ] Day 17: Analytics events
  - Track user actions (vote, share, report)
  - Store in DynamoDB (Events table)
  - Aggregate for business insights

**Frontend**
- [ ] Day 15-16: Real-time Dashboard
  - Replace polling with SSE
  - Live vote counter (smooth transitions)
  - "New vote" notifications
  - Connection status indicator
  
- [ ] Day 17-18: Google AdSense Integration
  - Create AdSense account
  - Get approved (may take 1-2 weeks, do early!)
  - Implement ad placements (4 locations)
  - Test ad loading (sandbox mode)
  - AdBlocker detection
  
- [ ] Day 19: Advanced Visualizations
  - "Boca de Urna" pie chart (party colors)
  - Popularity vs Quality scatter plot
  - Historical trends (last 24h, 7d)
  - Filters (party, score range)

**Data**
- [ ] Day 15-21: Content updates
  - Weekly review of candidates
  - Update evaluations if new info emerges
  - Respond to user reports
  - Add more sources for verification

**Deliverable**: Monetized app with real-time features

---

#### **Week 4: Security, Testing & Launch (Sprint 4)**
**Goal**: Production-ready, security hardened

**Security**
- [ ] Day 22-23: CloudFlare Integration
  - Add domain to CloudFlare
  - Configure DNS (CNAME to CloudFront)
  - Enable DDoS protection
  - WAF rules (block known attack patterns)
  - Rate limiting (100 req/min per IP)
  
- [ ] Day 24: Security Hardening
  - Penetration testing (OWASP ZAP)
  - Fix vulnerabilities
  - Enable AWS Shield
  - Configure CloudWatch alarms
  - Security headers (CSP, HSTS)

**Testing**
- [ ] Day 22-24: Load Testing
  - K6 scripts (3 scenarios)
  - Run tests with 10K, 50K, 100K virtual users
  - Identify bottlenecks
  - Optimize (caching, concurrency)
  - Re-test until passing targets
  
- [ ] Day 25: User Acceptance Testing (UAT)
  - Internal testing (5-10 people)
  - Test on multiple devices/browsers
  - Collect feedback
  - Fix critical bugs
  
- [ ] Day 26: Beta Launch
  - Soft launch to 100 users (friends, social media)
  - Monitor errors in real-time
  - Gather qualitative feedback
  - Quick iterations

**Marketing**
- [ ] Day 25-28: Pre-Launch Marketing
  - Create social media accounts (Twitter, Facebook, Instagram)
  - Design promotional graphics
  - Write launch announcement
  - Reach out to journalists/influencers
  - Prepare press release
  
**Launch**
- [ ] Day 28: Public Launch 🚀
  - Publish on social media
  - Submit to Peruvian tech communities
  - Post on Reddit r/PERU
  - Monitor traffic in real-time
  - Be ready for hotfixes

**Post-Launch**
- [ ] Day 29-30: Monitoring & Iteration
  - Watch dashboards (CloudWatch, Analytics)
  - Respond to user feedback
  - Fix bugs reported
  - Analyze usage patterns
  - Plan v1.1 features

**Deliverable**: Public production app

---

### 12.2 Team & Responsibilities

**Solo Developer (You)** 🧑‍💻
- Backend development (Quarkus)
- Frontend development (Angular)
- DevOps (AWS, CI/CD)
- Data entry (candidate evaluations)
- Testing
- Security
- Marketing (basic)

**Optional Support**
- **Data Entry Volunteers** (if available)
  - Research candidates
  - Evaluate criteria
  - Find sources
  - Verify information
  
- **Beta Testers** (friends/family)
  - UAT testing
  - Feedback collection
  - Bug reporting

**Tools for Solo Efficiency**
- **GitHub Projects**: Task management
- **GitHub Copilot**: Code assistance
- **Claude/ChatGPT**: Problem solving
- **AWS Free Tier**: Cost savings
- **Pre-built Components**: Angular Material, TailwindUI

---

### 12.3 Risk Management

#### Critical Risks

**Risk 1: AdSense Approval Delay**
- **Impact**: No revenue initially
- **Mitigation**: 
  - Apply for AdSense in Week 1 (not Week 3)
  - Have backup ads (direct sponsors, affiliate links)
  - Launch without ads if needed (add later)

**Risk 2: AWS Costs Exceed Budget**
- **Impact**: Out of pocket expenses
- **Mitigation**:
  - Set billing alarms ($50, $200, $500)
  - Implement aggressive caching
  - Rate limit aggressively if viral
  - Have kill switch to throttle traffic

**Risk 3: DDoS Attack from Political Opponents**
- **Impact**: Site unavailable, reputation damage
- **Mitigation**:
  - CloudFlare free DDoS protection
  - AWS Shield Standard
  - Rate limiting at multiple layers
  - Communication plan (social media updates)

**Risk 4: Data Accuracy Challenged**
- **Impact**: Loss of credibility
- **Mitigation**:
  - Cite all sources (transparent)
  - User reporting system
  - Weekly reviews
  - Disclaimer (not official JNE)

**Risk 5: Timeline Slippage**
- **Impact**: Launch after elections (useless)
- **Mitigation**:
  - MVP-first approach (cut features if needed)
  - Daily progress tracking
  - Ask for help if stuck (forums, communities)
  - Have contingency (launch with 15 candidates if 22 not ready)

---

## 13. Budget & Cost Estimation

### 13.1 Development Phase (Month 1)

```yaml
Costs:
  Domain Registration: $15/year (namecheap.com)
  AWS Free Tier: $0 (first 12 months)
  CloudFlare: $0 (free plan)
  Development Tools: $0 (all open source)
  Your Time: $0 (sweat equity)
  
Total: $15
```

### 13.2 Operations (Months 2-6, Pre-Election)

```yaml
Low Traffic (10K users/month):
  AWS Lambda: $0 (under free tier)
  DynamoDB: $5
  CloudFront: $0 (under free tier)
  S3: $0
  CloudWatch: $0
  Total: $5/month

Medium Traffic (100K users/month):
  AWS Lambda: $10
  DynamoDB: $50
  CloudFront: $20
  S3: $1
  CloudWatch: $5
  Total: $86/month

High Traffic (500K users/month):
  AWS Lambda: $50
  DynamoDB: $200
  CloudFront: $100
  S3: $5
  CloudWatch: $10
  Total: $365/month

Viral Peak (2M users, election month):
  AWS Lambda: $200
  DynamoDB: $800
  CloudFront: $400
  S3: $20
  CloudWatch: $20
  Total: $1,440/month
```

### 13.3 Revenue Projections (Conservative)

```yaml
Scenario 1: Slow Start (10K users)
  Revenue: $50
  Costs: $5
  Net: +$45

Scenario 2: Steady Growth (100K users)
  Revenue: $500
  Costs: $86
  Net: +$414

Scenario 3: Success (500K users)
  Revenue: $2,500
  Costs: $365
  Net: +$2,135

Scenario 4: Viral (2M users)
  Revenue: $10,000
  Costs: $1,440
  Net: +$8,560
```

### 13.4 Break-Even Analysis

```
Break-even point: ~17K unique users
  (When revenue from ads > AWS costs)

If revenue < costs:
  - Reduce Lambda concurrency (slower, cheaper)
  - Increase cache TTL (fewer DB reads)
  - Throttle API requests (prevent abuse)
  - Accept donations (PayPal button)
```

---

## 14. Risks & Mitigation

### 14.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| **Lambda cold starts > 1s** | Medium | Medium | Use provisioned concurrency (5 instances) |
| **DynamoDB throttling** | Low | High | On-demand billing + DAX cache |
| **CloudFront cache misses** | Medium | Low | Increase TTL + preload popular routes |
| **SSE connections timeout** | High | Low | Reconnect logic in frontend |
| **Browser fingerprinting blocked** | Medium | Medium | Fallback to cookie + IP only |

### 14.2 Business Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| **Low user adoption** | Medium | High | Social media marketing + influencers |
| **AdSense rejection** | Low | Medium | Use alternative ads (direct sponsors) |
| **Negative press** | Medium | High | Transparent methodology + disclaimers |
| **Political backlash** | High | Medium | Neutral stance + data-driven approach |
| **Competitor launches similar** | Low | Low | First-mover advantage + better UX |

### 14.3 Security Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| **DDoS attack** | High | Critical | CloudFlare + AWS Shield + monitoring |
| **Vote manipulation bots** | High | High | Fingerprinting + rate limiting + analysis |
| **Data breach** | Low | Medium | Encryption + IAM + no sensitive data |
| **XSS injection** | Medium | Medium | Output sanitization + CSP headers |
| **API abuse** | High | Medium | Rate limiting + API keys |

### 14.4 Data Quality Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| **Incorrect candidate info** | Medium | High | Multiple sources + user reporting |
| **Outdated evaluations** | High | Medium | Weekly reviews + monitoring news |
| **Biased evaluations** | Medium | Critical | Objective criteria + transparency |
| **Missing candidates** | Low | Medium | Monitor JNE updates weekly |

---

## 15. Appendix

### 15.1 Candidate Evaluation Criteria (15 Items)

**From TEST-BEST-CANDIDAT.md:**

1. ✅ ¿Presenta propuestas económicas claras y viables?
2. ✅ ¿Ha demostrado honestidad y transparencia en funciones públicas previas?
3. ✅ ¿Respeta las instituciones, la democracia y la Constitución?
4. ✅ ¿Ha evitado involucrarse en casos de corrupción, investigaciones graves o sentencias?
5. ✅ ¿Muestra apertura al diálogo, tolerancia y capacidad de escuchar diferentes sectores?
6. ✅ ¿Tiene experiencia en gestión pública o liderazgo relevante para el cargo?
7. ✅ ¿Sus propuestas consideran la inclusión social y reducción de desigualdades?
8. ✅ ¿Promueve políticas de salud, educación y trabajo bien fundamentadas?
9. ✅ ¿Presenta un equipo técnico competente y de trayectoria limpia?
10. ✅ ¿Ha sido coherente en su discurso y acciones en los últimos años?
11. ✅ ¿Tiene propuestas claras respecto al desarrollo nacional y seguridad ciudadana?
12. ✅ ¿Promueve un país sin discriminación ni discursos de odio?
13. ✅ ¿Ha hecho públicas sus fuentes de financiamiento de campaña?
14. ✅ ¿Su plan de gobierno explica cómo va a financiar sus promesas?
15. ✅ ¿Promete cambios realistas y no "soluciones milagrosas"?

**Scoring:**
- Each criterion = 6.67% (15 total = 100%)
- ✅ = 1 point, ❌ = 0 points
- Categories:
  - 80-100%: Muy buen candidato
  - 60-79%: Buen candidato con áreas de mejora
  - 40-59%: Alertas importantes, revisar historial
  - 0-39%: NO recomendado, faltan bases fundamentales

### 15.2 Trusted News Sources (Peru)

**Tier 1 (Most Trusted)**
- El Comercio (elcomercio.pe)
- La República (larepublica.pe)
- RPP Noticias (rpp.pe)
- IDL-Reporteros (idl-reporteros.pe)
- Convoca (convoca.pe)

**Tier 2 (Reliable)**
- Perú21 (peru21.pe)
- Gestión (gestion.pe)
- Correo (diariocorreo.pe)
- Andina (andina.pe)

**Official Sources**
- Jurado Nacional de Elecciones (jne.gob.pe)
- ONPE (onpe.gob.pe)
- Contraloría General (contraloria.gob.pe)
- Poder Judicial (pj.gob.pe)

### 15.3 Technical Reference Links

**Angular 19**
- Docs: https://angular.dev
- SSR Guide: https://angular.dev/guide/ssr
- Signals: https://angular.dev/guide/signals

**Quarkus**
- Docs: https://quarkus.io/guides/
- Lambda: https://quarkus.io/guides/amazon-lambda
- Native: https://quarkus.io/guides/building-native-image

**AWS**
- Lambda: https://docs.aws.amazon.com/lambda/
- DynamoDB: https://docs.aws.amazon.com/dynamodb/
- CloudFront: https://docs.aws.amazon.com/cloudfront/

**CloudFlare**
- Setup: https://developers.cloudflare.com/
- DDoS Protection: https://www.cloudflare.com/ddos/

### 15.4 Design References

**Cédula Electoral Oficial**
- See image provided by user (cédula JNE)
- Key elements to replicate:
  - Logo del partido (color, circular)
  - Foto del candidato (cuadrada, B&W o color)
  - Nombre completo (uppercase, bold)
  - Checkbox vacío (usuario marca con click)
  - Layout vertical (lista de candidatos)
  - Fondo blanco, tipografía clara

**Design System**
- Colors: Adopt party colors for each candidate
- Typography: Clear, readable (Roboto or Inter)
- Spacing: Generous (mobile-friendly)
- Animations: Subtle, professional (not gamified)

### 15.5 Glossary

- **MVP**: Minimum Viable Product
- **SSE**: Server-Sent Events (unidirectional real-time)
- **GSI**: Global Secondary Index (DynamoDB)
- **TTL**: Time To Live (auto-delete old data)
- **CDN**: Content Delivery Network
- **DDoS**: Distributed Denial of Service (attack)
- **WAF**: Web Application Firewall
- **SLA**: Service Level Agreement
- **RCU/WCU**: Read/Write Capacity Units (DynamoDB)
- **IAM**: Identity and Access Management (AWS)
- **CSP**: Content Security Policy
- **XSS**: Cross-Site Scripting (attack)
- **JNE**: Jurado Nacional de Elecciones (Peru)
- **ONPE**: Oficina Nacional de Procesos Electorales

---

## 16. Sign-Off & Approval

### 16.1 Stakeholders

| Role | Name | Approval | Date |
|------|------|----------|------|
| **Product Owner** | [Your Name] | ⬜ Pending | - |
| **Tech Lead** | [Your Name] | ⬜ Pending | - |
| **DevOps** | [Your Name] | ⬜ Pending | - |

### 16.2 Next Steps

1. ✅ Review PRD thoroughly
2. ⬜ Approve PRD
3. ⬜ Initialize repositories (GitHub)
4. ⬜ Setup development environment
5. ⬜ Begin Sprint 1 (Week 1)

---

**Document Version History**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024-10-26 | AI Assistant | Initial draft based on requirements gathering |

---

**End of PRD**

🚀 **Ready to build? Let's go!**

