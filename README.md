# My_Shoppy

## Backend Setup & Run Instructions

Follow these steps to run the backend locally.

### 1. Open the Backend Folder

Open the project folder from your drive and navigate to the **backend** folder.

Open **Command Prompt (CMD)** inside the backend folder.

### 2. Navigate to Backend

```cmd
cd backend
```

### 3. Create a Virtual Environment

```cmd
py -3 -m venv venv
```

### 4. Activate the Virtual Environment

```cmd
venv\Scripts\activate
```

After activation, you should see `(venv)` in your command prompt.

### 5. Run the Flask Application

```cmd
flask --app products run
```

### 6. Open the Application

After Flask starts successfully, open the URL shown in the terminal, usually:

```text
http://127.0.0.1:5000
```

## Quick Commands

```cmd
cd backend
py -3 -m venv venv
venv\Scripts\activate
flask --app products run
```

## Notes

* Make sure Python 3 is installed on your system.
* Activate the virtual environment before running the Flask application.
* Install the required dependencies if a `requirements.txt` file is available:

```cmd
pip install -r requirements.txt
```
