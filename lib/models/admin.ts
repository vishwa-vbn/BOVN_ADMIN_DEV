// lib/models/admin.ts
import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../sequelize';

export class Admin extends Model {
  declare id: string;
  declare name: string;
  declare email: string;
  declare password: string;
  declare role: 'SUPER_ADMIN' | 'ADMIN';
  declare isActive: boolean;
  declare resetToken: string | null;
  declare resetTokenExpiry: Date | null;
}

Admin.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('SUPER_ADMIN', 'ADMIN'), defaultValue: 'ADMIN' },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    resetToken: { type: DataTypes.STRING, allowNull: true },
    resetTokenExpiry: { type: DataTypes.DATE, allowNull: true },
  },
  { sequelize, tableName: 'admins' }
);