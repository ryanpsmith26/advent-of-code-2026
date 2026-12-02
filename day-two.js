const calculateRobotDistance = (program) => {
  const waypointPattern = 'roygbv';
  const waypointPatternArr = waypointPattern.split('');
  const startingWaypoint = 'r';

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

const examples = [
  ['obbvb', 16],
  ['roygbv', 11],
  ['vbgyor', 30],
  ['vvvvvv', 35],
];

const allExamplesPass = examples.every(
  ([exampleInput, exampleResult]) =>
    calculateRobotDistance(exampleInput) === exampleResult,
);
console.log(`All examples pass: ${allExamplesPass}`);

const puzzleInput =
  'ryoogvrrgrygvryorrvvyvrogrovvvvvooooggyoorvyrygvyyooggrroororyrorrryooyyvvrovgvyogyvvrvoyorvvrygoryorogoyoyvoogrrrrgyrrorogrovorvoorvoooyggoyrrorovgorgvyyrooyrovyvgggyyooggorrrooorryvyyororrryovrooyrorvooogvyvorygvryyyrrygyrvorogrogorooogvyvyoryvvvryyrvoovvoyrrgrryyyoorrooyoryovoogryvoyrrorgyvoyvoogovoyvroooyyrooyyrrooooryyyvoyryorrgrrrryrrroorgrorryyrovorvgroogogovvovoyogyoyvyvrovgyyovyoogorovovorrogyorrogrvryrvogvyyrgvgrrvgvggoyryrovyroovrroyorgooovroyvgggrrvvvrggorvygogovygrrgogroyygooooyvvggyovorgyovrryrgrrroooyrggovroroorrooyrororrvgogoogyrgoovyrorogroovovoogorgyyyrvooyrgrogooyrvgrvyvrvorogoroogyrroyvrovyoyvyoryorvooorgorvgroryoorvgogyvogrovvovoyovooyoovroyyorrorrrrororvrorrrvoooooyyrrrrvrvrrgrvroovgvrovgooyvoororoovgrvyrgrgryyyvvvrovyoooogroooyvoorrygryrvrrvgvvvryrgorgrooogoyoyoovvyrogygyrvrvrygorogroovovorvyoovgrvgogovryvoogoyogovvrogorroorvyrrvggggogyvvyvvoorrorrvooovyvogggggyyroorgoovrvrvorrryvoooyrrgorovyrvgyyooyrooyrvgvyyyrorvvoryroryrgooooororyyroooyoryryrroyoryyg';

console.log('Result ->', calculateRobotDistance(puzzleInput));
