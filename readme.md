[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/Cz4yIder)

![](http://143.42.108.232/pvt/Noroff-64.png)
# Noroff
## Back-end Development Year 1
### EP - Course Assignment

Startup code for Noroff back-end development 1 - EP course (e-commerce).

Instruction for the course assignment is in the LMS (Moodle) system of Noroff.
[https://lms.noroff.no](https://lms.noroff.no)

![](http://143.42.108.232/pvt/important.png)

You will not be able to make any submission after the deadline of the course assignment. Make sure to make all your commit **BEFORE** the deadline

![](http://143.42.108.232/pvt/help_small.png)

If you are unsure of any instructions for the course assignment, contact out to your teacher on **Microsoft Teams**.

**REMEMBER** Your Moodle LMS submission must have your repository link **AND** your Github username in the text file.

---



# Application Installation and Usage Instructions

- Create a new empty database in mysql with name ecommerce
- Configure the .env file that should be present in the root folder the possible values are listed int the Environment Variables section below
- run command npm install to install all the dependencies
- Run command npm run start to start the project
- On start the project will create tables in the database and will have to use POST /init endpoint to populate initial data into the database

# Environment Variables

- PORT=3000
- DB_HOST=localhost 
- DB_DIALECT=mysql 
- ADMIN_USERNAME=Admin 
- ADMIN_PASSWORD= Password@1234
- DATABASE_NAME=ecommerce 
- JWT_SECRET=tsPLEKPEFiSSfaEmvcjdriNrcehalkEeTifNDhjE 
- SESSION_SECRET=QylqQfNLroTAdMMXYmzAXonpcHsJYjgkzXJOqWVM


# Front-End Login 

- Create a initial Admin user in the Users table:
- Username: Admin or user
- Password: P@ssword2023
- Email: admin@noroff.no
- First Name: Admin
- Last Name: Support
- Address: Online
- Telephone: 911


# Additional Libraries/Packages

- "axios": "^1.7.2",
- "express-session": "^1.18.0",
- "http-status-codes": "^2.3.0",
- "joi": "^17.13.1",
- "jsonwebtoken": "^9.0.2",
- "moment": "^2.30.1",
- "mysql2": "^3.9.7",
- "sequelize": "^6.37.3",
- "swagger-autogen": "^2.23.7",
- "swagger-ui-express": "^5.0.1"

# NodeJS Version Used

- 20.11.0 LTS

# Swagger Documentation link
[Swagger docs](http://localhost:3000/doc)

# References
- Help for adding submit event for forms in javascript [Link](https://www.w3schools.com/jsref/event_onsubmit.asp)
- Documentation for sequelize for advance usage [Link](https://sequelize.org/docs/v6/)
- For session login for admin front end help from this youtube video [Link](https://www.youtube.com/watch?v=wEbs7KzaESg)
- Jest timeout error fix from this link when waiting for long operations [Link](https://jestjs.io/docs/api#testname-fn-timeout)
- For admin frontend ui [Link](https://getbootstrap.com/)
- Swagger autogen documentation help for using swagger [Link](https://swagger-autogen.github.io/docs/)
- Getting values from input fields in javascript [Link](https://www.w3schools.com/jsref/prop_text_value.asp)
