const bcrypt = require("bcryptjs");
const db = require("./db");

(async () => {
  const hashedPassword = await bcrypt.hash("praveen@22", 10);

  db.query(
    "UPDATE users SET password=? WHERE email='praveen@admin.com'",
    [hashedPassword],
    (err) => {
      if (err) throw err;
      console.log("✅ Admin password set successfully");
      process.exit();
    }
  );
})();
