const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    name: String,
    position: String,
    department: String,
    email: String
});

module.exports = mongoose.model('Employee', EmployeeSchema);