import userTableSchema from "../schema/userTableSchema.js";
import { UserTableName } from "../../configs/tableNames.js";

export default (sequelize) => {
  const User = sequelize.define(UserTableName, userTableSchema);
  return User;
};
