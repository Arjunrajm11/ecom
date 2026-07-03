import { useReducer } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../App.css";

const initialState = {
  userName: "",
  password: "",
  status: "idle",
  message: "",
  errors: {
    userName: "",
    password: "",
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "set_field":
      return {
        ...state,
        [action.field]: action.value,
        errors: {
          ...state.errors,
          [action.field]: "",
        },
        status: "idle",
        message: "",
      };

    case "login_start":
      return {
        ...state,
        status: "loading",
        message: "Logging in...",
      };

    case "set_errors":
      return {
        ...state,
        errors: action.errors,
      };

    case "login_success":
      return {
        ...state,
        status: "success",
        message: "Login Successful",
        userName: "",
        password: "",
        errors: {
          userName: "",
          password: "",
        },
      };

    case "login_error":
      return {
        ...state,
        status: "error",
        message: action.message,
      };

    default:
      return state;
  }
}

function Login() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const { userName, password } = state;

    const errors = {};

    if (!userName.trim()) {
      errors.userName = "Username is required";
    }

    if (userName.length > 0 && userName.length < 4) {
      errors.userName = "Username must be at least 4 characters";
    }

    if (!password.trim()) {
      errors.password = "Password is required";
    }

    if (password.length > 0 && password.length < 4) {
      errors.password = "Password must be at least 4 characters";
    }

    if (errors.userName || errors.password) {
      dispatch({
        type: "set_errors",
        errors,
      });
      return;
    }

    dispatch({ type: "login_start" });

    setTimeout(() => {
      if (userName === "admin" && password === "1234") {
        login();

        dispatch({
          type: "login_success",
        });

        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } else {
        dispatch({
          type: "login_error",
          message: "Invalid Credentials",
        });
      }
    }, 1500);
  }

  const messageClass =
    state.status === "error"
      ? "error"
      : state.status === "success"
        ? "success"
        : "";

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="field">
          <label>UserName</label>

          <input
            type="text"
            placeholder="Username"
            value={state.userName}
            onChange={(event) =>
              dispatch({
                type: "set_field",
                field: "userName",
                value: event.target.value,
              })
            }
          />

          {state.errors.userName && (
            <small className="error">{state.errors.userName}</small>
          )}
        </div>

        <div className="field">
          <label>Password</label>

          <input
            type="password"
            placeholder="Password"
            value={state.password}
            onChange={(event) =>
              dispatch({
                type: "set_field",
                field: "password",
                value: event.target.value,
              })
            }
          />

          {state.errors.password && (
            <small className="error">{state.errors.password}</small>
          )}
        </div>

        {state.status !== "idle" && (
          <p className={messageClass}>{state.message}</p>
        )}

        <button type="submit" disabled={state.status === "loading"}>
          {state.status === "loading" ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
