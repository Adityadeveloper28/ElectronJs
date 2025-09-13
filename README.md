# Electron + Vite + React + Tailwind App

This project is a modern desktop application boilerplate using:

- **Electron** for cross-platform desktop apps
- **Vite** for fast frontend development
- **React** for UI
- **Tailwind CSS** for styling
- **react-icons** for iconography

## Folder Structure

```
electron-vite-app/
├── electron/           # Electron main & preload scripts
│   ├── main.js
│   └── preload.js
├── public/             # Static assets
│   └── vite.svg
├── src/                # React source code
│   ├── App.jsx         # Main React component
│   ├── main.jsx        # React entry point
│   ├── index.css       # Tailwind CSS entry
│   └── assets/         # App images/icons
├── package.json        # Project config & scripts
├── vite.config.js      # Vite config
├── eslint.config.js    # ESLint config
└── README.md           # This file
```

## Getting Started

1. **Install dependencies:**
	```sh
	npm install
	```
2. **Start the app in development mode:**
	```sh
	npm run dev
	```
	- This runs Vite and Electron together with hot reload.

3. **Build for production:**
	```sh
	npm run build
	```

4. **Lint the code:**
	```sh
	npm run lint
	```

## Features

- Modern React + Vite setup
- Electron main/preload separation
- Tailwind CSS utility classes
- ESLint for code quality
- React Icons for UI icons

## Customization

- Edit `src/App.jsx` to change the main UI
- Add static files to `public/` or `src/assets/`
- Update Electron logic in `electron/main.js` and `electron/preload.js`

---

**Author:** Aditya
