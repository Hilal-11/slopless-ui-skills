/** An error the CLI expects and can explain. `hint` tells the user what to do next. */
export class CliError extends Error {
  constructor(
    message: string,
    readonly hint?: string,
  ) {
    super(message);
    this.name = "CliError";
  }
}

/** The registry could not be reached, or answered with something we cannot use. */
export class RegistryError extends CliError {
  constructor(message: string, hint?: string) {
    super(message, hint);
    this.name = "RegistryError";
  }
}
