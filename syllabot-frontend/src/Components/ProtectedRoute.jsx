// ProtectedRoute.jsx
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { getProfile } from "../Services/authService";
import { logout as logoutAction } from "../features/auth/authSlice";

const ProtectedRoute = ({ children, role }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (user) {
          setIsAuthorized(!role || user.role === role);
        } else {
          const res = await getProfile();

          if (res.user && (!role || res.user.role === role)) {
            setIsAuthorized(true);
            dispatch(loginSuccess(res.user));
          } else {
            setIsAuthorized(false);
          }
        }
      } catch (err) {
        setIsAuthorized(false);
        dispatch(logoutAction());
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [user, role, dispatch]);

  if (loading) return <p>Loading...</p>;

  return isAuthorized ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;
