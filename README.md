# Klassekart 🎓

Et moderne klassekamerat-system for administrasjon av elever og sitteplasser i klasserom.

## Funksjoner ✨

- ✅ **Elevadministrasjon**: Legg til, rediger og slett elever
- ✅ **Visuelt klassekart**: Interaktivt rutenett for sitteplassering
- ✅ **Drag-and-drop**: Flytt elever enkelt ved å dra og slippe
- ✅ **Responsiv design**: Fungerer på desktop, nettbrett og mobil
- ✅ **TypeScript**: Full type-sikkerhet i hele applikasjonen
- ✅ **Moderne UI**: Bygget med React og Tailwind CSS

## Teknologier 🛠️

### Backend
- **Node.js** + **Express**: Web server og API
- **TypeScript**: Type-sikkerhet
- **SQLite**: Lettvekts database
- **Better-SQLite3**: Synkron database-driver

### Frontend
- **React 18**: Moderne UI-bibliotek
- **TypeScript**: Type-sikkerhet
- **Vite**: Rask utviklingsserver og bundler
- **Tailwind CSS**: Utility-first CSS framework
- **React DnD**: Drag-and-drop funksjonalitet

## Komme i gang 🚀

### Forutsetninger
- Node.js 18+ og npm

### Installasjon

1. **Klon repositoriet**
   ```bash
   git clone <repository-url>
   cd Klassekart
   ```

2. **Installer avhengigheter**
   ```bash
   npm install
   ```

3. **Start utviklingsserver**
   ```bash
   npm run dev
   ```

   Dette starter både backend (port 3001) og frontend (port 5173).

4. **Åpne applikasjonen**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## Bruk 📖

### Legge til elever
1. Klikk på "Legg til elev"-knappen
2. Fyll inn navn og valgfri informasjon
3. Eleven vises i listen til venstre

### Plassere elever i klasserommet
1. Dra en elev fra listen
2. Slipp eleven på ønsket plass i klassekartet
3. Plassering lagres automatisk

### Flytte elever
- Dra og slipp elever mellom plasser
- Dra tilbake til listen for å fjerne fra klassekartet

## API Dokumentasjon 📚

### Elever

#### `GET /api/students`
Hent alle elever
```json
[
  {
    "id": 1,
    "name": "Ola Nordmann",
    "email": "ola@example.com",
    "seatRow": 1,
    "seatCol": 2,
    "createdAt": "2025-01-01T12:00:00.000Z"
  }
]
```

#### `POST /api/students`
Opprett ny elev
```json
{
  "name": "Kari Nordmann",
  "email": "kari@example.com"
}
```

#### `PUT /api/students/:id`
Oppdater elev
```json
{
  "name": "Kari Nordmann",
  "email": "kari.nordmann@example.com",
  "seatRow": 2,
  "seatCol": 3
}
```

#### `DELETE /api/students/:id`
Slett elev

### Sitteplasser

#### `PUT /api/students/:id/seat`
Oppdater elevs sitteplass
```json
{
  "row": 2,
  "col": 3
}
```

#### `DELETE /api/students/:id/seat`
Fjern elev fra sitteplass

## Prosjektstruktur 📁

```
Klassekart/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── database.ts     # Database setup
│   │   └── server.ts       # Express app
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   ├── App.tsx         # Main component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json            # Root workspace config
└── README.md
```

## Utvikling 💻

### Kjør kun backend
```bash
npm run dev:backend
```

### Kjør kun frontend
```bash
npm run dev:frontend
```

### Bygg for produksjon
```bash
npm run build
```

### Start produksjonsserver
```bash
npm start
```

## Best Practices implementert ✅

- **Type-sikkerhet**: TypeScript i hele stacken
- **Separation of Concerns**: Controllers, services, models
- **RESTful API**: Følger REST-prinsipper
- **Feilhåndtering**: Centralisert error handling
- **Validering**: Input-validering på backend
- **CORS**: Konfigurert for sikker cross-origin kommunikasjon
- **Responsiv design**: Mobile-first approach
- **Komponentisering**: Gjenbrukbare React-komponenter
- **State management**: React hooks for lokal state
- **Kode-organisering**: Klar mappestruktur

## Lisens 📄

MIT

## Bidra 🤝

Pull requests er velkomne! For større endringer, vennligst åpne et issue først for å diskutere hva du ønsker å endre.
