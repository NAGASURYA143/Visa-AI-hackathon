# VisaSmart - AI-Powered Card Benefits Assistant

A modern, frontend-only React + Vite prototype for discovering and understanding Visa card benefits. Built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎯 **Landing Page** - Clean, modern introduction to the app
- 💳 **Card Input** - Masked Visa card number input with validation
- 📊 **Card Details Panel** - Displays recognized card information
- 🎁 **Benefits Dashboard** - Interactive cards showing all card benefits
- 🤖 **AI Explanation** - Simple language explanations of terms & conditions
- ⭐ **Smart Recommendations** - Highlights the best benefit for you
- 🌐 **Language Toggle** - English/Tamil language support
- 🔒 **Privacy First** - No data storage, demo-only application

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── CardInput.jsx          # Masked card input with validation
│   ├── BenefitCard.jsx        # Individual benefit display card
│   ├── RecommendationBox.jsx  # AI recommendation panel
│   ├── LanguageToggle.jsx     # EN/TA language switcher
│   ├── Navbar.jsx             # App navigation bar
│   └── Footer.jsx              # Privacy disclaimer footer
├── data/
│   ├── benefits.json          # Mock benefits data
│   └── translations.js       # English/Tamil translations
├── pages/
│   └── Home.jsx               # Main page with all sections
├── App.jsx                    # Root component
└── main.jsx                   # Entry point
```

## 🎨 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Framer Motion** - Animation library

## 🧪 Mock Data

The application uses mock data stored in `src/data/benefits.json`. This includes:
- Card type and category information
- List of benefits with categories, descriptions, and icons
- Recommended benefits

## 🌐 Language Support

The app supports English (EN) and Tamil (TA) languages. Translations are stored in `src/data/translations.js`. Toggle between languages using the language switcher in the UI.

## 🎯 Usage

1. **Enter Card Number**: Input a Visa card number (must start with 4)
2. **View Benefits**: See all available benefits organized by category
3. **Get Recommendations**: Check the highlighted "Best Benefit for You"
4. **AI Explanation**: Click to get simple language explanations
5. **Switch Language**: Toggle between English and Tamil

## 🔒 Privacy & Security

- **No Backend**: This is a frontend-only prototype
- **No Data Storage**: Card numbers are never stored or transmitted
- **Demo Only**: For demonstration and educational purposes

## 🚧 Future Enhancements

- Integration with real AI APIs for benefit analysis
- Backend API for card verification
- User authentication and saved preferences
- More language support
- Real-time benefit updates

## 📝 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Development

Built with ❤️ using React + Vite
