import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../sequelize';

export type ActivityStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'INACTIVE'
  | 'SUSPENDED';

class Activity extends Model {
  public id!: string;
  public title!: string;
  public description!: string | null;
  public activeTime!: string | null;
  public notes!: string | null;
  public imageUrl!: string | null;
  public imageId!: string | null;
  public status!: ActivityStatus;
  public category!: string | null;
  public duration!: string | null;
  public price!: number | null;
  public partnerId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Activity.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    activeTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    imageId: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM(
        'PENDING',
        'ACTIVE',
        'INACTIVE',
        'SUSPENDED'
      ),
      defaultValue: 'PENDING',
      allowNull: false,
    },

    category: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    duration: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    price: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },

    partnerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'activities',
    timestamps: true,
  }
);

export default Activity;
