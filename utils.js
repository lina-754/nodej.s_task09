const fs = require('fs');
module.exports={
    loadLoggedInUser,
    saveLoggedInUser,
    loadUsers,
    saveUsers,
    loadTasks,
    saveTasks
}

/**
 * Load tasks from JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadTasks(dbFile) {
    if (!fs.existsSync(dbFile)) return [];
    const result = fs.readFileSync(dbFile, "utf8");
    return result ? JSON.parse(result) : [];
}

/**
 * Save tasks to JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks, dbFile) {
    if (!dbFile) return;
    fs.writeFileSync(dbFile, JSON.stringify(tasks, null, 2), "utf8");
    console.log("Tasks saved successfully");
}

/**
 * Load users from JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(dbFile) {
    if (!fs.existsSync(dbFile)) return [];
    const result = fs.readFileSync(dbFile, "utf8");
    return result ? JSON.parse(result) : [];
}


/**
 * Save users to JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users, dbFile) {
    if (!dbFile) return;
    fs.writeFileSync(dbFile, JSON.stringify(users, null, 2), "utf8");
    console.log("Users saved successfully");
}

/**
 * This function will save logged in user to a file named "data/loggedInUser.json"
 *
 * @param {{username: string, email: string, role: 'ADMIN' | 'USER'}} user
 *     This is the user object that will be saved to the file
 */
function saveLoggedInUser(user,dbFile) {
    try{
        fs.writeFileSync(dbFile,JSON.stringify(user,null,2),"utf-8");   
        console.log("Logged in user saved successfully");   
    }catch (err){
        console.error("Error saving logged in user:", err);
    }

}

/**
 * This function will load logged in user from a file named "data/loggedInUser.json"
 * if file does not exist or file is empty it will return null
 *
 * @returns {{username: string, email: string, role: 'ADMIN' | 'USER'} | null} user
 *     This is the user object that will be loaded from the file or null
 *     if file does not exist or file is empty
 */
function loadLoggedInUser(users,dbFile) {
    try{
        if (!fs.existsSync(dbFile)) return null;
        const data = fs.readFileSync(dbFile,"utf-8");
        return JSON.parse(data); 
    }catch (err) {
    console.error("Error loading logged in user:", err);
    return null;
    }
}
