import { Button, Typography, Container } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4 }}>
        Welcome {user.email}
      </Typography>

      <Button variant="outlined" sx={{ mt: 2 }} onClick={logout}>
        Logout
      </Button>
    </Container>
  );
};

export default Dashboard;
