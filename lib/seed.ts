// // lib/seed.ts
// import bcrypt from 'bcrypt';
// import { sequelize } from './sequelize';
// import { Admin } from './models/admin';
// import Activity from './models/activity'; 

// import './models/associations'; 
// import { Partner } from './models/partner';

// export async function syncDatabase() {
//   try {
//     await sequelize.authenticate();
//     await sequelize.sync({ alter: true });
//     console.log('Database Synced');

//     // Seed initial admin if none
//     const adminCount = await Admin.count();
//     if (adminCount === 0) {
//       const hashedPassword = await bcrypt.hash('password', 10);
//       await Admin.create({
//         name: 'Super Admin',
//         email: 'admin@example.com',
//         password: hashedPassword,
//         role: 'SUPER_ADMIN',
//       });
//       console.log('Initial admin seeded');
//     }
//   } catch (err) {
//     console.error('Sync failed', err);
//   }
// }


// lib/seed.ts
import bcrypt from 'bcrypt';
import { sequelize } from './sequelize';
import { Admin } from './models/admin';
import Activity from './models/activity';
import './models/associations';
import { Partner } from './models/partner';

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Database Synced');

    const adminCount = await Admin.count();
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('password', 10);
      await Admin.create({
        name: 'Super Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'SUPER_ADMIN',
      });
      console.log('Initial admin seeded');
    }

    process.exit(0); // optional but clean
  } catch (err) {
    console.error('Sync failed', err);
    process.exit(1);
  }
}

// 👇 THIS IS WHAT YOU WERE MISSING
syncDatabase();
