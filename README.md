# Angular Kanban App

This project is an Angular-based Kanban application that allows users to manage tasks through a visual board. It includes features such as user authentication, task management, and dynamic stage configurations.

## Features

- **Login Module**: Simple authentication with session management.
- **Dashboard Module**: Displays summary cards for total, completed, and pending tasks.
- **Kanban Module**: Visual representation of tasks grouped by stages with drag-and-drop functionality.
- **Table Module**: Tabular view of tasks with search, filter, and pagination options.
- **Settings Module**: Admin functionality to manage stages dynamically.

## Technologies Used

- Angular
- JSON Server for backend simulation
- Reactive Forms for form handling
- Local Storage for session management

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.
- Angular CLI installed globally.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd angular-kanban-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

1. Start the JSON Server:
   ```
   json-server --watch db.json
   ```
2. In a separate terminal, start the Angular application:
   ```
   ng serve
   ```
3. Open your browser and navigate to `http://localhost:4200`.

## Usage

- Use the login module to authenticate users.
- Navigate to the dashboard to view task summaries.
- Use the Kanban board to manage tasks visually.
- Access the table view for detailed task management.
- Admin users can configure stages in the settings module.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.