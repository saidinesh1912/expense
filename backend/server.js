const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;  
app.use(cors());
app.use(express.json());
const expenses =[];
app.post('/expenses', (req, res) => {
  const { amount, description } = req.body;
  const expense = { 
    amount, 
    description, 
    date: new Date() };
  expenses.push(expense);
  res.status(201).json({ message: 'Expense recorded successfully',expense});
});
app.get('/expenses', (req, res) => {
  res.json(expenses);
});
app.delete('/expenses',(req,res)=>{
    const {amount,description}=req.body;
    const index=expenses.findIndex(expense=>expense.amount===amount && expense.description===description);  
    if(index!==-1){
        expenses.splice(index,1);
        res.json({message:'Expense deleted successfully'});
    }else{
        res.status(404).json({message:'Expense not found'});
    }
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});