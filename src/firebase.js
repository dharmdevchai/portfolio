
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { environment } from "./environments/environments";


const app = initializeApp(environment.firebaseConfig);
export const database = getDatabase(app);

