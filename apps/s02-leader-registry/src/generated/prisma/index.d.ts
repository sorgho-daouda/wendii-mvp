
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model LeaderProposal
 * 
 */
export type LeaderProposal = $Result.DefaultSelection<Prisma.$LeaderProposalPayload>
/**
 * Model LeaderAcceptance
 * 
 */
export type LeaderAcceptance = $Result.DefaultSelection<Prisma.$LeaderAcceptancePayload>
/**
 * Model ArbitrageResult
 * 
 */
export type ArbitrageResult = $Result.DefaultSelection<Prisma.$ArbitrageResultPayload>
/**
 * Model LeaderCapacity
 * 
 */
export type LeaderCapacity = $Result.DefaultSelection<Prisma.$LeaderCapacityPayload>
/**
 * Model ConflictDeclaration
 * 
 */
export type ConflictDeclaration = $Result.DefaultSelection<Prisma.$ConflictDeclarationPayload>
/**
 * Model Appeal
 * 
 */
export type Appeal = $Result.DefaultSelection<Prisma.$AppealPayload>
/**
 * Model OutboxEntry
 * 
 */
export type OutboxEntry = $Result.DefaultSelection<Prisma.$OutboxEntryPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more LeaderProposals
 * const leaderProposals = await prisma.leaderProposal.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more LeaderProposals
   * const leaderProposals = await prisma.leaderProposal.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.leaderProposal`: Exposes CRUD operations for the **LeaderProposal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LeaderProposals
    * const leaderProposals = await prisma.leaderProposal.findMany()
    * ```
    */
  get leaderProposal(): Prisma.LeaderProposalDelegate<ExtArgs>;

  /**
   * `prisma.leaderAcceptance`: Exposes CRUD operations for the **LeaderAcceptance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LeaderAcceptances
    * const leaderAcceptances = await prisma.leaderAcceptance.findMany()
    * ```
    */
  get leaderAcceptance(): Prisma.LeaderAcceptanceDelegate<ExtArgs>;

  /**
   * `prisma.arbitrageResult`: Exposes CRUD operations for the **ArbitrageResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArbitrageResults
    * const arbitrageResults = await prisma.arbitrageResult.findMany()
    * ```
    */
  get arbitrageResult(): Prisma.ArbitrageResultDelegate<ExtArgs>;

  /**
   * `prisma.leaderCapacity`: Exposes CRUD operations for the **LeaderCapacity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LeaderCapacities
    * const leaderCapacities = await prisma.leaderCapacity.findMany()
    * ```
    */
  get leaderCapacity(): Prisma.LeaderCapacityDelegate<ExtArgs>;

  /**
   * `prisma.conflictDeclaration`: Exposes CRUD operations for the **ConflictDeclaration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConflictDeclarations
    * const conflictDeclarations = await prisma.conflictDeclaration.findMany()
    * ```
    */
  get conflictDeclaration(): Prisma.ConflictDeclarationDelegate<ExtArgs>;

  /**
   * `prisma.appeal`: Exposes CRUD operations for the **Appeal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Appeals
    * const appeals = await prisma.appeal.findMany()
    * ```
    */
  get appeal(): Prisma.AppealDelegate<ExtArgs>;

  /**
   * `prisma.outboxEntry`: Exposes CRUD operations for the **OutboxEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutboxEntries
    * const outboxEntries = await prisma.outboxEntry.findMany()
    * ```
    */
  get outboxEntry(): Prisma.OutboxEntryDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    LeaderProposal: 'LeaderProposal',
    LeaderAcceptance: 'LeaderAcceptance',
    ArbitrageResult: 'ArbitrageResult',
    LeaderCapacity: 'LeaderCapacity',
    ConflictDeclaration: 'ConflictDeclaration',
    Appeal: 'Appeal',
    OutboxEntry: 'OutboxEntry'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "leaderProposal" | "leaderAcceptance" | "arbitrageResult" | "leaderCapacity" | "conflictDeclaration" | "appeal" | "outboxEntry"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      LeaderProposal: {
        payload: Prisma.$LeaderProposalPayload<ExtArgs>
        fields: Prisma.LeaderProposalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeaderProposalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeaderProposalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          findFirst: {
            args: Prisma.LeaderProposalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeaderProposalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          findMany: {
            args: Prisma.LeaderProposalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>[]
          }
          create: {
            args: Prisma.LeaderProposalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          createMany: {
            args: Prisma.LeaderProposalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeaderProposalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>[]
          }
          delete: {
            args: Prisma.LeaderProposalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          update: {
            args: Prisma.LeaderProposalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          deleteMany: {
            args: Prisma.LeaderProposalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeaderProposalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LeaderProposalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderProposalPayload>
          }
          aggregate: {
            args: Prisma.LeaderProposalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeaderProposal>
          }
          groupBy: {
            args: Prisma.LeaderProposalGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeaderProposalGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeaderProposalCountArgs<ExtArgs>
            result: $Utils.Optional<LeaderProposalCountAggregateOutputType> | number
          }
        }
      }
      LeaderAcceptance: {
        payload: Prisma.$LeaderAcceptancePayload<ExtArgs>
        fields: Prisma.LeaderAcceptanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeaderAcceptanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeaderAcceptanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          findFirst: {
            args: Prisma.LeaderAcceptanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeaderAcceptanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          findMany: {
            args: Prisma.LeaderAcceptanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>[]
          }
          create: {
            args: Prisma.LeaderAcceptanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          createMany: {
            args: Prisma.LeaderAcceptanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeaderAcceptanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>[]
          }
          delete: {
            args: Prisma.LeaderAcceptanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          update: {
            args: Prisma.LeaderAcceptanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          deleteMany: {
            args: Prisma.LeaderAcceptanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeaderAcceptanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LeaderAcceptanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderAcceptancePayload>
          }
          aggregate: {
            args: Prisma.LeaderAcceptanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeaderAcceptance>
          }
          groupBy: {
            args: Prisma.LeaderAcceptanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeaderAcceptanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeaderAcceptanceCountArgs<ExtArgs>
            result: $Utils.Optional<LeaderAcceptanceCountAggregateOutputType> | number
          }
        }
      }
      ArbitrageResult: {
        payload: Prisma.$ArbitrageResultPayload<ExtArgs>
        fields: Prisma.ArbitrageResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArbitrageResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArbitrageResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          findFirst: {
            args: Prisma.ArbitrageResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArbitrageResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          findMany: {
            args: Prisma.ArbitrageResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>[]
          }
          create: {
            args: Prisma.ArbitrageResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          createMany: {
            args: Prisma.ArbitrageResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArbitrageResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>[]
          }
          delete: {
            args: Prisma.ArbitrageResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          update: {
            args: Prisma.ArbitrageResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          deleteMany: {
            args: Prisma.ArbitrageResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArbitrageResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArbitrageResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArbitrageResultPayload>
          }
          aggregate: {
            args: Prisma.ArbitrageResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArbitrageResult>
          }
          groupBy: {
            args: Prisma.ArbitrageResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArbitrageResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArbitrageResultCountArgs<ExtArgs>
            result: $Utils.Optional<ArbitrageResultCountAggregateOutputType> | number
          }
        }
      }
      LeaderCapacity: {
        payload: Prisma.$LeaderCapacityPayload<ExtArgs>
        fields: Prisma.LeaderCapacityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeaderCapacityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeaderCapacityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          findFirst: {
            args: Prisma.LeaderCapacityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeaderCapacityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          findMany: {
            args: Prisma.LeaderCapacityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>[]
          }
          create: {
            args: Prisma.LeaderCapacityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          createMany: {
            args: Prisma.LeaderCapacityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeaderCapacityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>[]
          }
          delete: {
            args: Prisma.LeaderCapacityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          update: {
            args: Prisma.LeaderCapacityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          deleteMany: {
            args: Prisma.LeaderCapacityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeaderCapacityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LeaderCapacityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderCapacityPayload>
          }
          aggregate: {
            args: Prisma.LeaderCapacityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeaderCapacity>
          }
          groupBy: {
            args: Prisma.LeaderCapacityGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeaderCapacityGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeaderCapacityCountArgs<ExtArgs>
            result: $Utils.Optional<LeaderCapacityCountAggregateOutputType> | number
          }
        }
      }
      ConflictDeclaration: {
        payload: Prisma.$ConflictDeclarationPayload<ExtArgs>
        fields: Prisma.ConflictDeclarationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConflictDeclarationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConflictDeclarationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          findFirst: {
            args: Prisma.ConflictDeclarationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConflictDeclarationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          findMany: {
            args: Prisma.ConflictDeclarationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>[]
          }
          create: {
            args: Prisma.ConflictDeclarationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          createMany: {
            args: Prisma.ConflictDeclarationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConflictDeclarationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>[]
          }
          delete: {
            args: Prisma.ConflictDeclarationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          update: {
            args: Prisma.ConflictDeclarationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          deleteMany: {
            args: Prisma.ConflictDeclarationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConflictDeclarationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ConflictDeclarationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConflictDeclarationPayload>
          }
          aggregate: {
            args: Prisma.ConflictDeclarationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConflictDeclaration>
          }
          groupBy: {
            args: Prisma.ConflictDeclarationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConflictDeclarationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConflictDeclarationCountArgs<ExtArgs>
            result: $Utils.Optional<ConflictDeclarationCountAggregateOutputType> | number
          }
        }
      }
      Appeal: {
        payload: Prisma.$AppealPayload<ExtArgs>
        fields: Prisma.AppealFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AppealFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AppealFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          findFirst: {
            args: Prisma.AppealFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AppealFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          findMany: {
            args: Prisma.AppealFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>[]
          }
          create: {
            args: Prisma.AppealCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          createMany: {
            args: Prisma.AppealCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AppealCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>[]
          }
          delete: {
            args: Prisma.AppealDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          update: {
            args: Prisma.AppealUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          deleteMany: {
            args: Prisma.AppealDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AppealUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AppealUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppealPayload>
          }
          aggregate: {
            args: Prisma.AppealAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAppeal>
          }
          groupBy: {
            args: Prisma.AppealGroupByArgs<ExtArgs>
            result: $Utils.Optional<AppealGroupByOutputType>[]
          }
          count: {
            args: Prisma.AppealCountArgs<ExtArgs>
            result: $Utils.Optional<AppealCountAggregateOutputType> | number
          }
        }
      }
      OutboxEntry: {
        payload: Prisma.$OutboxEntryPayload<ExtArgs>
        fields: Prisma.OutboxEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutboxEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutboxEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          findFirst: {
            args: Prisma.OutboxEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutboxEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          findMany: {
            args: Prisma.OutboxEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>[]
          }
          create: {
            args: Prisma.OutboxEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          createMany: {
            args: Prisma.OutboxEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutboxEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>[]
          }
          delete: {
            args: Prisma.OutboxEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          update: {
            args: Prisma.OutboxEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          deleteMany: {
            args: Prisma.OutboxEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutboxEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OutboxEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEntryPayload>
          }
          aggregate: {
            args: Prisma.OutboxEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutboxEntry>
          }
          groupBy: {
            args: Prisma.OutboxEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutboxEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutboxEntryCountArgs<ExtArgs>
            result: $Utils.Optional<OutboxEntryCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type LeaderProposalCountOutputType
   */

  export type LeaderProposalCountOutputType = {
    acceptances: number
  }

  export type LeaderProposalCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    acceptances?: boolean | LeaderProposalCountOutputTypeCountAcceptancesArgs
  }

  // Custom InputTypes
  /**
   * LeaderProposalCountOutputType without action
   */
  export type LeaderProposalCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposalCountOutputType
     */
    select?: LeaderProposalCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LeaderProposalCountOutputType without action
   */
  export type LeaderProposalCountOutputTypeCountAcceptancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderAcceptanceWhereInput
  }


  /**
   * Models
   */

  /**
   * Model LeaderProposal
   */

  export type AggregateLeaderProposal = {
    _count: LeaderProposalCountAggregateOutputType | null
    _min: LeaderProposalMinAggregateOutputType | null
    _max: LeaderProposalMaxAggregateOutputType | null
  }

  export type LeaderProposalMinAggregateOutputType = {
    id: string | null
    dossierId: string | null
    branch: string | null
    category: string | null
    scenarioType: string | null
    status: string | null
    sentAt: Date | null
    windowOpensAt: Date | null
    windowClosesAt: Date | null
    fastTrack: boolean | null
    designatedId: string | null
    arbitrageSeed: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LeaderProposalMaxAggregateOutputType = {
    id: string | null
    dossierId: string | null
    branch: string | null
    category: string | null
    scenarioType: string | null
    status: string | null
    sentAt: Date | null
    windowOpensAt: Date | null
    windowClosesAt: Date | null
    fastTrack: boolean | null
    designatedId: string | null
    arbitrageSeed: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LeaderProposalCountAggregateOutputType = {
    id: number
    dossierId: number
    branch: number
    category: number
    scenarioType: number
    status: number
    sentAt: number
    windowOpensAt: number
    windowClosesAt: number
    fastTrack: number
    designatedId: number
    arbitrageSeed: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LeaderProposalMinAggregateInputType = {
    id?: true
    dossierId?: true
    branch?: true
    category?: true
    scenarioType?: true
    status?: true
    sentAt?: true
    windowOpensAt?: true
    windowClosesAt?: true
    fastTrack?: true
    designatedId?: true
    arbitrageSeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LeaderProposalMaxAggregateInputType = {
    id?: true
    dossierId?: true
    branch?: true
    category?: true
    scenarioType?: true
    status?: true
    sentAt?: true
    windowOpensAt?: true
    windowClosesAt?: true
    fastTrack?: true
    designatedId?: true
    arbitrageSeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LeaderProposalCountAggregateInputType = {
    id?: true
    dossierId?: true
    branch?: true
    category?: true
    scenarioType?: true
    status?: true
    sentAt?: true
    windowOpensAt?: true
    windowClosesAt?: true
    fastTrack?: true
    designatedId?: true
    arbitrageSeed?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LeaderProposalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderProposal to aggregate.
     */
    where?: LeaderProposalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderProposals to fetch.
     */
    orderBy?: LeaderProposalOrderByWithRelationInput | LeaderProposalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeaderProposalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderProposals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderProposals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LeaderProposals
    **/
    _count?: true | LeaderProposalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeaderProposalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeaderProposalMaxAggregateInputType
  }

  export type GetLeaderProposalAggregateType<T extends LeaderProposalAggregateArgs> = {
        [P in keyof T & keyof AggregateLeaderProposal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeaderProposal[P]>
      : GetScalarType<T[P], AggregateLeaderProposal[P]>
  }




  export type LeaderProposalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderProposalWhereInput
    orderBy?: LeaderProposalOrderByWithAggregationInput | LeaderProposalOrderByWithAggregationInput[]
    by: LeaderProposalScalarFieldEnum[] | LeaderProposalScalarFieldEnum
    having?: LeaderProposalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeaderProposalCountAggregateInputType | true
    _min?: LeaderProposalMinAggregateInputType
    _max?: LeaderProposalMaxAggregateInputType
  }

  export type LeaderProposalGroupByOutputType = {
    id: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status: string
    sentAt: Date | null
    windowOpensAt: Date | null
    windowClosesAt: Date | null
    fastTrack: boolean
    designatedId: string | null
    arbitrageSeed: string | null
    createdAt: Date
    updatedAt: Date
    _count: LeaderProposalCountAggregateOutputType | null
    _min: LeaderProposalMinAggregateOutputType | null
    _max: LeaderProposalMaxAggregateOutputType | null
  }

  type GetLeaderProposalGroupByPayload<T extends LeaderProposalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeaderProposalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeaderProposalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeaderProposalGroupByOutputType[P]>
            : GetScalarType<T[P], LeaderProposalGroupByOutputType[P]>
        }
      >
    >


  export type LeaderProposalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dossierId?: boolean
    branch?: boolean
    category?: boolean
    scenarioType?: boolean
    status?: boolean
    sentAt?: boolean
    windowOpensAt?: boolean
    windowClosesAt?: boolean
    fastTrack?: boolean
    designatedId?: boolean
    arbitrageSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    acceptances?: boolean | LeaderProposal$acceptancesArgs<ExtArgs>
    result?: boolean | LeaderProposal$resultArgs<ExtArgs>
    _count?: boolean | LeaderProposalCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["leaderProposal"]>

  export type LeaderProposalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dossierId?: boolean
    branch?: boolean
    category?: boolean
    scenarioType?: boolean
    status?: boolean
    sentAt?: boolean
    windowOpensAt?: boolean
    windowClosesAt?: boolean
    fastTrack?: boolean
    designatedId?: boolean
    arbitrageSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leaderProposal"]>

  export type LeaderProposalSelectScalar = {
    id?: boolean
    dossierId?: boolean
    branch?: boolean
    category?: boolean
    scenarioType?: boolean
    status?: boolean
    sentAt?: boolean
    windowOpensAt?: boolean
    windowClosesAt?: boolean
    fastTrack?: boolean
    designatedId?: boolean
    arbitrageSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LeaderProposalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    acceptances?: boolean | LeaderProposal$acceptancesArgs<ExtArgs>
    result?: boolean | LeaderProposal$resultArgs<ExtArgs>
    _count?: boolean | LeaderProposalCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LeaderProposalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $LeaderProposalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LeaderProposal"
    objects: {
      acceptances: Prisma.$LeaderAcceptancePayload<ExtArgs>[]
      result: Prisma.$ArbitrageResultPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      dossierId: string
      branch: string
      category: string
      scenarioType: string
      status: string
      sentAt: Date | null
      windowOpensAt: Date | null
      windowClosesAt: Date | null
      fastTrack: boolean
      designatedId: string | null
      arbitrageSeed: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["leaderProposal"]>
    composites: {}
  }

  type LeaderProposalGetPayload<S extends boolean | null | undefined | LeaderProposalDefaultArgs> = $Result.GetResult<Prisma.$LeaderProposalPayload, S>

  type LeaderProposalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LeaderProposalFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LeaderProposalCountAggregateInputType | true
    }

  export interface LeaderProposalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LeaderProposal'], meta: { name: 'LeaderProposal' } }
    /**
     * Find zero or one LeaderProposal that matches the filter.
     * @param {LeaderProposalFindUniqueArgs} args - Arguments to find a LeaderProposal
     * @example
     * // Get one LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeaderProposalFindUniqueArgs>(args: SelectSubset<T, LeaderProposalFindUniqueArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LeaderProposal that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LeaderProposalFindUniqueOrThrowArgs} args - Arguments to find a LeaderProposal
     * @example
     * // Get one LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeaderProposalFindUniqueOrThrowArgs>(args: SelectSubset<T, LeaderProposalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LeaderProposal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalFindFirstArgs} args - Arguments to find a LeaderProposal
     * @example
     * // Get one LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeaderProposalFindFirstArgs>(args?: SelectSubset<T, LeaderProposalFindFirstArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LeaderProposal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalFindFirstOrThrowArgs} args - Arguments to find a LeaderProposal
     * @example
     * // Get one LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeaderProposalFindFirstOrThrowArgs>(args?: SelectSubset<T, LeaderProposalFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LeaderProposals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LeaderProposals
     * const leaderProposals = await prisma.leaderProposal.findMany()
     * 
     * // Get first 10 LeaderProposals
     * const leaderProposals = await prisma.leaderProposal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const leaderProposalWithIdOnly = await prisma.leaderProposal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LeaderProposalFindManyArgs>(args?: SelectSubset<T, LeaderProposalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LeaderProposal.
     * @param {LeaderProposalCreateArgs} args - Arguments to create a LeaderProposal.
     * @example
     * // Create one LeaderProposal
     * const LeaderProposal = await prisma.leaderProposal.create({
     *   data: {
     *     // ... data to create a LeaderProposal
     *   }
     * })
     * 
     */
    create<T extends LeaderProposalCreateArgs>(args: SelectSubset<T, LeaderProposalCreateArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LeaderProposals.
     * @param {LeaderProposalCreateManyArgs} args - Arguments to create many LeaderProposals.
     * @example
     * // Create many LeaderProposals
     * const leaderProposal = await prisma.leaderProposal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeaderProposalCreateManyArgs>(args?: SelectSubset<T, LeaderProposalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LeaderProposals and returns the data saved in the database.
     * @param {LeaderProposalCreateManyAndReturnArgs} args - Arguments to create many LeaderProposals.
     * @example
     * // Create many LeaderProposals
     * const leaderProposal = await prisma.leaderProposal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LeaderProposals and only return the `id`
     * const leaderProposalWithIdOnly = await prisma.leaderProposal.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeaderProposalCreateManyAndReturnArgs>(args?: SelectSubset<T, LeaderProposalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LeaderProposal.
     * @param {LeaderProposalDeleteArgs} args - Arguments to delete one LeaderProposal.
     * @example
     * // Delete one LeaderProposal
     * const LeaderProposal = await prisma.leaderProposal.delete({
     *   where: {
     *     // ... filter to delete one LeaderProposal
     *   }
     * })
     * 
     */
    delete<T extends LeaderProposalDeleteArgs>(args: SelectSubset<T, LeaderProposalDeleteArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LeaderProposal.
     * @param {LeaderProposalUpdateArgs} args - Arguments to update one LeaderProposal.
     * @example
     * // Update one LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeaderProposalUpdateArgs>(args: SelectSubset<T, LeaderProposalUpdateArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LeaderProposals.
     * @param {LeaderProposalDeleteManyArgs} args - Arguments to filter LeaderProposals to delete.
     * @example
     * // Delete a few LeaderProposals
     * const { count } = await prisma.leaderProposal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeaderProposalDeleteManyArgs>(args?: SelectSubset<T, LeaderProposalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeaderProposals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LeaderProposals
     * const leaderProposal = await prisma.leaderProposal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeaderProposalUpdateManyArgs>(args: SelectSubset<T, LeaderProposalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LeaderProposal.
     * @param {LeaderProposalUpsertArgs} args - Arguments to update or create a LeaderProposal.
     * @example
     * // Update or create a LeaderProposal
     * const leaderProposal = await prisma.leaderProposal.upsert({
     *   create: {
     *     // ... data to create a LeaderProposal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LeaderProposal we want to update
     *   }
     * })
     */
    upsert<T extends LeaderProposalUpsertArgs>(args: SelectSubset<T, LeaderProposalUpsertArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LeaderProposals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalCountArgs} args - Arguments to filter LeaderProposals to count.
     * @example
     * // Count the number of LeaderProposals
     * const count = await prisma.leaderProposal.count({
     *   where: {
     *     // ... the filter for the LeaderProposals we want to count
     *   }
     * })
    **/
    count<T extends LeaderProposalCountArgs>(
      args?: Subset<T, LeaderProposalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeaderProposalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LeaderProposal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LeaderProposalAggregateArgs>(args: Subset<T, LeaderProposalAggregateArgs>): Prisma.PrismaPromise<GetLeaderProposalAggregateType<T>>

    /**
     * Group by LeaderProposal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderProposalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LeaderProposalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeaderProposalGroupByArgs['orderBy'] }
        : { orderBy?: LeaderProposalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LeaderProposalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaderProposalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LeaderProposal model
   */
  readonly fields: LeaderProposalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LeaderProposal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeaderProposalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    acceptances<T extends LeaderProposal$acceptancesArgs<ExtArgs> = {}>(args?: Subset<T, LeaderProposal$acceptancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findMany"> | Null>
    result<T extends LeaderProposal$resultArgs<ExtArgs> = {}>(args?: Subset<T, LeaderProposal$resultArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LeaderProposal model
   */ 
  interface LeaderProposalFieldRefs {
    readonly id: FieldRef<"LeaderProposal", 'String'>
    readonly dossierId: FieldRef<"LeaderProposal", 'String'>
    readonly branch: FieldRef<"LeaderProposal", 'String'>
    readonly category: FieldRef<"LeaderProposal", 'String'>
    readonly scenarioType: FieldRef<"LeaderProposal", 'String'>
    readonly status: FieldRef<"LeaderProposal", 'String'>
    readonly sentAt: FieldRef<"LeaderProposal", 'DateTime'>
    readonly windowOpensAt: FieldRef<"LeaderProposal", 'DateTime'>
    readonly windowClosesAt: FieldRef<"LeaderProposal", 'DateTime'>
    readonly fastTrack: FieldRef<"LeaderProposal", 'Boolean'>
    readonly designatedId: FieldRef<"LeaderProposal", 'String'>
    readonly arbitrageSeed: FieldRef<"LeaderProposal", 'String'>
    readonly createdAt: FieldRef<"LeaderProposal", 'DateTime'>
    readonly updatedAt: FieldRef<"LeaderProposal", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LeaderProposal findUnique
   */
  export type LeaderProposalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter, which LeaderProposal to fetch.
     */
    where: LeaderProposalWhereUniqueInput
  }

  /**
   * LeaderProposal findUniqueOrThrow
   */
  export type LeaderProposalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter, which LeaderProposal to fetch.
     */
    where: LeaderProposalWhereUniqueInput
  }

  /**
   * LeaderProposal findFirst
   */
  export type LeaderProposalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter, which LeaderProposal to fetch.
     */
    where?: LeaderProposalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderProposals to fetch.
     */
    orderBy?: LeaderProposalOrderByWithRelationInput | LeaderProposalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderProposals.
     */
    cursor?: LeaderProposalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderProposals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderProposals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderProposals.
     */
    distinct?: LeaderProposalScalarFieldEnum | LeaderProposalScalarFieldEnum[]
  }

  /**
   * LeaderProposal findFirstOrThrow
   */
  export type LeaderProposalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter, which LeaderProposal to fetch.
     */
    where?: LeaderProposalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderProposals to fetch.
     */
    orderBy?: LeaderProposalOrderByWithRelationInput | LeaderProposalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderProposals.
     */
    cursor?: LeaderProposalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderProposals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderProposals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderProposals.
     */
    distinct?: LeaderProposalScalarFieldEnum | LeaderProposalScalarFieldEnum[]
  }

  /**
   * LeaderProposal findMany
   */
  export type LeaderProposalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter, which LeaderProposals to fetch.
     */
    where?: LeaderProposalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderProposals to fetch.
     */
    orderBy?: LeaderProposalOrderByWithRelationInput | LeaderProposalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LeaderProposals.
     */
    cursor?: LeaderProposalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderProposals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderProposals.
     */
    skip?: number
    distinct?: LeaderProposalScalarFieldEnum | LeaderProposalScalarFieldEnum[]
  }

  /**
   * LeaderProposal create
   */
  export type LeaderProposalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * The data needed to create a LeaderProposal.
     */
    data: XOR<LeaderProposalCreateInput, LeaderProposalUncheckedCreateInput>
  }

  /**
   * LeaderProposal createMany
   */
  export type LeaderProposalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LeaderProposals.
     */
    data: LeaderProposalCreateManyInput | LeaderProposalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderProposal createManyAndReturn
   */
  export type LeaderProposalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LeaderProposals.
     */
    data: LeaderProposalCreateManyInput | LeaderProposalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderProposal update
   */
  export type LeaderProposalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * The data needed to update a LeaderProposal.
     */
    data: XOR<LeaderProposalUpdateInput, LeaderProposalUncheckedUpdateInput>
    /**
     * Choose, which LeaderProposal to update.
     */
    where: LeaderProposalWhereUniqueInput
  }

  /**
   * LeaderProposal updateMany
   */
  export type LeaderProposalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LeaderProposals.
     */
    data: XOR<LeaderProposalUpdateManyMutationInput, LeaderProposalUncheckedUpdateManyInput>
    /**
     * Filter which LeaderProposals to update
     */
    where?: LeaderProposalWhereInput
  }

  /**
   * LeaderProposal upsert
   */
  export type LeaderProposalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * The filter to search for the LeaderProposal to update in case it exists.
     */
    where: LeaderProposalWhereUniqueInput
    /**
     * In case the LeaderProposal found by the `where` argument doesn't exist, create a new LeaderProposal with this data.
     */
    create: XOR<LeaderProposalCreateInput, LeaderProposalUncheckedCreateInput>
    /**
     * In case the LeaderProposal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeaderProposalUpdateInput, LeaderProposalUncheckedUpdateInput>
  }

  /**
   * LeaderProposal delete
   */
  export type LeaderProposalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
    /**
     * Filter which LeaderProposal to delete.
     */
    where: LeaderProposalWhereUniqueInput
  }

  /**
   * LeaderProposal deleteMany
   */
  export type LeaderProposalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderProposals to delete
     */
    where?: LeaderProposalWhereInput
  }

  /**
   * LeaderProposal.acceptances
   */
  export type LeaderProposal$acceptancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    where?: LeaderAcceptanceWhereInput
    orderBy?: LeaderAcceptanceOrderByWithRelationInput | LeaderAcceptanceOrderByWithRelationInput[]
    cursor?: LeaderAcceptanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LeaderAcceptanceScalarFieldEnum | LeaderAcceptanceScalarFieldEnum[]
  }

  /**
   * LeaderProposal.result
   */
  export type LeaderProposal$resultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    where?: ArbitrageResultWhereInput
  }

  /**
   * LeaderProposal without action
   */
  export type LeaderProposalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderProposal
     */
    select?: LeaderProposalSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderProposalInclude<ExtArgs> | null
  }


  /**
   * Model LeaderAcceptance
   */

  export type AggregateLeaderAcceptance = {
    _count: LeaderAcceptanceCountAggregateOutputType | null
    _min: LeaderAcceptanceMinAggregateOutputType | null
    _max: LeaderAcceptanceMaxAggregateOutputType | null
  }

  export type LeaderAcceptanceMinAggregateOutputType = {
    id: string | null
    proposalId: string | null
    partnerId: string | null
    acceptedAt: Date | null
    inWindow: boolean | null
    status: string | null
  }

  export type LeaderAcceptanceMaxAggregateOutputType = {
    id: string | null
    proposalId: string | null
    partnerId: string | null
    acceptedAt: Date | null
    inWindow: boolean | null
    status: string | null
  }

  export type LeaderAcceptanceCountAggregateOutputType = {
    id: number
    proposalId: number
    partnerId: number
    acceptedAt: number
    inWindow: number
    status: number
    _all: number
  }


  export type LeaderAcceptanceMinAggregateInputType = {
    id?: true
    proposalId?: true
    partnerId?: true
    acceptedAt?: true
    inWindow?: true
    status?: true
  }

  export type LeaderAcceptanceMaxAggregateInputType = {
    id?: true
    proposalId?: true
    partnerId?: true
    acceptedAt?: true
    inWindow?: true
    status?: true
  }

  export type LeaderAcceptanceCountAggregateInputType = {
    id?: true
    proposalId?: true
    partnerId?: true
    acceptedAt?: true
    inWindow?: true
    status?: true
    _all?: true
  }

  export type LeaderAcceptanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderAcceptance to aggregate.
     */
    where?: LeaderAcceptanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderAcceptances to fetch.
     */
    orderBy?: LeaderAcceptanceOrderByWithRelationInput | LeaderAcceptanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeaderAcceptanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderAcceptances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderAcceptances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LeaderAcceptances
    **/
    _count?: true | LeaderAcceptanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeaderAcceptanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeaderAcceptanceMaxAggregateInputType
  }

  export type GetLeaderAcceptanceAggregateType<T extends LeaderAcceptanceAggregateArgs> = {
        [P in keyof T & keyof AggregateLeaderAcceptance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeaderAcceptance[P]>
      : GetScalarType<T[P], AggregateLeaderAcceptance[P]>
  }




  export type LeaderAcceptanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderAcceptanceWhereInput
    orderBy?: LeaderAcceptanceOrderByWithAggregationInput | LeaderAcceptanceOrderByWithAggregationInput[]
    by: LeaderAcceptanceScalarFieldEnum[] | LeaderAcceptanceScalarFieldEnum
    having?: LeaderAcceptanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeaderAcceptanceCountAggregateInputType | true
    _min?: LeaderAcceptanceMinAggregateInputType
    _max?: LeaderAcceptanceMaxAggregateInputType
  }

  export type LeaderAcceptanceGroupByOutputType = {
    id: string
    proposalId: string
    partnerId: string
    acceptedAt: Date
    inWindow: boolean
    status: string
    _count: LeaderAcceptanceCountAggregateOutputType | null
    _min: LeaderAcceptanceMinAggregateOutputType | null
    _max: LeaderAcceptanceMaxAggregateOutputType | null
  }

  type GetLeaderAcceptanceGroupByPayload<T extends LeaderAcceptanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeaderAcceptanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeaderAcceptanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeaderAcceptanceGroupByOutputType[P]>
            : GetScalarType<T[P], LeaderAcceptanceGroupByOutputType[P]>
        }
      >
    >


  export type LeaderAcceptanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    proposalId?: boolean
    partnerId?: boolean
    acceptedAt?: boolean
    inWindow?: boolean
    status?: boolean
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["leaderAcceptance"]>

  export type LeaderAcceptanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    proposalId?: boolean
    partnerId?: boolean
    acceptedAt?: boolean
    inWindow?: boolean
    status?: boolean
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["leaderAcceptance"]>

  export type LeaderAcceptanceSelectScalar = {
    id?: boolean
    proposalId?: boolean
    partnerId?: boolean
    acceptedAt?: boolean
    inWindow?: boolean
    status?: boolean
  }

  export type LeaderAcceptanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }
  export type LeaderAcceptanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }

  export type $LeaderAcceptancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LeaderAcceptance"
    objects: {
      proposal: Prisma.$LeaderProposalPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      proposalId: string
      partnerId: string
      acceptedAt: Date
      inWindow: boolean
      status: string
    }, ExtArgs["result"]["leaderAcceptance"]>
    composites: {}
  }

  type LeaderAcceptanceGetPayload<S extends boolean | null | undefined | LeaderAcceptanceDefaultArgs> = $Result.GetResult<Prisma.$LeaderAcceptancePayload, S>

  type LeaderAcceptanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LeaderAcceptanceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LeaderAcceptanceCountAggregateInputType | true
    }

  export interface LeaderAcceptanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LeaderAcceptance'], meta: { name: 'LeaderAcceptance' } }
    /**
     * Find zero or one LeaderAcceptance that matches the filter.
     * @param {LeaderAcceptanceFindUniqueArgs} args - Arguments to find a LeaderAcceptance
     * @example
     * // Get one LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeaderAcceptanceFindUniqueArgs>(args: SelectSubset<T, LeaderAcceptanceFindUniqueArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LeaderAcceptance that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LeaderAcceptanceFindUniqueOrThrowArgs} args - Arguments to find a LeaderAcceptance
     * @example
     * // Get one LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeaderAcceptanceFindUniqueOrThrowArgs>(args: SelectSubset<T, LeaderAcceptanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LeaderAcceptance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceFindFirstArgs} args - Arguments to find a LeaderAcceptance
     * @example
     * // Get one LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeaderAcceptanceFindFirstArgs>(args?: SelectSubset<T, LeaderAcceptanceFindFirstArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LeaderAcceptance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceFindFirstOrThrowArgs} args - Arguments to find a LeaderAcceptance
     * @example
     * // Get one LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeaderAcceptanceFindFirstOrThrowArgs>(args?: SelectSubset<T, LeaderAcceptanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LeaderAcceptances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LeaderAcceptances
     * const leaderAcceptances = await prisma.leaderAcceptance.findMany()
     * 
     * // Get first 10 LeaderAcceptances
     * const leaderAcceptances = await prisma.leaderAcceptance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const leaderAcceptanceWithIdOnly = await prisma.leaderAcceptance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LeaderAcceptanceFindManyArgs>(args?: SelectSubset<T, LeaderAcceptanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LeaderAcceptance.
     * @param {LeaderAcceptanceCreateArgs} args - Arguments to create a LeaderAcceptance.
     * @example
     * // Create one LeaderAcceptance
     * const LeaderAcceptance = await prisma.leaderAcceptance.create({
     *   data: {
     *     // ... data to create a LeaderAcceptance
     *   }
     * })
     * 
     */
    create<T extends LeaderAcceptanceCreateArgs>(args: SelectSubset<T, LeaderAcceptanceCreateArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LeaderAcceptances.
     * @param {LeaderAcceptanceCreateManyArgs} args - Arguments to create many LeaderAcceptances.
     * @example
     * // Create many LeaderAcceptances
     * const leaderAcceptance = await prisma.leaderAcceptance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeaderAcceptanceCreateManyArgs>(args?: SelectSubset<T, LeaderAcceptanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LeaderAcceptances and returns the data saved in the database.
     * @param {LeaderAcceptanceCreateManyAndReturnArgs} args - Arguments to create many LeaderAcceptances.
     * @example
     * // Create many LeaderAcceptances
     * const leaderAcceptance = await prisma.leaderAcceptance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LeaderAcceptances and only return the `id`
     * const leaderAcceptanceWithIdOnly = await prisma.leaderAcceptance.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeaderAcceptanceCreateManyAndReturnArgs>(args?: SelectSubset<T, LeaderAcceptanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LeaderAcceptance.
     * @param {LeaderAcceptanceDeleteArgs} args - Arguments to delete one LeaderAcceptance.
     * @example
     * // Delete one LeaderAcceptance
     * const LeaderAcceptance = await prisma.leaderAcceptance.delete({
     *   where: {
     *     // ... filter to delete one LeaderAcceptance
     *   }
     * })
     * 
     */
    delete<T extends LeaderAcceptanceDeleteArgs>(args: SelectSubset<T, LeaderAcceptanceDeleteArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LeaderAcceptance.
     * @param {LeaderAcceptanceUpdateArgs} args - Arguments to update one LeaderAcceptance.
     * @example
     * // Update one LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeaderAcceptanceUpdateArgs>(args: SelectSubset<T, LeaderAcceptanceUpdateArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LeaderAcceptances.
     * @param {LeaderAcceptanceDeleteManyArgs} args - Arguments to filter LeaderAcceptances to delete.
     * @example
     * // Delete a few LeaderAcceptances
     * const { count } = await prisma.leaderAcceptance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeaderAcceptanceDeleteManyArgs>(args?: SelectSubset<T, LeaderAcceptanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeaderAcceptances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LeaderAcceptances
     * const leaderAcceptance = await prisma.leaderAcceptance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeaderAcceptanceUpdateManyArgs>(args: SelectSubset<T, LeaderAcceptanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LeaderAcceptance.
     * @param {LeaderAcceptanceUpsertArgs} args - Arguments to update or create a LeaderAcceptance.
     * @example
     * // Update or create a LeaderAcceptance
     * const leaderAcceptance = await prisma.leaderAcceptance.upsert({
     *   create: {
     *     // ... data to create a LeaderAcceptance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LeaderAcceptance we want to update
     *   }
     * })
     */
    upsert<T extends LeaderAcceptanceUpsertArgs>(args: SelectSubset<T, LeaderAcceptanceUpsertArgs<ExtArgs>>): Prisma__LeaderAcceptanceClient<$Result.GetResult<Prisma.$LeaderAcceptancePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LeaderAcceptances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceCountArgs} args - Arguments to filter LeaderAcceptances to count.
     * @example
     * // Count the number of LeaderAcceptances
     * const count = await prisma.leaderAcceptance.count({
     *   where: {
     *     // ... the filter for the LeaderAcceptances we want to count
     *   }
     * })
    **/
    count<T extends LeaderAcceptanceCountArgs>(
      args?: Subset<T, LeaderAcceptanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeaderAcceptanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LeaderAcceptance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LeaderAcceptanceAggregateArgs>(args: Subset<T, LeaderAcceptanceAggregateArgs>): Prisma.PrismaPromise<GetLeaderAcceptanceAggregateType<T>>

    /**
     * Group by LeaderAcceptance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderAcceptanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LeaderAcceptanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeaderAcceptanceGroupByArgs['orderBy'] }
        : { orderBy?: LeaderAcceptanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LeaderAcceptanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaderAcceptanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LeaderAcceptance model
   */
  readonly fields: LeaderAcceptanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LeaderAcceptance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeaderAcceptanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    proposal<T extends LeaderProposalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LeaderProposalDefaultArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LeaderAcceptance model
   */ 
  interface LeaderAcceptanceFieldRefs {
    readonly id: FieldRef<"LeaderAcceptance", 'String'>
    readonly proposalId: FieldRef<"LeaderAcceptance", 'String'>
    readonly partnerId: FieldRef<"LeaderAcceptance", 'String'>
    readonly acceptedAt: FieldRef<"LeaderAcceptance", 'DateTime'>
    readonly inWindow: FieldRef<"LeaderAcceptance", 'Boolean'>
    readonly status: FieldRef<"LeaderAcceptance", 'String'>
  }
    

  // Custom InputTypes
  /**
   * LeaderAcceptance findUnique
   */
  export type LeaderAcceptanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter, which LeaderAcceptance to fetch.
     */
    where: LeaderAcceptanceWhereUniqueInput
  }

  /**
   * LeaderAcceptance findUniqueOrThrow
   */
  export type LeaderAcceptanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter, which LeaderAcceptance to fetch.
     */
    where: LeaderAcceptanceWhereUniqueInput
  }

  /**
   * LeaderAcceptance findFirst
   */
  export type LeaderAcceptanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter, which LeaderAcceptance to fetch.
     */
    where?: LeaderAcceptanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderAcceptances to fetch.
     */
    orderBy?: LeaderAcceptanceOrderByWithRelationInput | LeaderAcceptanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderAcceptances.
     */
    cursor?: LeaderAcceptanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderAcceptances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderAcceptances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderAcceptances.
     */
    distinct?: LeaderAcceptanceScalarFieldEnum | LeaderAcceptanceScalarFieldEnum[]
  }

  /**
   * LeaderAcceptance findFirstOrThrow
   */
  export type LeaderAcceptanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter, which LeaderAcceptance to fetch.
     */
    where?: LeaderAcceptanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderAcceptances to fetch.
     */
    orderBy?: LeaderAcceptanceOrderByWithRelationInput | LeaderAcceptanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderAcceptances.
     */
    cursor?: LeaderAcceptanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderAcceptances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderAcceptances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderAcceptances.
     */
    distinct?: LeaderAcceptanceScalarFieldEnum | LeaderAcceptanceScalarFieldEnum[]
  }

  /**
   * LeaderAcceptance findMany
   */
  export type LeaderAcceptanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter, which LeaderAcceptances to fetch.
     */
    where?: LeaderAcceptanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderAcceptances to fetch.
     */
    orderBy?: LeaderAcceptanceOrderByWithRelationInput | LeaderAcceptanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LeaderAcceptances.
     */
    cursor?: LeaderAcceptanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderAcceptances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderAcceptances.
     */
    skip?: number
    distinct?: LeaderAcceptanceScalarFieldEnum | LeaderAcceptanceScalarFieldEnum[]
  }

  /**
   * LeaderAcceptance create
   */
  export type LeaderAcceptanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * The data needed to create a LeaderAcceptance.
     */
    data: XOR<LeaderAcceptanceCreateInput, LeaderAcceptanceUncheckedCreateInput>
  }

  /**
   * LeaderAcceptance createMany
   */
  export type LeaderAcceptanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LeaderAcceptances.
     */
    data: LeaderAcceptanceCreateManyInput | LeaderAcceptanceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderAcceptance createManyAndReturn
   */
  export type LeaderAcceptanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LeaderAcceptances.
     */
    data: LeaderAcceptanceCreateManyInput | LeaderAcceptanceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LeaderAcceptance update
   */
  export type LeaderAcceptanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * The data needed to update a LeaderAcceptance.
     */
    data: XOR<LeaderAcceptanceUpdateInput, LeaderAcceptanceUncheckedUpdateInput>
    /**
     * Choose, which LeaderAcceptance to update.
     */
    where: LeaderAcceptanceWhereUniqueInput
  }

  /**
   * LeaderAcceptance updateMany
   */
  export type LeaderAcceptanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LeaderAcceptances.
     */
    data: XOR<LeaderAcceptanceUpdateManyMutationInput, LeaderAcceptanceUncheckedUpdateManyInput>
    /**
     * Filter which LeaderAcceptances to update
     */
    where?: LeaderAcceptanceWhereInput
  }

  /**
   * LeaderAcceptance upsert
   */
  export type LeaderAcceptanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * The filter to search for the LeaderAcceptance to update in case it exists.
     */
    where: LeaderAcceptanceWhereUniqueInput
    /**
     * In case the LeaderAcceptance found by the `where` argument doesn't exist, create a new LeaderAcceptance with this data.
     */
    create: XOR<LeaderAcceptanceCreateInput, LeaderAcceptanceUncheckedCreateInput>
    /**
     * In case the LeaderAcceptance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeaderAcceptanceUpdateInput, LeaderAcceptanceUncheckedUpdateInput>
  }

  /**
   * LeaderAcceptance delete
   */
  export type LeaderAcceptanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
    /**
     * Filter which LeaderAcceptance to delete.
     */
    where: LeaderAcceptanceWhereUniqueInput
  }

  /**
   * LeaderAcceptance deleteMany
   */
  export type LeaderAcceptanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderAcceptances to delete
     */
    where?: LeaderAcceptanceWhereInput
  }

  /**
   * LeaderAcceptance without action
   */
  export type LeaderAcceptanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderAcceptance
     */
    select?: LeaderAcceptanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderAcceptanceInclude<ExtArgs> | null
  }


  /**
   * Model ArbitrageResult
   */

  export type AggregateArbitrageResult = {
    _count: ArbitrageResultCountAggregateOutputType | null
    _min: ArbitrageResultMinAggregateOutputType | null
    _max: ArbitrageResultMaxAggregateOutputType | null
  }

  export type ArbitrageResultMinAggregateOutputType = {
    id: string | null
    proposalId: string | null
    seed: string | null
    designatedId: string | null
    createdAt: Date | null
  }

  export type ArbitrageResultMaxAggregateOutputType = {
    id: string | null
    proposalId: string | null
    seed: string | null
    designatedId: string | null
    createdAt: Date | null
  }

  export type ArbitrageResultCountAggregateOutputType = {
    id: number
    proposalId: number
    seed: number
    weights: number
    scores: number
    designatedId: number
    createdAt: number
    _all: number
  }


  export type ArbitrageResultMinAggregateInputType = {
    id?: true
    proposalId?: true
    seed?: true
    designatedId?: true
    createdAt?: true
  }

  export type ArbitrageResultMaxAggregateInputType = {
    id?: true
    proposalId?: true
    seed?: true
    designatedId?: true
    createdAt?: true
  }

  export type ArbitrageResultCountAggregateInputType = {
    id?: true
    proposalId?: true
    seed?: true
    weights?: true
    scores?: true
    designatedId?: true
    createdAt?: true
    _all?: true
  }

  export type ArbitrageResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArbitrageResult to aggregate.
     */
    where?: ArbitrageResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArbitrageResults to fetch.
     */
    orderBy?: ArbitrageResultOrderByWithRelationInput | ArbitrageResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArbitrageResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArbitrageResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArbitrageResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArbitrageResults
    **/
    _count?: true | ArbitrageResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArbitrageResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArbitrageResultMaxAggregateInputType
  }

  export type GetArbitrageResultAggregateType<T extends ArbitrageResultAggregateArgs> = {
        [P in keyof T & keyof AggregateArbitrageResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArbitrageResult[P]>
      : GetScalarType<T[P], AggregateArbitrageResult[P]>
  }




  export type ArbitrageResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArbitrageResultWhereInput
    orderBy?: ArbitrageResultOrderByWithAggregationInput | ArbitrageResultOrderByWithAggregationInput[]
    by: ArbitrageResultScalarFieldEnum[] | ArbitrageResultScalarFieldEnum
    having?: ArbitrageResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArbitrageResultCountAggregateInputType | true
    _min?: ArbitrageResultMinAggregateInputType
    _max?: ArbitrageResultMaxAggregateInputType
  }

  export type ArbitrageResultGroupByOutputType = {
    id: string
    proposalId: string
    seed: string
    weights: JsonValue
    scores: JsonValue
    designatedId: string
    createdAt: Date
    _count: ArbitrageResultCountAggregateOutputType | null
    _min: ArbitrageResultMinAggregateOutputType | null
    _max: ArbitrageResultMaxAggregateOutputType | null
  }

  type GetArbitrageResultGroupByPayload<T extends ArbitrageResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArbitrageResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArbitrageResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArbitrageResultGroupByOutputType[P]>
            : GetScalarType<T[P], ArbitrageResultGroupByOutputType[P]>
        }
      >
    >


  export type ArbitrageResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    proposalId?: boolean
    seed?: boolean
    weights?: boolean
    scores?: boolean
    designatedId?: boolean
    createdAt?: boolean
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["arbitrageResult"]>

  export type ArbitrageResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    proposalId?: boolean
    seed?: boolean
    weights?: boolean
    scores?: boolean
    designatedId?: boolean
    createdAt?: boolean
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["arbitrageResult"]>

  export type ArbitrageResultSelectScalar = {
    id?: boolean
    proposalId?: boolean
    seed?: boolean
    weights?: boolean
    scores?: boolean
    designatedId?: boolean
    createdAt?: boolean
  }

  export type ArbitrageResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }
  export type ArbitrageResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    proposal?: boolean | LeaderProposalDefaultArgs<ExtArgs>
  }

  export type $ArbitrageResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArbitrageResult"
    objects: {
      proposal: Prisma.$LeaderProposalPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      proposalId: string
      seed: string
      weights: Prisma.JsonValue
      scores: Prisma.JsonValue
      designatedId: string
      createdAt: Date
    }, ExtArgs["result"]["arbitrageResult"]>
    composites: {}
  }

  type ArbitrageResultGetPayload<S extends boolean | null | undefined | ArbitrageResultDefaultArgs> = $Result.GetResult<Prisma.$ArbitrageResultPayload, S>

  type ArbitrageResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ArbitrageResultFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ArbitrageResultCountAggregateInputType | true
    }

  export interface ArbitrageResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArbitrageResult'], meta: { name: 'ArbitrageResult' } }
    /**
     * Find zero or one ArbitrageResult that matches the filter.
     * @param {ArbitrageResultFindUniqueArgs} args - Arguments to find a ArbitrageResult
     * @example
     * // Get one ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArbitrageResultFindUniqueArgs>(args: SelectSubset<T, ArbitrageResultFindUniqueArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ArbitrageResult that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ArbitrageResultFindUniqueOrThrowArgs} args - Arguments to find a ArbitrageResult
     * @example
     * // Get one ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArbitrageResultFindUniqueOrThrowArgs>(args: SelectSubset<T, ArbitrageResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ArbitrageResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultFindFirstArgs} args - Arguments to find a ArbitrageResult
     * @example
     * // Get one ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArbitrageResultFindFirstArgs>(args?: SelectSubset<T, ArbitrageResultFindFirstArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ArbitrageResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultFindFirstOrThrowArgs} args - Arguments to find a ArbitrageResult
     * @example
     * // Get one ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArbitrageResultFindFirstOrThrowArgs>(args?: SelectSubset<T, ArbitrageResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ArbitrageResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArbitrageResults
     * const arbitrageResults = await prisma.arbitrageResult.findMany()
     * 
     * // Get first 10 ArbitrageResults
     * const arbitrageResults = await prisma.arbitrageResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const arbitrageResultWithIdOnly = await prisma.arbitrageResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArbitrageResultFindManyArgs>(args?: SelectSubset<T, ArbitrageResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ArbitrageResult.
     * @param {ArbitrageResultCreateArgs} args - Arguments to create a ArbitrageResult.
     * @example
     * // Create one ArbitrageResult
     * const ArbitrageResult = await prisma.arbitrageResult.create({
     *   data: {
     *     // ... data to create a ArbitrageResult
     *   }
     * })
     * 
     */
    create<T extends ArbitrageResultCreateArgs>(args: SelectSubset<T, ArbitrageResultCreateArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ArbitrageResults.
     * @param {ArbitrageResultCreateManyArgs} args - Arguments to create many ArbitrageResults.
     * @example
     * // Create many ArbitrageResults
     * const arbitrageResult = await prisma.arbitrageResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArbitrageResultCreateManyArgs>(args?: SelectSubset<T, ArbitrageResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ArbitrageResults and returns the data saved in the database.
     * @param {ArbitrageResultCreateManyAndReturnArgs} args - Arguments to create many ArbitrageResults.
     * @example
     * // Create many ArbitrageResults
     * const arbitrageResult = await prisma.arbitrageResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ArbitrageResults and only return the `id`
     * const arbitrageResultWithIdOnly = await prisma.arbitrageResult.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArbitrageResultCreateManyAndReturnArgs>(args?: SelectSubset<T, ArbitrageResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ArbitrageResult.
     * @param {ArbitrageResultDeleteArgs} args - Arguments to delete one ArbitrageResult.
     * @example
     * // Delete one ArbitrageResult
     * const ArbitrageResult = await prisma.arbitrageResult.delete({
     *   where: {
     *     // ... filter to delete one ArbitrageResult
     *   }
     * })
     * 
     */
    delete<T extends ArbitrageResultDeleteArgs>(args: SelectSubset<T, ArbitrageResultDeleteArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ArbitrageResult.
     * @param {ArbitrageResultUpdateArgs} args - Arguments to update one ArbitrageResult.
     * @example
     * // Update one ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArbitrageResultUpdateArgs>(args: SelectSubset<T, ArbitrageResultUpdateArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ArbitrageResults.
     * @param {ArbitrageResultDeleteManyArgs} args - Arguments to filter ArbitrageResults to delete.
     * @example
     * // Delete a few ArbitrageResults
     * const { count } = await prisma.arbitrageResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArbitrageResultDeleteManyArgs>(args?: SelectSubset<T, ArbitrageResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArbitrageResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArbitrageResults
     * const arbitrageResult = await prisma.arbitrageResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArbitrageResultUpdateManyArgs>(args: SelectSubset<T, ArbitrageResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArbitrageResult.
     * @param {ArbitrageResultUpsertArgs} args - Arguments to update or create a ArbitrageResult.
     * @example
     * // Update or create a ArbitrageResult
     * const arbitrageResult = await prisma.arbitrageResult.upsert({
     *   create: {
     *     // ... data to create a ArbitrageResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArbitrageResult we want to update
     *   }
     * })
     */
    upsert<T extends ArbitrageResultUpsertArgs>(args: SelectSubset<T, ArbitrageResultUpsertArgs<ExtArgs>>): Prisma__ArbitrageResultClient<$Result.GetResult<Prisma.$ArbitrageResultPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ArbitrageResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultCountArgs} args - Arguments to filter ArbitrageResults to count.
     * @example
     * // Count the number of ArbitrageResults
     * const count = await prisma.arbitrageResult.count({
     *   where: {
     *     // ... the filter for the ArbitrageResults we want to count
     *   }
     * })
    **/
    count<T extends ArbitrageResultCountArgs>(
      args?: Subset<T, ArbitrageResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArbitrageResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArbitrageResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArbitrageResultAggregateArgs>(args: Subset<T, ArbitrageResultAggregateArgs>): Prisma.PrismaPromise<GetArbitrageResultAggregateType<T>>

    /**
     * Group by ArbitrageResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArbitrageResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArbitrageResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArbitrageResultGroupByArgs['orderBy'] }
        : { orderBy?: ArbitrageResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArbitrageResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArbitrageResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArbitrageResult model
   */
  readonly fields: ArbitrageResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArbitrageResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArbitrageResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    proposal<T extends LeaderProposalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LeaderProposalDefaultArgs<ExtArgs>>): Prisma__LeaderProposalClient<$Result.GetResult<Prisma.$LeaderProposalPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArbitrageResult model
   */ 
  interface ArbitrageResultFieldRefs {
    readonly id: FieldRef<"ArbitrageResult", 'String'>
    readonly proposalId: FieldRef<"ArbitrageResult", 'String'>
    readonly seed: FieldRef<"ArbitrageResult", 'String'>
    readonly weights: FieldRef<"ArbitrageResult", 'Json'>
    readonly scores: FieldRef<"ArbitrageResult", 'Json'>
    readonly designatedId: FieldRef<"ArbitrageResult", 'String'>
    readonly createdAt: FieldRef<"ArbitrageResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArbitrageResult findUnique
   */
  export type ArbitrageResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter, which ArbitrageResult to fetch.
     */
    where: ArbitrageResultWhereUniqueInput
  }

  /**
   * ArbitrageResult findUniqueOrThrow
   */
  export type ArbitrageResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter, which ArbitrageResult to fetch.
     */
    where: ArbitrageResultWhereUniqueInput
  }

  /**
   * ArbitrageResult findFirst
   */
  export type ArbitrageResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter, which ArbitrageResult to fetch.
     */
    where?: ArbitrageResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArbitrageResults to fetch.
     */
    orderBy?: ArbitrageResultOrderByWithRelationInput | ArbitrageResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArbitrageResults.
     */
    cursor?: ArbitrageResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArbitrageResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArbitrageResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArbitrageResults.
     */
    distinct?: ArbitrageResultScalarFieldEnum | ArbitrageResultScalarFieldEnum[]
  }

  /**
   * ArbitrageResult findFirstOrThrow
   */
  export type ArbitrageResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter, which ArbitrageResult to fetch.
     */
    where?: ArbitrageResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArbitrageResults to fetch.
     */
    orderBy?: ArbitrageResultOrderByWithRelationInput | ArbitrageResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArbitrageResults.
     */
    cursor?: ArbitrageResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArbitrageResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArbitrageResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArbitrageResults.
     */
    distinct?: ArbitrageResultScalarFieldEnum | ArbitrageResultScalarFieldEnum[]
  }

  /**
   * ArbitrageResult findMany
   */
  export type ArbitrageResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter, which ArbitrageResults to fetch.
     */
    where?: ArbitrageResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArbitrageResults to fetch.
     */
    orderBy?: ArbitrageResultOrderByWithRelationInput | ArbitrageResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArbitrageResults.
     */
    cursor?: ArbitrageResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArbitrageResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArbitrageResults.
     */
    skip?: number
    distinct?: ArbitrageResultScalarFieldEnum | ArbitrageResultScalarFieldEnum[]
  }

  /**
   * ArbitrageResult create
   */
  export type ArbitrageResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * The data needed to create a ArbitrageResult.
     */
    data: XOR<ArbitrageResultCreateInput, ArbitrageResultUncheckedCreateInput>
  }

  /**
   * ArbitrageResult createMany
   */
  export type ArbitrageResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArbitrageResults.
     */
    data: ArbitrageResultCreateManyInput | ArbitrageResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArbitrageResult createManyAndReturn
   */
  export type ArbitrageResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ArbitrageResults.
     */
    data: ArbitrageResultCreateManyInput | ArbitrageResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ArbitrageResult update
   */
  export type ArbitrageResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * The data needed to update a ArbitrageResult.
     */
    data: XOR<ArbitrageResultUpdateInput, ArbitrageResultUncheckedUpdateInput>
    /**
     * Choose, which ArbitrageResult to update.
     */
    where: ArbitrageResultWhereUniqueInput
  }

  /**
   * ArbitrageResult updateMany
   */
  export type ArbitrageResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArbitrageResults.
     */
    data: XOR<ArbitrageResultUpdateManyMutationInput, ArbitrageResultUncheckedUpdateManyInput>
    /**
     * Filter which ArbitrageResults to update
     */
    where?: ArbitrageResultWhereInput
  }

  /**
   * ArbitrageResult upsert
   */
  export type ArbitrageResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * The filter to search for the ArbitrageResult to update in case it exists.
     */
    where: ArbitrageResultWhereUniqueInput
    /**
     * In case the ArbitrageResult found by the `where` argument doesn't exist, create a new ArbitrageResult with this data.
     */
    create: XOR<ArbitrageResultCreateInput, ArbitrageResultUncheckedCreateInput>
    /**
     * In case the ArbitrageResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArbitrageResultUpdateInput, ArbitrageResultUncheckedUpdateInput>
  }

  /**
   * ArbitrageResult delete
   */
  export type ArbitrageResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
    /**
     * Filter which ArbitrageResult to delete.
     */
    where: ArbitrageResultWhereUniqueInput
  }

  /**
   * ArbitrageResult deleteMany
   */
  export type ArbitrageResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArbitrageResults to delete
     */
    where?: ArbitrageResultWhereInput
  }

  /**
   * ArbitrageResult without action
   */
  export type ArbitrageResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArbitrageResult
     */
    select?: ArbitrageResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArbitrageResultInclude<ExtArgs> | null
  }


  /**
   * Model LeaderCapacity
   */

  export type AggregateLeaderCapacity = {
    _count: LeaderCapacityCountAggregateOutputType | null
    _avg: LeaderCapacityAvgAggregateOutputType | null
    _sum: LeaderCapacitySumAggregateOutputType | null
    _min: LeaderCapacityMinAggregateOutputType | null
    _max: LeaderCapacityMaxAggregateOutputType | null
  }

  export type LeaderCapacityAvgAggregateOutputType = {
    activeCount: number | null
    maxCount: number | null
  }

  export type LeaderCapacitySumAggregateOutputType = {
    activeCount: number | null
    maxCount: number | null
  }

  export type LeaderCapacityMinAggregateOutputType = {
    partnerId: string | null
    branch: string | null
    activeCount: number | null
    maxCount: number | null
    updatedAt: Date | null
  }

  export type LeaderCapacityMaxAggregateOutputType = {
    partnerId: string | null
    branch: string | null
    activeCount: number | null
    maxCount: number | null
    updatedAt: Date | null
  }

  export type LeaderCapacityCountAggregateOutputType = {
    partnerId: number
    branch: number
    activeCount: number
    maxCount: number
    updatedAt: number
    _all: number
  }


  export type LeaderCapacityAvgAggregateInputType = {
    activeCount?: true
    maxCount?: true
  }

  export type LeaderCapacitySumAggregateInputType = {
    activeCount?: true
    maxCount?: true
  }

  export type LeaderCapacityMinAggregateInputType = {
    partnerId?: true
    branch?: true
    activeCount?: true
    maxCount?: true
    updatedAt?: true
  }

  export type LeaderCapacityMaxAggregateInputType = {
    partnerId?: true
    branch?: true
    activeCount?: true
    maxCount?: true
    updatedAt?: true
  }

  export type LeaderCapacityCountAggregateInputType = {
    partnerId?: true
    branch?: true
    activeCount?: true
    maxCount?: true
    updatedAt?: true
    _all?: true
  }

  export type LeaderCapacityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderCapacity to aggregate.
     */
    where?: LeaderCapacityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderCapacities to fetch.
     */
    orderBy?: LeaderCapacityOrderByWithRelationInput | LeaderCapacityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeaderCapacityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderCapacities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderCapacities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LeaderCapacities
    **/
    _count?: true | LeaderCapacityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LeaderCapacityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LeaderCapacitySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeaderCapacityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeaderCapacityMaxAggregateInputType
  }

  export type GetLeaderCapacityAggregateType<T extends LeaderCapacityAggregateArgs> = {
        [P in keyof T & keyof AggregateLeaderCapacity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeaderCapacity[P]>
      : GetScalarType<T[P], AggregateLeaderCapacity[P]>
  }




  export type LeaderCapacityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderCapacityWhereInput
    orderBy?: LeaderCapacityOrderByWithAggregationInput | LeaderCapacityOrderByWithAggregationInput[]
    by: LeaderCapacityScalarFieldEnum[] | LeaderCapacityScalarFieldEnum
    having?: LeaderCapacityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeaderCapacityCountAggregateInputType | true
    _avg?: LeaderCapacityAvgAggregateInputType
    _sum?: LeaderCapacitySumAggregateInputType
    _min?: LeaderCapacityMinAggregateInputType
    _max?: LeaderCapacityMaxAggregateInputType
  }

  export type LeaderCapacityGroupByOutputType = {
    partnerId: string
    branch: string
    activeCount: number
    maxCount: number
    updatedAt: Date
    _count: LeaderCapacityCountAggregateOutputType | null
    _avg: LeaderCapacityAvgAggregateOutputType | null
    _sum: LeaderCapacitySumAggregateOutputType | null
    _min: LeaderCapacityMinAggregateOutputType | null
    _max: LeaderCapacityMaxAggregateOutputType | null
  }

  type GetLeaderCapacityGroupByPayload<T extends LeaderCapacityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeaderCapacityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeaderCapacityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeaderCapacityGroupByOutputType[P]>
            : GetScalarType<T[P], LeaderCapacityGroupByOutputType[P]>
        }
      >
    >


  export type LeaderCapacitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    partnerId?: boolean
    branch?: boolean
    activeCount?: boolean
    maxCount?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leaderCapacity"]>

  export type LeaderCapacitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    partnerId?: boolean
    branch?: boolean
    activeCount?: boolean
    maxCount?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leaderCapacity"]>

  export type LeaderCapacitySelectScalar = {
    partnerId?: boolean
    branch?: boolean
    activeCount?: boolean
    maxCount?: boolean
    updatedAt?: boolean
  }


  export type $LeaderCapacityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LeaderCapacity"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      partnerId: string
      branch: string
      activeCount: number
      maxCount: number
      updatedAt: Date
    }, ExtArgs["result"]["leaderCapacity"]>
    composites: {}
  }

  type LeaderCapacityGetPayload<S extends boolean | null | undefined | LeaderCapacityDefaultArgs> = $Result.GetResult<Prisma.$LeaderCapacityPayload, S>

  type LeaderCapacityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LeaderCapacityFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LeaderCapacityCountAggregateInputType | true
    }

  export interface LeaderCapacityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LeaderCapacity'], meta: { name: 'LeaderCapacity' } }
    /**
     * Find zero or one LeaderCapacity that matches the filter.
     * @param {LeaderCapacityFindUniqueArgs} args - Arguments to find a LeaderCapacity
     * @example
     * // Get one LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeaderCapacityFindUniqueArgs>(args: SelectSubset<T, LeaderCapacityFindUniqueArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LeaderCapacity that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LeaderCapacityFindUniqueOrThrowArgs} args - Arguments to find a LeaderCapacity
     * @example
     * // Get one LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeaderCapacityFindUniqueOrThrowArgs>(args: SelectSubset<T, LeaderCapacityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LeaderCapacity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityFindFirstArgs} args - Arguments to find a LeaderCapacity
     * @example
     * // Get one LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeaderCapacityFindFirstArgs>(args?: SelectSubset<T, LeaderCapacityFindFirstArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LeaderCapacity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityFindFirstOrThrowArgs} args - Arguments to find a LeaderCapacity
     * @example
     * // Get one LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeaderCapacityFindFirstOrThrowArgs>(args?: SelectSubset<T, LeaderCapacityFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LeaderCapacities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LeaderCapacities
     * const leaderCapacities = await prisma.leaderCapacity.findMany()
     * 
     * // Get first 10 LeaderCapacities
     * const leaderCapacities = await prisma.leaderCapacity.findMany({ take: 10 })
     * 
     * // Only select the `partnerId`
     * const leaderCapacityWithPartnerIdOnly = await prisma.leaderCapacity.findMany({ select: { partnerId: true } })
     * 
     */
    findMany<T extends LeaderCapacityFindManyArgs>(args?: SelectSubset<T, LeaderCapacityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LeaderCapacity.
     * @param {LeaderCapacityCreateArgs} args - Arguments to create a LeaderCapacity.
     * @example
     * // Create one LeaderCapacity
     * const LeaderCapacity = await prisma.leaderCapacity.create({
     *   data: {
     *     // ... data to create a LeaderCapacity
     *   }
     * })
     * 
     */
    create<T extends LeaderCapacityCreateArgs>(args: SelectSubset<T, LeaderCapacityCreateArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LeaderCapacities.
     * @param {LeaderCapacityCreateManyArgs} args - Arguments to create many LeaderCapacities.
     * @example
     * // Create many LeaderCapacities
     * const leaderCapacity = await prisma.leaderCapacity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeaderCapacityCreateManyArgs>(args?: SelectSubset<T, LeaderCapacityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LeaderCapacities and returns the data saved in the database.
     * @param {LeaderCapacityCreateManyAndReturnArgs} args - Arguments to create many LeaderCapacities.
     * @example
     * // Create many LeaderCapacities
     * const leaderCapacity = await prisma.leaderCapacity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LeaderCapacities and only return the `partnerId`
     * const leaderCapacityWithPartnerIdOnly = await prisma.leaderCapacity.createManyAndReturn({ 
     *   select: { partnerId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeaderCapacityCreateManyAndReturnArgs>(args?: SelectSubset<T, LeaderCapacityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LeaderCapacity.
     * @param {LeaderCapacityDeleteArgs} args - Arguments to delete one LeaderCapacity.
     * @example
     * // Delete one LeaderCapacity
     * const LeaderCapacity = await prisma.leaderCapacity.delete({
     *   where: {
     *     // ... filter to delete one LeaderCapacity
     *   }
     * })
     * 
     */
    delete<T extends LeaderCapacityDeleteArgs>(args: SelectSubset<T, LeaderCapacityDeleteArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LeaderCapacity.
     * @param {LeaderCapacityUpdateArgs} args - Arguments to update one LeaderCapacity.
     * @example
     * // Update one LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeaderCapacityUpdateArgs>(args: SelectSubset<T, LeaderCapacityUpdateArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LeaderCapacities.
     * @param {LeaderCapacityDeleteManyArgs} args - Arguments to filter LeaderCapacities to delete.
     * @example
     * // Delete a few LeaderCapacities
     * const { count } = await prisma.leaderCapacity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeaderCapacityDeleteManyArgs>(args?: SelectSubset<T, LeaderCapacityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeaderCapacities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LeaderCapacities
     * const leaderCapacity = await prisma.leaderCapacity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeaderCapacityUpdateManyArgs>(args: SelectSubset<T, LeaderCapacityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LeaderCapacity.
     * @param {LeaderCapacityUpsertArgs} args - Arguments to update or create a LeaderCapacity.
     * @example
     * // Update or create a LeaderCapacity
     * const leaderCapacity = await prisma.leaderCapacity.upsert({
     *   create: {
     *     // ... data to create a LeaderCapacity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LeaderCapacity we want to update
     *   }
     * })
     */
    upsert<T extends LeaderCapacityUpsertArgs>(args: SelectSubset<T, LeaderCapacityUpsertArgs<ExtArgs>>): Prisma__LeaderCapacityClient<$Result.GetResult<Prisma.$LeaderCapacityPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LeaderCapacities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityCountArgs} args - Arguments to filter LeaderCapacities to count.
     * @example
     * // Count the number of LeaderCapacities
     * const count = await prisma.leaderCapacity.count({
     *   where: {
     *     // ... the filter for the LeaderCapacities we want to count
     *   }
     * })
    **/
    count<T extends LeaderCapacityCountArgs>(
      args?: Subset<T, LeaderCapacityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeaderCapacityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LeaderCapacity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LeaderCapacityAggregateArgs>(args: Subset<T, LeaderCapacityAggregateArgs>): Prisma.PrismaPromise<GetLeaderCapacityAggregateType<T>>

    /**
     * Group by LeaderCapacity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderCapacityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LeaderCapacityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeaderCapacityGroupByArgs['orderBy'] }
        : { orderBy?: LeaderCapacityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LeaderCapacityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaderCapacityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LeaderCapacity model
   */
  readonly fields: LeaderCapacityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LeaderCapacity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeaderCapacityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LeaderCapacity model
   */ 
  interface LeaderCapacityFieldRefs {
    readonly partnerId: FieldRef<"LeaderCapacity", 'String'>
    readonly branch: FieldRef<"LeaderCapacity", 'String'>
    readonly activeCount: FieldRef<"LeaderCapacity", 'Int'>
    readonly maxCount: FieldRef<"LeaderCapacity", 'Int'>
    readonly updatedAt: FieldRef<"LeaderCapacity", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LeaderCapacity findUnique
   */
  export type LeaderCapacityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter, which LeaderCapacity to fetch.
     */
    where: LeaderCapacityWhereUniqueInput
  }

  /**
   * LeaderCapacity findUniqueOrThrow
   */
  export type LeaderCapacityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter, which LeaderCapacity to fetch.
     */
    where: LeaderCapacityWhereUniqueInput
  }

  /**
   * LeaderCapacity findFirst
   */
  export type LeaderCapacityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter, which LeaderCapacity to fetch.
     */
    where?: LeaderCapacityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderCapacities to fetch.
     */
    orderBy?: LeaderCapacityOrderByWithRelationInput | LeaderCapacityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderCapacities.
     */
    cursor?: LeaderCapacityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderCapacities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderCapacities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderCapacities.
     */
    distinct?: LeaderCapacityScalarFieldEnum | LeaderCapacityScalarFieldEnum[]
  }

  /**
   * LeaderCapacity findFirstOrThrow
   */
  export type LeaderCapacityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter, which LeaderCapacity to fetch.
     */
    where?: LeaderCapacityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderCapacities to fetch.
     */
    orderBy?: LeaderCapacityOrderByWithRelationInput | LeaderCapacityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderCapacities.
     */
    cursor?: LeaderCapacityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderCapacities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderCapacities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderCapacities.
     */
    distinct?: LeaderCapacityScalarFieldEnum | LeaderCapacityScalarFieldEnum[]
  }

  /**
   * LeaderCapacity findMany
   */
  export type LeaderCapacityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter, which LeaderCapacities to fetch.
     */
    where?: LeaderCapacityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderCapacities to fetch.
     */
    orderBy?: LeaderCapacityOrderByWithRelationInput | LeaderCapacityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LeaderCapacities.
     */
    cursor?: LeaderCapacityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderCapacities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderCapacities.
     */
    skip?: number
    distinct?: LeaderCapacityScalarFieldEnum | LeaderCapacityScalarFieldEnum[]
  }

  /**
   * LeaderCapacity create
   */
  export type LeaderCapacityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * The data needed to create a LeaderCapacity.
     */
    data: XOR<LeaderCapacityCreateInput, LeaderCapacityUncheckedCreateInput>
  }

  /**
   * LeaderCapacity createMany
   */
  export type LeaderCapacityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LeaderCapacities.
     */
    data: LeaderCapacityCreateManyInput | LeaderCapacityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderCapacity createManyAndReturn
   */
  export type LeaderCapacityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LeaderCapacities.
     */
    data: LeaderCapacityCreateManyInput | LeaderCapacityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderCapacity update
   */
  export type LeaderCapacityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * The data needed to update a LeaderCapacity.
     */
    data: XOR<LeaderCapacityUpdateInput, LeaderCapacityUncheckedUpdateInput>
    /**
     * Choose, which LeaderCapacity to update.
     */
    where: LeaderCapacityWhereUniqueInput
  }

  /**
   * LeaderCapacity updateMany
   */
  export type LeaderCapacityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LeaderCapacities.
     */
    data: XOR<LeaderCapacityUpdateManyMutationInput, LeaderCapacityUncheckedUpdateManyInput>
    /**
     * Filter which LeaderCapacities to update
     */
    where?: LeaderCapacityWhereInput
  }

  /**
   * LeaderCapacity upsert
   */
  export type LeaderCapacityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * The filter to search for the LeaderCapacity to update in case it exists.
     */
    where: LeaderCapacityWhereUniqueInput
    /**
     * In case the LeaderCapacity found by the `where` argument doesn't exist, create a new LeaderCapacity with this data.
     */
    create: XOR<LeaderCapacityCreateInput, LeaderCapacityUncheckedCreateInput>
    /**
     * In case the LeaderCapacity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeaderCapacityUpdateInput, LeaderCapacityUncheckedUpdateInput>
  }

  /**
   * LeaderCapacity delete
   */
  export type LeaderCapacityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
    /**
     * Filter which LeaderCapacity to delete.
     */
    where: LeaderCapacityWhereUniqueInput
  }

  /**
   * LeaderCapacity deleteMany
   */
  export type LeaderCapacityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderCapacities to delete
     */
    where?: LeaderCapacityWhereInput
  }

  /**
   * LeaderCapacity without action
   */
  export type LeaderCapacityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderCapacity
     */
    select?: LeaderCapacitySelect<ExtArgs> | null
  }


  /**
   * Model ConflictDeclaration
   */

  export type AggregateConflictDeclaration = {
    _count: ConflictDeclarationCountAggregateOutputType | null
    _min: ConflictDeclarationMinAggregateOutputType | null
    _max: ConflictDeclarationMaxAggregateOutputType | null
  }

  export type ConflictDeclarationMinAggregateOutputType = {
    id: string | null
    partnerId: string | null
    usagerId: string | null
    type: string | null
    severity: string | null
    description: string | null
    createdAt: Date | null
  }

  export type ConflictDeclarationMaxAggregateOutputType = {
    id: string | null
    partnerId: string | null
    usagerId: string | null
    type: string | null
    severity: string | null
    description: string | null
    createdAt: Date | null
  }

  export type ConflictDeclarationCountAggregateOutputType = {
    id: number
    partnerId: number
    usagerId: number
    type: number
    severity: number
    description: number
    createdAt: number
    _all: number
  }


  export type ConflictDeclarationMinAggregateInputType = {
    id?: true
    partnerId?: true
    usagerId?: true
    type?: true
    severity?: true
    description?: true
    createdAt?: true
  }

  export type ConflictDeclarationMaxAggregateInputType = {
    id?: true
    partnerId?: true
    usagerId?: true
    type?: true
    severity?: true
    description?: true
    createdAt?: true
  }

  export type ConflictDeclarationCountAggregateInputType = {
    id?: true
    partnerId?: true
    usagerId?: true
    type?: true
    severity?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type ConflictDeclarationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConflictDeclaration to aggregate.
     */
    where?: ConflictDeclarationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConflictDeclarations to fetch.
     */
    orderBy?: ConflictDeclarationOrderByWithRelationInput | ConflictDeclarationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConflictDeclarationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConflictDeclarations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConflictDeclarations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConflictDeclarations
    **/
    _count?: true | ConflictDeclarationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConflictDeclarationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConflictDeclarationMaxAggregateInputType
  }

  export type GetConflictDeclarationAggregateType<T extends ConflictDeclarationAggregateArgs> = {
        [P in keyof T & keyof AggregateConflictDeclaration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConflictDeclaration[P]>
      : GetScalarType<T[P], AggregateConflictDeclaration[P]>
  }




  export type ConflictDeclarationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConflictDeclarationWhereInput
    orderBy?: ConflictDeclarationOrderByWithAggregationInput | ConflictDeclarationOrderByWithAggregationInput[]
    by: ConflictDeclarationScalarFieldEnum[] | ConflictDeclarationScalarFieldEnum
    having?: ConflictDeclarationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConflictDeclarationCountAggregateInputType | true
    _min?: ConflictDeclarationMinAggregateInputType
    _max?: ConflictDeclarationMaxAggregateInputType
  }

  export type ConflictDeclarationGroupByOutputType = {
    id: string
    partnerId: string
    usagerId: string
    type: string
    severity: string
    description: string | null
    createdAt: Date
    _count: ConflictDeclarationCountAggregateOutputType | null
    _min: ConflictDeclarationMinAggregateOutputType | null
    _max: ConflictDeclarationMaxAggregateOutputType | null
  }

  type GetConflictDeclarationGroupByPayload<T extends ConflictDeclarationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConflictDeclarationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConflictDeclarationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConflictDeclarationGroupByOutputType[P]>
            : GetScalarType<T[P], ConflictDeclarationGroupByOutputType[P]>
        }
      >
    >


  export type ConflictDeclarationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    usagerId?: boolean
    type?: boolean
    severity?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["conflictDeclaration"]>

  export type ConflictDeclarationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    usagerId?: boolean
    type?: boolean
    severity?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["conflictDeclaration"]>

  export type ConflictDeclarationSelectScalar = {
    id?: boolean
    partnerId?: boolean
    usagerId?: boolean
    type?: boolean
    severity?: boolean
    description?: boolean
    createdAt?: boolean
  }


  export type $ConflictDeclarationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConflictDeclaration"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      partnerId: string
      usagerId: string
      type: string
      severity: string
      description: string | null
      createdAt: Date
    }, ExtArgs["result"]["conflictDeclaration"]>
    composites: {}
  }

  type ConflictDeclarationGetPayload<S extends boolean | null | undefined | ConflictDeclarationDefaultArgs> = $Result.GetResult<Prisma.$ConflictDeclarationPayload, S>

  type ConflictDeclarationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ConflictDeclarationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ConflictDeclarationCountAggregateInputType | true
    }

  export interface ConflictDeclarationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConflictDeclaration'], meta: { name: 'ConflictDeclaration' } }
    /**
     * Find zero or one ConflictDeclaration that matches the filter.
     * @param {ConflictDeclarationFindUniqueArgs} args - Arguments to find a ConflictDeclaration
     * @example
     * // Get one ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConflictDeclarationFindUniqueArgs>(args: SelectSubset<T, ConflictDeclarationFindUniqueArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ConflictDeclaration that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ConflictDeclarationFindUniqueOrThrowArgs} args - Arguments to find a ConflictDeclaration
     * @example
     * // Get one ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConflictDeclarationFindUniqueOrThrowArgs>(args: SelectSubset<T, ConflictDeclarationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ConflictDeclaration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationFindFirstArgs} args - Arguments to find a ConflictDeclaration
     * @example
     * // Get one ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConflictDeclarationFindFirstArgs>(args?: SelectSubset<T, ConflictDeclarationFindFirstArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ConflictDeclaration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationFindFirstOrThrowArgs} args - Arguments to find a ConflictDeclaration
     * @example
     * // Get one ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConflictDeclarationFindFirstOrThrowArgs>(args?: SelectSubset<T, ConflictDeclarationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ConflictDeclarations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConflictDeclarations
     * const conflictDeclarations = await prisma.conflictDeclaration.findMany()
     * 
     * // Get first 10 ConflictDeclarations
     * const conflictDeclarations = await prisma.conflictDeclaration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const conflictDeclarationWithIdOnly = await prisma.conflictDeclaration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConflictDeclarationFindManyArgs>(args?: SelectSubset<T, ConflictDeclarationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ConflictDeclaration.
     * @param {ConflictDeclarationCreateArgs} args - Arguments to create a ConflictDeclaration.
     * @example
     * // Create one ConflictDeclaration
     * const ConflictDeclaration = await prisma.conflictDeclaration.create({
     *   data: {
     *     // ... data to create a ConflictDeclaration
     *   }
     * })
     * 
     */
    create<T extends ConflictDeclarationCreateArgs>(args: SelectSubset<T, ConflictDeclarationCreateArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ConflictDeclarations.
     * @param {ConflictDeclarationCreateManyArgs} args - Arguments to create many ConflictDeclarations.
     * @example
     * // Create many ConflictDeclarations
     * const conflictDeclaration = await prisma.conflictDeclaration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConflictDeclarationCreateManyArgs>(args?: SelectSubset<T, ConflictDeclarationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConflictDeclarations and returns the data saved in the database.
     * @param {ConflictDeclarationCreateManyAndReturnArgs} args - Arguments to create many ConflictDeclarations.
     * @example
     * // Create many ConflictDeclarations
     * const conflictDeclaration = await prisma.conflictDeclaration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConflictDeclarations and only return the `id`
     * const conflictDeclarationWithIdOnly = await prisma.conflictDeclaration.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConflictDeclarationCreateManyAndReturnArgs>(args?: SelectSubset<T, ConflictDeclarationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ConflictDeclaration.
     * @param {ConflictDeclarationDeleteArgs} args - Arguments to delete one ConflictDeclaration.
     * @example
     * // Delete one ConflictDeclaration
     * const ConflictDeclaration = await prisma.conflictDeclaration.delete({
     *   where: {
     *     // ... filter to delete one ConflictDeclaration
     *   }
     * })
     * 
     */
    delete<T extends ConflictDeclarationDeleteArgs>(args: SelectSubset<T, ConflictDeclarationDeleteArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ConflictDeclaration.
     * @param {ConflictDeclarationUpdateArgs} args - Arguments to update one ConflictDeclaration.
     * @example
     * // Update one ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConflictDeclarationUpdateArgs>(args: SelectSubset<T, ConflictDeclarationUpdateArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ConflictDeclarations.
     * @param {ConflictDeclarationDeleteManyArgs} args - Arguments to filter ConflictDeclarations to delete.
     * @example
     * // Delete a few ConflictDeclarations
     * const { count } = await prisma.conflictDeclaration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConflictDeclarationDeleteManyArgs>(args?: SelectSubset<T, ConflictDeclarationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConflictDeclarations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConflictDeclarations
     * const conflictDeclaration = await prisma.conflictDeclaration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConflictDeclarationUpdateManyArgs>(args: SelectSubset<T, ConflictDeclarationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ConflictDeclaration.
     * @param {ConflictDeclarationUpsertArgs} args - Arguments to update or create a ConflictDeclaration.
     * @example
     * // Update or create a ConflictDeclaration
     * const conflictDeclaration = await prisma.conflictDeclaration.upsert({
     *   create: {
     *     // ... data to create a ConflictDeclaration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConflictDeclaration we want to update
     *   }
     * })
     */
    upsert<T extends ConflictDeclarationUpsertArgs>(args: SelectSubset<T, ConflictDeclarationUpsertArgs<ExtArgs>>): Prisma__ConflictDeclarationClient<$Result.GetResult<Prisma.$ConflictDeclarationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ConflictDeclarations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationCountArgs} args - Arguments to filter ConflictDeclarations to count.
     * @example
     * // Count the number of ConflictDeclarations
     * const count = await prisma.conflictDeclaration.count({
     *   where: {
     *     // ... the filter for the ConflictDeclarations we want to count
     *   }
     * })
    **/
    count<T extends ConflictDeclarationCountArgs>(
      args?: Subset<T, ConflictDeclarationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConflictDeclarationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConflictDeclaration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConflictDeclarationAggregateArgs>(args: Subset<T, ConflictDeclarationAggregateArgs>): Prisma.PrismaPromise<GetConflictDeclarationAggregateType<T>>

    /**
     * Group by ConflictDeclaration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConflictDeclarationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConflictDeclarationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConflictDeclarationGroupByArgs['orderBy'] }
        : { orderBy?: ConflictDeclarationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConflictDeclarationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConflictDeclarationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConflictDeclaration model
   */
  readonly fields: ConflictDeclarationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConflictDeclaration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConflictDeclarationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ConflictDeclaration model
   */ 
  interface ConflictDeclarationFieldRefs {
    readonly id: FieldRef<"ConflictDeclaration", 'String'>
    readonly partnerId: FieldRef<"ConflictDeclaration", 'String'>
    readonly usagerId: FieldRef<"ConflictDeclaration", 'String'>
    readonly type: FieldRef<"ConflictDeclaration", 'String'>
    readonly severity: FieldRef<"ConflictDeclaration", 'String'>
    readonly description: FieldRef<"ConflictDeclaration", 'String'>
    readonly createdAt: FieldRef<"ConflictDeclaration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ConflictDeclaration findUnique
   */
  export type ConflictDeclarationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter, which ConflictDeclaration to fetch.
     */
    where: ConflictDeclarationWhereUniqueInput
  }

  /**
   * ConflictDeclaration findUniqueOrThrow
   */
  export type ConflictDeclarationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter, which ConflictDeclaration to fetch.
     */
    where: ConflictDeclarationWhereUniqueInput
  }

  /**
   * ConflictDeclaration findFirst
   */
  export type ConflictDeclarationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter, which ConflictDeclaration to fetch.
     */
    where?: ConflictDeclarationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConflictDeclarations to fetch.
     */
    orderBy?: ConflictDeclarationOrderByWithRelationInput | ConflictDeclarationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConflictDeclarations.
     */
    cursor?: ConflictDeclarationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConflictDeclarations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConflictDeclarations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConflictDeclarations.
     */
    distinct?: ConflictDeclarationScalarFieldEnum | ConflictDeclarationScalarFieldEnum[]
  }

  /**
   * ConflictDeclaration findFirstOrThrow
   */
  export type ConflictDeclarationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter, which ConflictDeclaration to fetch.
     */
    where?: ConflictDeclarationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConflictDeclarations to fetch.
     */
    orderBy?: ConflictDeclarationOrderByWithRelationInput | ConflictDeclarationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConflictDeclarations.
     */
    cursor?: ConflictDeclarationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConflictDeclarations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConflictDeclarations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConflictDeclarations.
     */
    distinct?: ConflictDeclarationScalarFieldEnum | ConflictDeclarationScalarFieldEnum[]
  }

  /**
   * ConflictDeclaration findMany
   */
  export type ConflictDeclarationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter, which ConflictDeclarations to fetch.
     */
    where?: ConflictDeclarationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConflictDeclarations to fetch.
     */
    orderBy?: ConflictDeclarationOrderByWithRelationInput | ConflictDeclarationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConflictDeclarations.
     */
    cursor?: ConflictDeclarationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConflictDeclarations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConflictDeclarations.
     */
    skip?: number
    distinct?: ConflictDeclarationScalarFieldEnum | ConflictDeclarationScalarFieldEnum[]
  }

  /**
   * ConflictDeclaration create
   */
  export type ConflictDeclarationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * The data needed to create a ConflictDeclaration.
     */
    data: XOR<ConflictDeclarationCreateInput, ConflictDeclarationUncheckedCreateInput>
  }

  /**
   * ConflictDeclaration createMany
   */
  export type ConflictDeclarationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConflictDeclarations.
     */
    data: ConflictDeclarationCreateManyInput | ConflictDeclarationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConflictDeclaration createManyAndReturn
   */
  export type ConflictDeclarationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ConflictDeclarations.
     */
    data: ConflictDeclarationCreateManyInput | ConflictDeclarationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConflictDeclaration update
   */
  export type ConflictDeclarationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * The data needed to update a ConflictDeclaration.
     */
    data: XOR<ConflictDeclarationUpdateInput, ConflictDeclarationUncheckedUpdateInput>
    /**
     * Choose, which ConflictDeclaration to update.
     */
    where: ConflictDeclarationWhereUniqueInput
  }

  /**
   * ConflictDeclaration updateMany
   */
  export type ConflictDeclarationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConflictDeclarations.
     */
    data: XOR<ConflictDeclarationUpdateManyMutationInput, ConflictDeclarationUncheckedUpdateManyInput>
    /**
     * Filter which ConflictDeclarations to update
     */
    where?: ConflictDeclarationWhereInput
  }

  /**
   * ConflictDeclaration upsert
   */
  export type ConflictDeclarationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * The filter to search for the ConflictDeclaration to update in case it exists.
     */
    where: ConflictDeclarationWhereUniqueInput
    /**
     * In case the ConflictDeclaration found by the `where` argument doesn't exist, create a new ConflictDeclaration with this data.
     */
    create: XOR<ConflictDeclarationCreateInput, ConflictDeclarationUncheckedCreateInput>
    /**
     * In case the ConflictDeclaration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConflictDeclarationUpdateInput, ConflictDeclarationUncheckedUpdateInput>
  }

  /**
   * ConflictDeclaration delete
   */
  export type ConflictDeclarationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
    /**
     * Filter which ConflictDeclaration to delete.
     */
    where: ConflictDeclarationWhereUniqueInput
  }

  /**
   * ConflictDeclaration deleteMany
   */
  export type ConflictDeclarationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConflictDeclarations to delete
     */
    where?: ConflictDeclarationWhereInput
  }

  /**
   * ConflictDeclaration without action
   */
  export type ConflictDeclarationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConflictDeclaration
     */
    select?: ConflictDeclarationSelect<ExtArgs> | null
  }


  /**
   * Model Appeal
   */

  export type AggregateAppeal = {
    _count: AppealCountAggregateOutputType | null
    _min: AppealMinAggregateOutputType | null
    _max: AppealMaxAggregateOutputType | null
  }

  export type AppealMinAggregateOutputType = {
    id: string | null
    conflictId: string | null
    partnerId: string | null
    status: string | null
    submittedAt: Date | null
    decidedAt: Date | null
    decision: string | null
  }

  export type AppealMaxAggregateOutputType = {
    id: string | null
    conflictId: string | null
    partnerId: string | null
    status: string | null
    submittedAt: Date | null
    decidedAt: Date | null
    decision: string | null
  }

  export type AppealCountAggregateOutputType = {
    id: number
    conflictId: number
    partnerId: number
    status: number
    submittedAt: number
    decidedAt: number
    decision: number
    _all: number
  }


  export type AppealMinAggregateInputType = {
    id?: true
    conflictId?: true
    partnerId?: true
    status?: true
    submittedAt?: true
    decidedAt?: true
    decision?: true
  }

  export type AppealMaxAggregateInputType = {
    id?: true
    conflictId?: true
    partnerId?: true
    status?: true
    submittedAt?: true
    decidedAt?: true
    decision?: true
  }

  export type AppealCountAggregateInputType = {
    id?: true
    conflictId?: true
    partnerId?: true
    status?: true
    submittedAt?: true
    decidedAt?: true
    decision?: true
    _all?: true
  }

  export type AppealAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Appeal to aggregate.
     */
    where?: AppealWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appeals to fetch.
     */
    orderBy?: AppealOrderByWithRelationInput | AppealOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AppealWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appeals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appeals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Appeals
    **/
    _count?: true | AppealCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AppealMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AppealMaxAggregateInputType
  }

  export type GetAppealAggregateType<T extends AppealAggregateArgs> = {
        [P in keyof T & keyof AggregateAppeal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAppeal[P]>
      : GetScalarType<T[P], AggregateAppeal[P]>
  }




  export type AppealGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AppealWhereInput
    orderBy?: AppealOrderByWithAggregationInput | AppealOrderByWithAggregationInput[]
    by: AppealScalarFieldEnum[] | AppealScalarFieldEnum
    having?: AppealScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AppealCountAggregateInputType | true
    _min?: AppealMinAggregateInputType
    _max?: AppealMaxAggregateInputType
  }

  export type AppealGroupByOutputType = {
    id: string
    conflictId: string
    partnerId: string
    status: string
    submittedAt: Date
    decidedAt: Date | null
    decision: string | null
    _count: AppealCountAggregateOutputType | null
    _min: AppealMinAggregateOutputType | null
    _max: AppealMaxAggregateOutputType | null
  }

  type GetAppealGroupByPayload<T extends AppealGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AppealGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AppealGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AppealGroupByOutputType[P]>
            : GetScalarType<T[P], AppealGroupByOutputType[P]>
        }
      >
    >


  export type AppealSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conflictId?: boolean
    partnerId?: boolean
    status?: boolean
    submittedAt?: boolean
    decidedAt?: boolean
    decision?: boolean
  }, ExtArgs["result"]["appeal"]>

  export type AppealSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conflictId?: boolean
    partnerId?: boolean
    status?: boolean
    submittedAt?: boolean
    decidedAt?: boolean
    decision?: boolean
  }, ExtArgs["result"]["appeal"]>

  export type AppealSelectScalar = {
    id?: boolean
    conflictId?: boolean
    partnerId?: boolean
    status?: boolean
    submittedAt?: boolean
    decidedAt?: boolean
    decision?: boolean
  }


  export type $AppealPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Appeal"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      conflictId: string
      partnerId: string
      status: string
      submittedAt: Date
      decidedAt: Date | null
      decision: string | null
    }, ExtArgs["result"]["appeal"]>
    composites: {}
  }

  type AppealGetPayload<S extends boolean | null | undefined | AppealDefaultArgs> = $Result.GetResult<Prisma.$AppealPayload, S>

  type AppealCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AppealFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AppealCountAggregateInputType | true
    }

  export interface AppealDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Appeal'], meta: { name: 'Appeal' } }
    /**
     * Find zero or one Appeal that matches the filter.
     * @param {AppealFindUniqueArgs} args - Arguments to find a Appeal
     * @example
     * // Get one Appeal
     * const appeal = await prisma.appeal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AppealFindUniqueArgs>(args: SelectSubset<T, AppealFindUniqueArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Appeal that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AppealFindUniqueOrThrowArgs} args - Arguments to find a Appeal
     * @example
     * // Get one Appeal
     * const appeal = await prisma.appeal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AppealFindUniqueOrThrowArgs>(args: SelectSubset<T, AppealFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Appeal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealFindFirstArgs} args - Arguments to find a Appeal
     * @example
     * // Get one Appeal
     * const appeal = await prisma.appeal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AppealFindFirstArgs>(args?: SelectSubset<T, AppealFindFirstArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Appeal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealFindFirstOrThrowArgs} args - Arguments to find a Appeal
     * @example
     * // Get one Appeal
     * const appeal = await prisma.appeal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AppealFindFirstOrThrowArgs>(args?: SelectSubset<T, AppealFindFirstOrThrowArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Appeals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Appeals
     * const appeals = await prisma.appeal.findMany()
     * 
     * // Get first 10 Appeals
     * const appeals = await prisma.appeal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const appealWithIdOnly = await prisma.appeal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AppealFindManyArgs>(args?: SelectSubset<T, AppealFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Appeal.
     * @param {AppealCreateArgs} args - Arguments to create a Appeal.
     * @example
     * // Create one Appeal
     * const Appeal = await prisma.appeal.create({
     *   data: {
     *     // ... data to create a Appeal
     *   }
     * })
     * 
     */
    create<T extends AppealCreateArgs>(args: SelectSubset<T, AppealCreateArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Appeals.
     * @param {AppealCreateManyArgs} args - Arguments to create many Appeals.
     * @example
     * // Create many Appeals
     * const appeal = await prisma.appeal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AppealCreateManyArgs>(args?: SelectSubset<T, AppealCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Appeals and returns the data saved in the database.
     * @param {AppealCreateManyAndReturnArgs} args - Arguments to create many Appeals.
     * @example
     * // Create many Appeals
     * const appeal = await prisma.appeal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Appeals and only return the `id`
     * const appealWithIdOnly = await prisma.appeal.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AppealCreateManyAndReturnArgs>(args?: SelectSubset<T, AppealCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Appeal.
     * @param {AppealDeleteArgs} args - Arguments to delete one Appeal.
     * @example
     * // Delete one Appeal
     * const Appeal = await prisma.appeal.delete({
     *   where: {
     *     // ... filter to delete one Appeal
     *   }
     * })
     * 
     */
    delete<T extends AppealDeleteArgs>(args: SelectSubset<T, AppealDeleteArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Appeal.
     * @param {AppealUpdateArgs} args - Arguments to update one Appeal.
     * @example
     * // Update one Appeal
     * const appeal = await prisma.appeal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AppealUpdateArgs>(args: SelectSubset<T, AppealUpdateArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Appeals.
     * @param {AppealDeleteManyArgs} args - Arguments to filter Appeals to delete.
     * @example
     * // Delete a few Appeals
     * const { count } = await prisma.appeal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AppealDeleteManyArgs>(args?: SelectSubset<T, AppealDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Appeals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Appeals
     * const appeal = await prisma.appeal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AppealUpdateManyArgs>(args: SelectSubset<T, AppealUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Appeal.
     * @param {AppealUpsertArgs} args - Arguments to update or create a Appeal.
     * @example
     * // Update or create a Appeal
     * const appeal = await prisma.appeal.upsert({
     *   create: {
     *     // ... data to create a Appeal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Appeal we want to update
     *   }
     * })
     */
    upsert<T extends AppealUpsertArgs>(args: SelectSubset<T, AppealUpsertArgs<ExtArgs>>): Prisma__AppealClient<$Result.GetResult<Prisma.$AppealPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Appeals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealCountArgs} args - Arguments to filter Appeals to count.
     * @example
     * // Count the number of Appeals
     * const count = await prisma.appeal.count({
     *   where: {
     *     // ... the filter for the Appeals we want to count
     *   }
     * })
    **/
    count<T extends AppealCountArgs>(
      args?: Subset<T, AppealCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AppealCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Appeal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AppealAggregateArgs>(args: Subset<T, AppealAggregateArgs>): Prisma.PrismaPromise<GetAppealAggregateType<T>>

    /**
     * Group by Appeal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AppealGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AppealGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AppealGroupByArgs['orderBy'] }
        : { orderBy?: AppealGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AppealGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAppealGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Appeal model
   */
  readonly fields: AppealFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Appeal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AppealClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Appeal model
   */ 
  interface AppealFieldRefs {
    readonly id: FieldRef<"Appeal", 'String'>
    readonly conflictId: FieldRef<"Appeal", 'String'>
    readonly partnerId: FieldRef<"Appeal", 'String'>
    readonly status: FieldRef<"Appeal", 'String'>
    readonly submittedAt: FieldRef<"Appeal", 'DateTime'>
    readonly decidedAt: FieldRef<"Appeal", 'DateTime'>
    readonly decision: FieldRef<"Appeal", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Appeal findUnique
   */
  export type AppealFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter, which Appeal to fetch.
     */
    where: AppealWhereUniqueInput
  }

  /**
   * Appeal findUniqueOrThrow
   */
  export type AppealFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter, which Appeal to fetch.
     */
    where: AppealWhereUniqueInput
  }

  /**
   * Appeal findFirst
   */
  export type AppealFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter, which Appeal to fetch.
     */
    where?: AppealWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appeals to fetch.
     */
    orderBy?: AppealOrderByWithRelationInput | AppealOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Appeals.
     */
    cursor?: AppealWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appeals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appeals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Appeals.
     */
    distinct?: AppealScalarFieldEnum | AppealScalarFieldEnum[]
  }

  /**
   * Appeal findFirstOrThrow
   */
  export type AppealFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter, which Appeal to fetch.
     */
    where?: AppealWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appeals to fetch.
     */
    orderBy?: AppealOrderByWithRelationInput | AppealOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Appeals.
     */
    cursor?: AppealWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appeals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appeals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Appeals.
     */
    distinct?: AppealScalarFieldEnum | AppealScalarFieldEnum[]
  }

  /**
   * Appeal findMany
   */
  export type AppealFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter, which Appeals to fetch.
     */
    where?: AppealWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appeals to fetch.
     */
    orderBy?: AppealOrderByWithRelationInput | AppealOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Appeals.
     */
    cursor?: AppealWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appeals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appeals.
     */
    skip?: number
    distinct?: AppealScalarFieldEnum | AppealScalarFieldEnum[]
  }

  /**
   * Appeal create
   */
  export type AppealCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * The data needed to create a Appeal.
     */
    data: XOR<AppealCreateInput, AppealUncheckedCreateInput>
  }

  /**
   * Appeal createMany
   */
  export type AppealCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Appeals.
     */
    data: AppealCreateManyInput | AppealCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Appeal createManyAndReturn
   */
  export type AppealCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Appeals.
     */
    data: AppealCreateManyInput | AppealCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Appeal update
   */
  export type AppealUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * The data needed to update a Appeal.
     */
    data: XOR<AppealUpdateInput, AppealUncheckedUpdateInput>
    /**
     * Choose, which Appeal to update.
     */
    where: AppealWhereUniqueInput
  }

  /**
   * Appeal updateMany
   */
  export type AppealUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Appeals.
     */
    data: XOR<AppealUpdateManyMutationInput, AppealUncheckedUpdateManyInput>
    /**
     * Filter which Appeals to update
     */
    where?: AppealWhereInput
  }

  /**
   * Appeal upsert
   */
  export type AppealUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * The filter to search for the Appeal to update in case it exists.
     */
    where: AppealWhereUniqueInput
    /**
     * In case the Appeal found by the `where` argument doesn't exist, create a new Appeal with this data.
     */
    create: XOR<AppealCreateInput, AppealUncheckedCreateInput>
    /**
     * In case the Appeal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AppealUpdateInput, AppealUncheckedUpdateInput>
  }

  /**
   * Appeal delete
   */
  export type AppealDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
    /**
     * Filter which Appeal to delete.
     */
    where: AppealWhereUniqueInput
  }

  /**
   * Appeal deleteMany
   */
  export type AppealDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Appeals to delete
     */
    where?: AppealWhereInput
  }

  /**
   * Appeal without action
   */
  export type AppealDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appeal
     */
    select?: AppealSelect<ExtArgs> | null
  }


  /**
   * Model OutboxEntry
   */

  export type AggregateOutboxEntry = {
    _count: OutboxEntryCountAggregateOutputType | null
    _min: OutboxEntryMinAggregateOutputType | null
    _max: OutboxEntryMaxAggregateOutputType | null
  }

  export type OutboxEntryMinAggregateOutputType = {
    id: string | null
    eventType: string | null
    subject: string | null
    payload: string | null
    createdAt: Date | null
    publishedAt: Date | null
  }

  export type OutboxEntryMaxAggregateOutputType = {
    id: string | null
    eventType: string | null
    subject: string | null
    payload: string | null
    createdAt: Date | null
    publishedAt: Date | null
  }

  export type OutboxEntryCountAggregateOutputType = {
    id: number
    eventType: number
    subject: number
    payload: number
    createdAt: number
    publishedAt: number
    _all: number
  }


  export type OutboxEntryMinAggregateInputType = {
    id?: true
    eventType?: true
    subject?: true
    payload?: true
    createdAt?: true
    publishedAt?: true
  }

  export type OutboxEntryMaxAggregateInputType = {
    id?: true
    eventType?: true
    subject?: true
    payload?: true
    createdAt?: true
    publishedAt?: true
  }

  export type OutboxEntryCountAggregateInputType = {
    id?: true
    eventType?: true
    subject?: true
    payload?: true
    createdAt?: true
    publishedAt?: true
    _all?: true
  }

  export type OutboxEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEntry to aggregate.
     */
    where?: OutboxEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEntries to fetch.
     */
    orderBy?: OutboxEntryOrderByWithRelationInput | OutboxEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutboxEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutboxEntries
    **/
    _count?: true | OutboxEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutboxEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutboxEntryMaxAggregateInputType
  }

  export type GetOutboxEntryAggregateType<T extends OutboxEntryAggregateArgs> = {
        [P in keyof T & keyof AggregateOutboxEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutboxEntry[P]>
      : GetScalarType<T[P], AggregateOutboxEntry[P]>
  }




  export type OutboxEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutboxEntryWhereInput
    orderBy?: OutboxEntryOrderByWithAggregationInput | OutboxEntryOrderByWithAggregationInput[]
    by: OutboxEntryScalarFieldEnum[] | OutboxEntryScalarFieldEnum
    having?: OutboxEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutboxEntryCountAggregateInputType | true
    _min?: OutboxEntryMinAggregateInputType
    _max?: OutboxEntryMaxAggregateInputType
  }

  export type OutboxEntryGroupByOutputType = {
    id: string
    eventType: string
    subject: string
    payload: string
    createdAt: Date
    publishedAt: Date | null
    _count: OutboxEntryCountAggregateOutputType | null
    _min: OutboxEntryMinAggregateOutputType | null
    _max: OutboxEntryMaxAggregateOutputType | null
  }

  type GetOutboxEntryGroupByPayload<T extends OutboxEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutboxEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutboxEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutboxEntryGroupByOutputType[P]>
            : GetScalarType<T[P], OutboxEntryGroupByOutputType[P]>
        }
      >
    >


  export type OutboxEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    subject?: boolean
    payload?: boolean
    createdAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["outboxEntry"]>

  export type OutboxEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    subject?: boolean
    payload?: boolean
    createdAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["outboxEntry"]>

  export type OutboxEntrySelectScalar = {
    id?: boolean
    eventType?: boolean
    subject?: boolean
    payload?: boolean
    createdAt?: boolean
    publishedAt?: boolean
  }


  export type $OutboxEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutboxEntry"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventType: string
      subject: string
      payload: string
      createdAt: Date
      publishedAt: Date | null
    }, ExtArgs["result"]["outboxEntry"]>
    composites: {}
  }

  type OutboxEntryGetPayload<S extends boolean | null | undefined | OutboxEntryDefaultArgs> = $Result.GetResult<Prisma.$OutboxEntryPayload, S>

  type OutboxEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OutboxEntryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OutboxEntryCountAggregateInputType | true
    }

  export interface OutboxEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutboxEntry'], meta: { name: 'OutboxEntry' } }
    /**
     * Find zero or one OutboxEntry that matches the filter.
     * @param {OutboxEntryFindUniqueArgs} args - Arguments to find a OutboxEntry
     * @example
     * // Get one OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutboxEntryFindUniqueArgs>(args: SelectSubset<T, OutboxEntryFindUniqueArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OutboxEntry that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OutboxEntryFindUniqueOrThrowArgs} args - Arguments to find a OutboxEntry
     * @example
     * // Get one OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutboxEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, OutboxEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OutboxEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryFindFirstArgs} args - Arguments to find a OutboxEntry
     * @example
     * // Get one OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutboxEntryFindFirstArgs>(args?: SelectSubset<T, OutboxEntryFindFirstArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OutboxEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryFindFirstOrThrowArgs} args - Arguments to find a OutboxEntry
     * @example
     * // Get one OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutboxEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, OutboxEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OutboxEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutboxEntries
     * const outboxEntries = await prisma.outboxEntry.findMany()
     * 
     * // Get first 10 OutboxEntries
     * const outboxEntries = await prisma.outboxEntry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outboxEntryWithIdOnly = await prisma.outboxEntry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutboxEntryFindManyArgs>(args?: SelectSubset<T, OutboxEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OutboxEntry.
     * @param {OutboxEntryCreateArgs} args - Arguments to create a OutboxEntry.
     * @example
     * // Create one OutboxEntry
     * const OutboxEntry = await prisma.outboxEntry.create({
     *   data: {
     *     // ... data to create a OutboxEntry
     *   }
     * })
     * 
     */
    create<T extends OutboxEntryCreateArgs>(args: SelectSubset<T, OutboxEntryCreateArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OutboxEntries.
     * @param {OutboxEntryCreateManyArgs} args - Arguments to create many OutboxEntries.
     * @example
     * // Create many OutboxEntries
     * const outboxEntry = await prisma.outboxEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutboxEntryCreateManyArgs>(args?: SelectSubset<T, OutboxEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutboxEntries and returns the data saved in the database.
     * @param {OutboxEntryCreateManyAndReturnArgs} args - Arguments to create many OutboxEntries.
     * @example
     * // Create many OutboxEntries
     * const outboxEntry = await prisma.outboxEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutboxEntries and only return the `id`
     * const outboxEntryWithIdOnly = await prisma.outboxEntry.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutboxEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, OutboxEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OutboxEntry.
     * @param {OutboxEntryDeleteArgs} args - Arguments to delete one OutboxEntry.
     * @example
     * // Delete one OutboxEntry
     * const OutboxEntry = await prisma.outboxEntry.delete({
     *   where: {
     *     // ... filter to delete one OutboxEntry
     *   }
     * })
     * 
     */
    delete<T extends OutboxEntryDeleteArgs>(args: SelectSubset<T, OutboxEntryDeleteArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OutboxEntry.
     * @param {OutboxEntryUpdateArgs} args - Arguments to update one OutboxEntry.
     * @example
     * // Update one OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutboxEntryUpdateArgs>(args: SelectSubset<T, OutboxEntryUpdateArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OutboxEntries.
     * @param {OutboxEntryDeleteManyArgs} args - Arguments to filter OutboxEntries to delete.
     * @example
     * // Delete a few OutboxEntries
     * const { count } = await prisma.outboxEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutboxEntryDeleteManyArgs>(args?: SelectSubset<T, OutboxEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutboxEntries
     * const outboxEntry = await prisma.outboxEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutboxEntryUpdateManyArgs>(args: SelectSubset<T, OutboxEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OutboxEntry.
     * @param {OutboxEntryUpsertArgs} args - Arguments to update or create a OutboxEntry.
     * @example
     * // Update or create a OutboxEntry
     * const outboxEntry = await prisma.outboxEntry.upsert({
     *   create: {
     *     // ... data to create a OutboxEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutboxEntry we want to update
     *   }
     * })
     */
    upsert<T extends OutboxEntryUpsertArgs>(args: SelectSubset<T, OutboxEntryUpsertArgs<ExtArgs>>): Prisma__OutboxEntryClient<$Result.GetResult<Prisma.$OutboxEntryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OutboxEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryCountArgs} args - Arguments to filter OutboxEntries to count.
     * @example
     * // Count the number of OutboxEntries
     * const count = await prisma.outboxEntry.count({
     *   where: {
     *     // ... the filter for the OutboxEntries we want to count
     *   }
     * })
    **/
    count<T extends OutboxEntryCountArgs>(
      args?: Subset<T, OutboxEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutboxEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutboxEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OutboxEntryAggregateArgs>(args: Subset<T, OutboxEntryAggregateArgs>): Prisma.PrismaPromise<GetOutboxEntryAggregateType<T>>

    /**
     * Group by OutboxEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEntryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OutboxEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutboxEntryGroupByArgs['orderBy'] }
        : { orderBy?: OutboxEntryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OutboxEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutboxEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutboxEntry model
   */
  readonly fields: OutboxEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutboxEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutboxEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OutboxEntry model
   */ 
  interface OutboxEntryFieldRefs {
    readonly id: FieldRef<"OutboxEntry", 'String'>
    readonly eventType: FieldRef<"OutboxEntry", 'String'>
    readonly subject: FieldRef<"OutboxEntry", 'String'>
    readonly payload: FieldRef<"OutboxEntry", 'String'>
    readonly createdAt: FieldRef<"OutboxEntry", 'DateTime'>
    readonly publishedAt: FieldRef<"OutboxEntry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OutboxEntry findUnique
   */
  export type OutboxEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter, which OutboxEntry to fetch.
     */
    where: OutboxEntryWhereUniqueInput
  }

  /**
   * OutboxEntry findUniqueOrThrow
   */
  export type OutboxEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter, which OutboxEntry to fetch.
     */
    where: OutboxEntryWhereUniqueInput
  }

  /**
   * OutboxEntry findFirst
   */
  export type OutboxEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter, which OutboxEntry to fetch.
     */
    where?: OutboxEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEntries to fetch.
     */
    orderBy?: OutboxEntryOrderByWithRelationInput | OutboxEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEntries.
     */
    cursor?: OutboxEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEntries.
     */
    distinct?: OutboxEntryScalarFieldEnum | OutboxEntryScalarFieldEnum[]
  }

  /**
   * OutboxEntry findFirstOrThrow
   */
  export type OutboxEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter, which OutboxEntry to fetch.
     */
    where?: OutboxEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEntries to fetch.
     */
    orderBy?: OutboxEntryOrderByWithRelationInput | OutboxEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEntries.
     */
    cursor?: OutboxEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEntries.
     */
    distinct?: OutboxEntryScalarFieldEnum | OutboxEntryScalarFieldEnum[]
  }

  /**
   * OutboxEntry findMany
   */
  export type OutboxEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter, which OutboxEntries to fetch.
     */
    where?: OutboxEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEntries to fetch.
     */
    orderBy?: OutboxEntryOrderByWithRelationInput | OutboxEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutboxEntries.
     */
    cursor?: OutboxEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEntries.
     */
    skip?: number
    distinct?: OutboxEntryScalarFieldEnum | OutboxEntryScalarFieldEnum[]
  }

  /**
   * OutboxEntry create
   */
  export type OutboxEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * The data needed to create a OutboxEntry.
     */
    data: XOR<OutboxEntryCreateInput, OutboxEntryUncheckedCreateInput>
  }

  /**
   * OutboxEntry createMany
   */
  export type OutboxEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutboxEntries.
     */
    data: OutboxEntryCreateManyInput | OutboxEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEntry createManyAndReturn
   */
  export type OutboxEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OutboxEntries.
     */
    data: OutboxEntryCreateManyInput | OutboxEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEntry update
   */
  export type OutboxEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * The data needed to update a OutboxEntry.
     */
    data: XOR<OutboxEntryUpdateInput, OutboxEntryUncheckedUpdateInput>
    /**
     * Choose, which OutboxEntry to update.
     */
    where: OutboxEntryWhereUniqueInput
  }

  /**
   * OutboxEntry updateMany
   */
  export type OutboxEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutboxEntries.
     */
    data: XOR<OutboxEntryUpdateManyMutationInput, OutboxEntryUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEntries to update
     */
    where?: OutboxEntryWhereInput
  }

  /**
   * OutboxEntry upsert
   */
  export type OutboxEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * The filter to search for the OutboxEntry to update in case it exists.
     */
    where: OutboxEntryWhereUniqueInput
    /**
     * In case the OutboxEntry found by the `where` argument doesn't exist, create a new OutboxEntry with this data.
     */
    create: XOR<OutboxEntryCreateInput, OutboxEntryUncheckedCreateInput>
    /**
     * In case the OutboxEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutboxEntryUpdateInput, OutboxEntryUncheckedUpdateInput>
  }

  /**
   * OutboxEntry delete
   */
  export type OutboxEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
    /**
     * Filter which OutboxEntry to delete.
     */
    where: OutboxEntryWhereUniqueInput
  }

  /**
   * OutboxEntry deleteMany
   */
  export type OutboxEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEntries to delete
     */
    where?: OutboxEntryWhereInput
  }

  /**
   * OutboxEntry without action
   */
  export type OutboxEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEntry
     */
    select?: OutboxEntrySelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const LeaderProposalScalarFieldEnum: {
    id: 'id',
    dossierId: 'dossierId',
    branch: 'branch',
    category: 'category',
    scenarioType: 'scenarioType',
    status: 'status',
    sentAt: 'sentAt',
    windowOpensAt: 'windowOpensAt',
    windowClosesAt: 'windowClosesAt',
    fastTrack: 'fastTrack',
    designatedId: 'designatedId',
    arbitrageSeed: 'arbitrageSeed',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LeaderProposalScalarFieldEnum = (typeof LeaderProposalScalarFieldEnum)[keyof typeof LeaderProposalScalarFieldEnum]


  export const LeaderAcceptanceScalarFieldEnum: {
    id: 'id',
    proposalId: 'proposalId',
    partnerId: 'partnerId',
    acceptedAt: 'acceptedAt',
    inWindow: 'inWindow',
    status: 'status'
  };

  export type LeaderAcceptanceScalarFieldEnum = (typeof LeaderAcceptanceScalarFieldEnum)[keyof typeof LeaderAcceptanceScalarFieldEnum]


  export const ArbitrageResultScalarFieldEnum: {
    id: 'id',
    proposalId: 'proposalId',
    seed: 'seed',
    weights: 'weights',
    scores: 'scores',
    designatedId: 'designatedId',
    createdAt: 'createdAt'
  };

  export type ArbitrageResultScalarFieldEnum = (typeof ArbitrageResultScalarFieldEnum)[keyof typeof ArbitrageResultScalarFieldEnum]


  export const LeaderCapacityScalarFieldEnum: {
    partnerId: 'partnerId',
    branch: 'branch',
    activeCount: 'activeCount',
    maxCount: 'maxCount',
    updatedAt: 'updatedAt'
  };

  export type LeaderCapacityScalarFieldEnum = (typeof LeaderCapacityScalarFieldEnum)[keyof typeof LeaderCapacityScalarFieldEnum]


  export const ConflictDeclarationScalarFieldEnum: {
    id: 'id',
    partnerId: 'partnerId',
    usagerId: 'usagerId',
    type: 'type',
    severity: 'severity',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type ConflictDeclarationScalarFieldEnum = (typeof ConflictDeclarationScalarFieldEnum)[keyof typeof ConflictDeclarationScalarFieldEnum]


  export const AppealScalarFieldEnum: {
    id: 'id',
    conflictId: 'conflictId',
    partnerId: 'partnerId',
    status: 'status',
    submittedAt: 'submittedAt',
    decidedAt: 'decidedAt',
    decision: 'decision'
  };

  export type AppealScalarFieldEnum = (typeof AppealScalarFieldEnum)[keyof typeof AppealScalarFieldEnum]


  export const OutboxEntryScalarFieldEnum: {
    id: 'id',
    eventType: 'eventType',
    subject: 'subject',
    payload: 'payload',
    createdAt: 'createdAt',
    publishedAt: 'publishedAt'
  };

  export type OutboxEntryScalarFieldEnum = (typeof OutboxEntryScalarFieldEnum)[keyof typeof OutboxEntryScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type LeaderProposalWhereInput = {
    AND?: LeaderProposalWhereInput | LeaderProposalWhereInput[]
    OR?: LeaderProposalWhereInput[]
    NOT?: LeaderProposalWhereInput | LeaderProposalWhereInput[]
    id?: StringFilter<"LeaderProposal"> | string
    dossierId?: StringFilter<"LeaderProposal"> | string
    branch?: StringFilter<"LeaderProposal"> | string
    category?: StringFilter<"LeaderProposal"> | string
    scenarioType?: StringFilter<"LeaderProposal"> | string
    status?: StringFilter<"LeaderProposal"> | string
    sentAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    windowOpensAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    windowClosesAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    fastTrack?: BoolFilter<"LeaderProposal"> | boolean
    designatedId?: StringNullableFilter<"LeaderProposal"> | string | null
    arbitrageSeed?: StringNullableFilter<"LeaderProposal"> | string | null
    createdAt?: DateTimeFilter<"LeaderProposal"> | Date | string
    updatedAt?: DateTimeFilter<"LeaderProposal"> | Date | string
    acceptances?: LeaderAcceptanceListRelationFilter
    result?: XOR<ArbitrageResultNullableRelationFilter, ArbitrageResultWhereInput> | null
  }

  export type LeaderProposalOrderByWithRelationInput = {
    id?: SortOrder
    dossierId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    scenarioType?: SortOrder
    status?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    windowOpensAt?: SortOrderInput | SortOrder
    windowClosesAt?: SortOrderInput | SortOrder
    fastTrack?: SortOrder
    designatedId?: SortOrderInput | SortOrder
    arbitrageSeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    acceptances?: LeaderAcceptanceOrderByRelationAggregateInput
    result?: ArbitrageResultOrderByWithRelationInput
  }

  export type LeaderProposalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LeaderProposalWhereInput | LeaderProposalWhereInput[]
    OR?: LeaderProposalWhereInput[]
    NOT?: LeaderProposalWhereInput | LeaderProposalWhereInput[]
    dossierId?: StringFilter<"LeaderProposal"> | string
    branch?: StringFilter<"LeaderProposal"> | string
    category?: StringFilter<"LeaderProposal"> | string
    scenarioType?: StringFilter<"LeaderProposal"> | string
    status?: StringFilter<"LeaderProposal"> | string
    sentAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    windowOpensAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    windowClosesAt?: DateTimeNullableFilter<"LeaderProposal"> | Date | string | null
    fastTrack?: BoolFilter<"LeaderProposal"> | boolean
    designatedId?: StringNullableFilter<"LeaderProposal"> | string | null
    arbitrageSeed?: StringNullableFilter<"LeaderProposal"> | string | null
    createdAt?: DateTimeFilter<"LeaderProposal"> | Date | string
    updatedAt?: DateTimeFilter<"LeaderProposal"> | Date | string
    acceptances?: LeaderAcceptanceListRelationFilter
    result?: XOR<ArbitrageResultNullableRelationFilter, ArbitrageResultWhereInput> | null
  }, "id">

  export type LeaderProposalOrderByWithAggregationInput = {
    id?: SortOrder
    dossierId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    scenarioType?: SortOrder
    status?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    windowOpensAt?: SortOrderInput | SortOrder
    windowClosesAt?: SortOrderInput | SortOrder
    fastTrack?: SortOrder
    designatedId?: SortOrderInput | SortOrder
    arbitrageSeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LeaderProposalCountOrderByAggregateInput
    _max?: LeaderProposalMaxOrderByAggregateInput
    _min?: LeaderProposalMinOrderByAggregateInput
  }

  export type LeaderProposalScalarWhereWithAggregatesInput = {
    AND?: LeaderProposalScalarWhereWithAggregatesInput | LeaderProposalScalarWhereWithAggregatesInput[]
    OR?: LeaderProposalScalarWhereWithAggregatesInput[]
    NOT?: LeaderProposalScalarWhereWithAggregatesInput | LeaderProposalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LeaderProposal"> | string
    dossierId?: StringWithAggregatesFilter<"LeaderProposal"> | string
    branch?: StringWithAggregatesFilter<"LeaderProposal"> | string
    category?: StringWithAggregatesFilter<"LeaderProposal"> | string
    scenarioType?: StringWithAggregatesFilter<"LeaderProposal"> | string
    status?: StringWithAggregatesFilter<"LeaderProposal"> | string
    sentAt?: DateTimeNullableWithAggregatesFilter<"LeaderProposal"> | Date | string | null
    windowOpensAt?: DateTimeNullableWithAggregatesFilter<"LeaderProposal"> | Date | string | null
    windowClosesAt?: DateTimeNullableWithAggregatesFilter<"LeaderProposal"> | Date | string | null
    fastTrack?: BoolWithAggregatesFilter<"LeaderProposal"> | boolean
    designatedId?: StringNullableWithAggregatesFilter<"LeaderProposal"> | string | null
    arbitrageSeed?: StringNullableWithAggregatesFilter<"LeaderProposal"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LeaderProposal"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LeaderProposal"> | Date | string
  }

  export type LeaderAcceptanceWhereInput = {
    AND?: LeaderAcceptanceWhereInput | LeaderAcceptanceWhereInput[]
    OR?: LeaderAcceptanceWhereInput[]
    NOT?: LeaderAcceptanceWhereInput | LeaderAcceptanceWhereInput[]
    id?: StringFilter<"LeaderAcceptance"> | string
    proposalId?: StringFilter<"LeaderAcceptance"> | string
    partnerId?: StringFilter<"LeaderAcceptance"> | string
    acceptedAt?: DateTimeFilter<"LeaderAcceptance"> | Date | string
    inWindow?: BoolFilter<"LeaderAcceptance"> | boolean
    status?: StringFilter<"LeaderAcceptance"> | string
    proposal?: XOR<LeaderProposalRelationFilter, LeaderProposalWhereInput>
  }

  export type LeaderAcceptanceOrderByWithRelationInput = {
    id?: SortOrder
    proposalId?: SortOrder
    partnerId?: SortOrder
    acceptedAt?: SortOrder
    inWindow?: SortOrder
    status?: SortOrder
    proposal?: LeaderProposalOrderByWithRelationInput
  }

  export type LeaderAcceptanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    proposalId_partnerId?: LeaderAcceptanceProposalIdPartnerIdCompoundUniqueInput
    AND?: LeaderAcceptanceWhereInput | LeaderAcceptanceWhereInput[]
    OR?: LeaderAcceptanceWhereInput[]
    NOT?: LeaderAcceptanceWhereInput | LeaderAcceptanceWhereInput[]
    proposalId?: StringFilter<"LeaderAcceptance"> | string
    partnerId?: StringFilter<"LeaderAcceptance"> | string
    acceptedAt?: DateTimeFilter<"LeaderAcceptance"> | Date | string
    inWindow?: BoolFilter<"LeaderAcceptance"> | boolean
    status?: StringFilter<"LeaderAcceptance"> | string
    proposal?: XOR<LeaderProposalRelationFilter, LeaderProposalWhereInput>
  }, "id" | "proposalId_partnerId">

  export type LeaderAcceptanceOrderByWithAggregationInput = {
    id?: SortOrder
    proposalId?: SortOrder
    partnerId?: SortOrder
    acceptedAt?: SortOrder
    inWindow?: SortOrder
    status?: SortOrder
    _count?: LeaderAcceptanceCountOrderByAggregateInput
    _max?: LeaderAcceptanceMaxOrderByAggregateInput
    _min?: LeaderAcceptanceMinOrderByAggregateInput
  }

  export type LeaderAcceptanceScalarWhereWithAggregatesInput = {
    AND?: LeaderAcceptanceScalarWhereWithAggregatesInput | LeaderAcceptanceScalarWhereWithAggregatesInput[]
    OR?: LeaderAcceptanceScalarWhereWithAggregatesInput[]
    NOT?: LeaderAcceptanceScalarWhereWithAggregatesInput | LeaderAcceptanceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LeaderAcceptance"> | string
    proposalId?: StringWithAggregatesFilter<"LeaderAcceptance"> | string
    partnerId?: StringWithAggregatesFilter<"LeaderAcceptance"> | string
    acceptedAt?: DateTimeWithAggregatesFilter<"LeaderAcceptance"> | Date | string
    inWindow?: BoolWithAggregatesFilter<"LeaderAcceptance"> | boolean
    status?: StringWithAggregatesFilter<"LeaderAcceptance"> | string
  }

  export type ArbitrageResultWhereInput = {
    AND?: ArbitrageResultWhereInput | ArbitrageResultWhereInput[]
    OR?: ArbitrageResultWhereInput[]
    NOT?: ArbitrageResultWhereInput | ArbitrageResultWhereInput[]
    id?: StringFilter<"ArbitrageResult"> | string
    proposalId?: StringFilter<"ArbitrageResult"> | string
    seed?: StringFilter<"ArbitrageResult"> | string
    weights?: JsonFilter<"ArbitrageResult">
    scores?: JsonFilter<"ArbitrageResult">
    designatedId?: StringFilter<"ArbitrageResult"> | string
    createdAt?: DateTimeFilter<"ArbitrageResult"> | Date | string
    proposal?: XOR<LeaderProposalRelationFilter, LeaderProposalWhereInput>
  }

  export type ArbitrageResultOrderByWithRelationInput = {
    id?: SortOrder
    proposalId?: SortOrder
    seed?: SortOrder
    weights?: SortOrder
    scores?: SortOrder
    designatedId?: SortOrder
    createdAt?: SortOrder
    proposal?: LeaderProposalOrderByWithRelationInput
  }

  export type ArbitrageResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    proposalId?: string
    AND?: ArbitrageResultWhereInput | ArbitrageResultWhereInput[]
    OR?: ArbitrageResultWhereInput[]
    NOT?: ArbitrageResultWhereInput | ArbitrageResultWhereInput[]
    seed?: StringFilter<"ArbitrageResult"> | string
    weights?: JsonFilter<"ArbitrageResult">
    scores?: JsonFilter<"ArbitrageResult">
    designatedId?: StringFilter<"ArbitrageResult"> | string
    createdAt?: DateTimeFilter<"ArbitrageResult"> | Date | string
    proposal?: XOR<LeaderProposalRelationFilter, LeaderProposalWhereInput>
  }, "id" | "proposalId">

  export type ArbitrageResultOrderByWithAggregationInput = {
    id?: SortOrder
    proposalId?: SortOrder
    seed?: SortOrder
    weights?: SortOrder
    scores?: SortOrder
    designatedId?: SortOrder
    createdAt?: SortOrder
    _count?: ArbitrageResultCountOrderByAggregateInput
    _max?: ArbitrageResultMaxOrderByAggregateInput
    _min?: ArbitrageResultMinOrderByAggregateInput
  }

  export type ArbitrageResultScalarWhereWithAggregatesInput = {
    AND?: ArbitrageResultScalarWhereWithAggregatesInput | ArbitrageResultScalarWhereWithAggregatesInput[]
    OR?: ArbitrageResultScalarWhereWithAggregatesInput[]
    NOT?: ArbitrageResultScalarWhereWithAggregatesInput | ArbitrageResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ArbitrageResult"> | string
    proposalId?: StringWithAggregatesFilter<"ArbitrageResult"> | string
    seed?: StringWithAggregatesFilter<"ArbitrageResult"> | string
    weights?: JsonWithAggregatesFilter<"ArbitrageResult">
    scores?: JsonWithAggregatesFilter<"ArbitrageResult">
    designatedId?: StringWithAggregatesFilter<"ArbitrageResult"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ArbitrageResult"> | Date | string
  }

  export type LeaderCapacityWhereInput = {
    AND?: LeaderCapacityWhereInput | LeaderCapacityWhereInput[]
    OR?: LeaderCapacityWhereInput[]
    NOT?: LeaderCapacityWhereInput | LeaderCapacityWhereInput[]
    partnerId?: StringFilter<"LeaderCapacity"> | string
    branch?: StringFilter<"LeaderCapacity"> | string
    activeCount?: IntFilter<"LeaderCapacity"> | number
    maxCount?: IntFilter<"LeaderCapacity"> | number
    updatedAt?: DateTimeFilter<"LeaderCapacity"> | Date | string
  }

  export type LeaderCapacityOrderByWithRelationInput = {
    partnerId?: SortOrder
    branch?: SortOrder
    activeCount?: SortOrder
    maxCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderCapacityWhereUniqueInput = Prisma.AtLeast<{
    partnerId_branch?: LeaderCapacityPartnerIdBranchCompoundUniqueInput
    AND?: LeaderCapacityWhereInput | LeaderCapacityWhereInput[]
    OR?: LeaderCapacityWhereInput[]
    NOT?: LeaderCapacityWhereInput | LeaderCapacityWhereInput[]
    partnerId?: StringFilter<"LeaderCapacity"> | string
    branch?: StringFilter<"LeaderCapacity"> | string
    activeCount?: IntFilter<"LeaderCapacity"> | number
    maxCount?: IntFilter<"LeaderCapacity"> | number
    updatedAt?: DateTimeFilter<"LeaderCapacity"> | Date | string
  }, "partnerId_branch">

  export type LeaderCapacityOrderByWithAggregationInput = {
    partnerId?: SortOrder
    branch?: SortOrder
    activeCount?: SortOrder
    maxCount?: SortOrder
    updatedAt?: SortOrder
    _count?: LeaderCapacityCountOrderByAggregateInput
    _avg?: LeaderCapacityAvgOrderByAggregateInput
    _max?: LeaderCapacityMaxOrderByAggregateInput
    _min?: LeaderCapacityMinOrderByAggregateInput
    _sum?: LeaderCapacitySumOrderByAggregateInput
  }

  export type LeaderCapacityScalarWhereWithAggregatesInput = {
    AND?: LeaderCapacityScalarWhereWithAggregatesInput | LeaderCapacityScalarWhereWithAggregatesInput[]
    OR?: LeaderCapacityScalarWhereWithAggregatesInput[]
    NOT?: LeaderCapacityScalarWhereWithAggregatesInput | LeaderCapacityScalarWhereWithAggregatesInput[]
    partnerId?: StringWithAggregatesFilter<"LeaderCapacity"> | string
    branch?: StringWithAggregatesFilter<"LeaderCapacity"> | string
    activeCount?: IntWithAggregatesFilter<"LeaderCapacity"> | number
    maxCount?: IntWithAggregatesFilter<"LeaderCapacity"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"LeaderCapacity"> | Date | string
  }

  export type ConflictDeclarationWhereInput = {
    AND?: ConflictDeclarationWhereInput | ConflictDeclarationWhereInput[]
    OR?: ConflictDeclarationWhereInput[]
    NOT?: ConflictDeclarationWhereInput | ConflictDeclarationWhereInput[]
    id?: StringFilter<"ConflictDeclaration"> | string
    partnerId?: StringFilter<"ConflictDeclaration"> | string
    usagerId?: StringFilter<"ConflictDeclaration"> | string
    type?: StringFilter<"ConflictDeclaration"> | string
    severity?: StringFilter<"ConflictDeclaration"> | string
    description?: StringNullableFilter<"ConflictDeclaration"> | string | null
    createdAt?: DateTimeFilter<"ConflictDeclaration"> | Date | string
  }

  export type ConflictDeclarationOrderByWithRelationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    usagerId?: SortOrder
    type?: SortOrder
    severity?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type ConflictDeclarationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConflictDeclarationWhereInput | ConflictDeclarationWhereInput[]
    OR?: ConflictDeclarationWhereInput[]
    NOT?: ConflictDeclarationWhereInput | ConflictDeclarationWhereInput[]
    partnerId?: StringFilter<"ConflictDeclaration"> | string
    usagerId?: StringFilter<"ConflictDeclaration"> | string
    type?: StringFilter<"ConflictDeclaration"> | string
    severity?: StringFilter<"ConflictDeclaration"> | string
    description?: StringNullableFilter<"ConflictDeclaration"> | string | null
    createdAt?: DateTimeFilter<"ConflictDeclaration"> | Date | string
  }, "id">

  export type ConflictDeclarationOrderByWithAggregationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    usagerId?: SortOrder
    type?: SortOrder
    severity?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ConflictDeclarationCountOrderByAggregateInput
    _max?: ConflictDeclarationMaxOrderByAggregateInput
    _min?: ConflictDeclarationMinOrderByAggregateInput
  }

  export type ConflictDeclarationScalarWhereWithAggregatesInput = {
    AND?: ConflictDeclarationScalarWhereWithAggregatesInput | ConflictDeclarationScalarWhereWithAggregatesInput[]
    OR?: ConflictDeclarationScalarWhereWithAggregatesInput[]
    NOT?: ConflictDeclarationScalarWhereWithAggregatesInput | ConflictDeclarationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConflictDeclaration"> | string
    partnerId?: StringWithAggregatesFilter<"ConflictDeclaration"> | string
    usagerId?: StringWithAggregatesFilter<"ConflictDeclaration"> | string
    type?: StringWithAggregatesFilter<"ConflictDeclaration"> | string
    severity?: StringWithAggregatesFilter<"ConflictDeclaration"> | string
    description?: StringNullableWithAggregatesFilter<"ConflictDeclaration"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ConflictDeclaration"> | Date | string
  }

  export type AppealWhereInput = {
    AND?: AppealWhereInput | AppealWhereInput[]
    OR?: AppealWhereInput[]
    NOT?: AppealWhereInput | AppealWhereInput[]
    id?: StringFilter<"Appeal"> | string
    conflictId?: StringFilter<"Appeal"> | string
    partnerId?: StringFilter<"Appeal"> | string
    status?: StringFilter<"Appeal"> | string
    submittedAt?: DateTimeFilter<"Appeal"> | Date | string
    decidedAt?: DateTimeNullableFilter<"Appeal"> | Date | string | null
    decision?: StringNullableFilter<"Appeal"> | string | null
  }

  export type AppealOrderByWithRelationInput = {
    id?: SortOrder
    conflictId?: SortOrder
    partnerId?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    decidedAt?: SortOrderInput | SortOrder
    decision?: SortOrderInput | SortOrder
  }

  export type AppealWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AppealWhereInput | AppealWhereInput[]
    OR?: AppealWhereInput[]
    NOT?: AppealWhereInput | AppealWhereInput[]
    conflictId?: StringFilter<"Appeal"> | string
    partnerId?: StringFilter<"Appeal"> | string
    status?: StringFilter<"Appeal"> | string
    submittedAt?: DateTimeFilter<"Appeal"> | Date | string
    decidedAt?: DateTimeNullableFilter<"Appeal"> | Date | string | null
    decision?: StringNullableFilter<"Appeal"> | string | null
  }, "id">

  export type AppealOrderByWithAggregationInput = {
    id?: SortOrder
    conflictId?: SortOrder
    partnerId?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    decidedAt?: SortOrderInput | SortOrder
    decision?: SortOrderInput | SortOrder
    _count?: AppealCountOrderByAggregateInput
    _max?: AppealMaxOrderByAggregateInput
    _min?: AppealMinOrderByAggregateInput
  }

  export type AppealScalarWhereWithAggregatesInput = {
    AND?: AppealScalarWhereWithAggregatesInput | AppealScalarWhereWithAggregatesInput[]
    OR?: AppealScalarWhereWithAggregatesInput[]
    NOT?: AppealScalarWhereWithAggregatesInput | AppealScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Appeal"> | string
    conflictId?: StringWithAggregatesFilter<"Appeal"> | string
    partnerId?: StringWithAggregatesFilter<"Appeal"> | string
    status?: StringWithAggregatesFilter<"Appeal"> | string
    submittedAt?: DateTimeWithAggregatesFilter<"Appeal"> | Date | string
    decidedAt?: DateTimeNullableWithAggregatesFilter<"Appeal"> | Date | string | null
    decision?: StringNullableWithAggregatesFilter<"Appeal"> | string | null
  }

  export type OutboxEntryWhereInput = {
    AND?: OutboxEntryWhereInput | OutboxEntryWhereInput[]
    OR?: OutboxEntryWhereInput[]
    NOT?: OutboxEntryWhereInput | OutboxEntryWhereInput[]
    id?: StringFilter<"OutboxEntry"> | string
    eventType?: StringFilter<"OutboxEntry"> | string
    subject?: StringFilter<"OutboxEntry"> | string
    payload?: StringFilter<"OutboxEntry"> | string
    createdAt?: DateTimeFilter<"OutboxEntry"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEntry"> | Date | string | null
  }

  export type OutboxEntryOrderByWithRelationInput = {
    id?: SortOrder
    eventType?: SortOrder
    subject?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
  }

  export type OutboxEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OutboxEntryWhereInput | OutboxEntryWhereInput[]
    OR?: OutboxEntryWhereInput[]
    NOT?: OutboxEntryWhereInput | OutboxEntryWhereInput[]
    eventType?: StringFilter<"OutboxEntry"> | string
    subject?: StringFilter<"OutboxEntry"> | string
    payload?: StringFilter<"OutboxEntry"> | string
    createdAt?: DateTimeFilter<"OutboxEntry"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEntry"> | Date | string | null
  }, "id">

  export type OutboxEntryOrderByWithAggregationInput = {
    id?: SortOrder
    eventType?: SortOrder
    subject?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    _count?: OutboxEntryCountOrderByAggregateInput
    _max?: OutboxEntryMaxOrderByAggregateInput
    _min?: OutboxEntryMinOrderByAggregateInput
  }

  export type OutboxEntryScalarWhereWithAggregatesInput = {
    AND?: OutboxEntryScalarWhereWithAggregatesInput | OutboxEntryScalarWhereWithAggregatesInput[]
    OR?: OutboxEntryScalarWhereWithAggregatesInput[]
    NOT?: OutboxEntryScalarWhereWithAggregatesInput | OutboxEntryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutboxEntry"> | string
    eventType?: StringWithAggregatesFilter<"OutboxEntry"> | string
    subject?: StringWithAggregatesFilter<"OutboxEntry"> | string
    payload?: StringWithAggregatesFilter<"OutboxEntry"> | string
    createdAt?: DateTimeWithAggregatesFilter<"OutboxEntry"> | Date | string
    publishedAt?: DateTimeNullableWithAggregatesFilter<"OutboxEntry"> | Date | string | null
  }

  export type LeaderProposalCreateInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    acceptances?: LeaderAcceptanceCreateNestedManyWithoutProposalInput
    result?: ArbitrageResultCreateNestedOneWithoutProposalInput
  }

  export type LeaderProposalUncheckedCreateInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    acceptances?: LeaderAcceptanceUncheckedCreateNestedManyWithoutProposalInput
    result?: ArbitrageResultUncheckedCreateNestedOneWithoutProposalInput
  }

  export type LeaderProposalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    acceptances?: LeaderAcceptanceUpdateManyWithoutProposalNestedInput
    result?: ArbitrageResultUpdateOneWithoutProposalNestedInput
  }

  export type LeaderProposalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    acceptances?: LeaderAcceptanceUncheckedUpdateManyWithoutProposalNestedInput
    result?: ArbitrageResultUncheckedUpdateOneWithoutProposalNestedInput
  }

  export type LeaderProposalCreateManyInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LeaderProposalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderProposalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderAcceptanceCreateInput = {
    id?: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
    proposal: LeaderProposalCreateNestedOneWithoutAcceptancesInput
  }

  export type LeaderAcceptanceUncheckedCreateInput = {
    id?: string
    proposalId: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
  }

  export type LeaderAcceptanceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    proposal?: LeaderProposalUpdateOneRequiredWithoutAcceptancesNestedInput
  }

  export type LeaderAcceptanceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    proposalId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderAcceptanceCreateManyInput = {
    id?: string
    proposalId: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
  }

  export type LeaderAcceptanceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderAcceptanceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    proposalId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }

  export type ArbitrageResultCreateInput = {
    id?: string
    seed: string
    weights: JsonNullValueInput | InputJsonValue
    scores: JsonNullValueInput | InputJsonValue
    designatedId: string
    createdAt?: Date | string
    proposal: LeaderProposalCreateNestedOneWithoutResultInput
  }

  export type ArbitrageResultUncheckedCreateInput = {
    id?: string
    proposalId: string
    seed: string
    weights: JsonNullValueInput | InputJsonValue
    scores: JsonNullValueInput | InputJsonValue
    designatedId: string
    createdAt?: Date | string
  }

  export type ArbitrageResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    proposal?: LeaderProposalUpdateOneRequiredWithoutResultNestedInput
  }

  export type ArbitrageResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    proposalId?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbitrageResultCreateManyInput = {
    id?: string
    proposalId: string
    seed: string
    weights: JsonNullValueInput | InputJsonValue
    scores: JsonNullValueInput | InputJsonValue
    designatedId: string
    createdAt?: Date | string
  }

  export type ArbitrageResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbitrageResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    proposalId?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderCapacityCreateInput = {
    partnerId: string
    branch: string
    activeCount?: number
    maxCount?: number
    updatedAt?: Date | string
  }

  export type LeaderCapacityUncheckedCreateInput = {
    partnerId: string
    branch: string
    activeCount?: number
    maxCount?: number
    updatedAt?: Date | string
  }

  export type LeaderCapacityUpdateInput = {
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    activeCount?: IntFieldUpdateOperationsInput | number
    maxCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderCapacityUncheckedUpdateInput = {
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    activeCount?: IntFieldUpdateOperationsInput | number
    maxCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderCapacityCreateManyInput = {
    partnerId: string
    branch: string
    activeCount?: number
    maxCount?: number
    updatedAt?: Date | string
  }

  export type LeaderCapacityUpdateManyMutationInput = {
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    activeCount?: IntFieldUpdateOperationsInput | number
    maxCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderCapacityUncheckedUpdateManyInput = {
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    activeCount?: IntFieldUpdateOperationsInput | number
    maxCount?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConflictDeclarationCreateInput = {
    id?: string
    partnerId: string
    usagerId: string
    type: string
    severity?: string
    description?: string | null
    createdAt?: Date | string
  }

  export type ConflictDeclarationUncheckedCreateInput = {
    id?: string
    partnerId: string
    usagerId: string
    type: string
    severity?: string
    description?: string | null
    createdAt?: Date | string
  }

  export type ConflictDeclarationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    usagerId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConflictDeclarationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    usagerId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConflictDeclarationCreateManyInput = {
    id?: string
    partnerId: string
    usagerId: string
    type: string
    severity?: string
    description?: string | null
    createdAt?: Date | string
  }

  export type ConflictDeclarationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    usagerId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConflictDeclarationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    usagerId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AppealCreateInput = {
    id?: string
    conflictId: string
    partnerId: string
    status?: string
    submittedAt?: Date | string
    decidedAt?: Date | string | null
    decision?: string | null
  }

  export type AppealUncheckedCreateInput = {
    id?: string
    conflictId: string
    partnerId: string
    status?: string
    submittedAt?: Date | string
    decidedAt?: Date | string | null
    decision?: string | null
  }

  export type AppealUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    conflictId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AppealUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    conflictId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AppealCreateManyInput = {
    id?: string
    conflictId: string
    partnerId: string
    status?: string
    submittedAt?: Date | string
    decidedAt?: Date | string | null
    decision?: string | null
  }

  export type AppealUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    conflictId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AppealUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    conflictId?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submittedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OutboxEntryCreateInput = {
    id?: string
    eventType: string
    subject: string
    payload: string
    createdAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEntryUncheckedCreateInput = {
    id?: string
    eventType: string
    subject: string
    payload: string
    createdAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEntryCreateManyInput = {
    id?: string
    eventType: string
    subject: string
    payload: string
    createdAt?: Date | string
    publishedAt?: Date | string | null
  }

  export type OutboxEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OutboxEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    payload?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type LeaderAcceptanceListRelationFilter = {
    every?: LeaderAcceptanceWhereInput
    some?: LeaderAcceptanceWhereInput
    none?: LeaderAcceptanceWhereInput
  }

  export type ArbitrageResultNullableRelationFilter = {
    is?: ArbitrageResultWhereInput | null
    isNot?: ArbitrageResultWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type LeaderAcceptanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LeaderProposalCountOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    scenarioType?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    windowOpensAt?: SortOrder
    windowClosesAt?: SortOrder
    fastTrack?: SortOrder
    designatedId?: SortOrder
    arbitrageSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderProposalMaxOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    scenarioType?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    windowOpensAt?: SortOrder
    windowClosesAt?: SortOrder
    fastTrack?: SortOrder
    designatedId?: SortOrder
    arbitrageSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderProposalMinOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    scenarioType?: SortOrder
    status?: SortOrder
    sentAt?: SortOrder
    windowOpensAt?: SortOrder
    windowClosesAt?: SortOrder
    fastTrack?: SortOrder
    designatedId?: SortOrder
    arbitrageSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type LeaderProposalRelationFilter = {
    is?: LeaderProposalWhereInput
    isNot?: LeaderProposalWhereInput
  }

  export type LeaderAcceptanceProposalIdPartnerIdCompoundUniqueInput = {
    proposalId: string
    partnerId: string
  }

  export type LeaderAcceptanceCountOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    partnerId?: SortOrder
    acceptedAt?: SortOrder
    inWindow?: SortOrder
    status?: SortOrder
  }

  export type LeaderAcceptanceMaxOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    partnerId?: SortOrder
    acceptedAt?: SortOrder
    inWindow?: SortOrder
    status?: SortOrder
  }

  export type LeaderAcceptanceMinOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    partnerId?: SortOrder
    acceptedAt?: SortOrder
    inWindow?: SortOrder
    status?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ArbitrageResultCountOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    seed?: SortOrder
    weights?: SortOrder
    scores?: SortOrder
    designatedId?: SortOrder
    createdAt?: SortOrder
  }

  export type ArbitrageResultMaxOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    seed?: SortOrder
    designatedId?: SortOrder
    createdAt?: SortOrder
  }

  export type ArbitrageResultMinOrderByAggregateInput = {
    id?: SortOrder
    proposalId?: SortOrder
    seed?: SortOrder
    designatedId?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type LeaderCapacityPartnerIdBranchCompoundUniqueInput = {
    partnerId: string
    branch: string
  }

  export type LeaderCapacityCountOrderByAggregateInput = {
    partnerId?: SortOrder
    branch?: SortOrder
    activeCount?: SortOrder
    maxCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderCapacityAvgOrderByAggregateInput = {
    activeCount?: SortOrder
    maxCount?: SortOrder
  }

  export type LeaderCapacityMaxOrderByAggregateInput = {
    partnerId?: SortOrder
    branch?: SortOrder
    activeCount?: SortOrder
    maxCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderCapacityMinOrderByAggregateInput = {
    partnerId?: SortOrder
    branch?: SortOrder
    activeCount?: SortOrder
    maxCount?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeaderCapacitySumOrderByAggregateInput = {
    activeCount?: SortOrder
    maxCount?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type ConflictDeclarationCountOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    usagerId?: SortOrder
    type?: SortOrder
    severity?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type ConflictDeclarationMaxOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    usagerId?: SortOrder
    type?: SortOrder
    severity?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type ConflictDeclarationMinOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    usagerId?: SortOrder
    type?: SortOrder
    severity?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type AppealCountOrderByAggregateInput = {
    id?: SortOrder
    conflictId?: SortOrder
    partnerId?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    decidedAt?: SortOrder
    decision?: SortOrder
  }

  export type AppealMaxOrderByAggregateInput = {
    id?: SortOrder
    conflictId?: SortOrder
    partnerId?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    decidedAt?: SortOrder
    decision?: SortOrder
  }

  export type AppealMinOrderByAggregateInput = {
    id?: SortOrder
    conflictId?: SortOrder
    partnerId?: SortOrder
    status?: SortOrder
    submittedAt?: SortOrder
    decidedAt?: SortOrder
    decision?: SortOrder
  }

  export type OutboxEntryCountOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    subject?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type OutboxEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    subject?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type OutboxEntryMinOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    subject?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type LeaderAcceptanceCreateNestedManyWithoutProposalInput = {
    create?: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput> | LeaderAcceptanceCreateWithoutProposalInput[] | LeaderAcceptanceUncheckedCreateWithoutProposalInput[]
    connectOrCreate?: LeaderAcceptanceCreateOrConnectWithoutProposalInput | LeaderAcceptanceCreateOrConnectWithoutProposalInput[]
    createMany?: LeaderAcceptanceCreateManyProposalInputEnvelope
    connect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
  }

  export type ArbitrageResultCreateNestedOneWithoutProposalInput = {
    create?: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
    connectOrCreate?: ArbitrageResultCreateOrConnectWithoutProposalInput
    connect?: ArbitrageResultWhereUniqueInput
  }

  export type LeaderAcceptanceUncheckedCreateNestedManyWithoutProposalInput = {
    create?: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput> | LeaderAcceptanceCreateWithoutProposalInput[] | LeaderAcceptanceUncheckedCreateWithoutProposalInput[]
    connectOrCreate?: LeaderAcceptanceCreateOrConnectWithoutProposalInput | LeaderAcceptanceCreateOrConnectWithoutProposalInput[]
    createMany?: LeaderAcceptanceCreateManyProposalInputEnvelope
    connect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
  }

  export type ArbitrageResultUncheckedCreateNestedOneWithoutProposalInput = {
    create?: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
    connectOrCreate?: ArbitrageResultCreateOrConnectWithoutProposalInput
    connect?: ArbitrageResultWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type LeaderAcceptanceUpdateManyWithoutProposalNestedInput = {
    create?: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput> | LeaderAcceptanceCreateWithoutProposalInput[] | LeaderAcceptanceUncheckedCreateWithoutProposalInput[]
    connectOrCreate?: LeaderAcceptanceCreateOrConnectWithoutProposalInput | LeaderAcceptanceCreateOrConnectWithoutProposalInput[]
    upsert?: LeaderAcceptanceUpsertWithWhereUniqueWithoutProposalInput | LeaderAcceptanceUpsertWithWhereUniqueWithoutProposalInput[]
    createMany?: LeaderAcceptanceCreateManyProposalInputEnvelope
    set?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    disconnect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    delete?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    connect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    update?: LeaderAcceptanceUpdateWithWhereUniqueWithoutProposalInput | LeaderAcceptanceUpdateWithWhereUniqueWithoutProposalInput[]
    updateMany?: LeaderAcceptanceUpdateManyWithWhereWithoutProposalInput | LeaderAcceptanceUpdateManyWithWhereWithoutProposalInput[]
    deleteMany?: LeaderAcceptanceScalarWhereInput | LeaderAcceptanceScalarWhereInput[]
  }

  export type ArbitrageResultUpdateOneWithoutProposalNestedInput = {
    create?: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
    connectOrCreate?: ArbitrageResultCreateOrConnectWithoutProposalInput
    upsert?: ArbitrageResultUpsertWithoutProposalInput
    disconnect?: ArbitrageResultWhereInput | boolean
    delete?: ArbitrageResultWhereInput | boolean
    connect?: ArbitrageResultWhereUniqueInput
    update?: XOR<XOR<ArbitrageResultUpdateToOneWithWhereWithoutProposalInput, ArbitrageResultUpdateWithoutProposalInput>, ArbitrageResultUncheckedUpdateWithoutProposalInput>
  }

  export type LeaderAcceptanceUncheckedUpdateManyWithoutProposalNestedInput = {
    create?: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput> | LeaderAcceptanceCreateWithoutProposalInput[] | LeaderAcceptanceUncheckedCreateWithoutProposalInput[]
    connectOrCreate?: LeaderAcceptanceCreateOrConnectWithoutProposalInput | LeaderAcceptanceCreateOrConnectWithoutProposalInput[]
    upsert?: LeaderAcceptanceUpsertWithWhereUniqueWithoutProposalInput | LeaderAcceptanceUpsertWithWhereUniqueWithoutProposalInput[]
    createMany?: LeaderAcceptanceCreateManyProposalInputEnvelope
    set?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    disconnect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    delete?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    connect?: LeaderAcceptanceWhereUniqueInput | LeaderAcceptanceWhereUniqueInput[]
    update?: LeaderAcceptanceUpdateWithWhereUniqueWithoutProposalInput | LeaderAcceptanceUpdateWithWhereUniqueWithoutProposalInput[]
    updateMany?: LeaderAcceptanceUpdateManyWithWhereWithoutProposalInput | LeaderAcceptanceUpdateManyWithWhereWithoutProposalInput[]
    deleteMany?: LeaderAcceptanceScalarWhereInput | LeaderAcceptanceScalarWhereInput[]
  }

  export type ArbitrageResultUncheckedUpdateOneWithoutProposalNestedInput = {
    create?: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
    connectOrCreate?: ArbitrageResultCreateOrConnectWithoutProposalInput
    upsert?: ArbitrageResultUpsertWithoutProposalInput
    disconnect?: ArbitrageResultWhereInput | boolean
    delete?: ArbitrageResultWhereInput | boolean
    connect?: ArbitrageResultWhereUniqueInput
    update?: XOR<XOR<ArbitrageResultUpdateToOneWithWhereWithoutProposalInput, ArbitrageResultUpdateWithoutProposalInput>, ArbitrageResultUncheckedUpdateWithoutProposalInput>
  }

  export type LeaderProposalCreateNestedOneWithoutAcceptancesInput = {
    create?: XOR<LeaderProposalCreateWithoutAcceptancesInput, LeaderProposalUncheckedCreateWithoutAcceptancesInput>
    connectOrCreate?: LeaderProposalCreateOrConnectWithoutAcceptancesInput
    connect?: LeaderProposalWhereUniqueInput
  }

  export type LeaderProposalUpdateOneRequiredWithoutAcceptancesNestedInput = {
    create?: XOR<LeaderProposalCreateWithoutAcceptancesInput, LeaderProposalUncheckedCreateWithoutAcceptancesInput>
    connectOrCreate?: LeaderProposalCreateOrConnectWithoutAcceptancesInput
    upsert?: LeaderProposalUpsertWithoutAcceptancesInput
    connect?: LeaderProposalWhereUniqueInput
    update?: XOR<XOR<LeaderProposalUpdateToOneWithWhereWithoutAcceptancesInput, LeaderProposalUpdateWithoutAcceptancesInput>, LeaderProposalUncheckedUpdateWithoutAcceptancesInput>
  }

  export type LeaderProposalCreateNestedOneWithoutResultInput = {
    create?: XOR<LeaderProposalCreateWithoutResultInput, LeaderProposalUncheckedCreateWithoutResultInput>
    connectOrCreate?: LeaderProposalCreateOrConnectWithoutResultInput
    connect?: LeaderProposalWhereUniqueInput
  }

  export type LeaderProposalUpdateOneRequiredWithoutResultNestedInput = {
    create?: XOR<LeaderProposalCreateWithoutResultInput, LeaderProposalUncheckedCreateWithoutResultInput>
    connectOrCreate?: LeaderProposalCreateOrConnectWithoutResultInput
    upsert?: LeaderProposalUpsertWithoutResultInput
    connect?: LeaderProposalWhereUniqueInput
    update?: XOR<XOR<LeaderProposalUpdateToOneWithWhereWithoutResultInput, LeaderProposalUpdateWithoutResultInput>, LeaderProposalUncheckedUpdateWithoutResultInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type LeaderAcceptanceCreateWithoutProposalInput = {
    id?: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
  }

  export type LeaderAcceptanceUncheckedCreateWithoutProposalInput = {
    id?: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
  }

  export type LeaderAcceptanceCreateOrConnectWithoutProposalInput = {
    where: LeaderAcceptanceWhereUniqueInput
    create: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput>
  }

  export type LeaderAcceptanceCreateManyProposalInputEnvelope = {
    data: LeaderAcceptanceCreateManyProposalInput | LeaderAcceptanceCreateManyProposalInput[]
    skipDuplicates?: boolean
  }

  export type ArbitrageResultCreateWithoutProposalInput = {
    id?: string
    seed: string
    weights: JsonNullValueInput | InputJsonValue
    scores: JsonNullValueInput | InputJsonValue
    designatedId: string
    createdAt?: Date | string
  }

  export type ArbitrageResultUncheckedCreateWithoutProposalInput = {
    id?: string
    seed: string
    weights: JsonNullValueInput | InputJsonValue
    scores: JsonNullValueInput | InputJsonValue
    designatedId: string
    createdAt?: Date | string
  }

  export type ArbitrageResultCreateOrConnectWithoutProposalInput = {
    where: ArbitrageResultWhereUniqueInput
    create: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
  }

  export type LeaderAcceptanceUpsertWithWhereUniqueWithoutProposalInput = {
    where: LeaderAcceptanceWhereUniqueInput
    update: XOR<LeaderAcceptanceUpdateWithoutProposalInput, LeaderAcceptanceUncheckedUpdateWithoutProposalInput>
    create: XOR<LeaderAcceptanceCreateWithoutProposalInput, LeaderAcceptanceUncheckedCreateWithoutProposalInput>
  }

  export type LeaderAcceptanceUpdateWithWhereUniqueWithoutProposalInput = {
    where: LeaderAcceptanceWhereUniqueInput
    data: XOR<LeaderAcceptanceUpdateWithoutProposalInput, LeaderAcceptanceUncheckedUpdateWithoutProposalInput>
  }

  export type LeaderAcceptanceUpdateManyWithWhereWithoutProposalInput = {
    where: LeaderAcceptanceScalarWhereInput
    data: XOR<LeaderAcceptanceUpdateManyMutationInput, LeaderAcceptanceUncheckedUpdateManyWithoutProposalInput>
  }

  export type LeaderAcceptanceScalarWhereInput = {
    AND?: LeaderAcceptanceScalarWhereInput | LeaderAcceptanceScalarWhereInput[]
    OR?: LeaderAcceptanceScalarWhereInput[]
    NOT?: LeaderAcceptanceScalarWhereInput | LeaderAcceptanceScalarWhereInput[]
    id?: StringFilter<"LeaderAcceptance"> | string
    proposalId?: StringFilter<"LeaderAcceptance"> | string
    partnerId?: StringFilter<"LeaderAcceptance"> | string
    acceptedAt?: DateTimeFilter<"LeaderAcceptance"> | Date | string
    inWindow?: BoolFilter<"LeaderAcceptance"> | boolean
    status?: StringFilter<"LeaderAcceptance"> | string
  }

  export type ArbitrageResultUpsertWithoutProposalInput = {
    update: XOR<ArbitrageResultUpdateWithoutProposalInput, ArbitrageResultUncheckedUpdateWithoutProposalInput>
    create: XOR<ArbitrageResultCreateWithoutProposalInput, ArbitrageResultUncheckedCreateWithoutProposalInput>
    where?: ArbitrageResultWhereInput
  }

  export type ArbitrageResultUpdateToOneWithWhereWithoutProposalInput = {
    where?: ArbitrageResultWhereInput
    data: XOR<ArbitrageResultUpdateWithoutProposalInput, ArbitrageResultUncheckedUpdateWithoutProposalInput>
  }

  export type ArbitrageResultUpdateWithoutProposalInput = {
    id?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArbitrageResultUncheckedUpdateWithoutProposalInput = {
    id?: StringFieldUpdateOperationsInput | string
    seed?: StringFieldUpdateOperationsInput | string
    weights?: JsonNullValueInput | InputJsonValue
    scores?: JsonNullValueInput | InputJsonValue
    designatedId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderProposalCreateWithoutAcceptancesInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    result?: ArbitrageResultCreateNestedOneWithoutProposalInput
  }

  export type LeaderProposalUncheckedCreateWithoutAcceptancesInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    result?: ArbitrageResultUncheckedCreateNestedOneWithoutProposalInput
  }

  export type LeaderProposalCreateOrConnectWithoutAcceptancesInput = {
    where: LeaderProposalWhereUniqueInput
    create: XOR<LeaderProposalCreateWithoutAcceptancesInput, LeaderProposalUncheckedCreateWithoutAcceptancesInput>
  }

  export type LeaderProposalUpsertWithoutAcceptancesInput = {
    update: XOR<LeaderProposalUpdateWithoutAcceptancesInput, LeaderProposalUncheckedUpdateWithoutAcceptancesInput>
    create: XOR<LeaderProposalCreateWithoutAcceptancesInput, LeaderProposalUncheckedCreateWithoutAcceptancesInput>
    where?: LeaderProposalWhereInput
  }

  export type LeaderProposalUpdateToOneWithWhereWithoutAcceptancesInput = {
    where?: LeaderProposalWhereInput
    data: XOR<LeaderProposalUpdateWithoutAcceptancesInput, LeaderProposalUncheckedUpdateWithoutAcceptancesInput>
  }

  export type LeaderProposalUpdateWithoutAcceptancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: ArbitrageResultUpdateOneWithoutProposalNestedInput
  }

  export type LeaderProposalUncheckedUpdateWithoutAcceptancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: ArbitrageResultUncheckedUpdateOneWithoutProposalNestedInput
  }

  export type LeaderProposalCreateWithoutResultInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    acceptances?: LeaderAcceptanceCreateNestedManyWithoutProposalInput
  }

  export type LeaderProposalUncheckedCreateWithoutResultInput = {
    id?: string
    dossierId: string
    branch: string
    category: string
    scenarioType: string
    status?: string
    sentAt?: Date | string | null
    windowOpensAt?: Date | string | null
    windowClosesAt?: Date | string | null
    fastTrack?: boolean
    designatedId?: string | null
    arbitrageSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    acceptances?: LeaderAcceptanceUncheckedCreateNestedManyWithoutProposalInput
  }

  export type LeaderProposalCreateOrConnectWithoutResultInput = {
    where: LeaderProposalWhereUniqueInput
    create: XOR<LeaderProposalCreateWithoutResultInput, LeaderProposalUncheckedCreateWithoutResultInput>
  }

  export type LeaderProposalUpsertWithoutResultInput = {
    update: XOR<LeaderProposalUpdateWithoutResultInput, LeaderProposalUncheckedUpdateWithoutResultInput>
    create: XOR<LeaderProposalCreateWithoutResultInput, LeaderProposalUncheckedCreateWithoutResultInput>
    where?: LeaderProposalWhereInput
  }

  export type LeaderProposalUpdateToOneWithWhereWithoutResultInput = {
    where?: LeaderProposalWhereInput
    data: XOR<LeaderProposalUpdateWithoutResultInput, LeaderProposalUncheckedUpdateWithoutResultInput>
  }

  export type LeaderProposalUpdateWithoutResultInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    acceptances?: LeaderAcceptanceUpdateManyWithoutProposalNestedInput
  }

  export type LeaderProposalUncheckedUpdateWithoutResultInput = {
    id?: StringFieldUpdateOperationsInput | string
    dossierId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    scenarioType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowOpensAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    windowClosesAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fastTrack?: BoolFieldUpdateOperationsInput | boolean
    designatedId?: NullableStringFieldUpdateOperationsInput | string | null
    arbitrageSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    acceptances?: LeaderAcceptanceUncheckedUpdateManyWithoutProposalNestedInput
  }

  export type LeaderAcceptanceCreateManyProposalInput = {
    id?: string
    partnerId: string
    acceptedAt?: Date | string
    inWindow?: boolean
    status?: string
  }

  export type LeaderAcceptanceUpdateWithoutProposalInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderAcceptanceUncheckedUpdateWithoutProposalInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderAcceptanceUncheckedUpdateManyWithoutProposalInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    acceptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inWindow?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use LeaderProposalCountOutputTypeDefaultArgs instead
     */
    export type LeaderProposalCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LeaderProposalCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LeaderProposalDefaultArgs instead
     */
    export type LeaderProposalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LeaderProposalDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LeaderAcceptanceDefaultArgs instead
     */
    export type LeaderAcceptanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LeaderAcceptanceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArbitrageResultDefaultArgs instead
     */
    export type ArbitrageResultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArbitrageResultDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LeaderCapacityDefaultArgs instead
     */
    export type LeaderCapacityArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LeaderCapacityDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ConflictDeclarationDefaultArgs instead
     */
    export type ConflictDeclarationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ConflictDeclarationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AppealDefaultArgs instead
     */
    export type AppealArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AppealDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OutboxEntryDefaultArgs instead
     */
    export type OutboxEntryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OutboxEntryDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}