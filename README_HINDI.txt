MEMBER 1 - AUTOMATED TIMETABLE CONFLICT DETECTOR

Is package mein Member 1 ka complete working code hai:
1. Dashboard (dynamic statistics)
2. Add Timetable
3. Manage Timetable (list, edit, delete, update)
4. Java Spring Boot backend
5. ArrayList storage (database ki zarurat nahi)
6. Light blue-grey + white + indigo/purple theme

RUN KARNE KA TARIKA

REQUIREMENTS:
- Node.js installed
- Java JDK 17 ya usse naya
- Maven installed

STEP 1: Backend start karein
1. VS Code mein project ka backend folder open karein (ya terminal mein project root se):
   cd backend
2. Command:
   mvn spring-boot:run
3. Backend http://localhost:8080 par chalega.

STEP 2: Frontend start karein
1. Ek NAYA terminal kholein.
2. Project root se:
   cd frontend
3. Commands:
   npm install
   npm run dev
4. Browser mein Vite jo address dikhaye, aam taur par:
   http://localhost:5173

IMPORTANT:
- Backend aur frontend dono terminals chalte rehne chahiye.
- Data Java ArrayList mein temporarily store hota hai. Backend band/restart karne par data reset ho jayega.
- Member 2 ke theme colors se match karne ke liye blue-grey background, white cards, indigo buttons, navy headings aur red conflict indicator use kiya gaya hai.
