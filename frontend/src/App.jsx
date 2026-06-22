import { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const API_URL = "http://localhost:3000";

function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = () => {
    fetch(`${API_URL}/expenses`)
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) =>
        console.error("Error fetching expenses:", err)
      );
  };

  const handleAddExpense = () => {
    if (!amount || !description) {
      alert("Please enter both amount and description");
      return;
    }

    const expense = {
      amount: Number(amount),
      description,
    };

    fetch(`${API_URL}/expenses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    })
      .then((res) => res.json())
      .then(() => {
        fetchExpenses();
        setAmount("");
        setDescription("");
      })
      .catch((err) =>
        console.error("Error adding expense:", err)
      );
  };

  const handleDeleteExpense = (expense) => {
    fetch(`${API_URL}/expenses`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: expense.amount,
        description: expense.description,
      }),
    })
      .then((res) => {
        if (res.ok) {
          fetchExpenses();
        }
      })
      .catch((err) =>
        console.error("Error deleting expense:", err)
      );
  };

  const totalExpense = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea, #764ba2)",
        p: 4,
      }}
    >
      <Paper
        elevation={5}
        sx={{
          maxWidth: 800,
          mx: "auto",
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h3"
          textAlign="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#1976d2",
          }}
        >
          Expense Tracker 
        </Typography>

        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 3,
            backgroundColor: "#1976d2",
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h6">
            Total Expenses
          </Typography>

          <Typography variant="h4">
            ₹{totalExpense}
          </Typography>
        </Paper>

        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          spacing={2}
          mb={4}
        >
          <TextField
            label="Amount"
            type="number"
            fullWidth
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />

          <TextField
            label="Description"
            fullWidth
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <Button
            variant="contained"
            onClick={handleAddExpense}
            sx={{
              backgroundColor: "#2e7d32",
              minWidth: "150px",
              "&:hover": {
                backgroundColor: "#1b5e20",
              },
            }}
          >
            Add Expense
          </Button>
        </Stack>

        {expenses.length === 0 ? (
          <Typography
            textAlign="center"
            color="text.secondary"
          >
            No expenses added yet.
          </Typography>
        ) : (
          expenses.map((expense, index) => (
            <Paper
              key={index}
              elevation={2}
              sx={{
                p: 2,
                mb: 2,
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                borderRadius: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                >
                  {expense.description}
                </Typography>

                <Typography
                  color="text.secondary"
                >
                  ₹{expense.amount}
                </Typography>
              </Box>

              <IconButton
                onClick={() =>
                  handleDeleteExpense(
                    expense
                  )
                }
                sx={{
                  color: "#d32f2f",
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Paper>
          ))
        )}
      </Paper>
    </Box>
  );
}

export default App;