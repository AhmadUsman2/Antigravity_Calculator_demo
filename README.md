# FastAPI Premium Calculator

A modern, premium-styled calculator application built with **FastAPI** and **Vanilla JavaScript**.

## Features

- **Backend**: Powered by FastAPI for robust API handling.
- **Frontend**: Premium "Glassmorphism" design using Vanilla CSS.
- **Voice Control**: Integrated Web Speech API for voice commands (e.g., "5 plus 3", "clear").
- **Keyboard Support**: Full numpad and keyboard support.
- **Responsive**: Works beautifully on different screen sizes.

## Tech Stack

- **Python 3.11+**
- **FastAPI**
- **Uvicorn**
- **Jinja2**
- **HTML5 / CSS3 / JavaScript**

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd calculator
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    python -m venv .venv
    source .venv/bin/activate  # On Windows: .venv\Scripts\activate
    ```

3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

## Usage

1.  **Start the server:**
    ```bash
    uvicorn main:app --reload
    ```

2.  **Open the app:**
    Navigate to `http://127.0.0.1:8000` in your browser.

## Voice Commands

Click the **Microphone** icon to enable voice mode. Try saying:
- "One plus two"
- "Five times six"
- "Clear"
- "Delete"
- "Equals"

## License

MIT
