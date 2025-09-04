# Student Registration App

This is a simple Student Registration application built with Node.js, Express, and MongoDB. It allows users to manage student records through a RESTful API.

## Features

- Add a new student
- Update existing student information
- Delete a student
- List all students

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv

## Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/student-registration-app.git
   ```

2. Navigate to the project directory:

   ```
   cd student-registration-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string:

   ```
   MONGODB_URI=your_mongodb_connection_string
   ```

## Usage

1. Start the application:

   ```
   npm start
   ```

2. The server will run on `http://localhost:3000`.

## API Endpoints

- **POST /students**: Add a new student
- **PUT /students/:id**: Update an existing student
- **DELETE /students/:id**: Delete a student
- **GET /students**: List all students

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.