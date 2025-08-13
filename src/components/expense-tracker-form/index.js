import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addExpense,
  changeInput,
  deleteExpense,
  editExpenseSave,
  setFilterCategory,
} from "../../redux/slices/expense.slice";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const columns = [
  { id: "Description", label: "description" },
  { id: "Amount", label: "amount" },
  {
    id: "Category",
    label: "category",
  },
  {
    id: "Date",
    label: "date",
  },
  {
    id: "Actions",
    label: "actions",
  },
];

const fields = [
  { label: "Description", type: "text", key: "description" },
  { label: "Amount", type: "number", key: "amount" },
  { label: "Category", type: "select", key: "category" },
];

const ExpenseTracker = () => {
  const { input, categories, expenses, filterCategory } = useSelector(
    (state) => state.expense
  );
  const [editExpense, setEditExpense] = useState(null);
  const dispatch = useDispatch();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const filteredExpenses =
    filterCategory === "All categories"
      ? expenses
      : expenses.filter((fil) => fil.category === filterCategory);

  const totalAmount = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const handleEditOpen = (expenseItem) => {
    setEditExpense({ ...expenseItem });
  };

  const handleEditSave = () => {
    if (editExpense.description && editExpense.amount && editExpense.category) {
      dispatch(
        editExpenseSave({
          id: editExpense.id,
          description: editExpense.description,
          amount: editExpense.amount,
          category: editExpense.category,
        })
      );
      setEditExpense(null);
    }
  };

  return (
    <>
      <Grid size={12} p={3}>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Expense Tracker
        </Typography>
      </Grid>

      <Grid container size={12} pl={3} spacing={2}>
        {fields.map((item) => (
          <Grid size={3} key={item.key} display="flex" flexDirection="column">
            <Typography variant="body1" gutterBottom>
              {item.label}
            </Typography>
            {item.type === "select" ? (
              <FormControl sx={{ minWidth: 80 }} size="small">
                <Select
                  labelId="demo-simple-select-autowidth-label"
                  id="demo-simple-select-autowidth"
                  type={item.type}
                  value={input[item.key] || ""}
                  onChange={(e) =>
                    dispatch(
                      changeInput({
                        field: item.key,
                        value: e.target.value,
                      })
                    )
                  }
                  autoWidth
                  size="small"
                  displayEmpty
                  renderValue={(selected) => {
                    return selected ? selected : <em>Select</em>;
                  }}
                >
                  <MenuItem value="" disabled>
                    Select category
                  </MenuItem>
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ) : (
              <TextField
                size="small"
                type={item.type}
                value={input[item.key] || ""}
                onChange={(e) =>
                  dispatch(
                    changeInput({ field: item.key, value: e.target.value })
                  )
                }
              />
            )}
          </Grid>
        ))}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="contained"
            sx={{
              height: "40px",
            }}
            onClick={() => dispatch(addExpense())}
          >
            Add Expense
          </Button>
        </Box>
      </Grid>

      <Grid size={12} p={3}>
        <Typography variant="body1" gutterBottom>
          Filter Category
        </Typography>
        <FormControl sx={{ minWidth: 120 }} size="small">
          <Select
            labelId="demo-simple-select-autowidth-label"
            id="demo-simple-select-autowidth"
            value={filterCategory}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
            autoWidth
            size="small"
            displayEmpty
            renderValue={(selected) => {
              return selected ? selected : <em>All categories</em>;
            }}
          >
            <MenuItem value="" disabled>
              Select category
            </MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid size={12} pl={3}>
        <Typography variant="h6">
          <span style={{ fontWeight: "bold" }}>Total:</span> $
          {totalAmount.toFixed(2)}
        </Typography>
      </Grid>

      <Grid size={12} m={3} sx={{ border: "1px solid #ccc" }}>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth, fontWeight: "bold" }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((item, index) => (
                    <TableRow hover role="checkbox" tabIndex={-1} key={index}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.amount}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        {new Date(item.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditOpen(item)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          onClick={() => dispatch(deleteExpense(item.id))}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow tabIndex={-1}>
                    <TableCell colSpan={columns.length} align="center">
                      No data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      <Dialog
        fullScreen={fullScreen}
        open={!!editExpense}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">Edit Expense</DialogTitle>
        <DialogContent>
          {fields.map((item) => (
            <Grid
              size={12}
              key={item.key}
              display="flex"
              flexDirection="column"
            >
              <Typography variant="body1" gutterBottom>
                {item.label}
              </Typography>
              {item.type === "select" ? (
                <FormControl sx={{ minWidth: 80 }} size="small">
                  <Select
                    labelId="demo-simple-select-autowidth-label"
                    id="demo-simple-select-autowidth"
                    type={item.type}
                    value={editExpense?.[item.key] || ""}
                    onChange={(e) =>
                      setEditExpense({
                        ...editExpense,
                        [item.key]: e.target.value,
                      })
                    }
                    autoWidth
                    size="small"
                  >
                    <MenuItem value="" disabled>
                      Select category
                    </MenuItem>
                    {categories.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              ) : (
                <TextField
                  size="small"
                  type={item.type}
                  value={editExpense?.[item.key] || ""}
                  onChange={(e) =>
                    setEditExpense({
                      ...editExpense,
                      [item.key]: e.target.value,
                    })
                  }
                />
              )}
            </Grid>
          ))}
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            size="small"
            color="error"
            onClick={() => setEditExpense(null)}
          >
            Cancel
          </Button>
          <Button variant="contained" size="small" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ExpenseTracker;
