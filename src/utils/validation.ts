export const validateTaskTitle = (
  title: string,
): { isValid: boolean; error?: string } => {
  if (!title || title.trim().length === 0) {
    return { isValid: false, error: "Task title cannot be empty." };
  }
  if (title.length > 80) {
    return { isValid: false, error: "Task title cannot exceed 80 characters." };
  }
  return { isValid: true };
};
