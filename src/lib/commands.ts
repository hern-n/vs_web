export type CommandFunction = () => void | Promise<void>;

const commandRegistry = new Map<string, CommandFunction>();

export function registerCommand(name: string, fn: CommandFunction): void {
  commandRegistry.set(name, fn);
}

export function executeCommand(name: string): void {
  const fn = commandRegistry.get(name);
  if (fn) {
    fn();
  }
}

export function getCommands(): Map<string, CommandFunction> {
  return commandRegistry;
}
