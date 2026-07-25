/**
 * Requires deno.json settings:
 *   - compilerOptions.lib: ["deno.unstable"]
 *   - unstable: ["kv"]
 */

export type IKeyValueStore = Deno.Kv;

export class KeyValueStore {
  static #instance: IKeyValueStore;

  private constructor() {}

  public static async instance(
    denoKvDatabaseId: string,
  ): Promise<IKeyValueStore> {
    if (!KeyValueStore.#instance) {
      KeyValueStore.#instance = denoKvDatabaseId
        ? await Deno.openKv(denoKvDatabaseId)
        : await Deno.openKv();
    }

    return KeyValueStore.#instance;
  }
}
