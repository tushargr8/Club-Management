const { prisma } = require('./src/config/database');

async function main() {
  try {
    const user = await prisma.user.findUnique({ where: { email: 'admin@realmadrid.com' } });
    if (!user) return console.log('User not found');
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: '123' }
    });
    console.log('OK');
  } catch(e) {
    console.log('Error:', e.message);
  } finally {
    await prisma.$disconnect();
  }
}
main();
