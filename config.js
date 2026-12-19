// ===================== הגדרות =====================
window.APP_CONFIG = {
  // "local"  = מצב בדיקה: כל הנתונים נשמרים רק בדפדפן הזה (אין גיטהאב בכלל). ברירת המחדל.
  // "github" = מצב חי: מתחבר לריפו אמיתי בגיטהאב (ראה README.md לפני המעבר).
  DATA_MODE: "github",

  // --- נדרש רק במעבר ל-DATA_MODE: "github" ---
  GITHUB_OWNER: "yrs85mzsk4-stack",
  GITHUB_DATA_REPO: "barber-data",
  GITHUB_TOKEN: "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",

  // קוד כניסה לממשק הניהול של הספר (הגנה בסיסית, לא אבטחה אמיתית)
  ADMIN_PIN: "1234",

  // מופיעים באפליקציה
  BUSINESS_NAME: "המספרה של דני",
  BARBER_NAME: "דני",
};
