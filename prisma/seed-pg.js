require('dotenv').config({ path: '.env.local' });
const { Client } = require('pg');

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  try {
    const pwd = '$2b$10$2ikmiFeQZ3lzKz3bxQXRE.KvWgJX9JRuiQvjP4d9gSD4jnciH0BKq';
    const id = require('crypto').randomUUID();

    await client.query(
      'INSERT INTO "User" (id,name,email,"passwordHash",role,"createdAt","updatedAt") VALUES ($1,$2,$3,$4,$5,now(),now()) ON CONFLICT (email) DO NOTHING',
      [id, 'Admin', 'admin@eblindstore.com', pwd, 'admin']
    ); 

    const settingId = require('crypto').randomUUID();
    await client.query(
      'INSERT INTO "SiteSetting" (id,"businessName",phone,email,address,"serviceArea","createdAt","updatedAt") VALUES ($1,$2,$3,$4,$5,$6,now(),now()) ON CONFLICT ("businessName") DO NOTHING',
      [settingId, 'EBlind Store Chicago', '+1 312 998 9594', 'info@eblindstore.com', 'Chicago / Franklin Park area', 'Chicago and surrounding suburbs']
    );

    console.log('PG seed completed');
  } catch (err) {
    console.error('PG seed error:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
