# CrediLens: Credit Score Analyzer

CrediLens is a visually stunning, minimalist web application designed to demystify credit scores. It provides users with a powerful yet intuitive dashboard to analyze the factors influencing their credit health. Users input key metrics like credit utilization, payment history, and credit age, and the application instantly visualizes their estimated credit score using an elegant gauge. The dashboard breaks down each credit factor into beautifully designed cards, offering clear explanations and actionable insights. A key feature is the real-time score simulator, allowing users to adjust variables like their credit balance with sliders and immediately see the potential impact on their score. The entire experience is designed to be educational, empowering users to make informed financial decisions through a clean, interactive, and delightful interface.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/aswithajega/Credit-score-Analyzer)

## ✨ Key Features

-   **Interactive Score Gauge:** A beautifully animated gauge provides an instant visualization of your estimated credit score.
-   **Real-Time Score Simulator:** Use intuitive sliders to see how changes in your credit balance and utilization can impact your score.
-   **Detailed Factor Analysis:** Understand the "why" behind your score with a clear breakdown of key credit factors like Payment History, Credit Utilization, and Credit Age.
-   **Actionable Insights:** Get clear, concise tips on how to improve each aspect of your credit health.
-   **Privacy First:** All calculations are performed on the client-side. Your financial data never leaves your browser.
-   **Responsive Design:** A flawless experience across all devices, from mobile phones to desktops.

## 🛠️ Technology Stack

-   **Frontend:** [React](https://react.dev/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
-   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
-   **Animation & Interactions:** [Framer Motion](https://www.framer.com/motion/)
-   **Data Visualization:** [Recharts](https://recharts.org/)
-   **Forms:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
-   **Deployment:** [Cloudflare Workers](https://workers.cloudflare.com/)
-   **Backend Framework:** [Hono](https://hono.dev/)

## 🚀 Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/en) (v18 or later)
-   [Bun](https://bun.sh/) package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/credilens.git
    cd credilens
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

### Running the Development Server

To start the local development server, run the following command:

```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

## ⚙️ Development

The core logic of the application is client-side and can be found in the `src` directory.

-   **`src/pages/HomePage.tsx`**: The main entry point and layout for the single-page application.
-   **`src/components/CrediLensDashboard.tsx`**: The central component that orchestrates the score gauge, factor cards, and simulator.
-   **`src/hooks/use-credit-store.ts`**: The Zustand store that manages all application state, including user inputs and the calculated score.
-   **`src/lib/credit-score-calculator.ts`**: Contains the pure function for the credit score calculation logic.

## ☁️ Deployment

This project is configured for seamless deployment to Cloudflare's global network.

1.  **Build the application:**
    ```bash
    bun run build
    ```

2.  **Deploy to Cloudflare:**
    Make sure you have the [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/get-started/) installed and configured. Then, run:
    ```bash
    bun run deploy
    ```

Alternatively, you can deploy directly from your GitHub repository.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/aswithajega/Credit-score-Analyzer)

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improving the application, please feel free to open an issue or submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.