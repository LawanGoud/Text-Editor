# 📝 Text Editor – React Styled Components

## 📌 Project Overview

This project is a **simple Text Editor application** built with **React** that allows users to dynamically apply text styles such as **Bold**, **Italic**, and **Underline** while typing.

The main purpose of this project is to demonstrate **dynamic styling using styled-components** and how UI styles can react to **React state changes**.

Users can toggle formatting options using toolbar buttons, and the text inside the editor updates instantly.

---

# 🚀 Features

* Toggle **Bold** text formatting
* Toggle **Italic** text formatting
* Toggle **Underline** text formatting
* Multiple styles can be applied simultaneously
* Dynamic button highlighting for active styles
* Dark themed UI
* Responsive layout using **styled-components**

---

# 🧠 Concepts Practiced

This project focuses on the following React concepts:

* React **State Management**
* **Event Handling**
* **Dynamic Styling**
* **Styled Components**
* **Conditional Rendering**

---

# 🏗️ Project Structure

```
src
 ├── components
 │     └── TextEditor
 │           ├── index.js
 │           └── styledComponents.js
 │
 ├── App.js
 └── index.js
```

---

# ⚙️ Technologies Used

* **React**
* **Styled Components**
* **React Icons**

---

# 📦 Installation

Clone the repository

```
git clone https://github.com/LawanGoud/Text-Editor.git
```

Navigate into the project folder

```
cd text-editor-app
```

Install dependencies

```
npm install
```

Start the development server

```
npm start
```

The application will run at

```
http://localhost:3000
```

---

# 🎨 UI Preview

The application contains:

* Toolbar with **Bold**, **Italic**, and **Underline** controls
* Dark themed editor layout
* Dynamic text formatting

---

# 🧩 How It Works

1. Each formatting option has its own state:

   * `isBoldActive`
   * `isItalicActive`
   * `isUnderlineActive`

2. Clicking a button toggles its respective state.

3. The textarea styling updates dynamically using **styled-components props**.

Example:

```
font-weight: bold
font-style: italic
text-decoration: underline
```

---

# 📚 Learning Outcome

After completing this project, you will understand how to:

* Manage UI states in React
* Apply conditional styling
* Use styled-components for dynamic UI
* Implement toolbar-based text formatting

---

# 👨‍💻 Author

**Lawan Goud**

GitHub Repository:
https://github.com/LawanGoud/Text-Editor.git

---

# ⭐ Acknowledgement

This project was built as part of a **React coding exercise to practice dynamic styling using styled-components**.
