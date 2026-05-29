import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Real Madrid CF database...');

  // ── Admin User ────────────────────────────────────────────
  const adminPass = await bcrypt.hash('Admin@1234', 12);
  await prisma.user.upsert({
    where: { email: 'admin@realmadrid.com' },
    update: {},
    create: { name: 'Admin Real Madrid', email: 'admin@realmadrid.com', password: adminPass, role: 'ADMIN' },
  });

  // ── Fan User ──────────────────────────────────────────────
  const fanPass = await bcrypt.hash('Fan@12345', 12);
  await prisma.user.upsert({
    where: { email: 'fan@realmadrid.com' },
    update: {},
    create: { name: 'Madridista Fan', email: 'fan@realmadrid.com', password: fanPass, role: 'FAN' },
  });

  // ── Players ───────────────────────────────────────────────
  const players = [
    { name: 'Thibaut Courtois', jerseyNo: 1, position: 'GK', nationality: 'Belgium', dateOfBirth: new Date('1992-05-11'), goals: 0, assists: 0, matchesPlayed: 18, rating: 8.1, marketValue: '€50M', isActive: true },
    { name: 'Dani Carvajal', jerseyNo: 2, position: 'DEF', nationality: 'Spain', dateOfBirth: new Date('1992-01-11'), goals: 2, assists: 5, matchesPlayed: 20, rating: 7.8, marketValue: '€30M', isActive: true },
    { name: 'Éder Militão', jerseyNo: 3, position: 'DEF', nationality: 'Brazil', dateOfBirth: new Date('1998-01-18'), goals: 3, assists: 1, matchesPlayed: 22, rating: 8.0, marketValue: '€70M', isActive: true },
    { name: 'David Alaba', jerseyNo: 4, position: 'DEF', nationality: 'Austria', dateOfBirth: new Date('1992-06-24'), goals: 1, assists: 3, matchesPlayed: 12, rating: 7.6, marketValue: '€25M', isActive: true },
    { name: 'Ferland Mendy', jerseyNo: 23, position: 'DEF', nationality: 'France', dateOfBirth: new Date('1995-06-08'), goals: 1, assists: 4, matchesPlayed: 19, rating: 7.5, marketValue: '€35M', isActive: true },
    { name: 'Antonio Rüdiger', jerseyNo: 22, position: 'DEF', nationality: 'Germany', dateOfBirth: new Date('1993-03-03'), goals: 4, assists: 1, matchesPlayed: 25, rating: 8.2, marketValue: '€40M', isActive: true },
    { name: 'Luka Modrić', jerseyNo: 10, position: 'MID', nationality: 'Croatia', dateOfBirth: new Date('1985-09-09'), goals: 6, assists: 8, matchesPlayed: 24, rating: 8.4, marketValue: '€8M', isActive: true },
    { name: 'Toni Kroos', jerseyNo: 8, position: 'MID', nationality: 'Germany', dateOfBirth: new Date('1990-01-04'), goals: 5, assists: 12, matchesPlayed: 28, rating: 8.6, marketValue: '€15M', isActive: true },
    { name: 'Federico Valverde', jerseyNo: 15, position: 'MID', nationality: 'Uruguay', dateOfBirth: new Date('1998-07-22'), goals: 9, assists: 7, matchesPlayed: 30, rating: 8.5, marketValue: '€120M', isActive: true },
    { name: 'Aurélien Tchouaméni', jerseyNo: 18, position: 'MID', nationality: 'France', dateOfBirth: new Date('2000-01-27'), goals: 3, assists: 4, matchesPlayed: 26, rating: 7.9, marketValue: '€90M', isActive: true },
    { name: 'Eduardo Camavinga', jerseyNo: 12, position: 'MID', nationality: 'France', dateOfBirth: new Date('2002-11-10'), goals: 2, assists: 5, matchesPlayed: 22, rating: 7.8, marketValue: '€100M', isActive: true },
    { name: 'Jude Bellingham', jerseyNo: 5, position: 'MID', nationality: 'England', dateOfBirth: new Date('2003-06-29'), goals: 23, assists: 13, matchesPlayed: 35, rating: 9.1, marketValue: '€180M', isActive: true },
    { name: 'Vinícius Júnior', jerseyNo: 7, position: 'FWD', nationality: 'Brazil', dateOfBirth: new Date('2000-07-12'), goals: 24, assists: 11, matchesPlayed: 34, rating: 9.0, marketValue: '€200M', isActive: true },
    { name: 'Kylian Mbappé', jerseyNo: 9, position: 'FWD', nationality: 'France', dateOfBirth: new Date('1998-12-20'), goals: 28, assists: 10, matchesPlayed: 33, rating: 9.2, marketValue: '€200M', isActive: true },
    { name: 'Rodrygo Goes', jerseyNo: 11, position: 'FWD', nationality: 'Brazil', dateOfBirth: new Date('2001-01-09'), goals: 14, assists: 9, matchesPlayed: 32, rating: 8.3, marketValue: '€100M', isActive: true },
    { name: 'Brahim Díaz', jerseyNo: 21, position: 'FWD', nationality: 'Spain', dateOfBirth: new Date('1999-08-03'), goals: 7, assists: 6, matchesPlayed: 28, rating: 7.7, marketValue: '€40M', isActive: true },
    { name: 'Andriy Lunin', jerseyNo: 13, position: 'GK', nationality: 'Ukraine', dateOfBirth: new Date('1999-02-11'), goals: 0, assists: 0, matchesPlayed: 10, rating: 7.5, marketValue: '€20M', isActive: true },
    { name: 'Nacho Fernández', jerseyNo: 6, position: 'DEF', nationality: 'Spain', dateOfBirth: new Date('1990-01-18'), goals: 2, assists: 1, matchesPlayed: 15, rating: 7.4, marketValue: '€8M', isActive: true },
  ];

  for (const player of players) {
    await prisma.player.upsert({
      where: { jerseyNo: player.jerseyNo },
      update: player,
      create: player,
    });
  }

  // ── Coaches ────────────────────────────────────────────────
  await prisma.coach.createMany({
    data: [
      {
        name: 'Carlo Ancelotti',
        nationality: 'Italy',
        tenureStart: new Date('2021-06-01'),
        trophies: 5,
        matchesMgd: 180,
        wins: 128,
        losses: 22,
        draws: 30,
        isCurrent: true,
        bio: 'One of the greatest managers in football history. Led Real Madrid to UCL glory in 2021-22 and 2023-24 and La Liga title in 2021-22 and 2023-24. Known for his calm demeanor and tactical flexibility.',
      },
      {
        name: 'Zinedine Zidane',
        nationality: 'France',
        tenureStart: new Date('2016-01-04'),
        tenureEnd: new Date('2021-05-27'),
        trophies: 9,
        matchesMgd: 263,
        wins: 176,
        losses: 37,
        draws: 50,
        isCurrent: false,
        bio: 'Legendary player turned legendary manager. Won 3 consecutive Champions League titles (2016, 2017, 2018) — the only manager to achieve this feat.',
      },
      {
        name: 'José Mourinho',
        nationality: 'Portugal',
        tenureStart: new Date('2010-06-01'),
        tenureEnd: new Date('2013-06-01'),
        trophies: 2,
        matchesMgd: 178,
        wins: 128,
        losses: 20,
        draws: 30,
        isCurrent: false,
        bio: 'The Special One. Led Real Madrid to a record 100-point La Liga season in 2011-12. Known for his tactical masterclasses and motivational skills.',
      },
    ],
  });

  // ── Matches ────────────────────────────────────────────────
  const matches = [
    { opponent: 'FC Barcelona', date: new Date('2024-10-26'), venue: 'Santiago Bernabéu', isHome: true, scoreHome: 4, scoreAway: 0, result: 'WIN', possession: 55, totalShots: 18, fouls: 12, yellowCards: 2, redCards: 0, freeKicks: 8, competition: 'La Liga', timeline: JSON.stringify([{ minute: 12, event: 'GOAL', player: 'Mbappé' }, { minute: 35, event: 'GOAL', player: 'Vinícius' }, { minute: 56, event: 'GOAL', player: 'Bellingham' }, { minute: 75, event: 'GOAL', player: 'Mbappé' }]) },
    { opponent: 'Borussia Dortmund', date: new Date('2024-06-01'), venue: 'Wembley Stadium', isHome: false, scoreHome: 2, scoreAway: 0, result: 'WIN', possession: 51, totalShots: 14, fouls: 8, yellowCards: 1, redCards: 0, freeKicks: 5, competition: 'Champions League', timeline: JSON.stringify([{ minute: 74, event: 'GOAL', player: 'Carvajal' }, { minute: 83, event: 'GOAL', player: 'Vinícius' }]) },
    { opponent: 'Atlético Madrid', date: new Date('2024-09-29'), venue: 'Civitas Metropolitano', isHome: false, scoreHome: 1, scoreAway: 1, result: 'DRAW', possession: 48, totalShots: 11, fouls: 15, yellowCards: 3, redCards: 0, freeKicks: 10, competition: 'La Liga', timeline: JSON.stringify([{ minute: 30, event: 'GOAL', player: 'Bellingham' }, { minute: 70, event: 'YELLOW_CARD', player: 'Rüdiger' }]) },
    { opponent: 'Manchester City', date: new Date('2024-04-09'), venue: 'Etihad Stadium', isHome: false, scoreHome: 3, scoreAway: 3, result: 'DRAW', possession: 44, totalShots: 12, fouls: 9, yellowCards: 2, redCards: 0, freeKicks: 7, competition: 'Champions League', timeline: JSON.stringify([{ minute: 11, event: 'GOAL', player: 'Valverde' }, { minute: 67, event: 'GOAL', player: 'Bellingham' }, { minute: 79, event: 'GOAL', player: 'Bellingham' }]) },
    { opponent: 'Celta Vigo', date: new Date('2024-11-10'), venue: 'Santiago Bernabéu', isHome: true, scoreHome: 2, scoreAway: 1, result: 'WIN', possession: 61, totalShots: 20, fouls: 7, yellowCards: 1, redCards: 0, freeKicks: 4, competition: 'La Liga', timeline: JSON.stringify([{ minute: 25, event: 'GOAL', player: 'Mbappé' }, { minute: 60, event: 'GOAL', player: 'Rodrygo' }]) },
    { opponent: 'AC Milan', date: new Date('2024-11-05'), venue: 'Santiago Bernabéu', isHome: true, scoreHome: 1, scoreAway: 3, result: 'LOSS', possession: 52, totalShots: 15, fouls: 11, yellowCards: 2, redCards: 1, freeKicks: 9, competition: 'Champions League', timeline: JSON.stringify([{ minute: 22, event: 'GOAL', player: 'Bellingham' }, { minute: 55, event: 'RED_CARD', player: 'Rüdiger' }]) },
    { opponent: 'Valencia CF', date: new Date('2024-11-23'), venue: 'Santiago Bernabéu', isHome: true, scoreHome: 2, scoreAway: 0, result: 'WIN', possession: 65, totalShots: 22, fouls: 6, yellowCards: 1, redCards: 0, freeKicks: 3, competition: 'La Liga', timeline: JSON.stringify([{ minute: 18, event: 'GOAL', player: 'Mbappé' }, { minute: 77, event: 'GOAL', player: 'Vinícius' }]) },
    { opponent: 'Liverpool FC', date: new Date('2024-11-27'), venue: 'Anfield', isHome: false, scoreHome: 0, scoreAway: 2, result: 'LOSS', possession: 42, totalShots: 8, fouls: 13, yellowCards: 2, redCards: 0, freeKicks: 11, competition: 'Champions League', timeline: JSON.stringify([{ minute: 52, event: 'YELLOW_CARD', player: 'Tchouaméni' }]) },
    { opponent: 'Real Sociedad', date: new Date('2024-12-07'), venue: 'Santiago Bernabéu', isHome: true, scoreHome: 4, scoreAway: 2, result: 'WIN', possession: 58, totalShots: 19, fouls: 9, yellowCards: 1, redCards: 0, freeKicks: 6, competition: 'La Liga', timeline: JSON.stringify([{ minute: 8, event: 'GOAL', player: 'Mbappé' }, { minute: 34, event: 'GOAL', player: 'Bellingham' }, { minute: 61, event: 'GOAL', player: 'Rodrygo' }, { minute: 88, event: 'GOAL', player: 'Brahim' }]) },
    { opponent: 'Sevilla FC', date: new Date('2024-12-22'), venue: 'Ramón Sánchez-Pizjuán', isHome: false, scoreHome: 3, scoreAway: 1, result: 'WIN', possession: 54, totalShots: 16, fouls: 10, yellowCards: 2, redCards: 0, freeKicks: 7, competition: 'La Liga', timeline: JSON.stringify([{ minute: 20, event: 'GOAL', player: 'Vinícius' }, { minute: 45, event: 'GOAL', player: 'Mbappé' }, { minute: 80, event: 'GOAL', player: 'Valverde' }]) },
  ];

  const createdMatches = [];
  for (const match of matches) {
    const created = await prisma.match.create({ data: match });
    createdMatches.push(created);
  }

  // ── Player Stats ──────────────────────────────────────────
  const mbappe = await prisma.player.findFirst({ where: { name: 'Kylian Mbappé' } });
  const vini = await prisma.player.findFirst({ where: { name: 'Vinícius Júnior' } });
  const jude = await prisma.player.findFirst({ where: { name: 'Jude Bellingham' } });

  if (mbappe && vini && jude && createdMatches.length > 0) {
    await prisma.playerStat.createMany({
      data: [
        { playerId: mbappe.id, matchId: createdMatches[0].id, goals: 2, assists: 0, rating: 9.5, minutesPlayed: 90, yellowCards: 0, redCards: 0 },
        { playerId: vini.id, matchId: createdMatches[0].id, goals: 1, assists: 1, rating: 9.0, minutesPlayed: 85, yellowCards: 0, redCards: 0 },
        { playerId: jude.id, matchId: createdMatches[0].id, goals: 1, assists: 2, rating: 9.2, minutesPlayed: 90, yellowCards: 0, redCards: 0 },
        // Add a few for the second match
        { playerId: mbappe.id, matchId: createdMatches[1].id, goals: 0, assists: 1, rating: 7.8, minutesPlayed: 90, yellowCards: 0, redCards: 0 },
        { playerId: vini.id, matchId: createdMatches[1].id, goals: 1, assists: 0, rating: 8.5, minutesPlayed: 90, yellowCards: 0, redCards: 0 },
      ],
    });
  }

  // ── Fixtures ──────────────────────────────────────────────
  await prisma.fixture.createMany({
    data: [
      { matchId: createdMatches[0].id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', status: 'COMPLETED' },
      { matchId: createdMatches[1].id, isHome: false, stadium: 'Wembley Stadium', location: 'London, England', ticketUrl: 'https://tickets.uefa.com', status: 'COMPLETED' },
      { matchId: createdMatches[4].id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', status: 'COMPLETED' },
      { matchId: createdMatches[6].id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', status: 'COMPLETED' },
      { matchId: createdMatches[8].id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', status: 'COMPLETED' },
    ],
  });

  // Upcoming fixtures (standalone)
  const upcomingMatch1 = await prisma.match.create({
    data: {
      opponent: 'Villarreal CF',
      date: new Date('2025-01-19'),
      venue: 'Santiago Bernabéu',
      isHome: true,
      scoreHome: 0,
      scoreAway: 0,
      result: 'WIN',
      possession: 0,
      totalShots: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      freeKicks: 0,
      competition: 'La Liga',
    },
  });

  const upcomingMatch2 = await prisma.match.create({
    data: {
      opponent: 'RB Salzburg',
      date: new Date('2025-01-22'),
      venue: 'Santiago Bernabéu',
      isHome: true,
      scoreHome: 0,
      scoreAway: 0,
      result: 'WIN',
      possession: 0,
      totalShots: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      freeKicks: 0,
      competition: 'Champions League',
    },
  });

  const upcomingMatch3 = await prisma.match.create({
    data: {
      opponent: 'Getafe CF',
      date: new Date('2025-01-25'),
      venue: 'Coliseum Alfonso Pérez',
      isHome: false,
      scoreHome: 0,
      scoreAway: 0,
      result: 'WIN',
      possession: 0,
      totalShots: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      freeKicks: 0,
      competition: 'La Liga',
    },
  });

  await prisma.fixture.createMany({
    data: [
      { matchId: upcomingMatch1.id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', ticketUrl: 'https://tickets.realmadrid.com', status: 'UPCOMING' },
      { matchId: upcomingMatch2.id, isHome: true, stadium: 'Santiago Bernabéu', location: 'Madrid, Spain', ticketUrl: 'https://tickets.uefa.com', status: 'UPCOMING' },
      { matchId: upcomingMatch3.id, isHome: false, stadium: 'Coliseum Alfonso Pérez', location: 'Getafe, Spain', status: 'UPCOMING' },
    ],
  });

  // ── News ──────────────────────────────────────────────────
  await prisma.news.createMany({
    data: [
      { title: 'Mbappé scores hat-trick in Clásico masterclass', excerpt: 'Kylian Mbappé delivered a stunning performance at Santiago Bernabéu, netting three goals as Real Madrid thrashed Barcelona 4-0 in the most anticipated El Clásico in years.', source: 'Marca', publishedAt: new Date('2024-10-27'), category: 'Match Report' },
      { title: 'Bellingham named Champions League player of the week', excerpt: 'UEFA recognised Jude Bellingham\'s exceptional form with the Champions League Player of the Week award following his two-goal performance against Manchester City.', source: 'UEFA', publishedAt: new Date('2024-11-01'), category: 'Award' },
      { title: 'Ancelotti extends contract until 2026', excerpt: 'Real Madrid announced that manager Carlo Ancelotti has signed a contract extension keeping him at the club until the summer of 2026. The Italian has won 5 trophies with the club in his current spell.', source: 'Real Madrid Official', publishedAt: new Date('2024-11-15'), category: 'Club News' },
      { title: 'Vinícius Jr wins Ballon d\'Or 2024', excerpt: 'Brazilian forward Vinícius Júnior has been awarded the prestigious Ballon d\'Or 2024, becoming only the second Real Madrid player to win the award in the Mbappé era.', source: 'France Football', publishedAt: new Date('2024-10-28'), category: 'Award' },
      { title: 'Santiago Bernabéu named Best Stadium in the World', excerpt: 'The newly renovated Santiago Bernabéu has been named the Best Stadium in the World by the World Football Summit, recognising its revolutionary retractable roof and state-of-the-art facilities.', source: 'World Football Summit', publishedAt: new Date('2024-11-20'), category: 'Club News' },
    ],
  });

  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('📋 Login credentials:');
  console.log('   Admin: admin@realmadrid.com / Admin@1234');
  console.log('   Fan:   fan@realmadrid.com   / Fan@12345');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
