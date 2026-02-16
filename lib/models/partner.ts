// lib/models/partner.ts
import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../sequelize';


export class Partner extends Model {
  declare id: string;
  declare businessName: string;
  declare partnerType: 'INDIVIDUAL' | 'BUSINESS';
  declare email: string;
  declare phone: string;
  declare city: string | null;
  declare address: string | null;
  declare status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED' | 'EXPIRED';
  declare subscriptionPlan: string | null;
  declare subscriptionStart: Date | null;
  declare subscriptionEnd: Date | null;
  declare bookingLimit: number | null;
  declare bookingsUsed: number;
  declare commissionPercent: number | null;
}

Partner.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    businessName: { type: DataTypes.STRING, allowNull: false },
    partnerType: { type: DataTypes.ENUM('INDIVIDUAL', 'BUSINESS'), allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    city: DataTypes.STRING,
    address: DataTypes.STRING,
    status: { type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED', 'EXPIRED'), defaultValue: 'PENDING' },
    subscriptionPlan: DataTypes.STRING,
    subscriptionStart: DataTypes.DATE,
    subscriptionEnd: DataTypes.DATE,
    bookingLimit: DataTypes.INTEGER,
    bookingsUsed: { type: DataTypes.INTEGER, defaultValue: 0 },
    commissionPercent: DataTypes.FLOAT,
  },
  { sequelize, tableName: 'partners' }
);


