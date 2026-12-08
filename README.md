# DSA 3D LAB

A React + Vite project scaffolded around the supplied DSA 3D LAB source file.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Internet connection when using the 3D views: the supplied source loads Three.js and OrbitControls from public CDNs.

## Run on Windows
1. Extract the ZIP file.
2. Open the extracted `DSA-3D-LAB` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```powershell
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```powershell
npm run build
npm run preview
```

The original application source is in `src/App.jsx`. The scaffold adds the Vite entry point, Tailwind CSS setup, and required package declarations; it does not intentionally redesign the supplied UI.
