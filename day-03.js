const mapTrees = (grid) => {
  let treeMap = {};
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y].split('');
    for (let x = 0; x < row.length; x++) {
      const isTree = row[x] === '#';
      if (isTree) {
        treeMap[`${x},${y}`] = '🎄';
      }
    }
  }

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y].split('');
  }

  return treeMap;
};

const exampleInput = [
  '#..#',
  '.##.',
  '.##.',
  '#..#',
  // ...
  // ...
  // ...
  // ...
];
mapTrees(exampleInput);
