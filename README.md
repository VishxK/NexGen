# NexGen

## Project Overview

NexGen is a Java-based web application developed using Maven. It is designed as a RESTful API, leveraging Jersey for building robust web services. The application uses Hibernate ORM for database interactions with MySQL, and includes functionalities for email communication.

## Technologies Used

*   **Java:** Version 17
*   **Build Tool:** Maven
*   **Web Framework:** Jersey (RESTful API)
*   **Persistence:** Hibernate ORM
*   **Database:** MySQL
*   **Web Server:** Apache Tomcat (embedded)
*   **JSON Processing:** Google Gson
*   **Email:** Jakarta Mail, Rocketbase Mail Template Builder
*   **Utilities:** Apache Commons IO

## Features (Inferred from dependencies)

*   **RESTful API:** Exposes endpoints for various functionalities.
*   **Database Integration:** Manages data persistence using Hibernate with MySQL.
*   **Email Services:** Capable of sending emails, possibly using templates.
*   **File I/O Operations:** Utilizes Apache Commons IO for file-related tasks.

## Getting Started

### Prerequisites

*   Java Development Kit (JDK) 17
*   Maven
*   MySQL Database

### Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd NexGen
    ```
2.  **Configure MySQL Database:**
    *   Create a MySQL database.
    *   Update the database connection properties in `src/main/resources/application.properties` (or similar configuration file, if it exists - *this path is an assumption and might need adjustment*).
3.  **Build the project:**
    ```bash
    mvn clean install
    ```
4.  **Deploy and Run:**
    Since it's a WAR file and uses embedded Tomcat, you might be able to run it directly:
    ```bash
    mvn tomcat7:run  (or similar command depending on the Tomcat plugin version)
    ```
    Alternatively, deploy the generated `NexGen.war` file to a servlet container like Apache Tomcat.

## Project Structure

*   `src/main/java`: Contains the Java source code.
*   `src/main/resources`: Contains configuration files and other resources.
*   `src/main/webapp`: Contains web application resources (JSP, HTML, CSS, etc.).
*   `pom.xml`: Maven project object model file.
