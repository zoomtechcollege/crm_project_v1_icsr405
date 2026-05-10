const genericErrorMessage = "אירעה שגיאה בלתי צפויה. נסה שוב בעוד כמה רגעים.";

const statusMessageMap: Record<number, string> = {
  400: "הבקשה אינה תקינה. יש לבדוק את הנתונים ולנסות שוב.",
  401: "הגישה אינה מורשית. יש להתחבר מחדש.",
  403: "אין לך הרשאה לבצע פעולה זו.",
  404: "המשאב המבוקש לא נמצא.",
  409: "נוצרה התנגשות בנתונים. יש לרענן ולנסות שוב.",
  422: "חלק מהנתונים אינם תקינים.",
  429: "נשלחו יותר מדי בקשות. נסה שוב בעוד מספר שניות.",
  500: "אירעה שגיאת שרת. נסה שוב מאוחר יותר.",
  503: "השירות אינו זמין כרגע. נסה שוב מאוחר יותר.",
};

export type ApiLikeError = {
  status?: number;
  message?: string;
};

export function getFriendlyErrorMessage(error: unknown): string {
  if (typeof error === "string" && error.trim().length > 0) {
    return error;
  }

  if (error && typeof error === "object") {
    const typedError = error as ApiLikeError;
    if (typedError.message) {
      return typedError.message;
    }
    if (typedError.status && statusMessageMap[typedError.status]) {
      return statusMessageMap[typedError.status];
    }
  }

  return genericErrorMessage;
}
