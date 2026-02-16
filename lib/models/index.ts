import { sequelize } from "../sequelize";
import './admin'
import './partner'
import './activity';
import { defineAssociations } from './associations';

export async function syncDatabase()
{
    await sequelize.authenticate()

    defineAssociations();

    await sequelize.sync({ alter:true})
    console.log("Database Synced")
}