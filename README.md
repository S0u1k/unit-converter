<div align="center">

# 📏 Unit Converter (Feet ⇄ Inches)

**A fast, real-time bidirectional Feet-to-Inches and Inches-to-Feet converter built with HTML, CSS, and vanilla JavaScript.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://s0u1k.github.io/unit-converter/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./myscript.js)

### 🚀 [Launch Live Unit Converter →](https://s0u1k.github.io/unit-converter/)

<br />

<img src="./assets/preview.png" alt="Unit Converter Live Preview" width="680" />

</div>

---

## ✨ Features

- **Real-Time Bidirectional Sync:** Type in **Feet** to update **Inches** instantly, or type in **Inches** to convert back to **Feet** (`1 ft = 12 in`).
- **Clean Number Formatting:** Preserves whole numbers cleanly and rounds decimal results up to 2 decimal places (`formatValue`).
- **Graceful Edge-Case Handling:** Clears the paired input cleanly when emptied or given invalid input — never displays `NaN`.
- **Responsive & Accessible:** Flexbox layout adapts to mobile screens cleanly with semantic labels and focus-ring highlights.
- **100% Client-Side:** Zero external dependencies — works offline and live out of the box.

## 🔄 Conversion Formula & Quick Reference

$$\text{Inches} = \text{Feet} \times 12 \qquad \text{Feet} = \frac{\text{Inches}}{12}$$

| Feet (`ft`) | Inches (`in`) |
| :---: | :---: |
| `1` | `12` |
| `5.5` | `66` |
| `6` | `72` |
| `10` | `120` |

## 📁 Project Structure

```text
unit-converter/
├── assets/
│   └── preview.png        # Live app screenshot
├── index.html             # Unit input fields & semantic markup
├── style.css              # Responsive flexbox card & focus styles
├── myscript.js            # Bidirectional conversion & rounding logic
├── .gitignore
└── README.md
```

## 💻 Run Locally

```bash
git clone https://github.com/S0u1k/unit-converter.git
cd unit-converter
```

Then open [`index.html`](./index.html) directly in your browser, or use the **[Live Demo](https://s0u1k.github.io/unit-converter/)**.

---

<div align="center">
  Built by <a href="https://github.com/S0u1k"><strong>S0u1k</strong></a>
</div>
