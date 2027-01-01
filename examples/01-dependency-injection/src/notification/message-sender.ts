// An abstract class, not an interface: interfaces are erased when TypeScript
// compiles, so NestJS would have nothing to look up at runtime.
export abstract class MessageSender {
  abstract send(to: string, text: string): string;
}
