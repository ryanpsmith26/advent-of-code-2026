const puzzleInput =
  'ryoogvrrgrygvryorrvvyvrogrovvvvvooooggyoorvyrygvyyooggrroororyrorrryooyyvvrovgvyogyvvrvoyorvvrygoryorogoyoyvoogrrrrgyrrorogrovorvoorvoooyggoyrrorovgorgvyyrooyrovyvgggyyooggorrrooorryvyyororrryovrooyrorvooogvyvorygvryyyrrygyrvorogrogorooogvyvyoryvvvryyrvoovvoyrrgrryyyoorrooyoryovoogryvoyrrorgyvoyvoogovoyvroooyyrooyyrrooooryyyvoyryorrgrrrryrrroorgrorryyrovorvgroogogovvovoyogyoyvyvrovgyyovyoogorovovorrogyorrogrvryrvogvyyrgvgrrvgvggoyryrovyroovrroyorgooovroyvgggrrvvvrggorvygogovygrrgogroyygooooyvvggyovorgyovrryrgrrroooyrggovroroorrooyrororrvgogoogyrgoovyrorogroovovoogorgyyyrvooyrgrogooyrvgrvyvrvorogoroogyrroyvrovyoyvyoryorvooorgorvgroryoorvgogyvogrovvovoyovooyoovroyyorrorrrrororvrorrrvoooooyyrrrrvrvrrgrvroovgvrovgooyvoororoovgrvyrgrgryyyvvvrovyoooogroooyvoorrygryrvrrvgvvvryrgorgrooogoyoyoovvyrogygyrvrvrygorogroovovorvyoovgrvgogovryvoogoyogovvrogorroorvyrrvggggogyvvyvvoorrorrvooovyvogggggyyroorgoovrvrvorrryvoooyrrgorovyrvgyyooyrooyrvgvyyyrorvvoryroryrgooooororyyroooyoryryrroyoryyg';

const startingWaypoint = 'r';
const waypointPattern = 'roygbv';
const waypointPatternArr = waypointPattern.split('');

// Part One ---------------------------------------------------------

const calculateRobotDistance = (program) => {
  let robotDistance = 0;
  for (let i = -1; i < program.length - 1; i++) {
    const currentWaypoint = program[i] || startingWaypoint;
    const nextWaypoint = program[i + 1];

    const currentIndexInPattern = waypointPatternArr.findIndex(
      (wp) => wp === currentWaypoint,
    );
    const nextIndexInPattern = waypointPatternArr.findIndex(
      (wp) => wp === nextWaypoint,
    );

    let distanceToNext = nextIndexInPattern - currentIndexInPattern;
    if (distanceToNext <= 0) distanceToNext += 6;
    robotDistance += distanceToNext;
  }

  return robotDistance;
};

const examplesP1 = [
  ['obbvb', 16],
  ['roygbv', 11],
  ['vbgyor', 30],
  ['vvvvvv', 35],
];

const allExamplesPassP1 = examplesP1.every(
  ([exampleInput, exampleResult]) =>
    calculateRobotDistance(exampleInput) === exampleResult,
);
console.log(`allExamplesPassP1: ${allExamplesPassP1}`);
console.log('Result P1 ->', calculateRobotDistance(puzzleInput));

// Part Two -------------------------------------------------------

const rearrangeProgram = (program) => {
  const waypointCounts = program.split('').reduce(
    (_waypointCounts, waypoint) => ({
      ..._waypointCounts,
      [waypoint]: _waypointCounts[waypoint] + 1,
    }),
    { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 },
  );

  let rearranged = '';
  for (let i = -1; i < program.length - 1; i++) {
    const currentWaypoint = rearranged[i] || startingWaypoint;
    const currentIndexInPattern = waypointPatternArr.findIndex(
      (wp) => wp === currentWaypoint,
    );

    let furthestCandidate = { winner: null, distance: 0 };
    waypointPatternArr.forEach((candidate, j) => {
      if (waypointCounts[candidate] === 0) return;

      let distanceToCandidate = j - currentIndexInPattern;
      if (distanceToCandidate <= 0) distanceToCandidate += 6;

      if (distanceToCandidate > furthestCandidate.distance) {
        furthestCandidate = {
          winner: waypointPatternArr[j],
          distance: distanceToCandidate,
        };
      }
    });

    rearranged += furthestCandidate.winner;
    waypointCounts[furthestCandidate.winner] =
      waypointCounts[furthestCandidate.winner] - 1;
  }

  return rearranged;
};

const examplesP2 = [
  ['vrvbvg', 33],
  ['groovyyoyo', 55],
  ['roygbvroygbvroygbv', 103],
];

const allExamplesPassP2 = examplesP2.every(
  ([exampleInput, exampleResult]) =>
    calculateRobotDistance(rearrangeProgram(exampleInput)) === exampleResult,
);
console.log(`allExamplesPassP2: ${allExamplesPassP2}`);
console.log(
  'Result P2 ->',
  calculateRobotDistance(rearrangeProgram(puzzleInput)),
);
