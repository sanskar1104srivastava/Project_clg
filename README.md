Medicinal Plant Identification App Documentation

The Medicinal Plant Identification App is an AI-powered application designed to identify medicinal plants from images. Using a trained machine learning model, the app provides users with detailed information about a plant, including its scientific name, trivial name, origin, uses, and benefits. The app features a Python Django backend and a React Native frontend for mobile accessibility.

Table of Contents

1. Overview
2. Key Features
3. Technologies Used
4. Installation
5. Usage
6. Expo Frontend Setup
7. Project Structure
8. Contributing
9. License
10. Acknowledgements

Overview
The Medicinal Plant Identification App leverages AI and structured plant data to provide accurate plant identification and information. Users can capture or upload images of plants and receive detailed information retrieved from the database and analyzed through the pre-trained machine learning model. The system is modular, scalable, and designed for mobile use.

Key Features

* Image-based plant identification for medicinal plants.
* Detailed plant information including scientific and trivial names, origin, uses, and benefits.
* Mobile-friendly interface developed with React Native and Expo.
* Secure backend using Django REST API.
* Extensible database for adding new plant data.

Technologies Used

* Python 3.x for backend logic.
* Django for REST API and backend management.
* React Native and Expo for mobile application interface.
* MySQL for storing plant information.
* TensorFlow / PyTorch for machine learning model deployment.
* OpenCV / Pillow for image processing.

Installation

1. Clone the repository:

```bash
git clone https://github.com/sanskar1104srivastava/Project_clg.git
cd Project_clg
```

2. Backend setup:

* Create a virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

* Install dependencies:

```bash
pip install -r requirements.txt
```

* Configure MySQL database in settings.py.
* Run migrations:

```bash
python manage.py migrate
```

* Start the Django server:

```bash
python manage.py runserver
```

3. Frontend setup (React Native with Expo):

* Navigate to the frontend folder and install dependencies:

```bash
cd frontend
npm install
```

* Start the app:

```bash
npx expo start
```

* You can open the app in a development build, Android emulator, iOS simulator, or Expo Go.
* The frontend uses file-based routing inside the **app** directory.

Usage

* Open the mobile app.
* Capture or upload an image of a plant.
* Submit the image for identification.
* View detailed plant information retrieved from the database and AI model prediction.

Project Structure
Project\_clg/
backend/ - Django API backend
manage.py - Django management commands
app/ - Plant API application
models.py - Database models
views.py - API views
serializers.py - Data serialization
urls.py - API routes
settings.py - Django project settings
requirements.txt - Backend dependencies

frontend/ - React Native Expo mobile app
components/ - UI components
screens/ - App screens
app/ - File-based routing for main screens
App.js - Main React Native component
package.json - Frontend dependencies

trained\_model/ - Machine learning model files
plant\_model.pt - Pre-trained plant identification model

README.md - Project documentation
.gitignore - Ignored files

Contributing

* Fork the repository.
* Create a feature branch:

```bash
git checkout -b feature/YourFeature
```

* Commit changes with clear messages.
* Push to your branch:

```bash
git push origin feature/YourFeature
```

* Open a Pull Request.

License
This project is licensed under the MIT License. See the LICENSE file for details.

Acknowledgements

* TensorFlow / PyTorch for AI model training and deployment.
* Django and React Native with Expo for full-stack development.
* OpenCV / Pillow for image processing.
* MySQL for database management.
* [Expo Documentation](https://docs.expo.dev) for frontend development guidance and community support.
