module.exports = {
  AUTH: {
       USER_ALREADY_EXISTS: {
      message: "User already exists",
      status: 409,
    },
   USER_NOT_FOUND: {
      message: "User not found",
      status: 404,
    },
     WRONG_PASSWORD: {
      message: "Invalid credentials",
      status: 401,
    },
     EMAIL_REQUIRED: {
      message: "Email is required",
      status: 400,
    },
     PASSWORD_REQUIRED: {
      message: "Password is required",
      status: 400,
    },
     INVALID_PASSWORD: {
      message:
        "Password must be at least 8 characters and include uppercase, lowercase, number and special character",
      status: 400,
    },
     WRONG_OLD_PASSWORD: {
      message: "Old password is incorrect",
      status: 401,
    },
     TOKEN_INVALID: {
      message: "Token is invalid or expired",
      status: 401,
    },
     PASSWORD_CHANGED: "Password changed successfully",
    RESET_LINK_SENT: "Password reset link sent to email",
    PASSWORD_RESET_SUCCESS: "Password reset successfully",
    ADMIN_NOT_FOUND: "Admin not found",
    WRONG_CREDENTIAL: "Wrong Credential",
    LOGIN_SUCCESS: "Login successful",
    REGISTER_SUCCESS: "User registered successfully",
    ADMIN_LOGIN_SUCCESS: "Admin Login successful",
      INVALID_PASSWORD: {
      message:
        "Password must be at least 8 characters long and include uppercase, lowercase, number & special character",
      status: 400,
    },
     EMAIL_PASSWORD_REQUIRED: {
      message: "Email & Password are required",
      status: 400,
    },
  },
  STATUS: {
USER_NOT_FOUND:404
  },

  SERVER: {
    INTERNAL_ERROR: {
      message: "Internal server error",
      status: 500,
    },

  },
  API: {
    API_NOT_FOUND: "Api Not Found",
  },
};
