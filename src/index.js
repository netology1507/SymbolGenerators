import Team from './Team';

const bowman = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 1,
  attack: 40,
  defence: 10,
};

const team = new Team();
team.add(bowman);

for (const member of team) {
  console.log(member.name); // Лучник
}