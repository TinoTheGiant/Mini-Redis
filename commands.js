
const store = require('./store');

const commands = {
  PING: () => 'PONG',
  SET: (args) => {
    if (args.length < 2) return new Error('ERR wrong number of arguments for \'set\' command');
    // Simple SET key value, ignoring options for now
    return store.set(args[0], args[1]);
  },
  GET: (args) => {
    if (args.length !== 1) return new Error('ERR wrong number of arguments for \'get\' command');
    return store.get(args[0]);
  },
  DEL: (args) => {
    if (args.length < 1) return new Error('ERR wrong number of arguments for \'del\' command');
    let count = 0;
    for (const key of args) {
        count += store.del(key);
    }
    return count;
    
  }
};

function handleCommand(commandArray) {
  if (!commandArray || commandArray.length === 0) return null;
  const cmd = commandArray[0].toUpperCase();
  const args = commandArray.slice(1);

  if (commands[cmd]) {
    return commands[cmd](args);
  } else {
    return new Error(`ERR unknown command '${cmd}'`);
  }
}

module.exports = { handleCommand };
