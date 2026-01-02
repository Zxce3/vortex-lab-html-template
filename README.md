# Vortex Lab | Quantum Reality Engine

A futuristic, immersive 3D landing page exploring the concept of a Quantum Reality Engine. This project demonstrates the integration of modern web technologies with high-fidelity 3D graphics to create a "Neon Future" aesthetic.

```mermaid
graph TD
    Client[User / Browser]
    
    subgraph "Vortex Lab Application"
        Index[index.html]
        Style[style.css]
        Script[script.js]
        
        Index -->|Loads Styles| Style
        Index -->|Loads Logic| Script
        
        subgraph "Three.js Scene"
            Scene[Scene Graph]
            Camera[Perspective Camera]
            Renderer[WebGL Renderer]
            
            Script -->|Initializes| Scene
            Script -->|Configures| Camera
            Script -->|Renders via| Renderer
            
            subgraph "3D Objects"
                Particles[Neon Particles]
                Geo[Floating Geometry]
                Models[GLTF Models]
                
                Scene -->|Contains| Particles
                Scene -->|Contains| Geo
                Scene -->|Contains| Models
            end
        end
    end
    
    Client -->|Visits| Index
```

## 🌟 Features

-   **Immersive 3D Background**: A dynamic Three.js scene featuring:
    -   Interactive particle fields with multiple layers and neon colors.
    -   Floating geometric shapes (Torus Knot, Icosahedron, Octahedron).
    -   High-quality 3D models (Astronaut & Robot) with custom emissive materials.
    -   Deep space fog and volumetric lighting effects.
-   **Modern UI/UX**:
    -   Glassmorphism design elements with blur and borders.
    -   Smooth scroll animations and fade-in transitions.
    -   Responsive layout using Tailwind CSS.
    -   Vibrant neon-themed color palette (Sky Blue, Electric Fuchsia, Violet).
-   **Interactivity**:
    -   Mouse-controlled camera parallax effect.
    -   Hover effects on 3D elements and UI components.
    -   OrbitControls for subtle scene rotation.

## 🛠️ Technologies

-   **HTML5** - Semantic structure.
-   **CSS3** - Custom styles combined with **Tailwind CSS** (via CDN) for rapid styling.
-   **JavaScript (ES6+)** - Logic and interactivity.
-   **[Three.js](https://threejs.org/)** - The core 3D library used for the scene.
-   **GLTFLoader** - For loading external 3D assets (`.glb`/`.gltf`).

## 🚀 Getting Started

Since this project uses JavaScript ES Modules (`import`/`export`), you cannot simply open `index.html` directly in a browser file system (e.g., `file:///...`) due to CORS (Cross-Origin Resource Sharing) security policies. You must serve it via a local web server.

### Prerequisites

-   A modern web browser (Chrome, Firefox, Edge, Safari).
-   A code editor (VS Code recommended).

### Running Locally

**Option 1: Using VS Code Live Server (Recommended)**
1.  Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
2.  Right-click `index.html` in the file explorer.
3.  Select **"Open with Live Server"**.

**Option 2: Using Python**
If you have Python installed on your system, you can run a simple HTTP server from the terminal:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

**Option 3: Using Node.js**
If you have Node.js installed, you can use `http-server`:

```bash
npx http-server .
```

## 📂 Project Structure

```
.
├── index.html      # Main HTML structure and library imports
├── style.css       # Custom CSS for glassmorphism, animations, and overrides
├── script.js       # Three.js scene setup, lighting, models, and animation loop
└── README.md       # Project documentation
```

## 🎨 Credits & Assets

-   **3D Models**:
    -   *Lee Perry Smith* head scan by [Lee Perry-Smith](https://ir-ltd.net/) (CC BY 3.0), hosted by Three.js examples.
    -   *Robot Expressive* model, hosted by Three.js examples.
-   **Libraries**:
    -   [Three.js](https://threejs.org/)
    -   [Tailwind CSS](https://tailwindcss.com/)

---

&copy; 2026 Vortex Laboratory International
