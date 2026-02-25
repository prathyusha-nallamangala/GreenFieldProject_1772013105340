const mongoose = require('mongoose');

const permissionSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

const Permission = mongoose.model('Permission', permissionSchema);

module.exports = Permission;