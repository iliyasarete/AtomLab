# ⚛️ AtomLab — 3D Molecules in Your Browser

<div align="center">
<img src="assets/demo.svg" alt="AtomLab — animated demo" width="100%"/>
</div>

> Molecules. In your hand. Eleven real molecules with true 3D geometry — rotate them, zoom in, and switch between ball-and-stick and space-filling views. Pure Canvas 2D, zero libraries.

**▶ Live demo:** https://iliyasarete.github.io/AtomLab/

## 🧪 What's inside

**11 molecules with real coordinates:** Water, Carbon Dioxide, Methane, Ammonia, Hydrogen Peroxide, Ethanol, Benzene, Caffeine, Aspirin, Paracetamol and Sulfuric Acid — from 3 atoms to 24.

- **Drag to rotate · scroll to zoom** — full 3D rotation on any axis with smooth perspective projection
- **Two render modes:** ball-and-stick and space-filling (van der Waals radii)
- **Element-accurate colours** (CPK convention) with a live legend
- **Atom labels** you can toggle — element symbols drawn on every atom
- **Auto-spin** for that lab-showcase look
- **Info card:** molecular formula, atom count, bond count, molar mass
- **Snapshot to PNG** — save a clean render of the current molecule

## 🔬 Verified math (tested in Node before shipping)

Atom positions and bond lists are checked against chemistry facts, not guessed:
- **110 automated checks** across all 11 molecules
- Correct molecular formula for every molecule (e.g. Caffeine = C₈H₁₀N₄O₂)
- Molar masses match reference values within 0.5 g/mol (Caffeine = 194.19, Aspirin = 180.16, Paracetamol = 151.16, H₂SO₄ = 98.08)
- Hydrogen atoms on methyl groups are auto-generated at true tetrahedral positions
- Bond lengths and valences validated for every structure

## 🚀 Run

Open `index.html` — pure JavaScript + Canvas 2D, zero dependencies, works offline.

## ❤️ Author

Made by [@iliyasarete](https://github.com/iliyasarete) · MIT License · ⭐ Star it if your chemistry teacher asks how you did that.
