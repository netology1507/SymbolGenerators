class Team {
  constructor() {
    this.members = [];
  }

  add(member) {
    if (this.members.includes(member)) {
      throw new Error('Персонаж уже в команде');
    }
    this.members.push(member);
  }

  *[Symbol.iterator]() {
    for (const member of this.members) {
      yield member;
    }
  }
}

export default Team;