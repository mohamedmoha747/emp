const Employee = require('../models/Employee');

// Create employee
exports.createEmployee = async (req, res) => {
  try {
    const { name, email, position, salary } = req.body;
    if (!name || !email || !position || salary == null) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const employee = new Employee({ name, email, position, salary });
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    console.error(err);
    const message = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
    res.status(500).json({ message });
  }
};

// Get all employees
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error(err);
    const message = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
    res.status(500).json({ message });
  }
};

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    console.error(err);
    const message = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
    res.status(500).json({ message });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const { name, email, position, salary } = req.body;
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, email, position, salary },
      { new: true }
    );
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    console.error(err);
    const message = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
    res.status(500).json({ message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    console.error(err);
    const message = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
    res.status(500).json({ message });
  }
};