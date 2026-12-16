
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
 * Model Partner
 * 
 */
export type Partner = $Result.DefaultSelection<Prisma.$PartnerPayload>
/**
 * Model PartnerAppetite
 * 
 */
export type PartnerAppetite = $Result.DefaultSelection<Prisma.$PartnerAppetitePayload>
/**
 * Model PartnerTreaty
 * 
 */
export type PartnerTreaty = $Result.DefaultSelection<Prisma.$PartnerTreatyPayload>
/**
 * Model LeaderRegistryEntry
 * 
 */
export type LeaderRegistryEntry = $Result.DefaultSelection<Prisma.$LeaderRegistryEntryPayload>
/**
 * Model PartnerConflict
 * 
 */
export type PartnerConflict = $Result.DefaultSelection<Prisma.$PartnerConflictPayload>
/**
 * Model Parameter
 * 
 */
export type Parameter = $Result.DefaultSelection<Prisma.$ParameterPayload>
/**
 * Model DelayBudget
 * 
 */
export type DelayBudget = $Result.DefaultSelection<Prisma.$DelayBudgetPayload>
/**
 * Model CoherenceRule
 * 
 */
export type CoherenceRule = $Result.DefaultSelection<Prisma.$CoherenceRulePayload>
/**
 * Model ReviewCampaign
 * 
 */
export type ReviewCampaign = $Result.DefaultSelection<Prisma.$ReviewCampaignPayload>
/**
 * Model ReviewItem
 * 
 */
export type ReviewItem = $Result.DefaultSelection<Prisma.$ReviewItemPayload>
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
 * // Fetch zero or more Partners
 * const partners = await prisma.partner.findMany()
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
   * // Fetch zero or more Partners
   * const partners = await prisma.partner.findMany()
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
   * `prisma.partner`: Exposes CRUD operations for the **Partner** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Partners
    * const partners = await prisma.partner.findMany()
    * ```
    */
  get partner(): Prisma.PartnerDelegate<ExtArgs>;

  /**
   * `prisma.partnerAppetite`: Exposes CRUD operations for the **PartnerAppetite** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PartnerAppetites
    * const partnerAppetites = await prisma.partnerAppetite.findMany()
    * ```
    */
  get partnerAppetite(): Prisma.PartnerAppetiteDelegate<ExtArgs>;

  /**
   * `prisma.partnerTreaty`: Exposes CRUD operations for the **PartnerTreaty** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PartnerTreaties
    * const partnerTreaties = await prisma.partnerTreaty.findMany()
    * ```
    */
  get partnerTreaty(): Prisma.PartnerTreatyDelegate<ExtArgs>;

  /**
   * `prisma.leaderRegistryEntry`: Exposes CRUD operations for the **LeaderRegistryEntry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LeaderRegistryEntries
    * const leaderRegistryEntries = await prisma.leaderRegistryEntry.findMany()
    * ```
    */
  get leaderRegistryEntry(): Prisma.LeaderRegistryEntryDelegate<ExtArgs>;

  /**
   * `prisma.partnerConflict`: Exposes CRUD operations for the **PartnerConflict** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PartnerConflicts
    * const partnerConflicts = await prisma.partnerConflict.findMany()
    * ```
    */
  get partnerConflict(): Prisma.PartnerConflictDelegate<ExtArgs>;

  /**
   * `prisma.parameter`: Exposes CRUD operations for the **Parameter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Parameters
    * const parameters = await prisma.parameter.findMany()
    * ```
    */
  get parameter(): Prisma.ParameterDelegate<ExtArgs>;

  /**
   * `prisma.delayBudget`: Exposes CRUD operations for the **DelayBudget** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DelayBudgets
    * const delayBudgets = await prisma.delayBudget.findMany()
    * ```
    */
  get delayBudget(): Prisma.DelayBudgetDelegate<ExtArgs>;

  /**
   * `prisma.coherenceRule`: Exposes CRUD operations for the **CoherenceRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CoherenceRules
    * const coherenceRules = await prisma.coherenceRule.findMany()
    * ```
    */
  get coherenceRule(): Prisma.CoherenceRuleDelegate<ExtArgs>;

  /**
   * `prisma.reviewCampaign`: Exposes CRUD operations for the **ReviewCampaign** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReviewCampaigns
    * const reviewCampaigns = await prisma.reviewCampaign.findMany()
    * ```
    */
  get reviewCampaign(): Prisma.ReviewCampaignDelegate<ExtArgs>;

  /**
   * `prisma.reviewItem`: Exposes CRUD operations for the **ReviewItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReviewItems
    * const reviewItems = await prisma.reviewItem.findMany()
    * ```
    */
  get reviewItem(): Prisma.ReviewItemDelegate<ExtArgs>;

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
    Partner: 'Partner',
    PartnerAppetite: 'PartnerAppetite',
    PartnerTreaty: 'PartnerTreaty',
    LeaderRegistryEntry: 'LeaderRegistryEntry',
    PartnerConflict: 'PartnerConflict',
    Parameter: 'Parameter',
    DelayBudget: 'DelayBudget',
    CoherenceRule: 'CoherenceRule',
    ReviewCampaign: 'ReviewCampaign',
    ReviewItem: 'ReviewItem',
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
      modelProps: "partner" | "partnerAppetite" | "partnerTreaty" | "leaderRegistryEntry" | "partnerConflict" | "parameter" | "delayBudget" | "coherenceRule" | "reviewCampaign" | "reviewItem" | "outboxEntry"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Partner: {
        payload: Prisma.$PartnerPayload<ExtArgs>
        fields: Prisma.PartnerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartnerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartnerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          findFirst: {
            args: Prisma.PartnerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartnerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          findMany: {
            args: Prisma.PartnerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>[]
          }
          create: {
            args: Prisma.PartnerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          createMany: {
            args: Prisma.PartnerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartnerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>[]
          }
          delete: {
            args: Prisma.PartnerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          update: {
            args: Prisma.PartnerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          deleteMany: {
            args: Prisma.PartnerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartnerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartnerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          aggregate: {
            args: Prisma.PartnerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePartner>
          }
          groupBy: {
            args: Prisma.PartnerGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartnerGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartnerCountArgs<ExtArgs>
            result: $Utils.Optional<PartnerCountAggregateOutputType> | number
          }
        }
      }
      PartnerAppetite: {
        payload: Prisma.$PartnerAppetitePayload<ExtArgs>
        fields: Prisma.PartnerAppetiteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartnerAppetiteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartnerAppetiteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          findFirst: {
            args: Prisma.PartnerAppetiteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartnerAppetiteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          findMany: {
            args: Prisma.PartnerAppetiteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>[]
          }
          create: {
            args: Prisma.PartnerAppetiteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          createMany: {
            args: Prisma.PartnerAppetiteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartnerAppetiteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>[]
          }
          delete: {
            args: Prisma.PartnerAppetiteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          update: {
            args: Prisma.PartnerAppetiteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          deleteMany: {
            args: Prisma.PartnerAppetiteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartnerAppetiteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartnerAppetiteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerAppetitePayload>
          }
          aggregate: {
            args: Prisma.PartnerAppetiteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePartnerAppetite>
          }
          groupBy: {
            args: Prisma.PartnerAppetiteGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartnerAppetiteGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartnerAppetiteCountArgs<ExtArgs>
            result: $Utils.Optional<PartnerAppetiteCountAggregateOutputType> | number
          }
        }
      }
      PartnerTreaty: {
        payload: Prisma.$PartnerTreatyPayload<ExtArgs>
        fields: Prisma.PartnerTreatyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartnerTreatyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartnerTreatyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          findFirst: {
            args: Prisma.PartnerTreatyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartnerTreatyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          findMany: {
            args: Prisma.PartnerTreatyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>[]
          }
          create: {
            args: Prisma.PartnerTreatyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          createMany: {
            args: Prisma.PartnerTreatyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartnerTreatyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>[]
          }
          delete: {
            args: Prisma.PartnerTreatyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          update: {
            args: Prisma.PartnerTreatyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          deleteMany: {
            args: Prisma.PartnerTreatyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartnerTreatyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartnerTreatyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerTreatyPayload>
          }
          aggregate: {
            args: Prisma.PartnerTreatyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePartnerTreaty>
          }
          groupBy: {
            args: Prisma.PartnerTreatyGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartnerTreatyGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartnerTreatyCountArgs<ExtArgs>
            result: $Utils.Optional<PartnerTreatyCountAggregateOutputType> | number
          }
        }
      }
      LeaderRegistryEntry: {
        payload: Prisma.$LeaderRegistryEntryPayload<ExtArgs>
        fields: Prisma.LeaderRegistryEntryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeaderRegistryEntryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeaderRegistryEntryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          findFirst: {
            args: Prisma.LeaderRegistryEntryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeaderRegistryEntryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          findMany: {
            args: Prisma.LeaderRegistryEntryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>[]
          }
          create: {
            args: Prisma.LeaderRegistryEntryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          createMany: {
            args: Prisma.LeaderRegistryEntryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeaderRegistryEntryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>[]
          }
          delete: {
            args: Prisma.LeaderRegistryEntryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          update: {
            args: Prisma.LeaderRegistryEntryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          deleteMany: {
            args: Prisma.LeaderRegistryEntryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeaderRegistryEntryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LeaderRegistryEntryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeaderRegistryEntryPayload>
          }
          aggregate: {
            args: Prisma.LeaderRegistryEntryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeaderRegistryEntry>
          }
          groupBy: {
            args: Prisma.LeaderRegistryEntryGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeaderRegistryEntryGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeaderRegistryEntryCountArgs<ExtArgs>
            result: $Utils.Optional<LeaderRegistryEntryCountAggregateOutputType> | number
          }
        }
      }
      PartnerConflict: {
        payload: Prisma.$PartnerConflictPayload<ExtArgs>
        fields: Prisma.PartnerConflictFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartnerConflictFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartnerConflictFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          findFirst: {
            args: Prisma.PartnerConflictFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartnerConflictFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          findMany: {
            args: Prisma.PartnerConflictFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>[]
          }
          create: {
            args: Prisma.PartnerConflictCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          createMany: {
            args: Prisma.PartnerConflictCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartnerConflictCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>[]
          }
          delete: {
            args: Prisma.PartnerConflictDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          update: {
            args: Prisma.PartnerConflictUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          deleteMany: {
            args: Prisma.PartnerConflictDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartnerConflictUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartnerConflictUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerConflictPayload>
          }
          aggregate: {
            args: Prisma.PartnerConflictAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePartnerConflict>
          }
          groupBy: {
            args: Prisma.PartnerConflictGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartnerConflictGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartnerConflictCountArgs<ExtArgs>
            result: $Utils.Optional<PartnerConflictCountAggregateOutputType> | number
          }
        }
      }
      Parameter: {
        payload: Prisma.$ParameterPayload<ExtArgs>
        fields: Prisma.ParameterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ParameterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ParameterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          findFirst: {
            args: Prisma.ParameterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ParameterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          findMany: {
            args: Prisma.ParameterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>[]
          }
          create: {
            args: Prisma.ParameterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          createMany: {
            args: Prisma.ParameterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ParameterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>[]
          }
          delete: {
            args: Prisma.ParameterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          update: {
            args: Prisma.ParameterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          deleteMany: {
            args: Prisma.ParameterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ParameterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ParameterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParameterPayload>
          }
          aggregate: {
            args: Prisma.ParameterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateParameter>
          }
          groupBy: {
            args: Prisma.ParameterGroupByArgs<ExtArgs>
            result: $Utils.Optional<ParameterGroupByOutputType>[]
          }
          count: {
            args: Prisma.ParameterCountArgs<ExtArgs>
            result: $Utils.Optional<ParameterCountAggregateOutputType> | number
          }
        }
      }
      DelayBudget: {
        payload: Prisma.$DelayBudgetPayload<ExtArgs>
        fields: Prisma.DelayBudgetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DelayBudgetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DelayBudgetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          findFirst: {
            args: Prisma.DelayBudgetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DelayBudgetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          findMany: {
            args: Prisma.DelayBudgetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>[]
          }
          create: {
            args: Prisma.DelayBudgetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          createMany: {
            args: Prisma.DelayBudgetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DelayBudgetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>[]
          }
          delete: {
            args: Prisma.DelayBudgetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          update: {
            args: Prisma.DelayBudgetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          deleteMany: {
            args: Prisma.DelayBudgetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DelayBudgetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DelayBudgetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelayBudgetPayload>
          }
          aggregate: {
            args: Prisma.DelayBudgetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDelayBudget>
          }
          groupBy: {
            args: Prisma.DelayBudgetGroupByArgs<ExtArgs>
            result: $Utils.Optional<DelayBudgetGroupByOutputType>[]
          }
          count: {
            args: Prisma.DelayBudgetCountArgs<ExtArgs>
            result: $Utils.Optional<DelayBudgetCountAggregateOutputType> | number
          }
        }
      }
      CoherenceRule: {
        payload: Prisma.$CoherenceRulePayload<ExtArgs>
        fields: Prisma.CoherenceRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CoherenceRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CoherenceRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          findFirst: {
            args: Prisma.CoherenceRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CoherenceRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          findMany: {
            args: Prisma.CoherenceRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>[]
          }
          create: {
            args: Prisma.CoherenceRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          createMany: {
            args: Prisma.CoherenceRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CoherenceRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>[]
          }
          delete: {
            args: Prisma.CoherenceRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          update: {
            args: Prisma.CoherenceRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          deleteMany: {
            args: Prisma.CoherenceRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CoherenceRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CoherenceRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CoherenceRulePayload>
          }
          aggregate: {
            args: Prisma.CoherenceRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCoherenceRule>
          }
          groupBy: {
            args: Prisma.CoherenceRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<CoherenceRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.CoherenceRuleCountArgs<ExtArgs>
            result: $Utils.Optional<CoherenceRuleCountAggregateOutputType> | number
          }
        }
      }
      ReviewCampaign: {
        payload: Prisma.$ReviewCampaignPayload<ExtArgs>
        fields: Prisma.ReviewCampaignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReviewCampaignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReviewCampaignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          findFirst: {
            args: Prisma.ReviewCampaignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReviewCampaignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          findMany: {
            args: Prisma.ReviewCampaignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>[]
          }
          create: {
            args: Prisma.ReviewCampaignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          createMany: {
            args: Prisma.ReviewCampaignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReviewCampaignCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>[]
          }
          delete: {
            args: Prisma.ReviewCampaignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          update: {
            args: Prisma.ReviewCampaignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          deleteMany: {
            args: Prisma.ReviewCampaignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReviewCampaignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ReviewCampaignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewCampaignPayload>
          }
          aggregate: {
            args: Prisma.ReviewCampaignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReviewCampaign>
          }
          groupBy: {
            args: Prisma.ReviewCampaignGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReviewCampaignGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReviewCampaignCountArgs<ExtArgs>
            result: $Utils.Optional<ReviewCampaignCountAggregateOutputType> | number
          }
        }
      }
      ReviewItem: {
        payload: Prisma.$ReviewItemPayload<ExtArgs>
        fields: Prisma.ReviewItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReviewItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReviewItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          findFirst: {
            args: Prisma.ReviewItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReviewItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          findMany: {
            args: Prisma.ReviewItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>[]
          }
          create: {
            args: Prisma.ReviewItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          createMany: {
            args: Prisma.ReviewItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReviewItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>[]
          }
          delete: {
            args: Prisma.ReviewItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          update: {
            args: Prisma.ReviewItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          deleteMany: {
            args: Prisma.ReviewItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReviewItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ReviewItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReviewItemPayload>
          }
          aggregate: {
            args: Prisma.ReviewItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReviewItem>
          }
          groupBy: {
            args: Prisma.ReviewItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReviewItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReviewItemCountArgs<ExtArgs>
            result: $Utils.Optional<ReviewItemCountAggregateOutputType> | number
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
   * Count Type PartnerCountOutputType
   */

  export type PartnerCountOutputType = {
    appetites: number
    treaties: number
    conflicts: number
    leaders: number
  }

  export type PartnerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    appetites?: boolean | PartnerCountOutputTypeCountAppetitesArgs
    treaties?: boolean | PartnerCountOutputTypeCountTreatiesArgs
    conflicts?: boolean | PartnerCountOutputTypeCountConflictsArgs
    leaders?: boolean | PartnerCountOutputTypeCountLeadersArgs
  }

  // Custom InputTypes
  /**
   * PartnerCountOutputType without action
   */
  export type PartnerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerCountOutputType
     */
    select?: PartnerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PartnerCountOutputType without action
   */
  export type PartnerCountOutputTypeCountAppetitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerAppetiteWhereInput
  }

  /**
   * PartnerCountOutputType without action
   */
  export type PartnerCountOutputTypeCountTreatiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerTreatyWhereInput
  }

  /**
   * PartnerCountOutputType without action
   */
  export type PartnerCountOutputTypeCountConflictsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerConflictWhereInput
  }

  /**
   * PartnerCountOutputType without action
   */
  export type PartnerCountOutputTypeCountLeadersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderRegistryEntryWhereInput
  }


  /**
   * Count Type ReviewCampaignCountOutputType
   */

  export type ReviewCampaignCountOutputType = {
    items: number
  }

  export type ReviewCampaignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | ReviewCampaignCountOutputTypeCountItemsArgs
  }

  // Custom InputTypes
  /**
   * ReviewCampaignCountOutputType without action
   */
  export type ReviewCampaignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaignCountOutputType
     */
    select?: ReviewCampaignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ReviewCampaignCountOutputType without action
   */
  export type ReviewCampaignCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewItemWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Partner
   */

  export type AggregatePartner = {
    _count: PartnerCountAggregateOutputType | null
    _min: PartnerMinAggregateOutputType | null
    _max: PartnerMaxAggregateOutputType | null
  }

  export type PartnerMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    type: string | null
    status: string | null
    groupId: string | null
    isApporteur: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PartnerMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    type: string | null
    status: string | null
    groupId: string | null
    isApporteur: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PartnerCountAggregateOutputType = {
    id: number
    code: number
    name: number
    type: number
    status: number
    groupId: number
    isApporteur: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PartnerMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    type?: true
    status?: true
    groupId?: true
    isApporteur?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PartnerMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    type?: true
    status?: true
    groupId?: true
    isApporteur?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PartnerCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    type?: true
    status?: true
    groupId?: true
    isApporteur?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PartnerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Partner to aggregate.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Partners
    **/
    _count?: true | PartnerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartnerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartnerMaxAggregateInputType
  }

  export type GetPartnerAggregateType<T extends PartnerAggregateArgs> = {
        [P in keyof T & keyof AggregatePartner]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePartner[P]>
      : GetScalarType<T[P], AggregatePartner[P]>
  }




  export type PartnerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerWhereInput
    orderBy?: PartnerOrderByWithAggregationInput | PartnerOrderByWithAggregationInput[]
    by: PartnerScalarFieldEnum[] | PartnerScalarFieldEnum
    having?: PartnerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartnerCountAggregateInputType | true
    _min?: PartnerMinAggregateInputType
    _max?: PartnerMaxAggregateInputType
  }

  export type PartnerGroupByOutputType = {
    id: string
    code: string
    name: string
    type: string
    status: string
    groupId: string | null
    isApporteur: boolean
    createdAt: Date
    updatedAt: Date
    _count: PartnerCountAggregateOutputType | null
    _min: PartnerMinAggregateOutputType | null
    _max: PartnerMaxAggregateOutputType | null
  }

  type GetPartnerGroupByPayload<T extends PartnerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartnerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartnerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartnerGroupByOutputType[P]>
            : GetScalarType<T[P], PartnerGroupByOutputType[P]>
        }
      >
    >


  export type PartnerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    type?: boolean
    status?: boolean
    groupId?: boolean
    isApporteur?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    appetites?: boolean | Partner$appetitesArgs<ExtArgs>
    treaties?: boolean | Partner$treatiesArgs<ExtArgs>
    conflicts?: boolean | Partner$conflictsArgs<ExtArgs>
    leaders?: boolean | Partner$leadersArgs<ExtArgs>
    _count?: boolean | PartnerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partner"]>

  export type PartnerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    type?: boolean
    status?: boolean
    groupId?: boolean
    isApporteur?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["partner"]>

  export type PartnerSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    type?: boolean
    status?: boolean
    groupId?: boolean
    isApporteur?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PartnerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    appetites?: boolean | Partner$appetitesArgs<ExtArgs>
    treaties?: boolean | Partner$treatiesArgs<ExtArgs>
    conflicts?: boolean | Partner$conflictsArgs<ExtArgs>
    leaders?: boolean | Partner$leadersArgs<ExtArgs>
    _count?: boolean | PartnerCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PartnerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PartnerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Partner"
    objects: {
      appetites: Prisma.$PartnerAppetitePayload<ExtArgs>[]
      treaties: Prisma.$PartnerTreatyPayload<ExtArgs>[]
      conflicts: Prisma.$PartnerConflictPayload<ExtArgs>[]
      leaders: Prisma.$LeaderRegistryEntryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      type: string
      status: string
      groupId: string | null
      isApporteur: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["partner"]>
    composites: {}
  }

  type PartnerGetPayload<S extends boolean | null | undefined | PartnerDefaultArgs> = $Result.GetResult<Prisma.$PartnerPayload, S>

  type PartnerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartnerFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartnerCountAggregateInputType | true
    }

  export interface PartnerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Partner'], meta: { name: 'Partner' } }
    /**
     * Find zero or one Partner that matches the filter.
     * @param {PartnerFindUniqueArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartnerFindUniqueArgs>(args: SelectSubset<T, PartnerFindUniqueArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Partner that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartnerFindUniqueOrThrowArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartnerFindUniqueOrThrowArgs>(args: SelectSubset<T, PartnerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Partner that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindFirstArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartnerFindFirstArgs>(args?: SelectSubset<T, PartnerFindFirstArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Partner that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindFirstOrThrowArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartnerFindFirstOrThrowArgs>(args?: SelectSubset<T, PartnerFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Partners that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Partners
     * const partners = await prisma.partner.findMany()
     * 
     * // Get first 10 Partners
     * const partners = await prisma.partner.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partnerWithIdOnly = await prisma.partner.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartnerFindManyArgs>(args?: SelectSubset<T, PartnerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Partner.
     * @param {PartnerCreateArgs} args - Arguments to create a Partner.
     * @example
     * // Create one Partner
     * const Partner = await prisma.partner.create({
     *   data: {
     *     // ... data to create a Partner
     *   }
     * })
     * 
     */
    create<T extends PartnerCreateArgs>(args: SelectSubset<T, PartnerCreateArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Partners.
     * @param {PartnerCreateManyArgs} args - Arguments to create many Partners.
     * @example
     * // Create many Partners
     * const partner = await prisma.partner.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartnerCreateManyArgs>(args?: SelectSubset<T, PartnerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Partners and returns the data saved in the database.
     * @param {PartnerCreateManyAndReturnArgs} args - Arguments to create many Partners.
     * @example
     * // Create many Partners
     * const partner = await prisma.partner.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Partners and only return the `id`
     * const partnerWithIdOnly = await prisma.partner.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartnerCreateManyAndReturnArgs>(args?: SelectSubset<T, PartnerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Partner.
     * @param {PartnerDeleteArgs} args - Arguments to delete one Partner.
     * @example
     * // Delete one Partner
     * const Partner = await prisma.partner.delete({
     *   where: {
     *     // ... filter to delete one Partner
     *   }
     * })
     * 
     */
    delete<T extends PartnerDeleteArgs>(args: SelectSubset<T, PartnerDeleteArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Partner.
     * @param {PartnerUpdateArgs} args - Arguments to update one Partner.
     * @example
     * // Update one Partner
     * const partner = await prisma.partner.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartnerUpdateArgs>(args: SelectSubset<T, PartnerUpdateArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Partners.
     * @param {PartnerDeleteManyArgs} args - Arguments to filter Partners to delete.
     * @example
     * // Delete a few Partners
     * const { count } = await prisma.partner.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartnerDeleteManyArgs>(args?: SelectSubset<T, PartnerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Partners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Partners
     * const partner = await prisma.partner.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartnerUpdateManyArgs>(args: SelectSubset<T, PartnerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Partner.
     * @param {PartnerUpsertArgs} args - Arguments to update or create a Partner.
     * @example
     * // Update or create a Partner
     * const partner = await prisma.partner.upsert({
     *   create: {
     *     // ... data to create a Partner
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Partner we want to update
     *   }
     * })
     */
    upsert<T extends PartnerUpsertArgs>(args: SelectSubset<T, PartnerUpsertArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Partners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerCountArgs} args - Arguments to filter Partners to count.
     * @example
     * // Count the number of Partners
     * const count = await prisma.partner.count({
     *   where: {
     *     // ... the filter for the Partners we want to count
     *   }
     * })
    **/
    count<T extends PartnerCountArgs>(
      args?: Subset<T, PartnerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartnerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Partner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartnerAggregateArgs>(args: Subset<T, PartnerAggregateArgs>): Prisma.PrismaPromise<GetPartnerAggregateType<T>>

    /**
     * Group by Partner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerGroupByArgs} args - Group by arguments.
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
      T extends PartnerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartnerGroupByArgs['orderBy'] }
        : { orderBy?: PartnerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartnerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartnerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Partner model
   */
  readonly fields: PartnerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Partner.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartnerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    appetites<T extends Partner$appetitesArgs<ExtArgs> = {}>(args?: Subset<T, Partner$appetitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findMany"> | Null>
    treaties<T extends Partner$treatiesArgs<ExtArgs> = {}>(args?: Subset<T, Partner$treatiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findMany"> | Null>
    conflicts<T extends Partner$conflictsArgs<ExtArgs> = {}>(args?: Subset<T, Partner$conflictsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findMany"> | Null>
    leaders<T extends Partner$leadersArgs<ExtArgs> = {}>(args?: Subset<T, Partner$leadersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Partner model
   */ 
  interface PartnerFieldRefs {
    readonly id: FieldRef<"Partner", 'String'>
    readonly code: FieldRef<"Partner", 'String'>
    readonly name: FieldRef<"Partner", 'String'>
    readonly type: FieldRef<"Partner", 'String'>
    readonly status: FieldRef<"Partner", 'String'>
    readonly groupId: FieldRef<"Partner", 'String'>
    readonly isApporteur: FieldRef<"Partner", 'Boolean'>
    readonly createdAt: FieldRef<"Partner", 'DateTime'>
    readonly updatedAt: FieldRef<"Partner", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Partner findUnique
   */
  export type PartnerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner findUniqueOrThrow
   */
  export type PartnerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner findFirst
   */
  export type PartnerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Partners.
     */
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner findFirstOrThrow
   */
  export type PartnerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Partners.
     */
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner findMany
   */
  export type PartnerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter, which Partners to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner create
   */
  export type PartnerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * The data needed to create a Partner.
     */
    data: XOR<PartnerCreateInput, PartnerUncheckedCreateInput>
  }

  /**
   * Partner createMany
   */
  export type PartnerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Partners.
     */
    data: PartnerCreateManyInput | PartnerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Partner createManyAndReturn
   */
  export type PartnerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Partners.
     */
    data: PartnerCreateManyInput | PartnerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Partner update
   */
  export type PartnerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * The data needed to update a Partner.
     */
    data: XOR<PartnerUpdateInput, PartnerUncheckedUpdateInput>
    /**
     * Choose, which Partner to update.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner updateMany
   */
  export type PartnerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Partners.
     */
    data: XOR<PartnerUpdateManyMutationInput, PartnerUncheckedUpdateManyInput>
    /**
     * Filter which Partners to update
     */
    where?: PartnerWhereInput
  }

  /**
   * Partner upsert
   */
  export type PartnerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * The filter to search for the Partner to update in case it exists.
     */
    where: PartnerWhereUniqueInput
    /**
     * In case the Partner found by the `where` argument doesn't exist, create a new Partner with this data.
     */
    create: XOR<PartnerCreateInput, PartnerUncheckedCreateInput>
    /**
     * In case the Partner was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartnerUpdateInput, PartnerUncheckedUpdateInput>
  }

  /**
   * Partner delete
   */
  export type PartnerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
    /**
     * Filter which Partner to delete.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner deleteMany
   */
  export type PartnerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Partners to delete
     */
    where?: PartnerWhereInput
  }

  /**
   * Partner.appetites
   */
  export type Partner$appetitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    where?: PartnerAppetiteWhereInput
    orderBy?: PartnerAppetiteOrderByWithRelationInput | PartnerAppetiteOrderByWithRelationInput[]
    cursor?: PartnerAppetiteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartnerAppetiteScalarFieldEnum | PartnerAppetiteScalarFieldEnum[]
  }

  /**
   * Partner.treaties
   */
  export type Partner$treatiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    where?: PartnerTreatyWhereInput
    orderBy?: PartnerTreatyOrderByWithRelationInput | PartnerTreatyOrderByWithRelationInput[]
    cursor?: PartnerTreatyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartnerTreatyScalarFieldEnum | PartnerTreatyScalarFieldEnum[]
  }

  /**
   * Partner.conflicts
   */
  export type Partner$conflictsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    where?: PartnerConflictWhereInput
    orderBy?: PartnerConflictOrderByWithRelationInput | PartnerConflictOrderByWithRelationInput[]
    cursor?: PartnerConflictWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartnerConflictScalarFieldEnum | PartnerConflictScalarFieldEnum[]
  }

  /**
   * Partner.leaders
   */
  export type Partner$leadersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    where?: LeaderRegistryEntryWhereInput
    orderBy?: LeaderRegistryEntryOrderByWithRelationInput | LeaderRegistryEntryOrderByWithRelationInput[]
    cursor?: LeaderRegistryEntryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LeaderRegistryEntryScalarFieldEnum | LeaderRegistryEntryScalarFieldEnum[]
  }

  /**
   * Partner without action
   */
  export type PartnerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerInclude<ExtArgs> | null
  }


  /**
   * Model PartnerAppetite
   */

  export type AggregatePartnerAppetite = {
    _count: PartnerAppetiteCountAggregateOutputType | null
    _avg: PartnerAppetiteAvgAggregateOutputType | null
    _sum: PartnerAppetiteSumAggregateOutputType | null
    _min: PartnerAppetiteMinAggregateOutputType | null
    _max: PartnerAppetiteMaxAggregateOutputType | null
  }

  export type PartnerAppetiteAvgAggregateOutputType = {
    retention: Decimal | null
    treatyCapacity: Decimal | null
    autoCapacity: Decimal | null
  }

  export type PartnerAppetiteSumAggregateOutputType = {
    retention: Decimal | null
    treatyCapacity: Decimal | null
    autoCapacity: Decimal | null
  }

  export type PartnerAppetiteMinAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    category: string | null
    guarantee: string | null
    retention: Decimal | null
    treatyCapacity: Decimal | null
    autoCapacity: Decimal | null
    active: boolean | null
    createdAt: Date | null
  }

  export type PartnerAppetiteMaxAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    category: string | null
    guarantee: string | null
    retention: Decimal | null
    treatyCapacity: Decimal | null
    autoCapacity: Decimal | null
    active: boolean | null
    createdAt: Date | null
  }

  export type PartnerAppetiteCountAggregateOutputType = {
    id: number
    partnerId: number
    branch: number
    category: number
    guarantee: number
    retention: number
    treatyCapacity: number
    autoCapacity: number
    active: number
    createdAt: number
    _all: number
  }


  export type PartnerAppetiteAvgAggregateInputType = {
    retention?: true
    treatyCapacity?: true
    autoCapacity?: true
  }

  export type PartnerAppetiteSumAggregateInputType = {
    retention?: true
    treatyCapacity?: true
    autoCapacity?: true
  }

  export type PartnerAppetiteMinAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    guarantee?: true
    retention?: true
    treatyCapacity?: true
    autoCapacity?: true
    active?: true
    createdAt?: true
  }

  export type PartnerAppetiteMaxAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    guarantee?: true
    retention?: true
    treatyCapacity?: true
    autoCapacity?: true
    active?: true
    createdAt?: true
  }

  export type PartnerAppetiteCountAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    guarantee?: true
    retention?: true
    treatyCapacity?: true
    autoCapacity?: true
    active?: true
    createdAt?: true
    _all?: true
  }

  export type PartnerAppetiteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerAppetite to aggregate.
     */
    where?: PartnerAppetiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerAppetites to fetch.
     */
    orderBy?: PartnerAppetiteOrderByWithRelationInput | PartnerAppetiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartnerAppetiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerAppetites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerAppetites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PartnerAppetites
    **/
    _count?: true | PartnerAppetiteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PartnerAppetiteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PartnerAppetiteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartnerAppetiteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartnerAppetiteMaxAggregateInputType
  }

  export type GetPartnerAppetiteAggregateType<T extends PartnerAppetiteAggregateArgs> = {
        [P in keyof T & keyof AggregatePartnerAppetite]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePartnerAppetite[P]>
      : GetScalarType<T[P], AggregatePartnerAppetite[P]>
  }




  export type PartnerAppetiteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerAppetiteWhereInput
    orderBy?: PartnerAppetiteOrderByWithAggregationInput | PartnerAppetiteOrderByWithAggregationInput[]
    by: PartnerAppetiteScalarFieldEnum[] | PartnerAppetiteScalarFieldEnum
    having?: PartnerAppetiteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartnerAppetiteCountAggregateInputType | true
    _avg?: PartnerAppetiteAvgAggregateInputType
    _sum?: PartnerAppetiteSumAggregateInputType
    _min?: PartnerAppetiteMinAggregateInputType
    _max?: PartnerAppetiteMaxAggregateInputType
  }

  export type PartnerAppetiteGroupByOutputType = {
    id: string
    partnerId: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal
    treatyCapacity: Decimal
    autoCapacity: Decimal
    active: boolean
    createdAt: Date
    _count: PartnerAppetiteCountAggregateOutputType | null
    _avg: PartnerAppetiteAvgAggregateOutputType | null
    _sum: PartnerAppetiteSumAggregateOutputType | null
    _min: PartnerAppetiteMinAggregateOutputType | null
    _max: PartnerAppetiteMaxAggregateOutputType | null
  }

  type GetPartnerAppetiteGroupByPayload<T extends PartnerAppetiteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartnerAppetiteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartnerAppetiteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartnerAppetiteGroupByOutputType[P]>
            : GetScalarType<T[P], PartnerAppetiteGroupByOutputType[P]>
        }
      >
    >


  export type PartnerAppetiteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    guarantee?: boolean
    retention?: boolean
    treatyCapacity?: boolean
    autoCapacity?: boolean
    active?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerAppetite"]>

  export type PartnerAppetiteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    guarantee?: boolean
    retention?: boolean
    treatyCapacity?: boolean
    autoCapacity?: boolean
    active?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerAppetite"]>

  export type PartnerAppetiteSelectScalar = {
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    guarantee?: boolean
    retention?: boolean
    treatyCapacity?: boolean
    autoCapacity?: boolean
    active?: boolean
    createdAt?: boolean
  }

  export type PartnerAppetiteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }
  export type PartnerAppetiteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }

  export type $PartnerAppetitePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PartnerAppetite"
    objects: {
      partner: Prisma.$PartnerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      partnerId: string
      branch: string
      category: string
      guarantee: string
      retention: Prisma.Decimal
      treatyCapacity: Prisma.Decimal
      autoCapacity: Prisma.Decimal
      active: boolean
      createdAt: Date
    }, ExtArgs["result"]["partnerAppetite"]>
    composites: {}
  }

  type PartnerAppetiteGetPayload<S extends boolean | null | undefined | PartnerAppetiteDefaultArgs> = $Result.GetResult<Prisma.$PartnerAppetitePayload, S>

  type PartnerAppetiteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartnerAppetiteFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartnerAppetiteCountAggregateInputType | true
    }

  export interface PartnerAppetiteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PartnerAppetite'], meta: { name: 'PartnerAppetite' } }
    /**
     * Find zero or one PartnerAppetite that matches the filter.
     * @param {PartnerAppetiteFindUniqueArgs} args - Arguments to find a PartnerAppetite
     * @example
     * // Get one PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartnerAppetiteFindUniqueArgs>(args: SelectSubset<T, PartnerAppetiteFindUniqueArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PartnerAppetite that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartnerAppetiteFindUniqueOrThrowArgs} args - Arguments to find a PartnerAppetite
     * @example
     * // Get one PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartnerAppetiteFindUniqueOrThrowArgs>(args: SelectSubset<T, PartnerAppetiteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PartnerAppetite that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteFindFirstArgs} args - Arguments to find a PartnerAppetite
     * @example
     * // Get one PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartnerAppetiteFindFirstArgs>(args?: SelectSubset<T, PartnerAppetiteFindFirstArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PartnerAppetite that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteFindFirstOrThrowArgs} args - Arguments to find a PartnerAppetite
     * @example
     * // Get one PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartnerAppetiteFindFirstOrThrowArgs>(args?: SelectSubset<T, PartnerAppetiteFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PartnerAppetites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PartnerAppetites
     * const partnerAppetites = await prisma.partnerAppetite.findMany()
     * 
     * // Get first 10 PartnerAppetites
     * const partnerAppetites = await prisma.partnerAppetite.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partnerAppetiteWithIdOnly = await prisma.partnerAppetite.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartnerAppetiteFindManyArgs>(args?: SelectSubset<T, PartnerAppetiteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PartnerAppetite.
     * @param {PartnerAppetiteCreateArgs} args - Arguments to create a PartnerAppetite.
     * @example
     * // Create one PartnerAppetite
     * const PartnerAppetite = await prisma.partnerAppetite.create({
     *   data: {
     *     // ... data to create a PartnerAppetite
     *   }
     * })
     * 
     */
    create<T extends PartnerAppetiteCreateArgs>(args: SelectSubset<T, PartnerAppetiteCreateArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PartnerAppetites.
     * @param {PartnerAppetiteCreateManyArgs} args - Arguments to create many PartnerAppetites.
     * @example
     * // Create many PartnerAppetites
     * const partnerAppetite = await prisma.partnerAppetite.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartnerAppetiteCreateManyArgs>(args?: SelectSubset<T, PartnerAppetiteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PartnerAppetites and returns the data saved in the database.
     * @param {PartnerAppetiteCreateManyAndReturnArgs} args - Arguments to create many PartnerAppetites.
     * @example
     * // Create many PartnerAppetites
     * const partnerAppetite = await prisma.partnerAppetite.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PartnerAppetites and only return the `id`
     * const partnerAppetiteWithIdOnly = await prisma.partnerAppetite.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartnerAppetiteCreateManyAndReturnArgs>(args?: SelectSubset<T, PartnerAppetiteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PartnerAppetite.
     * @param {PartnerAppetiteDeleteArgs} args - Arguments to delete one PartnerAppetite.
     * @example
     * // Delete one PartnerAppetite
     * const PartnerAppetite = await prisma.partnerAppetite.delete({
     *   where: {
     *     // ... filter to delete one PartnerAppetite
     *   }
     * })
     * 
     */
    delete<T extends PartnerAppetiteDeleteArgs>(args: SelectSubset<T, PartnerAppetiteDeleteArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PartnerAppetite.
     * @param {PartnerAppetiteUpdateArgs} args - Arguments to update one PartnerAppetite.
     * @example
     * // Update one PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartnerAppetiteUpdateArgs>(args: SelectSubset<T, PartnerAppetiteUpdateArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PartnerAppetites.
     * @param {PartnerAppetiteDeleteManyArgs} args - Arguments to filter PartnerAppetites to delete.
     * @example
     * // Delete a few PartnerAppetites
     * const { count } = await prisma.partnerAppetite.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartnerAppetiteDeleteManyArgs>(args?: SelectSubset<T, PartnerAppetiteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PartnerAppetites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PartnerAppetites
     * const partnerAppetite = await prisma.partnerAppetite.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartnerAppetiteUpdateManyArgs>(args: SelectSubset<T, PartnerAppetiteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PartnerAppetite.
     * @param {PartnerAppetiteUpsertArgs} args - Arguments to update or create a PartnerAppetite.
     * @example
     * // Update or create a PartnerAppetite
     * const partnerAppetite = await prisma.partnerAppetite.upsert({
     *   create: {
     *     // ... data to create a PartnerAppetite
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PartnerAppetite we want to update
     *   }
     * })
     */
    upsert<T extends PartnerAppetiteUpsertArgs>(args: SelectSubset<T, PartnerAppetiteUpsertArgs<ExtArgs>>): Prisma__PartnerAppetiteClient<$Result.GetResult<Prisma.$PartnerAppetitePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PartnerAppetites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteCountArgs} args - Arguments to filter PartnerAppetites to count.
     * @example
     * // Count the number of PartnerAppetites
     * const count = await prisma.partnerAppetite.count({
     *   where: {
     *     // ... the filter for the PartnerAppetites we want to count
     *   }
     * })
    **/
    count<T extends PartnerAppetiteCountArgs>(
      args?: Subset<T, PartnerAppetiteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartnerAppetiteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PartnerAppetite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartnerAppetiteAggregateArgs>(args: Subset<T, PartnerAppetiteAggregateArgs>): Prisma.PrismaPromise<GetPartnerAppetiteAggregateType<T>>

    /**
     * Group by PartnerAppetite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAppetiteGroupByArgs} args - Group by arguments.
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
      T extends PartnerAppetiteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartnerAppetiteGroupByArgs['orderBy'] }
        : { orderBy?: PartnerAppetiteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartnerAppetiteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartnerAppetiteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PartnerAppetite model
   */
  readonly fields: PartnerAppetiteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PartnerAppetite.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartnerAppetiteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    partner<T extends PartnerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PartnerDefaultArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the PartnerAppetite model
   */ 
  interface PartnerAppetiteFieldRefs {
    readonly id: FieldRef<"PartnerAppetite", 'String'>
    readonly partnerId: FieldRef<"PartnerAppetite", 'String'>
    readonly branch: FieldRef<"PartnerAppetite", 'String'>
    readonly category: FieldRef<"PartnerAppetite", 'String'>
    readonly guarantee: FieldRef<"PartnerAppetite", 'String'>
    readonly retention: FieldRef<"PartnerAppetite", 'Decimal'>
    readonly treatyCapacity: FieldRef<"PartnerAppetite", 'Decimal'>
    readonly autoCapacity: FieldRef<"PartnerAppetite", 'Decimal'>
    readonly active: FieldRef<"PartnerAppetite", 'Boolean'>
    readonly createdAt: FieldRef<"PartnerAppetite", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PartnerAppetite findUnique
   */
  export type PartnerAppetiteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter, which PartnerAppetite to fetch.
     */
    where: PartnerAppetiteWhereUniqueInput
  }

  /**
   * PartnerAppetite findUniqueOrThrow
   */
  export type PartnerAppetiteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter, which PartnerAppetite to fetch.
     */
    where: PartnerAppetiteWhereUniqueInput
  }

  /**
   * PartnerAppetite findFirst
   */
  export type PartnerAppetiteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter, which PartnerAppetite to fetch.
     */
    where?: PartnerAppetiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerAppetites to fetch.
     */
    orderBy?: PartnerAppetiteOrderByWithRelationInput | PartnerAppetiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerAppetites.
     */
    cursor?: PartnerAppetiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerAppetites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerAppetites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerAppetites.
     */
    distinct?: PartnerAppetiteScalarFieldEnum | PartnerAppetiteScalarFieldEnum[]
  }

  /**
   * PartnerAppetite findFirstOrThrow
   */
  export type PartnerAppetiteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter, which PartnerAppetite to fetch.
     */
    where?: PartnerAppetiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerAppetites to fetch.
     */
    orderBy?: PartnerAppetiteOrderByWithRelationInput | PartnerAppetiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerAppetites.
     */
    cursor?: PartnerAppetiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerAppetites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerAppetites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerAppetites.
     */
    distinct?: PartnerAppetiteScalarFieldEnum | PartnerAppetiteScalarFieldEnum[]
  }

  /**
   * PartnerAppetite findMany
   */
  export type PartnerAppetiteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter, which PartnerAppetites to fetch.
     */
    where?: PartnerAppetiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerAppetites to fetch.
     */
    orderBy?: PartnerAppetiteOrderByWithRelationInput | PartnerAppetiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PartnerAppetites.
     */
    cursor?: PartnerAppetiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerAppetites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerAppetites.
     */
    skip?: number
    distinct?: PartnerAppetiteScalarFieldEnum | PartnerAppetiteScalarFieldEnum[]
  }

  /**
   * PartnerAppetite create
   */
  export type PartnerAppetiteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * The data needed to create a PartnerAppetite.
     */
    data: XOR<PartnerAppetiteCreateInput, PartnerAppetiteUncheckedCreateInput>
  }

  /**
   * PartnerAppetite createMany
   */
  export type PartnerAppetiteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PartnerAppetites.
     */
    data: PartnerAppetiteCreateManyInput | PartnerAppetiteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PartnerAppetite createManyAndReturn
   */
  export type PartnerAppetiteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PartnerAppetites.
     */
    data: PartnerAppetiteCreateManyInput | PartnerAppetiteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PartnerAppetite update
   */
  export type PartnerAppetiteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * The data needed to update a PartnerAppetite.
     */
    data: XOR<PartnerAppetiteUpdateInput, PartnerAppetiteUncheckedUpdateInput>
    /**
     * Choose, which PartnerAppetite to update.
     */
    where: PartnerAppetiteWhereUniqueInput
  }

  /**
   * PartnerAppetite updateMany
   */
  export type PartnerAppetiteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PartnerAppetites.
     */
    data: XOR<PartnerAppetiteUpdateManyMutationInput, PartnerAppetiteUncheckedUpdateManyInput>
    /**
     * Filter which PartnerAppetites to update
     */
    where?: PartnerAppetiteWhereInput
  }

  /**
   * PartnerAppetite upsert
   */
  export type PartnerAppetiteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * The filter to search for the PartnerAppetite to update in case it exists.
     */
    where: PartnerAppetiteWhereUniqueInput
    /**
     * In case the PartnerAppetite found by the `where` argument doesn't exist, create a new PartnerAppetite with this data.
     */
    create: XOR<PartnerAppetiteCreateInput, PartnerAppetiteUncheckedCreateInput>
    /**
     * In case the PartnerAppetite was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartnerAppetiteUpdateInput, PartnerAppetiteUncheckedUpdateInput>
  }

  /**
   * PartnerAppetite delete
   */
  export type PartnerAppetiteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
    /**
     * Filter which PartnerAppetite to delete.
     */
    where: PartnerAppetiteWhereUniqueInput
  }

  /**
   * PartnerAppetite deleteMany
   */
  export type PartnerAppetiteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerAppetites to delete
     */
    where?: PartnerAppetiteWhereInput
  }

  /**
   * PartnerAppetite without action
   */
  export type PartnerAppetiteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerAppetite
     */
    select?: PartnerAppetiteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerAppetiteInclude<ExtArgs> | null
  }


  /**
   * Model PartnerTreaty
   */

  export type AggregatePartnerTreaty = {
    _count: PartnerTreatyCountAggregateOutputType | null
    _min: PartnerTreatyMinAggregateOutputType | null
    _max: PartnerTreatyMaxAggregateOutputType | null
  }

  export type PartnerTreatyMinAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    type: string | null
    activeFrom: Date | null
    activeTo: Date | null
    createdAt: Date | null
  }

  export type PartnerTreatyMaxAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    type: string | null
    activeFrom: Date | null
    activeTo: Date | null
    createdAt: Date | null
  }

  export type PartnerTreatyCountAggregateOutputType = {
    id: number
    partnerId: number
    branch: number
    type: number
    limits: number
    activeFrom: number
    activeTo: number
    createdAt: number
    _all: number
  }


  export type PartnerTreatyMinAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    type?: true
    activeFrom?: true
    activeTo?: true
    createdAt?: true
  }

  export type PartnerTreatyMaxAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    type?: true
    activeFrom?: true
    activeTo?: true
    createdAt?: true
  }

  export type PartnerTreatyCountAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    type?: true
    limits?: true
    activeFrom?: true
    activeTo?: true
    createdAt?: true
    _all?: true
  }

  export type PartnerTreatyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerTreaty to aggregate.
     */
    where?: PartnerTreatyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerTreaties to fetch.
     */
    orderBy?: PartnerTreatyOrderByWithRelationInput | PartnerTreatyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartnerTreatyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerTreaties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerTreaties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PartnerTreaties
    **/
    _count?: true | PartnerTreatyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartnerTreatyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartnerTreatyMaxAggregateInputType
  }

  export type GetPartnerTreatyAggregateType<T extends PartnerTreatyAggregateArgs> = {
        [P in keyof T & keyof AggregatePartnerTreaty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePartnerTreaty[P]>
      : GetScalarType<T[P], AggregatePartnerTreaty[P]>
  }




  export type PartnerTreatyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerTreatyWhereInput
    orderBy?: PartnerTreatyOrderByWithAggregationInput | PartnerTreatyOrderByWithAggregationInput[]
    by: PartnerTreatyScalarFieldEnum[] | PartnerTreatyScalarFieldEnum
    having?: PartnerTreatyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartnerTreatyCountAggregateInputType | true
    _min?: PartnerTreatyMinAggregateInputType
    _max?: PartnerTreatyMaxAggregateInputType
  }

  export type PartnerTreatyGroupByOutputType = {
    id: string
    partnerId: string
    branch: string
    type: string
    limits: JsonValue
    activeFrom: Date
    activeTo: Date | null
    createdAt: Date
    _count: PartnerTreatyCountAggregateOutputType | null
    _min: PartnerTreatyMinAggregateOutputType | null
    _max: PartnerTreatyMaxAggregateOutputType | null
  }

  type GetPartnerTreatyGroupByPayload<T extends PartnerTreatyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartnerTreatyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartnerTreatyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartnerTreatyGroupByOutputType[P]>
            : GetScalarType<T[P], PartnerTreatyGroupByOutputType[P]>
        }
      >
    >


  export type PartnerTreatySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    type?: boolean
    limits?: boolean
    activeFrom?: boolean
    activeTo?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerTreaty"]>

  export type PartnerTreatySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    type?: boolean
    limits?: boolean
    activeFrom?: boolean
    activeTo?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerTreaty"]>

  export type PartnerTreatySelectScalar = {
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    type?: boolean
    limits?: boolean
    activeFrom?: boolean
    activeTo?: boolean
    createdAt?: boolean
  }

  export type PartnerTreatyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }
  export type PartnerTreatyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }

  export type $PartnerTreatyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PartnerTreaty"
    objects: {
      partner: Prisma.$PartnerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      partnerId: string
      branch: string
      type: string
      limits: Prisma.JsonValue
      activeFrom: Date
      activeTo: Date | null
      createdAt: Date
    }, ExtArgs["result"]["partnerTreaty"]>
    composites: {}
  }

  type PartnerTreatyGetPayload<S extends boolean | null | undefined | PartnerTreatyDefaultArgs> = $Result.GetResult<Prisma.$PartnerTreatyPayload, S>

  type PartnerTreatyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartnerTreatyFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartnerTreatyCountAggregateInputType | true
    }

  export interface PartnerTreatyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PartnerTreaty'], meta: { name: 'PartnerTreaty' } }
    /**
     * Find zero or one PartnerTreaty that matches the filter.
     * @param {PartnerTreatyFindUniqueArgs} args - Arguments to find a PartnerTreaty
     * @example
     * // Get one PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartnerTreatyFindUniqueArgs>(args: SelectSubset<T, PartnerTreatyFindUniqueArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PartnerTreaty that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartnerTreatyFindUniqueOrThrowArgs} args - Arguments to find a PartnerTreaty
     * @example
     * // Get one PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartnerTreatyFindUniqueOrThrowArgs>(args: SelectSubset<T, PartnerTreatyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PartnerTreaty that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyFindFirstArgs} args - Arguments to find a PartnerTreaty
     * @example
     * // Get one PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartnerTreatyFindFirstArgs>(args?: SelectSubset<T, PartnerTreatyFindFirstArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PartnerTreaty that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyFindFirstOrThrowArgs} args - Arguments to find a PartnerTreaty
     * @example
     * // Get one PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartnerTreatyFindFirstOrThrowArgs>(args?: SelectSubset<T, PartnerTreatyFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PartnerTreaties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PartnerTreaties
     * const partnerTreaties = await prisma.partnerTreaty.findMany()
     * 
     * // Get first 10 PartnerTreaties
     * const partnerTreaties = await prisma.partnerTreaty.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partnerTreatyWithIdOnly = await prisma.partnerTreaty.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartnerTreatyFindManyArgs>(args?: SelectSubset<T, PartnerTreatyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PartnerTreaty.
     * @param {PartnerTreatyCreateArgs} args - Arguments to create a PartnerTreaty.
     * @example
     * // Create one PartnerTreaty
     * const PartnerTreaty = await prisma.partnerTreaty.create({
     *   data: {
     *     // ... data to create a PartnerTreaty
     *   }
     * })
     * 
     */
    create<T extends PartnerTreatyCreateArgs>(args: SelectSubset<T, PartnerTreatyCreateArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PartnerTreaties.
     * @param {PartnerTreatyCreateManyArgs} args - Arguments to create many PartnerTreaties.
     * @example
     * // Create many PartnerTreaties
     * const partnerTreaty = await prisma.partnerTreaty.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartnerTreatyCreateManyArgs>(args?: SelectSubset<T, PartnerTreatyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PartnerTreaties and returns the data saved in the database.
     * @param {PartnerTreatyCreateManyAndReturnArgs} args - Arguments to create many PartnerTreaties.
     * @example
     * // Create many PartnerTreaties
     * const partnerTreaty = await prisma.partnerTreaty.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PartnerTreaties and only return the `id`
     * const partnerTreatyWithIdOnly = await prisma.partnerTreaty.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartnerTreatyCreateManyAndReturnArgs>(args?: SelectSubset<T, PartnerTreatyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PartnerTreaty.
     * @param {PartnerTreatyDeleteArgs} args - Arguments to delete one PartnerTreaty.
     * @example
     * // Delete one PartnerTreaty
     * const PartnerTreaty = await prisma.partnerTreaty.delete({
     *   where: {
     *     // ... filter to delete one PartnerTreaty
     *   }
     * })
     * 
     */
    delete<T extends PartnerTreatyDeleteArgs>(args: SelectSubset<T, PartnerTreatyDeleteArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PartnerTreaty.
     * @param {PartnerTreatyUpdateArgs} args - Arguments to update one PartnerTreaty.
     * @example
     * // Update one PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartnerTreatyUpdateArgs>(args: SelectSubset<T, PartnerTreatyUpdateArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PartnerTreaties.
     * @param {PartnerTreatyDeleteManyArgs} args - Arguments to filter PartnerTreaties to delete.
     * @example
     * // Delete a few PartnerTreaties
     * const { count } = await prisma.partnerTreaty.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartnerTreatyDeleteManyArgs>(args?: SelectSubset<T, PartnerTreatyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PartnerTreaties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PartnerTreaties
     * const partnerTreaty = await prisma.partnerTreaty.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartnerTreatyUpdateManyArgs>(args: SelectSubset<T, PartnerTreatyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PartnerTreaty.
     * @param {PartnerTreatyUpsertArgs} args - Arguments to update or create a PartnerTreaty.
     * @example
     * // Update or create a PartnerTreaty
     * const partnerTreaty = await prisma.partnerTreaty.upsert({
     *   create: {
     *     // ... data to create a PartnerTreaty
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PartnerTreaty we want to update
     *   }
     * })
     */
    upsert<T extends PartnerTreatyUpsertArgs>(args: SelectSubset<T, PartnerTreatyUpsertArgs<ExtArgs>>): Prisma__PartnerTreatyClient<$Result.GetResult<Prisma.$PartnerTreatyPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PartnerTreaties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyCountArgs} args - Arguments to filter PartnerTreaties to count.
     * @example
     * // Count the number of PartnerTreaties
     * const count = await prisma.partnerTreaty.count({
     *   where: {
     *     // ... the filter for the PartnerTreaties we want to count
     *   }
     * })
    **/
    count<T extends PartnerTreatyCountArgs>(
      args?: Subset<T, PartnerTreatyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartnerTreatyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PartnerTreaty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartnerTreatyAggregateArgs>(args: Subset<T, PartnerTreatyAggregateArgs>): Prisma.PrismaPromise<GetPartnerTreatyAggregateType<T>>

    /**
     * Group by PartnerTreaty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerTreatyGroupByArgs} args - Group by arguments.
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
      T extends PartnerTreatyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartnerTreatyGroupByArgs['orderBy'] }
        : { orderBy?: PartnerTreatyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartnerTreatyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartnerTreatyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PartnerTreaty model
   */
  readonly fields: PartnerTreatyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PartnerTreaty.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartnerTreatyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    partner<T extends PartnerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PartnerDefaultArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the PartnerTreaty model
   */ 
  interface PartnerTreatyFieldRefs {
    readonly id: FieldRef<"PartnerTreaty", 'String'>
    readonly partnerId: FieldRef<"PartnerTreaty", 'String'>
    readonly branch: FieldRef<"PartnerTreaty", 'String'>
    readonly type: FieldRef<"PartnerTreaty", 'String'>
    readonly limits: FieldRef<"PartnerTreaty", 'Json'>
    readonly activeFrom: FieldRef<"PartnerTreaty", 'DateTime'>
    readonly activeTo: FieldRef<"PartnerTreaty", 'DateTime'>
    readonly createdAt: FieldRef<"PartnerTreaty", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PartnerTreaty findUnique
   */
  export type PartnerTreatyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter, which PartnerTreaty to fetch.
     */
    where: PartnerTreatyWhereUniqueInput
  }

  /**
   * PartnerTreaty findUniqueOrThrow
   */
  export type PartnerTreatyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter, which PartnerTreaty to fetch.
     */
    where: PartnerTreatyWhereUniqueInput
  }

  /**
   * PartnerTreaty findFirst
   */
  export type PartnerTreatyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter, which PartnerTreaty to fetch.
     */
    where?: PartnerTreatyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerTreaties to fetch.
     */
    orderBy?: PartnerTreatyOrderByWithRelationInput | PartnerTreatyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerTreaties.
     */
    cursor?: PartnerTreatyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerTreaties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerTreaties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerTreaties.
     */
    distinct?: PartnerTreatyScalarFieldEnum | PartnerTreatyScalarFieldEnum[]
  }

  /**
   * PartnerTreaty findFirstOrThrow
   */
  export type PartnerTreatyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter, which PartnerTreaty to fetch.
     */
    where?: PartnerTreatyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerTreaties to fetch.
     */
    orderBy?: PartnerTreatyOrderByWithRelationInput | PartnerTreatyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerTreaties.
     */
    cursor?: PartnerTreatyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerTreaties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerTreaties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerTreaties.
     */
    distinct?: PartnerTreatyScalarFieldEnum | PartnerTreatyScalarFieldEnum[]
  }

  /**
   * PartnerTreaty findMany
   */
  export type PartnerTreatyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter, which PartnerTreaties to fetch.
     */
    where?: PartnerTreatyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerTreaties to fetch.
     */
    orderBy?: PartnerTreatyOrderByWithRelationInput | PartnerTreatyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PartnerTreaties.
     */
    cursor?: PartnerTreatyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerTreaties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerTreaties.
     */
    skip?: number
    distinct?: PartnerTreatyScalarFieldEnum | PartnerTreatyScalarFieldEnum[]
  }

  /**
   * PartnerTreaty create
   */
  export type PartnerTreatyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * The data needed to create a PartnerTreaty.
     */
    data: XOR<PartnerTreatyCreateInput, PartnerTreatyUncheckedCreateInput>
  }

  /**
   * PartnerTreaty createMany
   */
  export type PartnerTreatyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PartnerTreaties.
     */
    data: PartnerTreatyCreateManyInput | PartnerTreatyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PartnerTreaty createManyAndReturn
   */
  export type PartnerTreatyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PartnerTreaties.
     */
    data: PartnerTreatyCreateManyInput | PartnerTreatyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PartnerTreaty update
   */
  export type PartnerTreatyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * The data needed to update a PartnerTreaty.
     */
    data: XOR<PartnerTreatyUpdateInput, PartnerTreatyUncheckedUpdateInput>
    /**
     * Choose, which PartnerTreaty to update.
     */
    where: PartnerTreatyWhereUniqueInput
  }

  /**
   * PartnerTreaty updateMany
   */
  export type PartnerTreatyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PartnerTreaties.
     */
    data: XOR<PartnerTreatyUpdateManyMutationInput, PartnerTreatyUncheckedUpdateManyInput>
    /**
     * Filter which PartnerTreaties to update
     */
    where?: PartnerTreatyWhereInput
  }

  /**
   * PartnerTreaty upsert
   */
  export type PartnerTreatyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * The filter to search for the PartnerTreaty to update in case it exists.
     */
    where: PartnerTreatyWhereUniqueInput
    /**
     * In case the PartnerTreaty found by the `where` argument doesn't exist, create a new PartnerTreaty with this data.
     */
    create: XOR<PartnerTreatyCreateInput, PartnerTreatyUncheckedCreateInput>
    /**
     * In case the PartnerTreaty was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartnerTreatyUpdateInput, PartnerTreatyUncheckedUpdateInput>
  }

  /**
   * PartnerTreaty delete
   */
  export type PartnerTreatyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
    /**
     * Filter which PartnerTreaty to delete.
     */
    where: PartnerTreatyWhereUniqueInput
  }

  /**
   * PartnerTreaty deleteMany
   */
  export type PartnerTreatyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerTreaties to delete
     */
    where?: PartnerTreatyWhereInput
  }

  /**
   * PartnerTreaty without action
   */
  export type PartnerTreatyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerTreaty
     */
    select?: PartnerTreatySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerTreatyInclude<ExtArgs> | null
  }


  /**
   * Model LeaderRegistryEntry
   */

  export type AggregateLeaderRegistryEntry = {
    _count: LeaderRegistryEntryCountAggregateOutputType | null
    _min: LeaderRegistryEntryMinAggregateOutputType | null
    _max: LeaderRegistryEntryMaxAggregateOutputType | null
  }

  export type LeaderRegistryEntryMinAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    category: string | null
    active: boolean | null
    designatedAt: Date | null
    designatedBy: string | null
  }

  export type LeaderRegistryEntryMaxAggregateOutputType = {
    id: string | null
    partnerId: string | null
    branch: string | null
    category: string | null
    active: boolean | null
    designatedAt: Date | null
    designatedBy: string | null
  }

  export type LeaderRegistryEntryCountAggregateOutputType = {
    id: number
    partnerId: number
    branch: number
    category: number
    active: number
    designatedAt: number
    designatedBy: number
    _all: number
  }


  export type LeaderRegistryEntryMinAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    active?: true
    designatedAt?: true
    designatedBy?: true
  }

  export type LeaderRegistryEntryMaxAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    active?: true
    designatedAt?: true
    designatedBy?: true
  }

  export type LeaderRegistryEntryCountAggregateInputType = {
    id?: true
    partnerId?: true
    branch?: true
    category?: true
    active?: true
    designatedAt?: true
    designatedBy?: true
    _all?: true
  }

  export type LeaderRegistryEntryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderRegistryEntry to aggregate.
     */
    where?: LeaderRegistryEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderRegistryEntries to fetch.
     */
    orderBy?: LeaderRegistryEntryOrderByWithRelationInput | LeaderRegistryEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeaderRegistryEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderRegistryEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderRegistryEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LeaderRegistryEntries
    **/
    _count?: true | LeaderRegistryEntryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeaderRegistryEntryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeaderRegistryEntryMaxAggregateInputType
  }

  export type GetLeaderRegistryEntryAggregateType<T extends LeaderRegistryEntryAggregateArgs> = {
        [P in keyof T & keyof AggregateLeaderRegistryEntry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeaderRegistryEntry[P]>
      : GetScalarType<T[P], AggregateLeaderRegistryEntry[P]>
  }




  export type LeaderRegistryEntryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeaderRegistryEntryWhereInput
    orderBy?: LeaderRegistryEntryOrderByWithAggregationInput | LeaderRegistryEntryOrderByWithAggregationInput[]
    by: LeaderRegistryEntryScalarFieldEnum[] | LeaderRegistryEntryScalarFieldEnum
    having?: LeaderRegistryEntryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeaderRegistryEntryCountAggregateInputType | true
    _min?: LeaderRegistryEntryMinAggregateInputType
    _max?: LeaderRegistryEntryMaxAggregateInputType
  }

  export type LeaderRegistryEntryGroupByOutputType = {
    id: string
    partnerId: string
    branch: string
    category: string
    active: boolean
    designatedAt: Date
    designatedBy: string
    _count: LeaderRegistryEntryCountAggregateOutputType | null
    _min: LeaderRegistryEntryMinAggregateOutputType | null
    _max: LeaderRegistryEntryMaxAggregateOutputType | null
  }

  type GetLeaderRegistryEntryGroupByPayload<T extends LeaderRegistryEntryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeaderRegistryEntryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeaderRegistryEntryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeaderRegistryEntryGroupByOutputType[P]>
            : GetScalarType<T[P], LeaderRegistryEntryGroupByOutputType[P]>
        }
      >
    >


  export type LeaderRegistryEntrySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    active?: boolean
    designatedAt?: boolean
    designatedBy?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["leaderRegistryEntry"]>

  export type LeaderRegistryEntrySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    active?: boolean
    designatedAt?: boolean
    designatedBy?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["leaderRegistryEntry"]>

  export type LeaderRegistryEntrySelectScalar = {
    id?: boolean
    partnerId?: boolean
    branch?: boolean
    category?: boolean
    active?: boolean
    designatedAt?: boolean
    designatedBy?: boolean
  }

  export type LeaderRegistryEntryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }
  export type LeaderRegistryEntryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }

  export type $LeaderRegistryEntryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LeaderRegistryEntry"
    objects: {
      partner: Prisma.$PartnerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      partnerId: string
      branch: string
      category: string
      active: boolean
      designatedAt: Date
      designatedBy: string
    }, ExtArgs["result"]["leaderRegistryEntry"]>
    composites: {}
  }

  type LeaderRegistryEntryGetPayload<S extends boolean | null | undefined | LeaderRegistryEntryDefaultArgs> = $Result.GetResult<Prisma.$LeaderRegistryEntryPayload, S>

  type LeaderRegistryEntryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LeaderRegistryEntryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LeaderRegistryEntryCountAggregateInputType | true
    }

  export interface LeaderRegistryEntryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LeaderRegistryEntry'], meta: { name: 'LeaderRegistryEntry' } }
    /**
     * Find zero or one LeaderRegistryEntry that matches the filter.
     * @param {LeaderRegistryEntryFindUniqueArgs} args - Arguments to find a LeaderRegistryEntry
     * @example
     * // Get one LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeaderRegistryEntryFindUniqueArgs>(args: SelectSubset<T, LeaderRegistryEntryFindUniqueArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LeaderRegistryEntry that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LeaderRegistryEntryFindUniqueOrThrowArgs} args - Arguments to find a LeaderRegistryEntry
     * @example
     * // Get one LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeaderRegistryEntryFindUniqueOrThrowArgs>(args: SelectSubset<T, LeaderRegistryEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LeaderRegistryEntry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryFindFirstArgs} args - Arguments to find a LeaderRegistryEntry
     * @example
     * // Get one LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeaderRegistryEntryFindFirstArgs>(args?: SelectSubset<T, LeaderRegistryEntryFindFirstArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LeaderRegistryEntry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryFindFirstOrThrowArgs} args - Arguments to find a LeaderRegistryEntry
     * @example
     * // Get one LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeaderRegistryEntryFindFirstOrThrowArgs>(args?: SelectSubset<T, LeaderRegistryEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LeaderRegistryEntries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LeaderRegistryEntries
     * const leaderRegistryEntries = await prisma.leaderRegistryEntry.findMany()
     * 
     * // Get first 10 LeaderRegistryEntries
     * const leaderRegistryEntries = await prisma.leaderRegistryEntry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const leaderRegistryEntryWithIdOnly = await prisma.leaderRegistryEntry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LeaderRegistryEntryFindManyArgs>(args?: SelectSubset<T, LeaderRegistryEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LeaderRegistryEntry.
     * @param {LeaderRegistryEntryCreateArgs} args - Arguments to create a LeaderRegistryEntry.
     * @example
     * // Create one LeaderRegistryEntry
     * const LeaderRegistryEntry = await prisma.leaderRegistryEntry.create({
     *   data: {
     *     // ... data to create a LeaderRegistryEntry
     *   }
     * })
     * 
     */
    create<T extends LeaderRegistryEntryCreateArgs>(args: SelectSubset<T, LeaderRegistryEntryCreateArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LeaderRegistryEntries.
     * @param {LeaderRegistryEntryCreateManyArgs} args - Arguments to create many LeaderRegistryEntries.
     * @example
     * // Create many LeaderRegistryEntries
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeaderRegistryEntryCreateManyArgs>(args?: SelectSubset<T, LeaderRegistryEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LeaderRegistryEntries and returns the data saved in the database.
     * @param {LeaderRegistryEntryCreateManyAndReturnArgs} args - Arguments to create many LeaderRegistryEntries.
     * @example
     * // Create many LeaderRegistryEntries
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LeaderRegistryEntries and only return the `id`
     * const leaderRegistryEntryWithIdOnly = await prisma.leaderRegistryEntry.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeaderRegistryEntryCreateManyAndReturnArgs>(args?: SelectSubset<T, LeaderRegistryEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LeaderRegistryEntry.
     * @param {LeaderRegistryEntryDeleteArgs} args - Arguments to delete one LeaderRegistryEntry.
     * @example
     * // Delete one LeaderRegistryEntry
     * const LeaderRegistryEntry = await prisma.leaderRegistryEntry.delete({
     *   where: {
     *     // ... filter to delete one LeaderRegistryEntry
     *   }
     * })
     * 
     */
    delete<T extends LeaderRegistryEntryDeleteArgs>(args: SelectSubset<T, LeaderRegistryEntryDeleteArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LeaderRegistryEntry.
     * @param {LeaderRegistryEntryUpdateArgs} args - Arguments to update one LeaderRegistryEntry.
     * @example
     * // Update one LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeaderRegistryEntryUpdateArgs>(args: SelectSubset<T, LeaderRegistryEntryUpdateArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LeaderRegistryEntries.
     * @param {LeaderRegistryEntryDeleteManyArgs} args - Arguments to filter LeaderRegistryEntries to delete.
     * @example
     * // Delete a few LeaderRegistryEntries
     * const { count } = await prisma.leaderRegistryEntry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeaderRegistryEntryDeleteManyArgs>(args?: SelectSubset<T, LeaderRegistryEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeaderRegistryEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LeaderRegistryEntries
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeaderRegistryEntryUpdateManyArgs>(args: SelectSubset<T, LeaderRegistryEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LeaderRegistryEntry.
     * @param {LeaderRegistryEntryUpsertArgs} args - Arguments to update or create a LeaderRegistryEntry.
     * @example
     * // Update or create a LeaderRegistryEntry
     * const leaderRegistryEntry = await prisma.leaderRegistryEntry.upsert({
     *   create: {
     *     // ... data to create a LeaderRegistryEntry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LeaderRegistryEntry we want to update
     *   }
     * })
     */
    upsert<T extends LeaderRegistryEntryUpsertArgs>(args: SelectSubset<T, LeaderRegistryEntryUpsertArgs<ExtArgs>>): Prisma__LeaderRegistryEntryClient<$Result.GetResult<Prisma.$LeaderRegistryEntryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LeaderRegistryEntries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryCountArgs} args - Arguments to filter LeaderRegistryEntries to count.
     * @example
     * // Count the number of LeaderRegistryEntries
     * const count = await prisma.leaderRegistryEntry.count({
     *   where: {
     *     // ... the filter for the LeaderRegistryEntries we want to count
     *   }
     * })
    **/
    count<T extends LeaderRegistryEntryCountArgs>(
      args?: Subset<T, LeaderRegistryEntryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeaderRegistryEntryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LeaderRegistryEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LeaderRegistryEntryAggregateArgs>(args: Subset<T, LeaderRegistryEntryAggregateArgs>): Prisma.PrismaPromise<GetLeaderRegistryEntryAggregateType<T>>

    /**
     * Group by LeaderRegistryEntry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeaderRegistryEntryGroupByArgs} args - Group by arguments.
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
      T extends LeaderRegistryEntryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeaderRegistryEntryGroupByArgs['orderBy'] }
        : { orderBy?: LeaderRegistryEntryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LeaderRegistryEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaderRegistryEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LeaderRegistryEntry model
   */
  readonly fields: LeaderRegistryEntryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LeaderRegistryEntry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeaderRegistryEntryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    partner<T extends PartnerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PartnerDefaultArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the LeaderRegistryEntry model
   */ 
  interface LeaderRegistryEntryFieldRefs {
    readonly id: FieldRef<"LeaderRegistryEntry", 'String'>
    readonly partnerId: FieldRef<"LeaderRegistryEntry", 'String'>
    readonly branch: FieldRef<"LeaderRegistryEntry", 'String'>
    readonly category: FieldRef<"LeaderRegistryEntry", 'String'>
    readonly active: FieldRef<"LeaderRegistryEntry", 'Boolean'>
    readonly designatedAt: FieldRef<"LeaderRegistryEntry", 'DateTime'>
    readonly designatedBy: FieldRef<"LeaderRegistryEntry", 'String'>
  }
    

  // Custom InputTypes
  /**
   * LeaderRegistryEntry findUnique
   */
  export type LeaderRegistryEntryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter, which LeaderRegistryEntry to fetch.
     */
    where: LeaderRegistryEntryWhereUniqueInput
  }

  /**
   * LeaderRegistryEntry findUniqueOrThrow
   */
  export type LeaderRegistryEntryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter, which LeaderRegistryEntry to fetch.
     */
    where: LeaderRegistryEntryWhereUniqueInput
  }

  /**
   * LeaderRegistryEntry findFirst
   */
  export type LeaderRegistryEntryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter, which LeaderRegistryEntry to fetch.
     */
    where?: LeaderRegistryEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderRegistryEntries to fetch.
     */
    orderBy?: LeaderRegistryEntryOrderByWithRelationInput | LeaderRegistryEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderRegistryEntries.
     */
    cursor?: LeaderRegistryEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderRegistryEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderRegistryEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderRegistryEntries.
     */
    distinct?: LeaderRegistryEntryScalarFieldEnum | LeaderRegistryEntryScalarFieldEnum[]
  }

  /**
   * LeaderRegistryEntry findFirstOrThrow
   */
  export type LeaderRegistryEntryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter, which LeaderRegistryEntry to fetch.
     */
    where?: LeaderRegistryEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderRegistryEntries to fetch.
     */
    orderBy?: LeaderRegistryEntryOrderByWithRelationInput | LeaderRegistryEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeaderRegistryEntries.
     */
    cursor?: LeaderRegistryEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderRegistryEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderRegistryEntries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeaderRegistryEntries.
     */
    distinct?: LeaderRegistryEntryScalarFieldEnum | LeaderRegistryEntryScalarFieldEnum[]
  }

  /**
   * LeaderRegistryEntry findMany
   */
  export type LeaderRegistryEntryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter, which LeaderRegistryEntries to fetch.
     */
    where?: LeaderRegistryEntryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeaderRegistryEntries to fetch.
     */
    orderBy?: LeaderRegistryEntryOrderByWithRelationInput | LeaderRegistryEntryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LeaderRegistryEntries.
     */
    cursor?: LeaderRegistryEntryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeaderRegistryEntries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeaderRegistryEntries.
     */
    skip?: number
    distinct?: LeaderRegistryEntryScalarFieldEnum | LeaderRegistryEntryScalarFieldEnum[]
  }

  /**
   * LeaderRegistryEntry create
   */
  export type LeaderRegistryEntryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * The data needed to create a LeaderRegistryEntry.
     */
    data: XOR<LeaderRegistryEntryCreateInput, LeaderRegistryEntryUncheckedCreateInput>
  }

  /**
   * LeaderRegistryEntry createMany
   */
  export type LeaderRegistryEntryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LeaderRegistryEntries.
     */
    data: LeaderRegistryEntryCreateManyInput | LeaderRegistryEntryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeaderRegistryEntry createManyAndReturn
   */
  export type LeaderRegistryEntryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LeaderRegistryEntries.
     */
    data: LeaderRegistryEntryCreateManyInput | LeaderRegistryEntryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LeaderRegistryEntry update
   */
  export type LeaderRegistryEntryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * The data needed to update a LeaderRegistryEntry.
     */
    data: XOR<LeaderRegistryEntryUpdateInput, LeaderRegistryEntryUncheckedUpdateInput>
    /**
     * Choose, which LeaderRegistryEntry to update.
     */
    where: LeaderRegistryEntryWhereUniqueInput
  }

  /**
   * LeaderRegistryEntry updateMany
   */
  export type LeaderRegistryEntryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LeaderRegistryEntries.
     */
    data: XOR<LeaderRegistryEntryUpdateManyMutationInput, LeaderRegistryEntryUncheckedUpdateManyInput>
    /**
     * Filter which LeaderRegistryEntries to update
     */
    where?: LeaderRegistryEntryWhereInput
  }

  /**
   * LeaderRegistryEntry upsert
   */
  export type LeaderRegistryEntryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * The filter to search for the LeaderRegistryEntry to update in case it exists.
     */
    where: LeaderRegistryEntryWhereUniqueInput
    /**
     * In case the LeaderRegistryEntry found by the `where` argument doesn't exist, create a new LeaderRegistryEntry with this data.
     */
    create: XOR<LeaderRegistryEntryCreateInput, LeaderRegistryEntryUncheckedCreateInput>
    /**
     * In case the LeaderRegistryEntry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeaderRegistryEntryUpdateInput, LeaderRegistryEntryUncheckedUpdateInput>
  }

  /**
   * LeaderRegistryEntry delete
   */
  export type LeaderRegistryEntryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
    /**
     * Filter which LeaderRegistryEntry to delete.
     */
    where: LeaderRegistryEntryWhereUniqueInput
  }

  /**
   * LeaderRegistryEntry deleteMany
   */
  export type LeaderRegistryEntryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeaderRegistryEntries to delete
     */
    where?: LeaderRegistryEntryWhereInput
  }

  /**
   * LeaderRegistryEntry without action
   */
  export type LeaderRegistryEntryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeaderRegistryEntry
     */
    select?: LeaderRegistryEntrySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LeaderRegistryEntryInclude<ExtArgs> | null
  }


  /**
   * Model PartnerConflict
   */

  export type AggregatePartnerConflict = {
    _count: PartnerConflictCountAggregateOutputType | null
    _min: PartnerConflictMinAggregateOutputType | null
    _max: PartnerConflictMaxAggregateOutputType | null
  }

  export type PartnerConflictMinAggregateOutputType = {
    id: string | null
    partnerId: string | null
    linkedEntity: string | null
    type: string | null
    description: string | null
    createdAt: Date | null
  }

  export type PartnerConflictMaxAggregateOutputType = {
    id: string | null
    partnerId: string | null
    linkedEntity: string | null
    type: string | null
    description: string | null
    createdAt: Date | null
  }

  export type PartnerConflictCountAggregateOutputType = {
    id: number
    partnerId: number
    linkedEntity: number
    type: number
    description: number
    createdAt: number
    _all: number
  }


  export type PartnerConflictMinAggregateInputType = {
    id?: true
    partnerId?: true
    linkedEntity?: true
    type?: true
    description?: true
    createdAt?: true
  }

  export type PartnerConflictMaxAggregateInputType = {
    id?: true
    partnerId?: true
    linkedEntity?: true
    type?: true
    description?: true
    createdAt?: true
  }

  export type PartnerConflictCountAggregateInputType = {
    id?: true
    partnerId?: true
    linkedEntity?: true
    type?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type PartnerConflictAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerConflict to aggregate.
     */
    where?: PartnerConflictWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerConflicts to fetch.
     */
    orderBy?: PartnerConflictOrderByWithRelationInput | PartnerConflictOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartnerConflictWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerConflicts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerConflicts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PartnerConflicts
    **/
    _count?: true | PartnerConflictCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartnerConflictMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartnerConflictMaxAggregateInputType
  }

  export type GetPartnerConflictAggregateType<T extends PartnerConflictAggregateArgs> = {
        [P in keyof T & keyof AggregatePartnerConflict]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePartnerConflict[P]>
      : GetScalarType<T[P], AggregatePartnerConflict[P]>
  }




  export type PartnerConflictGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerConflictWhereInput
    orderBy?: PartnerConflictOrderByWithAggregationInput | PartnerConflictOrderByWithAggregationInput[]
    by: PartnerConflictScalarFieldEnum[] | PartnerConflictScalarFieldEnum
    having?: PartnerConflictScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartnerConflictCountAggregateInputType | true
    _min?: PartnerConflictMinAggregateInputType
    _max?: PartnerConflictMaxAggregateInputType
  }

  export type PartnerConflictGroupByOutputType = {
    id: string
    partnerId: string
    linkedEntity: string
    type: string
    description: string | null
    createdAt: Date
    _count: PartnerConflictCountAggregateOutputType | null
    _min: PartnerConflictMinAggregateOutputType | null
    _max: PartnerConflictMaxAggregateOutputType | null
  }

  type GetPartnerConflictGroupByPayload<T extends PartnerConflictGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartnerConflictGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartnerConflictGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartnerConflictGroupByOutputType[P]>
            : GetScalarType<T[P], PartnerConflictGroupByOutputType[P]>
        }
      >
    >


  export type PartnerConflictSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    linkedEntity?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerConflict"]>

  export type PartnerConflictSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    partnerId?: boolean
    linkedEntity?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["partnerConflict"]>

  export type PartnerConflictSelectScalar = {
    id?: boolean
    partnerId?: boolean
    linkedEntity?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
  }

  export type PartnerConflictInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }
  export type PartnerConflictIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    partner?: boolean | PartnerDefaultArgs<ExtArgs>
  }

  export type $PartnerConflictPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PartnerConflict"
    objects: {
      partner: Prisma.$PartnerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      partnerId: string
      linkedEntity: string
      type: string
      description: string | null
      createdAt: Date
    }, ExtArgs["result"]["partnerConflict"]>
    composites: {}
  }

  type PartnerConflictGetPayload<S extends boolean | null | undefined | PartnerConflictDefaultArgs> = $Result.GetResult<Prisma.$PartnerConflictPayload, S>

  type PartnerConflictCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartnerConflictFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartnerConflictCountAggregateInputType | true
    }

  export interface PartnerConflictDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PartnerConflict'], meta: { name: 'PartnerConflict' } }
    /**
     * Find zero or one PartnerConflict that matches the filter.
     * @param {PartnerConflictFindUniqueArgs} args - Arguments to find a PartnerConflict
     * @example
     * // Get one PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartnerConflictFindUniqueArgs>(args: SelectSubset<T, PartnerConflictFindUniqueArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PartnerConflict that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartnerConflictFindUniqueOrThrowArgs} args - Arguments to find a PartnerConflict
     * @example
     * // Get one PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartnerConflictFindUniqueOrThrowArgs>(args: SelectSubset<T, PartnerConflictFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PartnerConflict that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictFindFirstArgs} args - Arguments to find a PartnerConflict
     * @example
     * // Get one PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartnerConflictFindFirstArgs>(args?: SelectSubset<T, PartnerConflictFindFirstArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PartnerConflict that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictFindFirstOrThrowArgs} args - Arguments to find a PartnerConflict
     * @example
     * // Get one PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartnerConflictFindFirstOrThrowArgs>(args?: SelectSubset<T, PartnerConflictFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PartnerConflicts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PartnerConflicts
     * const partnerConflicts = await prisma.partnerConflict.findMany()
     * 
     * // Get first 10 PartnerConflicts
     * const partnerConflicts = await prisma.partnerConflict.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partnerConflictWithIdOnly = await prisma.partnerConflict.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartnerConflictFindManyArgs>(args?: SelectSubset<T, PartnerConflictFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PartnerConflict.
     * @param {PartnerConflictCreateArgs} args - Arguments to create a PartnerConflict.
     * @example
     * // Create one PartnerConflict
     * const PartnerConflict = await prisma.partnerConflict.create({
     *   data: {
     *     // ... data to create a PartnerConflict
     *   }
     * })
     * 
     */
    create<T extends PartnerConflictCreateArgs>(args: SelectSubset<T, PartnerConflictCreateArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PartnerConflicts.
     * @param {PartnerConflictCreateManyArgs} args - Arguments to create many PartnerConflicts.
     * @example
     * // Create many PartnerConflicts
     * const partnerConflict = await prisma.partnerConflict.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartnerConflictCreateManyArgs>(args?: SelectSubset<T, PartnerConflictCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PartnerConflicts and returns the data saved in the database.
     * @param {PartnerConflictCreateManyAndReturnArgs} args - Arguments to create many PartnerConflicts.
     * @example
     * // Create many PartnerConflicts
     * const partnerConflict = await prisma.partnerConflict.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PartnerConflicts and only return the `id`
     * const partnerConflictWithIdOnly = await prisma.partnerConflict.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartnerConflictCreateManyAndReturnArgs>(args?: SelectSubset<T, PartnerConflictCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PartnerConflict.
     * @param {PartnerConflictDeleteArgs} args - Arguments to delete one PartnerConflict.
     * @example
     * // Delete one PartnerConflict
     * const PartnerConflict = await prisma.partnerConflict.delete({
     *   where: {
     *     // ... filter to delete one PartnerConflict
     *   }
     * })
     * 
     */
    delete<T extends PartnerConflictDeleteArgs>(args: SelectSubset<T, PartnerConflictDeleteArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PartnerConflict.
     * @param {PartnerConflictUpdateArgs} args - Arguments to update one PartnerConflict.
     * @example
     * // Update one PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartnerConflictUpdateArgs>(args: SelectSubset<T, PartnerConflictUpdateArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PartnerConflicts.
     * @param {PartnerConflictDeleteManyArgs} args - Arguments to filter PartnerConflicts to delete.
     * @example
     * // Delete a few PartnerConflicts
     * const { count } = await prisma.partnerConflict.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartnerConflictDeleteManyArgs>(args?: SelectSubset<T, PartnerConflictDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PartnerConflicts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PartnerConflicts
     * const partnerConflict = await prisma.partnerConflict.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartnerConflictUpdateManyArgs>(args: SelectSubset<T, PartnerConflictUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PartnerConflict.
     * @param {PartnerConflictUpsertArgs} args - Arguments to update or create a PartnerConflict.
     * @example
     * // Update or create a PartnerConflict
     * const partnerConflict = await prisma.partnerConflict.upsert({
     *   create: {
     *     // ... data to create a PartnerConflict
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PartnerConflict we want to update
     *   }
     * })
     */
    upsert<T extends PartnerConflictUpsertArgs>(args: SelectSubset<T, PartnerConflictUpsertArgs<ExtArgs>>): Prisma__PartnerConflictClient<$Result.GetResult<Prisma.$PartnerConflictPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PartnerConflicts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictCountArgs} args - Arguments to filter PartnerConflicts to count.
     * @example
     * // Count the number of PartnerConflicts
     * const count = await prisma.partnerConflict.count({
     *   where: {
     *     // ... the filter for the PartnerConflicts we want to count
     *   }
     * })
    **/
    count<T extends PartnerConflictCountArgs>(
      args?: Subset<T, PartnerConflictCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartnerConflictCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PartnerConflict.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartnerConflictAggregateArgs>(args: Subset<T, PartnerConflictAggregateArgs>): Prisma.PrismaPromise<GetPartnerConflictAggregateType<T>>

    /**
     * Group by PartnerConflict.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerConflictGroupByArgs} args - Group by arguments.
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
      T extends PartnerConflictGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartnerConflictGroupByArgs['orderBy'] }
        : { orderBy?: PartnerConflictGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartnerConflictGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartnerConflictGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PartnerConflict model
   */
  readonly fields: PartnerConflictFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PartnerConflict.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartnerConflictClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    partner<T extends PartnerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PartnerDefaultArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the PartnerConflict model
   */ 
  interface PartnerConflictFieldRefs {
    readonly id: FieldRef<"PartnerConflict", 'String'>
    readonly partnerId: FieldRef<"PartnerConflict", 'String'>
    readonly linkedEntity: FieldRef<"PartnerConflict", 'String'>
    readonly type: FieldRef<"PartnerConflict", 'String'>
    readonly description: FieldRef<"PartnerConflict", 'String'>
    readonly createdAt: FieldRef<"PartnerConflict", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PartnerConflict findUnique
   */
  export type PartnerConflictFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter, which PartnerConflict to fetch.
     */
    where: PartnerConflictWhereUniqueInput
  }

  /**
   * PartnerConflict findUniqueOrThrow
   */
  export type PartnerConflictFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter, which PartnerConflict to fetch.
     */
    where: PartnerConflictWhereUniqueInput
  }

  /**
   * PartnerConflict findFirst
   */
  export type PartnerConflictFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter, which PartnerConflict to fetch.
     */
    where?: PartnerConflictWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerConflicts to fetch.
     */
    orderBy?: PartnerConflictOrderByWithRelationInput | PartnerConflictOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerConflicts.
     */
    cursor?: PartnerConflictWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerConflicts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerConflicts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerConflicts.
     */
    distinct?: PartnerConflictScalarFieldEnum | PartnerConflictScalarFieldEnum[]
  }

  /**
   * PartnerConflict findFirstOrThrow
   */
  export type PartnerConflictFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter, which PartnerConflict to fetch.
     */
    where?: PartnerConflictWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerConflicts to fetch.
     */
    orderBy?: PartnerConflictOrderByWithRelationInput | PartnerConflictOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PartnerConflicts.
     */
    cursor?: PartnerConflictWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerConflicts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerConflicts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PartnerConflicts.
     */
    distinct?: PartnerConflictScalarFieldEnum | PartnerConflictScalarFieldEnum[]
  }

  /**
   * PartnerConflict findMany
   */
  export type PartnerConflictFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter, which PartnerConflicts to fetch.
     */
    where?: PartnerConflictWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PartnerConflicts to fetch.
     */
    orderBy?: PartnerConflictOrderByWithRelationInput | PartnerConflictOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PartnerConflicts.
     */
    cursor?: PartnerConflictWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PartnerConflicts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PartnerConflicts.
     */
    skip?: number
    distinct?: PartnerConflictScalarFieldEnum | PartnerConflictScalarFieldEnum[]
  }

  /**
   * PartnerConflict create
   */
  export type PartnerConflictCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * The data needed to create a PartnerConflict.
     */
    data: XOR<PartnerConflictCreateInput, PartnerConflictUncheckedCreateInput>
  }

  /**
   * PartnerConflict createMany
   */
  export type PartnerConflictCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PartnerConflicts.
     */
    data: PartnerConflictCreateManyInput | PartnerConflictCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PartnerConflict createManyAndReturn
   */
  export type PartnerConflictCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PartnerConflicts.
     */
    data: PartnerConflictCreateManyInput | PartnerConflictCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PartnerConflict update
   */
  export type PartnerConflictUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * The data needed to update a PartnerConflict.
     */
    data: XOR<PartnerConflictUpdateInput, PartnerConflictUncheckedUpdateInput>
    /**
     * Choose, which PartnerConflict to update.
     */
    where: PartnerConflictWhereUniqueInput
  }

  /**
   * PartnerConflict updateMany
   */
  export type PartnerConflictUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PartnerConflicts.
     */
    data: XOR<PartnerConflictUpdateManyMutationInput, PartnerConflictUncheckedUpdateManyInput>
    /**
     * Filter which PartnerConflicts to update
     */
    where?: PartnerConflictWhereInput
  }

  /**
   * PartnerConflict upsert
   */
  export type PartnerConflictUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * The filter to search for the PartnerConflict to update in case it exists.
     */
    where: PartnerConflictWhereUniqueInput
    /**
     * In case the PartnerConflict found by the `where` argument doesn't exist, create a new PartnerConflict with this data.
     */
    create: XOR<PartnerConflictCreateInput, PartnerConflictUncheckedCreateInput>
    /**
     * In case the PartnerConflict was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartnerConflictUpdateInput, PartnerConflictUncheckedUpdateInput>
  }

  /**
   * PartnerConflict delete
   */
  export type PartnerConflictDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
    /**
     * Filter which PartnerConflict to delete.
     */
    where: PartnerConflictWhereUniqueInput
  }

  /**
   * PartnerConflict deleteMany
   */
  export type PartnerConflictDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PartnerConflicts to delete
     */
    where?: PartnerConflictWhereInput
  }

  /**
   * PartnerConflict without action
   */
  export type PartnerConflictDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartnerConflict
     */
    select?: PartnerConflictSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartnerConflictInclude<ExtArgs> | null
  }


  /**
   * Model Parameter
   */

  export type AggregateParameter = {
    _count: ParameterCountAggregateOutputType | null
    _avg: ParameterAvgAggregateOutputType | null
    _sum: ParameterSumAggregateOutputType | null
    _min: ParameterMinAggregateOutputType | null
    _max: ParameterMaxAggregateOutputType | null
  }

  export type ParameterAvgAggregateOutputType = {
    version: number | null
  }

  export type ParameterSumAggregateOutputType = {
    version: number | null
  }

  export type ParameterMinAggregateOutputType = {
    id: string | null
    code: string | null
    branch: string | null
    version: number | null
    active: boolean | null
    createdBy: string | null
    createdAt: Date | null
  }

  export type ParameterMaxAggregateOutputType = {
    id: string | null
    code: string | null
    branch: string | null
    version: number | null
    active: boolean | null
    createdBy: string | null
    createdAt: Date | null
  }

  export type ParameterCountAggregateOutputType = {
    id: number
    code: number
    branch: number
    value: number
    version: number
    active: number
    createdBy: number
    createdAt: number
    _all: number
  }


  export type ParameterAvgAggregateInputType = {
    version?: true
  }

  export type ParameterSumAggregateInputType = {
    version?: true
  }

  export type ParameterMinAggregateInputType = {
    id?: true
    code?: true
    branch?: true
    version?: true
    active?: true
    createdBy?: true
    createdAt?: true
  }

  export type ParameterMaxAggregateInputType = {
    id?: true
    code?: true
    branch?: true
    version?: true
    active?: true
    createdBy?: true
    createdAt?: true
  }

  export type ParameterCountAggregateInputType = {
    id?: true
    code?: true
    branch?: true
    value?: true
    version?: true
    active?: true
    createdBy?: true
    createdAt?: true
    _all?: true
  }

  export type ParameterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Parameter to aggregate.
     */
    where?: ParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parameters to fetch.
     */
    orderBy?: ParameterOrderByWithRelationInput | ParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Parameters
    **/
    _count?: true | ParameterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ParameterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ParameterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ParameterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ParameterMaxAggregateInputType
  }

  export type GetParameterAggregateType<T extends ParameterAggregateArgs> = {
        [P in keyof T & keyof AggregateParameter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateParameter[P]>
      : GetScalarType<T[P], AggregateParameter[P]>
  }




  export type ParameterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ParameterWhereInput
    orderBy?: ParameterOrderByWithAggregationInput | ParameterOrderByWithAggregationInput[]
    by: ParameterScalarFieldEnum[] | ParameterScalarFieldEnum
    having?: ParameterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ParameterCountAggregateInputType | true
    _avg?: ParameterAvgAggregateInputType
    _sum?: ParameterSumAggregateInputType
    _min?: ParameterMinAggregateInputType
    _max?: ParameterMaxAggregateInputType
  }

  export type ParameterGroupByOutputType = {
    id: string
    code: string
    branch: string | null
    value: JsonValue
    version: number
    active: boolean
    createdBy: string
    createdAt: Date
    _count: ParameterCountAggregateOutputType | null
    _avg: ParameterAvgAggregateOutputType | null
    _sum: ParameterSumAggregateOutputType | null
    _min: ParameterMinAggregateOutputType | null
    _max: ParameterMaxAggregateOutputType | null
  }

  type GetParameterGroupByPayload<T extends ParameterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ParameterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ParameterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ParameterGroupByOutputType[P]>
            : GetScalarType<T[P], ParameterGroupByOutputType[P]>
        }
      >
    >


  export type ParameterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    branch?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdBy?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["parameter"]>

  export type ParameterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    branch?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdBy?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["parameter"]>

  export type ParameterSelectScalar = {
    id?: boolean
    code?: boolean
    branch?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdBy?: boolean
    createdAt?: boolean
  }


  export type $ParameterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Parameter"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      branch: string | null
      value: Prisma.JsonValue
      version: number
      active: boolean
      createdBy: string
      createdAt: Date
    }, ExtArgs["result"]["parameter"]>
    composites: {}
  }

  type ParameterGetPayload<S extends boolean | null | undefined | ParameterDefaultArgs> = $Result.GetResult<Prisma.$ParameterPayload, S>

  type ParameterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ParameterFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ParameterCountAggregateInputType | true
    }

  export interface ParameterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Parameter'], meta: { name: 'Parameter' } }
    /**
     * Find zero or one Parameter that matches the filter.
     * @param {ParameterFindUniqueArgs} args - Arguments to find a Parameter
     * @example
     * // Get one Parameter
     * const parameter = await prisma.parameter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ParameterFindUniqueArgs>(args: SelectSubset<T, ParameterFindUniqueArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Parameter that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ParameterFindUniqueOrThrowArgs} args - Arguments to find a Parameter
     * @example
     * // Get one Parameter
     * const parameter = await prisma.parameter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ParameterFindUniqueOrThrowArgs>(args: SelectSubset<T, ParameterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Parameter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterFindFirstArgs} args - Arguments to find a Parameter
     * @example
     * // Get one Parameter
     * const parameter = await prisma.parameter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ParameterFindFirstArgs>(args?: SelectSubset<T, ParameterFindFirstArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Parameter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterFindFirstOrThrowArgs} args - Arguments to find a Parameter
     * @example
     * // Get one Parameter
     * const parameter = await prisma.parameter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ParameterFindFirstOrThrowArgs>(args?: SelectSubset<T, ParameterFindFirstOrThrowArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Parameters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Parameters
     * const parameters = await prisma.parameter.findMany()
     * 
     * // Get first 10 Parameters
     * const parameters = await prisma.parameter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const parameterWithIdOnly = await prisma.parameter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ParameterFindManyArgs>(args?: SelectSubset<T, ParameterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Parameter.
     * @param {ParameterCreateArgs} args - Arguments to create a Parameter.
     * @example
     * // Create one Parameter
     * const Parameter = await prisma.parameter.create({
     *   data: {
     *     // ... data to create a Parameter
     *   }
     * })
     * 
     */
    create<T extends ParameterCreateArgs>(args: SelectSubset<T, ParameterCreateArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Parameters.
     * @param {ParameterCreateManyArgs} args - Arguments to create many Parameters.
     * @example
     * // Create many Parameters
     * const parameter = await prisma.parameter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ParameterCreateManyArgs>(args?: SelectSubset<T, ParameterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Parameters and returns the data saved in the database.
     * @param {ParameterCreateManyAndReturnArgs} args - Arguments to create many Parameters.
     * @example
     * // Create many Parameters
     * const parameter = await prisma.parameter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Parameters and only return the `id`
     * const parameterWithIdOnly = await prisma.parameter.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ParameterCreateManyAndReturnArgs>(args?: SelectSubset<T, ParameterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Parameter.
     * @param {ParameterDeleteArgs} args - Arguments to delete one Parameter.
     * @example
     * // Delete one Parameter
     * const Parameter = await prisma.parameter.delete({
     *   where: {
     *     // ... filter to delete one Parameter
     *   }
     * })
     * 
     */
    delete<T extends ParameterDeleteArgs>(args: SelectSubset<T, ParameterDeleteArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Parameter.
     * @param {ParameterUpdateArgs} args - Arguments to update one Parameter.
     * @example
     * // Update one Parameter
     * const parameter = await prisma.parameter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ParameterUpdateArgs>(args: SelectSubset<T, ParameterUpdateArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Parameters.
     * @param {ParameterDeleteManyArgs} args - Arguments to filter Parameters to delete.
     * @example
     * // Delete a few Parameters
     * const { count } = await prisma.parameter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ParameterDeleteManyArgs>(args?: SelectSubset<T, ParameterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Parameters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Parameters
     * const parameter = await prisma.parameter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ParameterUpdateManyArgs>(args: SelectSubset<T, ParameterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Parameter.
     * @param {ParameterUpsertArgs} args - Arguments to update or create a Parameter.
     * @example
     * // Update or create a Parameter
     * const parameter = await prisma.parameter.upsert({
     *   create: {
     *     // ... data to create a Parameter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Parameter we want to update
     *   }
     * })
     */
    upsert<T extends ParameterUpsertArgs>(args: SelectSubset<T, ParameterUpsertArgs<ExtArgs>>): Prisma__ParameterClient<$Result.GetResult<Prisma.$ParameterPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Parameters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterCountArgs} args - Arguments to filter Parameters to count.
     * @example
     * // Count the number of Parameters
     * const count = await prisma.parameter.count({
     *   where: {
     *     // ... the filter for the Parameters we want to count
     *   }
     * })
    **/
    count<T extends ParameterCountArgs>(
      args?: Subset<T, ParameterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ParameterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Parameter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ParameterAggregateArgs>(args: Subset<T, ParameterAggregateArgs>): Prisma.PrismaPromise<GetParameterAggregateType<T>>

    /**
     * Group by Parameter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParameterGroupByArgs} args - Group by arguments.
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
      T extends ParameterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ParameterGroupByArgs['orderBy'] }
        : { orderBy?: ParameterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ParameterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParameterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Parameter model
   */
  readonly fields: ParameterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Parameter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ParameterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the Parameter model
   */ 
  interface ParameterFieldRefs {
    readonly id: FieldRef<"Parameter", 'String'>
    readonly code: FieldRef<"Parameter", 'String'>
    readonly branch: FieldRef<"Parameter", 'String'>
    readonly value: FieldRef<"Parameter", 'Json'>
    readonly version: FieldRef<"Parameter", 'Int'>
    readonly active: FieldRef<"Parameter", 'Boolean'>
    readonly createdBy: FieldRef<"Parameter", 'String'>
    readonly createdAt: FieldRef<"Parameter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Parameter findUnique
   */
  export type ParameterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter, which Parameter to fetch.
     */
    where: ParameterWhereUniqueInput
  }

  /**
   * Parameter findUniqueOrThrow
   */
  export type ParameterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter, which Parameter to fetch.
     */
    where: ParameterWhereUniqueInput
  }

  /**
   * Parameter findFirst
   */
  export type ParameterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter, which Parameter to fetch.
     */
    where?: ParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parameters to fetch.
     */
    orderBy?: ParameterOrderByWithRelationInput | ParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Parameters.
     */
    cursor?: ParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Parameters.
     */
    distinct?: ParameterScalarFieldEnum | ParameterScalarFieldEnum[]
  }

  /**
   * Parameter findFirstOrThrow
   */
  export type ParameterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter, which Parameter to fetch.
     */
    where?: ParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parameters to fetch.
     */
    orderBy?: ParameterOrderByWithRelationInput | ParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Parameters.
     */
    cursor?: ParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Parameters.
     */
    distinct?: ParameterScalarFieldEnum | ParameterScalarFieldEnum[]
  }

  /**
   * Parameter findMany
   */
  export type ParameterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter, which Parameters to fetch.
     */
    where?: ParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parameters to fetch.
     */
    orderBy?: ParameterOrderByWithRelationInput | ParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Parameters.
     */
    cursor?: ParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parameters.
     */
    skip?: number
    distinct?: ParameterScalarFieldEnum | ParameterScalarFieldEnum[]
  }

  /**
   * Parameter create
   */
  export type ParameterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * The data needed to create a Parameter.
     */
    data: XOR<ParameterCreateInput, ParameterUncheckedCreateInput>
  }

  /**
   * Parameter createMany
   */
  export type ParameterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Parameters.
     */
    data: ParameterCreateManyInput | ParameterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Parameter createManyAndReturn
   */
  export type ParameterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Parameters.
     */
    data: ParameterCreateManyInput | ParameterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Parameter update
   */
  export type ParameterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * The data needed to update a Parameter.
     */
    data: XOR<ParameterUpdateInput, ParameterUncheckedUpdateInput>
    /**
     * Choose, which Parameter to update.
     */
    where: ParameterWhereUniqueInput
  }

  /**
   * Parameter updateMany
   */
  export type ParameterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Parameters.
     */
    data: XOR<ParameterUpdateManyMutationInput, ParameterUncheckedUpdateManyInput>
    /**
     * Filter which Parameters to update
     */
    where?: ParameterWhereInput
  }

  /**
   * Parameter upsert
   */
  export type ParameterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * The filter to search for the Parameter to update in case it exists.
     */
    where: ParameterWhereUniqueInput
    /**
     * In case the Parameter found by the `where` argument doesn't exist, create a new Parameter with this data.
     */
    create: XOR<ParameterCreateInput, ParameterUncheckedCreateInput>
    /**
     * In case the Parameter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ParameterUpdateInput, ParameterUncheckedUpdateInput>
  }

  /**
   * Parameter delete
   */
  export type ParameterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
    /**
     * Filter which Parameter to delete.
     */
    where: ParameterWhereUniqueInput
  }

  /**
   * Parameter deleteMany
   */
  export type ParameterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Parameters to delete
     */
    where?: ParameterWhereInput
  }

  /**
   * Parameter without action
   */
  export type ParameterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Parameter
     */
    select?: ParameterSelect<ExtArgs> | null
  }


  /**
   * Model DelayBudget
   */

  export type AggregateDelayBudget = {
    _count: DelayBudgetCountAggregateOutputType | null
    _avg: DelayBudgetAvgAggregateOutputType | null
    _sum: DelayBudgetSumAggregateOutputType | null
    _min: DelayBudgetMinAggregateOutputType | null
    _max: DelayBudgetMaxAggregateOutputType | null
  }

  export type DelayBudgetAvgAggregateOutputType = {
    value: number | null
    version: number | null
  }

  export type DelayBudgetSumAggregateOutputType = {
    value: number | null
    version: number | null
  }

  export type DelayBudgetMinAggregateOutputType = {
    id: string | null
    branch: string | null
    code: string | null
    value: number | null
    version: number | null
    active: boolean | null
    createdAt: Date | null
  }

  export type DelayBudgetMaxAggregateOutputType = {
    id: string | null
    branch: string | null
    code: string | null
    value: number | null
    version: number | null
    active: boolean | null
    createdAt: Date | null
  }

  export type DelayBudgetCountAggregateOutputType = {
    id: number
    branch: number
    code: number
    value: number
    version: number
    active: number
    createdAt: number
    _all: number
  }


  export type DelayBudgetAvgAggregateInputType = {
    value?: true
    version?: true
  }

  export type DelayBudgetSumAggregateInputType = {
    value?: true
    version?: true
  }

  export type DelayBudgetMinAggregateInputType = {
    id?: true
    branch?: true
    code?: true
    value?: true
    version?: true
    active?: true
    createdAt?: true
  }

  export type DelayBudgetMaxAggregateInputType = {
    id?: true
    branch?: true
    code?: true
    value?: true
    version?: true
    active?: true
    createdAt?: true
  }

  export type DelayBudgetCountAggregateInputType = {
    id?: true
    branch?: true
    code?: true
    value?: true
    version?: true
    active?: true
    createdAt?: true
    _all?: true
  }

  export type DelayBudgetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DelayBudget to aggregate.
     */
    where?: DelayBudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelayBudgets to fetch.
     */
    orderBy?: DelayBudgetOrderByWithRelationInput | DelayBudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DelayBudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelayBudgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelayBudgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DelayBudgets
    **/
    _count?: true | DelayBudgetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DelayBudgetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DelayBudgetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DelayBudgetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DelayBudgetMaxAggregateInputType
  }

  export type GetDelayBudgetAggregateType<T extends DelayBudgetAggregateArgs> = {
        [P in keyof T & keyof AggregateDelayBudget]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDelayBudget[P]>
      : GetScalarType<T[P], AggregateDelayBudget[P]>
  }




  export type DelayBudgetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DelayBudgetWhereInput
    orderBy?: DelayBudgetOrderByWithAggregationInput | DelayBudgetOrderByWithAggregationInput[]
    by: DelayBudgetScalarFieldEnum[] | DelayBudgetScalarFieldEnum
    having?: DelayBudgetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DelayBudgetCountAggregateInputType | true
    _avg?: DelayBudgetAvgAggregateInputType
    _sum?: DelayBudgetSumAggregateInputType
    _min?: DelayBudgetMinAggregateInputType
    _max?: DelayBudgetMaxAggregateInputType
  }

  export type DelayBudgetGroupByOutputType = {
    id: string
    branch: string
    code: string
    value: number
    version: number
    active: boolean
    createdAt: Date
    _count: DelayBudgetCountAggregateOutputType | null
    _avg: DelayBudgetAvgAggregateOutputType | null
    _sum: DelayBudgetSumAggregateOutputType | null
    _min: DelayBudgetMinAggregateOutputType | null
    _max: DelayBudgetMaxAggregateOutputType | null
  }

  type GetDelayBudgetGroupByPayload<T extends DelayBudgetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DelayBudgetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DelayBudgetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DelayBudgetGroupByOutputType[P]>
            : GetScalarType<T[P], DelayBudgetGroupByOutputType[P]>
        }
      >
    >


  export type DelayBudgetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branch?: boolean
    code?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["delayBudget"]>

  export type DelayBudgetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    branch?: boolean
    code?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["delayBudget"]>

  export type DelayBudgetSelectScalar = {
    id?: boolean
    branch?: boolean
    code?: boolean
    value?: boolean
    version?: boolean
    active?: boolean
    createdAt?: boolean
  }


  export type $DelayBudgetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DelayBudget"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      branch: string
      code: string
      value: number
      version: number
      active: boolean
      createdAt: Date
    }, ExtArgs["result"]["delayBudget"]>
    composites: {}
  }

  type DelayBudgetGetPayload<S extends boolean | null | undefined | DelayBudgetDefaultArgs> = $Result.GetResult<Prisma.$DelayBudgetPayload, S>

  type DelayBudgetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DelayBudgetFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DelayBudgetCountAggregateInputType | true
    }

  export interface DelayBudgetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DelayBudget'], meta: { name: 'DelayBudget' } }
    /**
     * Find zero or one DelayBudget that matches the filter.
     * @param {DelayBudgetFindUniqueArgs} args - Arguments to find a DelayBudget
     * @example
     * // Get one DelayBudget
     * const delayBudget = await prisma.delayBudget.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DelayBudgetFindUniqueArgs>(args: SelectSubset<T, DelayBudgetFindUniqueArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one DelayBudget that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DelayBudgetFindUniqueOrThrowArgs} args - Arguments to find a DelayBudget
     * @example
     * // Get one DelayBudget
     * const delayBudget = await prisma.delayBudget.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DelayBudgetFindUniqueOrThrowArgs>(args: SelectSubset<T, DelayBudgetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first DelayBudget that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetFindFirstArgs} args - Arguments to find a DelayBudget
     * @example
     * // Get one DelayBudget
     * const delayBudget = await prisma.delayBudget.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DelayBudgetFindFirstArgs>(args?: SelectSubset<T, DelayBudgetFindFirstArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first DelayBudget that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetFindFirstOrThrowArgs} args - Arguments to find a DelayBudget
     * @example
     * // Get one DelayBudget
     * const delayBudget = await prisma.delayBudget.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DelayBudgetFindFirstOrThrowArgs>(args?: SelectSubset<T, DelayBudgetFindFirstOrThrowArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more DelayBudgets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DelayBudgets
     * const delayBudgets = await prisma.delayBudget.findMany()
     * 
     * // Get first 10 DelayBudgets
     * const delayBudgets = await prisma.delayBudget.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const delayBudgetWithIdOnly = await prisma.delayBudget.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DelayBudgetFindManyArgs>(args?: SelectSubset<T, DelayBudgetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a DelayBudget.
     * @param {DelayBudgetCreateArgs} args - Arguments to create a DelayBudget.
     * @example
     * // Create one DelayBudget
     * const DelayBudget = await prisma.delayBudget.create({
     *   data: {
     *     // ... data to create a DelayBudget
     *   }
     * })
     * 
     */
    create<T extends DelayBudgetCreateArgs>(args: SelectSubset<T, DelayBudgetCreateArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many DelayBudgets.
     * @param {DelayBudgetCreateManyArgs} args - Arguments to create many DelayBudgets.
     * @example
     * // Create many DelayBudgets
     * const delayBudget = await prisma.delayBudget.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DelayBudgetCreateManyArgs>(args?: SelectSubset<T, DelayBudgetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DelayBudgets and returns the data saved in the database.
     * @param {DelayBudgetCreateManyAndReturnArgs} args - Arguments to create many DelayBudgets.
     * @example
     * // Create many DelayBudgets
     * const delayBudget = await prisma.delayBudget.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DelayBudgets and only return the `id`
     * const delayBudgetWithIdOnly = await prisma.delayBudget.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DelayBudgetCreateManyAndReturnArgs>(args?: SelectSubset<T, DelayBudgetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a DelayBudget.
     * @param {DelayBudgetDeleteArgs} args - Arguments to delete one DelayBudget.
     * @example
     * // Delete one DelayBudget
     * const DelayBudget = await prisma.delayBudget.delete({
     *   where: {
     *     // ... filter to delete one DelayBudget
     *   }
     * })
     * 
     */
    delete<T extends DelayBudgetDeleteArgs>(args: SelectSubset<T, DelayBudgetDeleteArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one DelayBudget.
     * @param {DelayBudgetUpdateArgs} args - Arguments to update one DelayBudget.
     * @example
     * // Update one DelayBudget
     * const delayBudget = await prisma.delayBudget.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DelayBudgetUpdateArgs>(args: SelectSubset<T, DelayBudgetUpdateArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more DelayBudgets.
     * @param {DelayBudgetDeleteManyArgs} args - Arguments to filter DelayBudgets to delete.
     * @example
     * // Delete a few DelayBudgets
     * const { count } = await prisma.delayBudget.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DelayBudgetDeleteManyArgs>(args?: SelectSubset<T, DelayBudgetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DelayBudgets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DelayBudgets
     * const delayBudget = await prisma.delayBudget.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DelayBudgetUpdateManyArgs>(args: SelectSubset<T, DelayBudgetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DelayBudget.
     * @param {DelayBudgetUpsertArgs} args - Arguments to update or create a DelayBudget.
     * @example
     * // Update or create a DelayBudget
     * const delayBudget = await prisma.delayBudget.upsert({
     *   create: {
     *     // ... data to create a DelayBudget
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DelayBudget we want to update
     *   }
     * })
     */
    upsert<T extends DelayBudgetUpsertArgs>(args: SelectSubset<T, DelayBudgetUpsertArgs<ExtArgs>>): Prisma__DelayBudgetClient<$Result.GetResult<Prisma.$DelayBudgetPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of DelayBudgets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetCountArgs} args - Arguments to filter DelayBudgets to count.
     * @example
     * // Count the number of DelayBudgets
     * const count = await prisma.delayBudget.count({
     *   where: {
     *     // ... the filter for the DelayBudgets we want to count
     *   }
     * })
    **/
    count<T extends DelayBudgetCountArgs>(
      args?: Subset<T, DelayBudgetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DelayBudgetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DelayBudget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DelayBudgetAggregateArgs>(args: Subset<T, DelayBudgetAggregateArgs>): Prisma.PrismaPromise<GetDelayBudgetAggregateType<T>>

    /**
     * Group by DelayBudget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelayBudgetGroupByArgs} args - Group by arguments.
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
      T extends DelayBudgetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DelayBudgetGroupByArgs['orderBy'] }
        : { orderBy?: DelayBudgetGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DelayBudgetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDelayBudgetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DelayBudget model
   */
  readonly fields: DelayBudgetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DelayBudget.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DelayBudgetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the DelayBudget model
   */ 
  interface DelayBudgetFieldRefs {
    readonly id: FieldRef<"DelayBudget", 'String'>
    readonly branch: FieldRef<"DelayBudget", 'String'>
    readonly code: FieldRef<"DelayBudget", 'String'>
    readonly value: FieldRef<"DelayBudget", 'Int'>
    readonly version: FieldRef<"DelayBudget", 'Int'>
    readonly active: FieldRef<"DelayBudget", 'Boolean'>
    readonly createdAt: FieldRef<"DelayBudget", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DelayBudget findUnique
   */
  export type DelayBudgetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter, which DelayBudget to fetch.
     */
    where: DelayBudgetWhereUniqueInput
  }

  /**
   * DelayBudget findUniqueOrThrow
   */
  export type DelayBudgetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter, which DelayBudget to fetch.
     */
    where: DelayBudgetWhereUniqueInput
  }

  /**
   * DelayBudget findFirst
   */
  export type DelayBudgetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter, which DelayBudget to fetch.
     */
    where?: DelayBudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelayBudgets to fetch.
     */
    orderBy?: DelayBudgetOrderByWithRelationInput | DelayBudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DelayBudgets.
     */
    cursor?: DelayBudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelayBudgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelayBudgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DelayBudgets.
     */
    distinct?: DelayBudgetScalarFieldEnum | DelayBudgetScalarFieldEnum[]
  }

  /**
   * DelayBudget findFirstOrThrow
   */
  export type DelayBudgetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter, which DelayBudget to fetch.
     */
    where?: DelayBudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelayBudgets to fetch.
     */
    orderBy?: DelayBudgetOrderByWithRelationInput | DelayBudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DelayBudgets.
     */
    cursor?: DelayBudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelayBudgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelayBudgets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DelayBudgets.
     */
    distinct?: DelayBudgetScalarFieldEnum | DelayBudgetScalarFieldEnum[]
  }

  /**
   * DelayBudget findMany
   */
  export type DelayBudgetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter, which DelayBudgets to fetch.
     */
    where?: DelayBudgetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelayBudgets to fetch.
     */
    orderBy?: DelayBudgetOrderByWithRelationInput | DelayBudgetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DelayBudgets.
     */
    cursor?: DelayBudgetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelayBudgets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelayBudgets.
     */
    skip?: number
    distinct?: DelayBudgetScalarFieldEnum | DelayBudgetScalarFieldEnum[]
  }

  /**
   * DelayBudget create
   */
  export type DelayBudgetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * The data needed to create a DelayBudget.
     */
    data: XOR<DelayBudgetCreateInput, DelayBudgetUncheckedCreateInput>
  }

  /**
   * DelayBudget createMany
   */
  export type DelayBudgetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DelayBudgets.
     */
    data: DelayBudgetCreateManyInput | DelayBudgetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DelayBudget createManyAndReturn
   */
  export type DelayBudgetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many DelayBudgets.
     */
    data: DelayBudgetCreateManyInput | DelayBudgetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DelayBudget update
   */
  export type DelayBudgetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * The data needed to update a DelayBudget.
     */
    data: XOR<DelayBudgetUpdateInput, DelayBudgetUncheckedUpdateInput>
    /**
     * Choose, which DelayBudget to update.
     */
    where: DelayBudgetWhereUniqueInput
  }

  /**
   * DelayBudget updateMany
   */
  export type DelayBudgetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DelayBudgets.
     */
    data: XOR<DelayBudgetUpdateManyMutationInput, DelayBudgetUncheckedUpdateManyInput>
    /**
     * Filter which DelayBudgets to update
     */
    where?: DelayBudgetWhereInput
  }

  /**
   * DelayBudget upsert
   */
  export type DelayBudgetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * The filter to search for the DelayBudget to update in case it exists.
     */
    where: DelayBudgetWhereUniqueInput
    /**
     * In case the DelayBudget found by the `where` argument doesn't exist, create a new DelayBudget with this data.
     */
    create: XOR<DelayBudgetCreateInput, DelayBudgetUncheckedCreateInput>
    /**
     * In case the DelayBudget was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DelayBudgetUpdateInput, DelayBudgetUncheckedUpdateInput>
  }

  /**
   * DelayBudget delete
   */
  export type DelayBudgetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
    /**
     * Filter which DelayBudget to delete.
     */
    where: DelayBudgetWhereUniqueInput
  }

  /**
   * DelayBudget deleteMany
   */
  export type DelayBudgetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DelayBudgets to delete
     */
    where?: DelayBudgetWhereInput
  }

  /**
   * DelayBudget without action
   */
  export type DelayBudgetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelayBudget
     */
    select?: DelayBudgetSelect<ExtArgs> | null
  }


  /**
   * Model CoherenceRule
   */

  export type AggregateCoherenceRule = {
    _count: CoherenceRuleCountAggregateOutputType | null
    _min: CoherenceRuleMinAggregateOutputType | null
    _max: CoherenceRuleMaxAggregateOutputType | null
  }

  export type CoherenceRuleMinAggregateOutputType = {
    id: string | null
    code: string | null
    expression: string | null
    description: string | null
    active: boolean | null
    createdAt: Date | null
  }

  export type CoherenceRuleMaxAggregateOutputType = {
    id: string | null
    code: string | null
    expression: string | null
    description: string | null
    active: boolean | null
    createdAt: Date | null
  }

  export type CoherenceRuleCountAggregateOutputType = {
    id: number
    code: number
    expression: number
    description: number
    active: number
    createdAt: number
    _all: number
  }


  export type CoherenceRuleMinAggregateInputType = {
    id?: true
    code?: true
    expression?: true
    description?: true
    active?: true
    createdAt?: true
  }

  export type CoherenceRuleMaxAggregateInputType = {
    id?: true
    code?: true
    expression?: true
    description?: true
    active?: true
    createdAt?: true
  }

  export type CoherenceRuleCountAggregateInputType = {
    id?: true
    code?: true
    expression?: true
    description?: true
    active?: true
    createdAt?: true
    _all?: true
  }

  export type CoherenceRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CoherenceRule to aggregate.
     */
    where?: CoherenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CoherenceRules to fetch.
     */
    orderBy?: CoherenceRuleOrderByWithRelationInput | CoherenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CoherenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CoherenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CoherenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CoherenceRules
    **/
    _count?: true | CoherenceRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CoherenceRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CoherenceRuleMaxAggregateInputType
  }

  export type GetCoherenceRuleAggregateType<T extends CoherenceRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateCoherenceRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCoherenceRule[P]>
      : GetScalarType<T[P], AggregateCoherenceRule[P]>
  }




  export type CoherenceRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CoherenceRuleWhereInput
    orderBy?: CoherenceRuleOrderByWithAggregationInput | CoherenceRuleOrderByWithAggregationInput[]
    by: CoherenceRuleScalarFieldEnum[] | CoherenceRuleScalarFieldEnum
    having?: CoherenceRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CoherenceRuleCountAggregateInputType | true
    _min?: CoherenceRuleMinAggregateInputType
    _max?: CoherenceRuleMaxAggregateInputType
  }

  export type CoherenceRuleGroupByOutputType = {
    id: string
    code: string
    expression: string
    description: string | null
    active: boolean
    createdAt: Date
    _count: CoherenceRuleCountAggregateOutputType | null
    _min: CoherenceRuleMinAggregateOutputType | null
    _max: CoherenceRuleMaxAggregateOutputType | null
  }

  type GetCoherenceRuleGroupByPayload<T extends CoherenceRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CoherenceRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CoherenceRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CoherenceRuleGroupByOutputType[P]>
            : GetScalarType<T[P], CoherenceRuleGroupByOutputType[P]>
        }
      >
    >


  export type CoherenceRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    expression?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["coherenceRule"]>

  export type CoherenceRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    expression?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["coherenceRule"]>

  export type CoherenceRuleSelectScalar = {
    id?: boolean
    code?: boolean
    expression?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
  }


  export type $CoherenceRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CoherenceRule"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      expression: string
      description: string | null
      active: boolean
      createdAt: Date
    }, ExtArgs["result"]["coherenceRule"]>
    composites: {}
  }

  type CoherenceRuleGetPayload<S extends boolean | null | undefined | CoherenceRuleDefaultArgs> = $Result.GetResult<Prisma.$CoherenceRulePayload, S>

  type CoherenceRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CoherenceRuleFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CoherenceRuleCountAggregateInputType | true
    }

  export interface CoherenceRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CoherenceRule'], meta: { name: 'CoherenceRule' } }
    /**
     * Find zero or one CoherenceRule that matches the filter.
     * @param {CoherenceRuleFindUniqueArgs} args - Arguments to find a CoherenceRule
     * @example
     * // Get one CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CoherenceRuleFindUniqueArgs>(args: SelectSubset<T, CoherenceRuleFindUniqueArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CoherenceRule that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CoherenceRuleFindUniqueOrThrowArgs} args - Arguments to find a CoherenceRule
     * @example
     * // Get one CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CoherenceRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, CoherenceRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CoherenceRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleFindFirstArgs} args - Arguments to find a CoherenceRule
     * @example
     * // Get one CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CoherenceRuleFindFirstArgs>(args?: SelectSubset<T, CoherenceRuleFindFirstArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CoherenceRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleFindFirstOrThrowArgs} args - Arguments to find a CoherenceRule
     * @example
     * // Get one CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CoherenceRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, CoherenceRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CoherenceRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CoherenceRules
     * const coherenceRules = await prisma.coherenceRule.findMany()
     * 
     * // Get first 10 CoherenceRules
     * const coherenceRules = await prisma.coherenceRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const coherenceRuleWithIdOnly = await prisma.coherenceRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CoherenceRuleFindManyArgs>(args?: SelectSubset<T, CoherenceRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CoherenceRule.
     * @param {CoherenceRuleCreateArgs} args - Arguments to create a CoherenceRule.
     * @example
     * // Create one CoherenceRule
     * const CoherenceRule = await prisma.coherenceRule.create({
     *   data: {
     *     // ... data to create a CoherenceRule
     *   }
     * })
     * 
     */
    create<T extends CoherenceRuleCreateArgs>(args: SelectSubset<T, CoherenceRuleCreateArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CoherenceRules.
     * @param {CoherenceRuleCreateManyArgs} args - Arguments to create many CoherenceRules.
     * @example
     * // Create many CoherenceRules
     * const coherenceRule = await prisma.coherenceRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CoherenceRuleCreateManyArgs>(args?: SelectSubset<T, CoherenceRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CoherenceRules and returns the data saved in the database.
     * @param {CoherenceRuleCreateManyAndReturnArgs} args - Arguments to create many CoherenceRules.
     * @example
     * // Create many CoherenceRules
     * const coherenceRule = await prisma.coherenceRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CoherenceRules and only return the `id`
     * const coherenceRuleWithIdOnly = await prisma.coherenceRule.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CoherenceRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, CoherenceRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CoherenceRule.
     * @param {CoherenceRuleDeleteArgs} args - Arguments to delete one CoherenceRule.
     * @example
     * // Delete one CoherenceRule
     * const CoherenceRule = await prisma.coherenceRule.delete({
     *   where: {
     *     // ... filter to delete one CoherenceRule
     *   }
     * })
     * 
     */
    delete<T extends CoherenceRuleDeleteArgs>(args: SelectSubset<T, CoherenceRuleDeleteArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CoherenceRule.
     * @param {CoherenceRuleUpdateArgs} args - Arguments to update one CoherenceRule.
     * @example
     * // Update one CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CoherenceRuleUpdateArgs>(args: SelectSubset<T, CoherenceRuleUpdateArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CoherenceRules.
     * @param {CoherenceRuleDeleteManyArgs} args - Arguments to filter CoherenceRules to delete.
     * @example
     * // Delete a few CoherenceRules
     * const { count } = await prisma.coherenceRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CoherenceRuleDeleteManyArgs>(args?: SelectSubset<T, CoherenceRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CoherenceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CoherenceRules
     * const coherenceRule = await prisma.coherenceRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CoherenceRuleUpdateManyArgs>(args: SelectSubset<T, CoherenceRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CoherenceRule.
     * @param {CoherenceRuleUpsertArgs} args - Arguments to update or create a CoherenceRule.
     * @example
     * // Update or create a CoherenceRule
     * const coherenceRule = await prisma.coherenceRule.upsert({
     *   create: {
     *     // ... data to create a CoherenceRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CoherenceRule we want to update
     *   }
     * })
     */
    upsert<T extends CoherenceRuleUpsertArgs>(args: SelectSubset<T, CoherenceRuleUpsertArgs<ExtArgs>>): Prisma__CoherenceRuleClient<$Result.GetResult<Prisma.$CoherenceRulePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CoherenceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleCountArgs} args - Arguments to filter CoherenceRules to count.
     * @example
     * // Count the number of CoherenceRules
     * const count = await prisma.coherenceRule.count({
     *   where: {
     *     // ... the filter for the CoherenceRules we want to count
     *   }
     * })
    **/
    count<T extends CoherenceRuleCountArgs>(
      args?: Subset<T, CoherenceRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CoherenceRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CoherenceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CoherenceRuleAggregateArgs>(args: Subset<T, CoherenceRuleAggregateArgs>): Prisma.PrismaPromise<GetCoherenceRuleAggregateType<T>>

    /**
     * Group by CoherenceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoherenceRuleGroupByArgs} args - Group by arguments.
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
      T extends CoherenceRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CoherenceRuleGroupByArgs['orderBy'] }
        : { orderBy?: CoherenceRuleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CoherenceRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCoherenceRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CoherenceRule model
   */
  readonly fields: CoherenceRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CoherenceRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CoherenceRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the CoherenceRule model
   */ 
  interface CoherenceRuleFieldRefs {
    readonly id: FieldRef<"CoherenceRule", 'String'>
    readonly code: FieldRef<"CoherenceRule", 'String'>
    readonly expression: FieldRef<"CoherenceRule", 'String'>
    readonly description: FieldRef<"CoherenceRule", 'String'>
    readonly active: FieldRef<"CoherenceRule", 'Boolean'>
    readonly createdAt: FieldRef<"CoherenceRule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CoherenceRule findUnique
   */
  export type CoherenceRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter, which CoherenceRule to fetch.
     */
    where: CoherenceRuleWhereUniqueInput
  }

  /**
   * CoherenceRule findUniqueOrThrow
   */
  export type CoherenceRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter, which CoherenceRule to fetch.
     */
    where: CoherenceRuleWhereUniqueInput
  }

  /**
   * CoherenceRule findFirst
   */
  export type CoherenceRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter, which CoherenceRule to fetch.
     */
    where?: CoherenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CoherenceRules to fetch.
     */
    orderBy?: CoherenceRuleOrderByWithRelationInput | CoherenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CoherenceRules.
     */
    cursor?: CoherenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CoherenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CoherenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CoherenceRules.
     */
    distinct?: CoherenceRuleScalarFieldEnum | CoherenceRuleScalarFieldEnum[]
  }

  /**
   * CoherenceRule findFirstOrThrow
   */
  export type CoherenceRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter, which CoherenceRule to fetch.
     */
    where?: CoherenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CoherenceRules to fetch.
     */
    orderBy?: CoherenceRuleOrderByWithRelationInput | CoherenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CoherenceRules.
     */
    cursor?: CoherenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CoherenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CoherenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CoherenceRules.
     */
    distinct?: CoherenceRuleScalarFieldEnum | CoherenceRuleScalarFieldEnum[]
  }

  /**
   * CoherenceRule findMany
   */
  export type CoherenceRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter, which CoherenceRules to fetch.
     */
    where?: CoherenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CoherenceRules to fetch.
     */
    orderBy?: CoherenceRuleOrderByWithRelationInput | CoherenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CoherenceRules.
     */
    cursor?: CoherenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CoherenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CoherenceRules.
     */
    skip?: number
    distinct?: CoherenceRuleScalarFieldEnum | CoherenceRuleScalarFieldEnum[]
  }

  /**
   * CoherenceRule create
   */
  export type CoherenceRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * The data needed to create a CoherenceRule.
     */
    data: XOR<CoherenceRuleCreateInput, CoherenceRuleUncheckedCreateInput>
  }

  /**
   * CoherenceRule createMany
   */
  export type CoherenceRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CoherenceRules.
     */
    data: CoherenceRuleCreateManyInput | CoherenceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CoherenceRule createManyAndReturn
   */
  export type CoherenceRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CoherenceRules.
     */
    data: CoherenceRuleCreateManyInput | CoherenceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CoherenceRule update
   */
  export type CoherenceRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * The data needed to update a CoherenceRule.
     */
    data: XOR<CoherenceRuleUpdateInput, CoherenceRuleUncheckedUpdateInput>
    /**
     * Choose, which CoherenceRule to update.
     */
    where: CoherenceRuleWhereUniqueInput
  }

  /**
   * CoherenceRule updateMany
   */
  export type CoherenceRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CoherenceRules.
     */
    data: XOR<CoherenceRuleUpdateManyMutationInput, CoherenceRuleUncheckedUpdateManyInput>
    /**
     * Filter which CoherenceRules to update
     */
    where?: CoherenceRuleWhereInput
  }

  /**
   * CoherenceRule upsert
   */
  export type CoherenceRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * The filter to search for the CoherenceRule to update in case it exists.
     */
    where: CoherenceRuleWhereUniqueInput
    /**
     * In case the CoherenceRule found by the `where` argument doesn't exist, create a new CoherenceRule with this data.
     */
    create: XOR<CoherenceRuleCreateInput, CoherenceRuleUncheckedCreateInput>
    /**
     * In case the CoherenceRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CoherenceRuleUpdateInput, CoherenceRuleUncheckedUpdateInput>
  }

  /**
   * CoherenceRule delete
   */
  export type CoherenceRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
    /**
     * Filter which CoherenceRule to delete.
     */
    where: CoherenceRuleWhereUniqueInput
  }

  /**
   * CoherenceRule deleteMany
   */
  export type CoherenceRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CoherenceRules to delete
     */
    where?: CoherenceRuleWhereInput
  }

  /**
   * CoherenceRule without action
   */
  export type CoherenceRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoherenceRule
     */
    select?: CoherenceRuleSelect<ExtArgs> | null
  }


  /**
   * Model ReviewCampaign
   */

  export type AggregateReviewCampaign = {
    _count: ReviewCampaignCountAggregateOutputType | null
    _min: ReviewCampaignMinAggregateOutputType | null
    _max: ReviewCampaignMaxAggregateOutputType | null
  }

  export type ReviewCampaignMinAggregateOutputType = {
    id: string | null
    code: string | null
    status: string | null
    scheduledAt: Date | null
    completedAt: Date | null
    createdBy: string | null
    createdAt: Date | null
  }

  export type ReviewCampaignMaxAggregateOutputType = {
    id: string | null
    code: string | null
    status: string | null
    scheduledAt: Date | null
    completedAt: Date | null
    createdBy: string | null
    createdAt: Date | null
  }

  export type ReviewCampaignCountAggregateOutputType = {
    id: number
    code: number
    status: number
    scheduledAt: number
    completedAt: number
    createdBy: number
    createdAt: number
    _all: number
  }


  export type ReviewCampaignMinAggregateInputType = {
    id?: true
    code?: true
    status?: true
    scheduledAt?: true
    completedAt?: true
    createdBy?: true
    createdAt?: true
  }

  export type ReviewCampaignMaxAggregateInputType = {
    id?: true
    code?: true
    status?: true
    scheduledAt?: true
    completedAt?: true
    createdBy?: true
    createdAt?: true
  }

  export type ReviewCampaignCountAggregateInputType = {
    id?: true
    code?: true
    status?: true
    scheduledAt?: true
    completedAt?: true
    createdBy?: true
    createdAt?: true
    _all?: true
  }

  export type ReviewCampaignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReviewCampaign to aggregate.
     */
    where?: ReviewCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewCampaigns to fetch.
     */
    orderBy?: ReviewCampaignOrderByWithRelationInput | ReviewCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReviewCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ReviewCampaigns
    **/
    _count?: true | ReviewCampaignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReviewCampaignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReviewCampaignMaxAggregateInputType
  }

  export type GetReviewCampaignAggregateType<T extends ReviewCampaignAggregateArgs> = {
        [P in keyof T & keyof AggregateReviewCampaign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReviewCampaign[P]>
      : GetScalarType<T[P], AggregateReviewCampaign[P]>
  }




  export type ReviewCampaignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewCampaignWhereInput
    orderBy?: ReviewCampaignOrderByWithAggregationInput | ReviewCampaignOrderByWithAggregationInput[]
    by: ReviewCampaignScalarFieldEnum[] | ReviewCampaignScalarFieldEnum
    having?: ReviewCampaignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReviewCampaignCountAggregateInputType | true
    _min?: ReviewCampaignMinAggregateInputType
    _max?: ReviewCampaignMaxAggregateInputType
  }

  export type ReviewCampaignGroupByOutputType = {
    id: string
    code: string
    status: string
    scheduledAt: Date
    completedAt: Date | null
    createdBy: string
    createdAt: Date
    _count: ReviewCampaignCountAggregateOutputType | null
    _min: ReviewCampaignMinAggregateOutputType | null
    _max: ReviewCampaignMaxAggregateOutputType | null
  }

  type GetReviewCampaignGroupByPayload<T extends ReviewCampaignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReviewCampaignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReviewCampaignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReviewCampaignGroupByOutputType[P]>
            : GetScalarType<T[P], ReviewCampaignGroupByOutputType[P]>
        }
      >
    >


  export type ReviewCampaignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    status?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdBy?: boolean
    createdAt?: boolean
    items?: boolean | ReviewCampaign$itemsArgs<ExtArgs>
    _count?: boolean | ReviewCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reviewCampaign"]>

  export type ReviewCampaignSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    status?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdBy?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["reviewCampaign"]>

  export type ReviewCampaignSelectScalar = {
    id?: boolean
    code?: boolean
    status?: boolean
    scheduledAt?: boolean
    completedAt?: boolean
    createdBy?: boolean
    createdAt?: boolean
  }

  export type ReviewCampaignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | ReviewCampaign$itemsArgs<ExtArgs>
    _count?: boolean | ReviewCampaignCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ReviewCampaignIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ReviewCampaignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReviewCampaign"
    objects: {
      items: Prisma.$ReviewItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      status: string
      scheduledAt: Date
      completedAt: Date | null
      createdBy: string
      createdAt: Date
    }, ExtArgs["result"]["reviewCampaign"]>
    composites: {}
  }

  type ReviewCampaignGetPayload<S extends boolean | null | undefined | ReviewCampaignDefaultArgs> = $Result.GetResult<Prisma.$ReviewCampaignPayload, S>

  type ReviewCampaignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ReviewCampaignFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ReviewCampaignCountAggregateInputType | true
    }

  export interface ReviewCampaignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReviewCampaign'], meta: { name: 'ReviewCampaign' } }
    /**
     * Find zero or one ReviewCampaign that matches the filter.
     * @param {ReviewCampaignFindUniqueArgs} args - Arguments to find a ReviewCampaign
     * @example
     * // Get one ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReviewCampaignFindUniqueArgs>(args: SelectSubset<T, ReviewCampaignFindUniqueArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ReviewCampaign that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ReviewCampaignFindUniqueOrThrowArgs} args - Arguments to find a ReviewCampaign
     * @example
     * // Get one ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReviewCampaignFindUniqueOrThrowArgs>(args: SelectSubset<T, ReviewCampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ReviewCampaign that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignFindFirstArgs} args - Arguments to find a ReviewCampaign
     * @example
     * // Get one ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReviewCampaignFindFirstArgs>(args?: SelectSubset<T, ReviewCampaignFindFirstArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ReviewCampaign that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignFindFirstOrThrowArgs} args - Arguments to find a ReviewCampaign
     * @example
     * // Get one ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReviewCampaignFindFirstOrThrowArgs>(args?: SelectSubset<T, ReviewCampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ReviewCampaigns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReviewCampaigns
     * const reviewCampaigns = await prisma.reviewCampaign.findMany()
     * 
     * // Get first 10 ReviewCampaigns
     * const reviewCampaigns = await prisma.reviewCampaign.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reviewCampaignWithIdOnly = await prisma.reviewCampaign.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReviewCampaignFindManyArgs>(args?: SelectSubset<T, ReviewCampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ReviewCampaign.
     * @param {ReviewCampaignCreateArgs} args - Arguments to create a ReviewCampaign.
     * @example
     * // Create one ReviewCampaign
     * const ReviewCampaign = await prisma.reviewCampaign.create({
     *   data: {
     *     // ... data to create a ReviewCampaign
     *   }
     * })
     * 
     */
    create<T extends ReviewCampaignCreateArgs>(args: SelectSubset<T, ReviewCampaignCreateArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ReviewCampaigns.
     * @param {ReviewCampaignCreateManyArgs} args - Arguments to create many ReviewCampaigns.
     * @example
     * // Create many ReviewCampaigns
     * const reviewCampaign = await prisma.reviewCampaign.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReviewCampaignCreateManyArgs>(args?: SelectSubset<T, ReviewCampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReviewCampaigns and returns the data saved in the database.
     * @param {ReviewCampaignCreateManyAndReturnArgs} args - Arguments to create many ReviewCampaigns.
     * @example
     * // Create many ReviewCampaigns
     * const reviewCampaign = await prisma.reviewCampaign.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ReviewCampaigns and only return the `id`
     * const reviewCampaignWithIdOnly = await prisma.reviewCampaign.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReviewCampaignCreateManyAndReturnArgs>(args?: SelectSubset<T, ReviewCampaignCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ReviewCampaign.
     * @param {ReviewCampaignDeleteArgs} args - Arguments to delete one ReviewCampaign.
     * @example
     * // Delete one ReviewCampaign
     * const ReviewCampaign = await prisma.reviewCampaign.delete({
     *   where: {
     *     // ... filter to delete one ReviewCampaign
     *   }
     * })
     * 
     */
    delete<T extends ReviewCampaignDeleteArgs>(args: SelectSubset<T, ReviewCampaignDeleteArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ReviewCampaign.
     * @param {ReviewCampaignUpdateArgs} args - Arguments to update one ReviewCampaign.
     * @example
     * // Update one ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReviewCampaignUpdateArgs>(args: SelectSubset<T, ReviewCampaignUpdateArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ReviewCampaigns.
     * @param {ReviewCampaignDeleteManyArgs} args - Arguments to filter ReviewCampaigns to delete.
     * @example
     * // Delete a few ReviewCampaigns
     * const { count } = await prisma.reviewCampaign.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReviewCampaignDeleteManyArgs>(args?: SelectSubset<T, ReviewCampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReviewCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReviewCampaigns
     * const reviewCampaign = await prisma.reviewCampaign.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReviewCampaignUpdateManyArgs>(args: SelectSubset<T, ReviewCampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ReviewCampaign.
     * @param {ReviewCampaignUpsertArgs} args - Arguments to update or create a ReviewCampaign.
     * @example
     * // Update or create a ReviewCampaign
     * const reviewCampaign = await prisma.reviewCampaign.upsert({
     *   create: {
     *     // ... data to create a ReviewCampaign
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReviewCampaign we want to update
     *   }
     * })
     */
    upsert<T extends ReviewCampaignUpsertArgs>(args: SelectSubset<T, ReviewCampaignUpsertArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ReviewCampaigns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignCountArgs} args - Arguments to filter ReviewCampaigns to count.
     * @example
     * // Count the number of ReviewCampaigns
     * const count = await prisma.reviewCampaign.count({
     *   where: {
     *     // ... the filter for the ReviewCampaigns we want to count
     *   }
     * })
    **/
    count<T extends ReviewCampaignCountArgs>(
      args?: Subset<T, ReviewCampaignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReviewCampaignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReviewCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReviewCampaignAggregateArgs>(args: Subset<T, ReviewCampaignAggregateArgs>): Prisma.PrismaPromise<GetReviewCampaignAggregateType<T>>

    /**
     * Group by ReviewCampaign.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewCampaignGroupByArgs} args - Group by arguments.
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
      T extends ReviewCampaignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReviewCampaignGroupByArgs['orderBy'] }
        : { orderBy?: ReviewCampaignGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReviewCampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReviewCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReviewCampaign model
   */
  readonly fields: ReviewCampaignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReviewCampaign.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReviewCampaignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    items<T extends ReviewCampaign$itemsArgs<ExtArgs> = {}>(args?: Subset<T, ReviewCampaign$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the ReviewCampaign model
   */ 
  interface ReviewCampaignFieldRefs {
    readonly id: FieldRef<"ReviewCampaign", 'String'>
    readonly code: FieldRef<"ReviewCampaign", 'String'>
    readonly status: FieldRef<"ReviewCampaign", 'String'>
    readonly scheduledAt: FieldRef<"ReviewCampaign", 'DateTime'>
    readonly completedAt: FieldRef<"ReviewCampaign", 'DateTime'>
    readonly createdBy: FieldRef<"ReviewCampaign", 'String'>
    readonly createdAt: FieldRef<"ReviewCampaign", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ReviewCampaign findUnique
   */
  export type ReviewCampaignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter, which ReviewCampaign to fetch.
     */
    where: ReviewCampaignWhereUniqueInput
  }

  /**
   * ReviewCampaign findUniqueOrThrow
   */
  export type ReviewCampaignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter, which ReviewCampaign to fetch.
     */
    where: ReviewCampaignWhereUniqueInput
  }

  /**
   * ReviewCampaign findFirst
   */
  export type ReviewCampaignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter, which ReviewCampaign to fetch.
     */
    where?: ReviewCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewCampaigns to fetch.
     */
    orderBy?: ReviewCampaignOrderByWithRelationInput | ReviewCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReviewCampaigns.
     */
    cursor?: ReviewCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReviewCampaigns.
     */
    distinct?: ReviewCampaignScalarFieldEnum | ReviewCampaignScalarFieldEnum[]
  }

  /**
   * ReviewCampaign findFirstOrThrow
   */
  export type ReviewCampaignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter, which ReviewCampaign to fetch.
     */
    where?: ReviewCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewCampaigns to fetch.
     */
    orderBy?: ReviewCampaignOrderByWithRelationInput | ReviewCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReviewCampaigns.
     */
    cursor?: ReviewCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewCampaigns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReviewCampaigns.
     */
    distinct?: ReviewCampaignScalarFieldEnum | ReviewCampaignScalarFieldEnum[]
  }

  /**
   * ReviewCampaign findMany
   */
  export type ReviewCampaignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter, which ReviewCampaigns to fetch.
     */
    where?: ReviewCampaignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewCampaigns to fetch.
     */
    orderBy?: ReviewCampaignOrderByWithRelationInput | ReviewCampaignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ReviewCampaigns.
     */
    cursor?: ReviewCampaignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewCampaigns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewCampaigns.
     */
    skip?: number
    distinct?: ReviewCampaignScalarFieldEnum | ReviewCampaignScalarFieldEnum[]
  }

  /**
   * ReviewCampaign create
   */
  export type ReviewCampaignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * The data needed to create a ReviewCampaign.
     */
    data: XOR<ReviewCampaignCreateInput, ReviewCampaignUncheckedCreateInput>
  }

  /**
   * ReviewCampaign createMany
   */
  export type ReviewCampaignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReviewCampaigns.
     */
    data: ReviewCampaignCreateManyInput | ReviewCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReviewCampaign createManyAndReturn
   */
  export type ReviewCampaignCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ReviewCampaigns.
     */
    data: ReviewCampaignCreateManyInput | ReviewCampaignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReviewCampaign update
   */
  export type ReviewCampaignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * The data needed to update a ReviewCampaign.
     */
    data: XOR<ReviewCampaignUpdateInput, ReviewCampaignUncheckedUpdateInput>
    /**
     * Choose, which ReviewCampaign to update.
     */
    where: ReviewCampaignWhereUniqueInput
  }

  /**
   * ReviewCampaign updateMany
   */
  export type ReviewCampaignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReviewCampaigns.
     */
    data: XOR<ReviewCampaignUpdateManyMutationInput, ReviewCampaignUncheckedUpdateManyInput>
    /**
     * Filter which ReviewCampaigns to update
     */
    where?: ReviewCampaignWhereInput
  }

  /**
   * ReviewCampaign upsert
   */
  export type ReviewCampaignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * The filter to search for the ReviewCampaign to update in case it exists.
     */
    where: ReviewCampaignWhereUniqueInput
    /**
     * In case the ReviewCampaign found by the `where` argument doesn't exist, create a new ReviewCampaign with this data.
     */
    create: XOR<ReviewCampaignCreateInput, ReviewCampaignUncheckedCreateInput>
    /**
     * In case the ReviewCampaign was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReviewCampaignUpdateInput, ReviewCampaignUncheckedUpdateInput>
  }

  /**
   * ReviewCampaign delete
   */
  export type ReviewCampaignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
    /**
     * Filter which ReviewCampaign to delete.
     */
    where: ReviewCampaignWhereUniqueInput
  }

  /**
   * ReviewCampaign deleteMany
   */
  export type ReviewCampaignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReviewCampaigns to delete
     */
    where?: ReviewCampaignWhereInput
  }

  /**
   * ReviewCampaign.items
   */
  export type ReviewCampaign$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    where?: ReviewItemWhereInput
    orderBy?: ReviewItemOrderByWithRelationInput | ReviewItemOrderByWithRelationInput[]
    cursor?: ReviewItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReviewItemScalarFieldEnum | ReviewItemScalarFieldEnum[]
  }

  /**
   * ReviewCampaign without action
   */
  export type ReviewCampaignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewCampaign
     */
    select?: ReviewCampaignSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewCampaignInclude<ExtArgs> | null
  }


  /**
   * Model ReviewItem
   */

  export type AggregateReviewItem = {
    _count: ReviewItemCountAggregateOutputType | null
    _min: ReviewItemMinAggregateOutputType | null
    _max: ReviewItemMaxAggregateOutputType | null
  }

  export type ReviewItemMinAggregateOutputType = {
    id: string | null
    campaignId: string | null
    parameterCode: string | null
    branch: string | null
    decision: string | null
    decidedBy: string | null
    decidedAt: Date | null
  }

  export type ReviewItemMaxAggregateOutputType = {
    id: string | null
    campaignId: string | null
    parameterCode: string | null
    branch: string | null
    decision: string | null
    decidedBy: string | null
    decidedAt: Date | null
  }

  export type ReviewItemCountAggregateOutputType = {
    id: number
    campaignId: number
    parameterCode: number
    branch: number
    decision: number
    decidedBy: number
    decidedAt: number
    _all: number
  }


  export type ReviewItemMinAggregateInputType = {
    id?: true
    campaignId?: true
    parameterCode?: true
    branch?: true
    decision?: true
    decidedBy?: true
    decidedAt?: true
  }

  export type ReviewItemMaxAggregateInputType = {
    id?: true
    campaignId?: true
    parameterCode?: true
    branch?: true
    decision?: true
    decidedBy?: true
    decidedAt?: true
  }

  export type ReviewItemCountAggregateInputType = {
    id?: true
    campaignId?: true
    parameterCode?: true
    branch?: true
    decision?: true
    decidedBy?: true
    decidedAt?: true
    _all?: true
  }

  export type ReviewItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReviewItem to aggregate.
     */
    where?: ReviewItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewItems to fetch.
     */
    orderBy?: ReviewItemOrderByWithRelationInput | ReviewItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReviewItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ReviewItems
    **/
    _count?: true | ReviewItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReviewItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReviewItemMaxAggregateInputType
  }

  export type GetReviewItemAggregateType<T extends ReviewItemAggregateArgs> = {
        [P in keyof T & keyof AggregateReviewItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReviewItem[P]>
      : GetScalarType<T[P], AggregateReviewItem[P]>
  }




  export type ReviewItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReviewItemWhereInput
    orderBy?: ReviewItemOrderByWithAggregationInput | ReviewItemOrderByWithAggregationInput[]
    by: ReviewItemScalarFieldEnum[] | ReviewItemScalarFieldEnum
    having?: ReviewItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReviewItemCountAggregateInputType | true
    _min?: ReviewItemMinAggregateInputType
    _max?: ReviewItemMaxAggregateInputType
  }

  export type ReviewItemGroupByOutputType = {
    id: string
    campaignId: string
    parameterCode: string
    branch: string | null
    decision: string | null
    decidedBy: string | null
    decidedAt: Date | null
    _count: ReviewItemCountAggregateOutputType | null
    _min: ReviewItemMinAggregateOutputType | null
    _max: ReviewItemMaxAggregateOutputType | null
  }

  type GetReviewItemGroupByPayload<T extends ReviewItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReviewItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReviewItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReviewItemGroupByOutputType[P]>
            : GetScalarType<T[P], ReviewItemGroupByOutputType[P]>
        }
      >
    >


  export type ReviewItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    parameterCode?: boolean
    branch?: boolean
    decision?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    campaign?: boolean | ReviewCampaignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reviewItem"]>

  export type ReviewItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    campaignId?: boolean
    parameterCode?: boolean
    branch?: boolean
    decision?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
    campaign?: boolean | ReviewCampaignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reviewItem"]>

  export type ReviewItemSelectScalar = {
    id?: boolean
    campaignId?: boolean
    parameterCode?: boolean
    branch?: boolean
    decision?: boolean
    decidedBy?: boolean
    decidedAt?: boolean
  }

  export type ReviewItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | ReviewCampaignDefaultArgs<ExtArgs>
  }
  export type ReviewItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    campaign?: boolean | ReviewCampaignDefaultArgs<ExtArgs>
  }

  export type $ReviewItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReviewItem"
    objects: {
      campaign: Prisma.$ReviewCampaignPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      campaignId: string
      parameterCode: string
      branch: string | null
      decision: string | null
      decidedBy: string | null
      decidedAt: Date | null
    }, ExtArgs["result"]["reviewItem"]>
    composites: {}
  }

  type ReviewItemGetPayload<S extends boolean | null | undefined | ReviewItemDefaultArgs> = $Result.GetResult<Prisma.$ReviewItemPayload, S>

  type ReviewItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ReviewItemFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ReviewItemCountAggregateInputType | true
    }

  export interface ReviewItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReviewItem'], meta: { name: 'ReviewItem' } }
    /**
     * Find zero or one ReviewItem that matches the filter.
     * @param {ReviewItemFindUniqueArgs} args - Arguments to find a ReviewItem
     * @example
     * // Get one ReviewItem
     * const reviewItem = await prisma.reviewItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReviewItemFindUniqueArgs>(args: SelectSubset<T, ReviewItemFindUniqueArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ReviewItem that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ReviewItemFindUniqueOrThrowArgs} args - Arguments to find a ReviewItem
     * @example
     * // Get one ReviewItem
     * const reviewItem = await prisma.reviewItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReviewItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ReviewItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ReviewItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemFindFirstArgs} args - Arguments to find a ReviewItem
     * @example
     * // Get one ReviewItem
     * const reviewItem = await prisma.reviewItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReviewItemFindFirstArgs>(args?: SelectSubset<T, ReviewItemFindFirstArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ReviewItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemFindFirstOrThrowArgs} args - Arguments to find a ReviewItem
     * @example
     * // Get one ReviewItem
     * const reviewItem = await prisma.reviewItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReviewItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ReviewItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ReviewItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReviewItems
     * const reviewItems = await prisma.reviewItem.findMany()
     * 
     * // Get first 10 ReviewItems
     * const reviewItems = await prisma.reviewItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reviewItemWithIdOnly = await prisma.reviewItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReviewItemFindManyArgs>(args?: SelectSubset<T, ReviewItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ReviewItem.
     * @param {ReviewItemCreateArgs} args - Arguments to create a ReviewItem.
     * @example
     * // Create one ReviewItem
     * const ReviewItem = await prisma.reviewItem.create({
     *   data: {
     *     // ... data to create a ReviewItem
     *   }
     * })
     * 
     */
    create<T extends ReviewItemCreateArgs>(args: SelectSubset<T, ReviewItemCreateArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ReviewItems.
     * @param {ReviewItemCreateManyArgs} args - Arguments to create many ReviewItems.
     * @example
     * // Create many ReviewItems
     * const reviewItem = await prisma.reviewItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReviewItemCreateManyArgs>(args?: SelectSubset<T, ReviewItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReviewItems and returns the data saved in the database.
     * @param {ReviewItemCreateManyAndReturnArgs} args - Arguments to create many ReviewItems.
     * @example
     * // Create many ReviewItems
     * const reviewItem = await prisma.reviewItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ReviewItems and only return the `id`
     * const reviewItemWithIdOnly = await prisma.reviewItem.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReviewItemCreateManyAndReturnArgs>(args?: SelectSubset<T, ReviewItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ReviewItem.
     * @param {ReviewItemDeleteArgs} args - Arguments to delete one ReviewItem.
     * @example
     * // Delete one ReviewItem
     * const ReviewItem = await prisma.reviewItem.delete({
     *   where: {
     *     // ... filter to delete one ReviewItem
     *   }
     * })
     * 
     */
    delete<T extends ReviewItemDeleteArgs>(args: SelectSubset<T, ReviewItemDeleteArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ReviewItem.
     * @param {ReviewItemUpdateArgs} args - Arguments to update one ReviewItem.
     * @example
     * // Update one ReviewItem
     * const reviewItem = await prisma.reviewItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReviewItemUpdateArgs>(args: SelectSubset<T, ReviewItemUpdateArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ReviewItems.
     * @param {ReviewItemDeleteManyArgs} args - Arguments to filter ReviewItems to delete.
     * @example
     * // Delete a few ReviewItems
     * const { count } = await prisma.reviewItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReviewItemDeleteManyArgs>(args?: SelectSubset<T, ReviewItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReviewItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReviewItems
     * const reviewItem = await prisma.reviewItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReviewItemUpdateManyArgs>(args: SelectSubset<T, ReviewItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ReviewItem.
     * @param {ReviewItemUpsertArgs} args - Arguments to update or create a ReviewItem.
     * @example
     * // Update or create a ReviewItem
     * const reviewItem = await prisma.reviewItem.upsert({
     *   create: {
     *     // ... data to create a ReviewItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReviewItem we want to update
     *   }
     * })
     */
    upsert<T extends ReviewItemUpsertArgs>(args: SelectSubset<T, ReviewItemUpsertArgs<ExtArgs>>): Prisma__ReviewItemClient<$Result.GetResult<Prisma.$ReviewItemPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ReviewItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemCountArgs} args - Arguments to filter ReviewItems to count.
     * @example
     * // Count the number of ReviewItems
     * const count = await prisma.reviewItem.count({
     *   where: {
     *     // ... the filter for the ReviewItems we want to count
     *   }
     * })
    **/
    count<T extends ReviewItemCountArgs>(
      args?: Subset<T, ReviewItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReviewItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReviewItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReviewItemAggregateArgs>(args: Subset<T, ReviewItemAggregateArgs>): Prisma.PrismaPromise<GetReviewItemAggregateType<T>>

    /**
     * Group by ReviewItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReviewItemGroupByArgs} args - Group by arguments.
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
      T extends ReviewItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReviewItemGroupByArgs['orderBy'] }
        : { orderBy?: ReviewItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReviewItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReviewItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReviewItem model
   */
  readonly fields: ReviewItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReviewItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReviewItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    campaign<T extends ReviewCampaignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReviewCampaignDefaultArgs<ExtArgs>>): Prisma__ReviewCampaignClient<$Result.GetResult<Prisma.$ReviewCampaignPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ReviewItem model
   */ 
  interface ReviewItemFieldRefs {
    readonly id: FieldRef<"ReviewItem", 'String'>
    readonly campaignId: FieldRef<"ReviewItem", 'String'>
    readonly parameterCode: FieldRef<"ReviewItem", 'String'>
    readonly branch: FieldRef<"ReviewItem", 'String'>
    readonly decision: FieldRef<"ReviewItem", 'String'>
    readonly decidedBy: FieldRef<"ReviewItem", 'String'>
    readonly decidedAt: FieldRef<"ReviewItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ReviewItem findUnique
   */
  export type ReviewItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter, which ReviewItem to fetch.
     */
    where: ReviewItemWhereUniqueInput
  }

  /**
   * ReviewItem findUniqueOrThrow
   */
  export type ReviewItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter, which ReviewItem to fetch.
     */
    where: ReviewItemWhereUniqueInput
  }

  /**
   * ReviewItem findFirst
   */
  export type ReviewItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter, which ReviewItem to fetch.
     */
    where?: ReviewItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewItems to fetch.
     */
    orderBy?: ReviewItemOrderByWithRelationInput | ReviewItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReviewItems.
     */
    cursor?: ReviewItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReviewItems.
     */
    distinct?: ReviewItemScalarFieldEnum | ReviewItemScalarFieldEnum[]
  }

  /**
   * ReviewItem findFirstOrThrow
   */
  export type ReviewItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter, which ReviewItem to fetch.
     */
    where?: ReviewItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewItems to fetch.
     */
    orderBy?: ReviewItemOrderByWithRelationInput | ReviewItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReviewItems.
     */
    cursor?: ReviewItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReviewItems.
     */
    distinct?: ReviewItemScalarFieldEnum | ReviewItemScalarFieldEnum[]
  }

  /**
   * ReviewItem findMany
   */
  export type ReviewItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter, which ReviewItems to fetch.
     */
    where?: ReviewItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReviewItems to fetch.
     */
    orderBy?: ReviewItemOrderByWithRelationInput | ReviewItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ReviewItems.
     */
    cursor?: ReviewItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReviewItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReviewItems.
     */
    skip?: number
    distinct?: ReviewItemScalarFieldEnum | ReviewItemScalarFieldEnum[]
  }

  /**
   * ReviewItem create
   */
  export type ReviewItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * The data needed to create a ReviewItem.
     */
    data: XOR<ReviewItemCreateInput, ReviewItemUncheckedCreateInput>
  }

  /**
   * ReviewItem createMany
   */
  export type ReviewItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReviewItems.
     */
    data: ReviewItemCreateManyInput | ReviewItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReviewItem createManyAndReturn
   */
  export type ReviewItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ReviewItems.
     */
    data: ReviewItemCreateManyInput | ReviewItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ReviewItem update
   */
  export type ReviewItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * The data needed to update a ReviewItem.
     */
    data: XOR<ReviewItemUpdateInput, ReviewItemUncheckedUpdateInput>
    /**
     * Choose, which ReviewItem to update.
     */
    where: ReviewItemWhereUniqueInput
  }

  /**
   * ReviewItem updateMany
   */
  export type ReviewItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReviewItems.
     */
    data: XOR<ReviewItemUpdateManyMutationInput, ReviewItemUncheckedUpdateManyInput>
    /**
     * Filter which ReviewItems to update
     */
    where?: ReviewItemWhereInput
  }

  /**
   * ReviewItem upsert
   */
  export type ReviewItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * The filter to search for the ReviewItem to update in case it exists.
     */
    where: ReviewItemWhereUniqueInput
    /**
     * In case the ReviewItem found by the `where` argument doesn't exist, create a new ReviewItem with this data.
     */
    create: XOR<ReviewItemCreateInput, ReviewItemUncheckedCreateInput>
    /**
     * In case the ReviewItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReviewItemUpdateInput, ReviewItemUncheckedUpdateInput>
  }

  /**
   * ReviewItem delete
   */
  export type ReviewItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
    /**
     * Filter which ReviewItem to delete.
     */
    where: ReviewItemWhereUniqueInput
  }

  /**
   * ReviewItem deleteMany
   */
  export type ReviewItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReviewItems to delete
     */
    where?: ReviewItemWhereInput
  }

  /**
   * ReviewItem without action
   */
  export type ReviewItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReviewItem
     */
    select?: ReviewItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReviewItemInclude<ExtArgs> | null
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


  export const PartnerScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    type: 'type',
    status: 'status',
    groupId: 'groupId',
    isApporteur: 'isApporteur',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PartnerScalarFieldEnum = (typeof PartnerScalarFieldEnum)[keyof typeof PartnerScalarFieldEnum]


  export const PartnerAppetiteScalarFieldEnum: {
    id: 'id',
    partnerId: 'partnerId',
    branch: 'branch',
    category: 'category',
    guarantee: 'guarantee',
    retention: 'retention',
    treatyCapacity: 'treatyCapacity',
    autoCapacity: 'autoCapacity',
    active: 'active',
    createdAt: 'createdAt'
  };

  export type PartnerAppetiteScalarFieldEnum = (typeof PartnerAppetiteScalarFieldEnum)[keyof typeof PartnerAppetiteScalarFieldEnum]


  export const PartnerTreatyScalarFieldEnum: {
    id: 'id',
    partnerId: 'partnerId',
    branch: 'branch',
    type: 'type',
    limits: 'limits',
    activeFrom: 'activeFrom',
    activeTo: 'activeTo',
    createdAt: 'createdAt'
  };

  export type PartnerTreatyScalarFieldEnum = (typeof PartnerTreatyScalarFieldEnum)[keyof typeof PartnerTreatyScalarFieldEnum]


  export const LeaderRegistryEntryScalarFieldEnum: {
    id: 'id',
    partnerId: 'partnerId',
    branch: 'branch',
    category: 'category',
    active: 'active',
    designatedAt: 'designatedAt',
    designatedBy: 'designatedBy'
  };

  export type LeaderRegistryEntryScalarFieldEnum = (typeof LeaderRegistryEntryScalarFieldEnum)[keyof typeof LeaderRegistryEntryScalarFieldEnum]


  export const PartnerConflictScalarFieldEnum: {
    id: 'id',
    partnerId: 'partnerId',
    linkedEntity: 'linkedEntity',
    type: 'type',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type PartnerConflictScalarFieldEnum = (typeof PartnerConflictScalarFieldEnum)[keyof typeof PartnerConflictScalarFieldEnum]


  export const ParameterScalarFieldEnum: {
    id: 'id',
    code: 'code',
    branch: 'branch',
    value: 'value',
    version: 'version',
    active: 'active',
    createdBy: 'createdBy',
    createdAt: 'createdAt'
  };

  export type ParameterScalarFieldEnum = (typeof ParameterScalarFieldEnum)[keyof typeof ParameterScalarFieldEnum]


  export const DelayBudgetScalarFieldEnum: {
    id: 'id',
    branch: 'branch',
    code: 'code',
    value: 'value',
    version: 'version',
    active: 'active',
    createdAt: 'createdAt'
  };

  export type DelayBudgetScalarFieldEnum = (typeof DelayBudgetScalarFieldEnum)[keyof typeof DelayBudgetScalarFieldEnum]


  export const CoherenceRuleScalarFieldEnum: {
    id: 'id',
    code: 'code',
    expression: 'expression',
    description: 'description',
    active: 'active',
    createdAt: 'createdAt'
  };

  export type CoherenceRuleScalarFieldEnum = (typeof CoherenceRuleScalarFieldEnum)[keyof typeof CoherenceRuleScalarFieldEnum]


  export const ReviewCampaignScalarFieldEnum: {
    id: 'id',
    code: 'code',
    status: 'status',
    scheduledAt: 'scheduledAt',
    completedAt: 'completedAt',
    createdBy: 'createdBy',
    createdAt: 'createdAt'
  };

  export type ReviewCampaignScalarFieldEnum = (typeof ReviewCampaignScalarFieldEnum)[keyof typeof ReviewCampaignScalarFieldEnum]


  export const ReviewItemScalarFieldEnum: {
    id: 'id',
    campaignId: 'campaignId',
    parameterCode: 'parameterCode',
    branch: 'branch',
    decision: 'decision',
    decidedBy: 'decidedBy',
    decidedAt: 'decidedAt'
  };

  export type ReviewItemScalarFieldEnum = (typeof ReviewItemScalarFieldEnum)[keyof typeof ReviewItemScalarFieldEnum]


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
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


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


  export type PartnerWhereInput = {
    AND?: PartnerWhereInput | PartnerWhereInput[]
    OR?: PartnerWhereInput[]
    NOT?: PartnerWhereInput | PartnerWhereInput[]
    id?: StringFilter<"Partner"> | string
    code?: StringFilter<"Partner"> | string
    name?: StringFilter<"Partner"> | string
    type?: StringFilter<"Partner"> | string
    status?: StringFilter<"Partner"> | string
    groupId?: StringNullableFilter<"Partner"> | string | null
    isApporteur?: BoolFilter<"Partner"> | boolean
    createdAt?: DateTimeFilter<"Partner"> | Date | string
    updatedAt?: DateTimeFilter<"Partner"> | Date | string
    appetites?: PartnerAppetiteListRelationFilter
    treaties?: PartnerTreatyListRelationFilter
    conflicts?: PartnerConflictListRelationFilter
    leaders?: LeaderRegistryEntryListRelationFilter
  }

  export type PartnerOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    type?: SortOrder
    status?: SortOrder
    groupId?: SortOrderInput | SortOrder
    isApporteur?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    appetites?: PartnerAppetiteOrderByRelationAggregateInput
    treaties?: PartnerTreatyOrderByRelationAggregateInput
    conflicts?: PartnerConflictOrderByRelationAggregateInput
    leaders?: LeaderRegistryEntryOrderByRelationAggregateInput
  }

  export type PartnerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: PartnerWhereInput | PartnerWhereInput[]
    OR?: PartnerWhereInput[]
    NOT?: PartnerWhereInput | PartnerWhereInput[]
    name?: StringFilter<"Partner"> | string
    type?: StringFilter<"Partner"> | string
    status?: StringFilter<"Partner"> | string
    groupId?: StringNullableFilter<"Partner"> | string | null
    isApporteur?: BoolFilter<"Partner"> | boolean
    createdAt?: DateTimeFilter<"Partner"> | Date | string
    updatedAt?: DateTimeFilter<"Partner"> | Date | string
    appetites?: PartnerAppetiteListRelationFilter
    treaties?: PartnerTreatyListRelationFilter
    conflicts?: PartnerConflictListRelationFilter
    leaders?: LeaderRegistryEntryListRelationFilter
  }, "id" | "code">

  export type PartnerOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    type?: SortOrder
    status?: SortOrder
    groupId?: SortOrderInput | SortOrder
    isApporteur?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PartnerCountOrderByAggregateInput
    _max?: PartnerMaxOrderByAggregateInput
    _min?: PartnerMinOrderByAggregateInput
  }

  export type PartnerScalarWhereWithAggregatesInput = {
    AND?: PartnerScalarWhereWithAggregatesInput | PartnerScalarWhereWithAggregatesInput[]
    OR?: PartnerScalarWhereWithAggregatesInput[]
    NOT?: PartnerScalarWhereWithAggregatesInput | PartnerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Partner"> | string
    code?: StringWithAggregatesFilter<"Partner"> | string
    name?: StringWithAggregatesFilter<"Partner"> | string
    type?: StringWithAggregatesFilter<"Partner"> | string
    status?: StringWithAggregatesFilter<"Partner"> | string
    groupId?: StringNullableWithAggregatesFilter<"Partner"> | string | null
    isApporteur?: BoolWithAggregatesFilter<"Partner"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Partner"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Partner"> | Date | string
  }

  export type PartnerAppetiteWhereInput = {
    AND?: PartnerAppetiteWhereInput | PartnerAppetiteWhereInput[]
    OR?: PartnerAppetiteWhereInput[]
    NOT?: PartnerAppetiteWhereInput | PartnerAppetiteWhereInput[]
    id?: StringFilter<"PartnerAppetite"> | string
    partnerId?: StringFilter<"PartnerAppetite"> | string
    branch?: StringFilter<"PartnerAppetite"> | string
    category?: StringFilter<"PartnerAppetite"> | string
    guarantee?: StringFilter<"PartnerAppetite"> | string
    retention?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    active?: BoolFilter<"PartnerAppetite"> | boolean
    createdAt?: DateTimeFilter<"PartnerAppetite"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }

  export type PartnerAppetiteOrderByWithRelationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    guarantee?: SortOrder
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    partner?: PartnerOrderByWithRelationInput
  }

  export type PartnerAppetiteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    partnerId_branch_category_guarantee?: PartnerAppetitePartnerIdBranchCategoryGuaranteeCompoundUniqueInput
    AND?: PartnerAppetiteWhereInput | PartnerAppetiteWhereInput[]
    OR?: PartnerAppetiteWhereInput[]
    NOT?: PartnerAppetiteWhereInput | PartnerAppetiteWhereInput[]
    partnerId?: StringFilter<"PartnerAppetite"> | string
    branch?: StringFilter<"PartnerAppetite"> | string
    category?: StringFilter<"PartnerAppetite"> | string
    guarantee?: StringFilter<"PartnerAppetite"> | string
    retention?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    active?: BoolFilter<"PartnerAppetite"> | boolean
    createdAt?: DateTimeFilter<"PartnerAppetite"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }, "id" | "partnerId_branch_category_guarantee">

  export type PartnerAppetiteOrderByWithAggregationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    guarantee?: SortOrder
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    _count?: PartnerAppetiteCountOrderByAggregateInput
    _avg?: PartnerAppetiteAvgOrderByAggregateInput
    _max?: PartnerAppetiteMaxOrderByAggregateInput
    _min?: PartnerAppetiteMinOrderByAggregateInput
    _sum?: PartnerAppetiteSumOrderByAggregateInput
  }

  export type PartnerAppetiteScalarWhereWithAggregatesInput = {
    AND?: PartnerAppetiteScalarWhereWithAggregatesInput | PartnerAppetiteScalarWhereWithAggregatesInput[]
    OR?: PartnerAppetiteScalarWhereWithAggregatesInput[]
    NOT?: PartnerAppetiteScalarWhereWithAggregatesInput | PartnerAppetiteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PartnerAppetite"> | string
    partnerId?: StringWithAggregatesFilter<"PartnerAppetite"> | string
    branch?: StringWithAggregatesFilter<"PartnerAppetite"> | string
    category?: StringWithAggregatesFilter<"PartnerAppetite"> | string
    guarantee?: StringWithAggregatesFilter<"PartnerAppetite"> | string
    retention?: DecimalWithAggregatesFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalWithAggregatesFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalWithAggregatesFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    active?: BoolWithAggregatesFilter<"PartnerAppetite"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PartnerAppetite"> | Date | string
  }

  export type PartnerTreatyWhereInput = {
    AND?: PartnerTreatyWhereInput | PartnerTreatyWhereInput[]
    OR?: PartnerTreatyWhereInput[]
    NOT?: PartnerTreatyWhereInput | PartnerTreatyWhereInput[]
    id?: StringFilter<"PartnerTreaty"> | string
    partnerId?: StringFilter<"PartnerTreaty"> | string
    branch?: StringFilter<"PartnerTreaty"> | string
    type?: StringFilter<"PartnerTreaty"> | string
    limits?: JsonFilter<"PartnerTreaty">
    activeFrom?: DateTimeFilter<"PartnerTreaty"> | Date | string
    activeTo?: DateTimeNullableFilter<"PartnerTreaty"> | Date | string | null
    createdAt?: DateTimeFilter<"PartnerTreaty"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }

  export type PartnerTreatyOrderByWithRelationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    type?: SortOrder
    limits?: SortOrder
    activeFrom?: SortOrder
    activeTo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    partner?: PartnerOrderByWithRelationInput
  }

  export type PartnerTreatyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PartnerTreatyWhereInput | PartnerTreatyWhereInput[]
    OR?: PartnerTreatyWhereInput[]
    NOT?: PartnerTreatyWhereInput | PartnerTreatyWhereInput[]
    partnerId?: StringFilter<"PartnerTreaty"> | string
    branch?: StringFilter<"PartnerTreaty"> | string
    type?: StringFilter<"PartnerTreaty"> | string
    limits?: JsonFilter<"PartnerTreaty">
    activeFrom?: DateTimeFilter<"PartnerTreaty"> | Date | string
    activeTo?: DateTimeNullableFilter<"PartnerTreaty"> | Date | string | null
    createdAt?: DateTimeFilter<"PartnerTreaty"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }, "id">

  export type PartnerTreatyOrderByWithAggregationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    type?: SortOrder
    limits?: SortOrder
    activeFrom?: SortOrder
    activeTo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PartnerTreatyCountOrderByAggregateInput
    _max?: PartnerTreatyMaxOrderByAggregateInput
    _min?: PartnerTreatyMinOrderByAggregateInput
  }

  export type PartnerTreatyScalarWhereWithAggregatesInput = {
    AND?: PartnerTreatyScalarWhereWithAggregatesInput | PartnerTreatyScalarWhereWithAggregatesInput[]
    OR?: PartnerTreatyScalarWhereWithAggregatesInput[]
    NOT?: PartnerTreatyScalarWhereWithAggregatesInput | PartnerTreatyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PartnerTreaty"> | string
    partnerId?: StringWithAggregatesFilter<"PartnerTreaty"> | string
    branch?: StringWithAggregatesFilter<"PartnerTreaty"> | string
    type?: StringWithAggregatesFilter<"PartnerTreaty"> | string
    limits?: JsonWithAggregatesFilter<"PartnerTreaty">
    activeFrom?: DateTimeWithAggregatesFilter<"PartnerTreaty"> | Date | string
    activeTo?: DateTimeNullableWithAggregatesFilter<"PartnerTreaty"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PartnerTreaty"> | Date | string
  }

  export type LeaderRegistryEntryWhereInput = {
    AND?: LeaderRegistryEntryWhereInput | LeaderRegistryEntryWhereInput[]
    OR?: LeaderRegistryEntryWhereInput[]
    NOT?: LeaderRegistryEntryWhereInput | LeaderRegistryEntryWhereInput[]
    id?: StringFilter<"LeaderRegistryEntry"> | string
    partnerId?: StringFilter<"LeaderRegistryEntry"> | string
    branch?: StringFilter<"LeaderRegistryEntry"> | string
    category?: StringFilter<"LeaderRegistryEntry"> | string
    active?: BoolFilter<"LeaderRegistryEntry"> | boolean
    designatedAt?: DateTimeFilter<"LeaderRegistryEntry"> | Date | string
    designatedBy?: StringFilter<"LeaderRegistryEntry"> | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }

  export type LeaderRegistryEntryOrderByWithRelationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    active?: SortOrder
    designatedAt?: SortOrder
    designatedBy?: SortOrder
    partner?: PartnerOrderByWithRelationInput
  }

  export type LeaderRegistryEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    partnerId_branch_category?: LeaderRegistryEntryPartnerIdBranchCategoryCompoundUniqueInput
    AND?: LeaderRegistryEntryWhereInput | LeaderRegistryEntryWhereInput[]
    OR?: LeaderRegistryEntryWhereInput[]
    NOT?: LeaderRegistryEntryWhereInput | LeaderRegistryEntryWhereInput[]
    partnerId?: StringFilter<"LeaderRegistryEntry"> | string
    branch?: StringFilter<"LeaderRegistryEntry"> | string
    category?: StringFilter<"LeaderRegistryEntry"> | string
    active?: BoolFilter<"LeaderRegistryEntry"> | boolean
    designatedAt?: DateTimeFilter<"LeaderRegistryEntry"> | Date | string
    designatedBy?: StringFilter<"LeaderRegistryEntry"> | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }, "id" | "partnerId_branch_category">

  export type LeaderRegistryEntryOrderByWithAggregationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    active?: SortOrder
    designatedAt?: SortOrder
    designatedBy?: SortOrder
    _count?: LeaderRegistryEntryCountOrderByAggregateInput
    _max?: LeaderRegistryEntryMaxOrderByAggregateInput
    _min?: LeaderRegistryEntryMinOrderByAggregateInput
  }

  export type LeaderRegistryEntryScalarWhereWithAggregatesInput = {
    AND?: LeaderRegistryEntryScalarWhereWithAggregatesInput | LeaderRegistryEntryScalarWhereWithAggregatesInput[]
    OR?: LeaderRegistryEntryScalarWhereWithAggregatesInput[]
    NOT?: LeaderRegistryEntryScalarWhereWithAggregatesInput | LeaderRegistryEntryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LeaderRegistryEntry"> | string
    partnerId?: StringWithAggregatesFilter<"LeaderRegistryEntry"> | string
    branch?: StringWithAggregatesFilter<"LeaderRegistryEntry"> | string
    category?: StringWithAggregatesFilter<"LeaderRegistryEntry"> | string
    active?: BoolWithAggregatesFilter<"LeaderRegistryEntry"> | boolean
    designatedAt?: DateTimeWithAggregatesFilter<"LeaderRegistryEntry"> | Date | string
    designatedBy?: StringWithAggregatesFilter<"LeaderRegistryEntry"> | string
  }

  export type PartnerConflictWhereInput = {
    AND?: PartnerConflictWhereInput | PartnerConflictWhereInput[]
    OR?: PartnerConflictWhereInput[]
    NOT?: PartnerConflictWhereInput | PartnerConflictWhereInput[]
    id?: StringFilter<"PartnerConflict"> | string
    partnerId?: StringFilter<"PartnerConflict"> | string
    linkedEntity?: StringFilter<"PartnerConflict"> | string
    type?: StringFilter<"PartnerConflict"> | string
    description?: StringNullableFilter<"PartnerConflict"> | string | null
    createdAt?: DateTimeFilter<"PartnerConflict"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }

  export type PartnerConflictOrderByWithRelationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    linkedEntity?: SortOrder
    type?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    partner?: PartnerOrderByWithRelationInput
  }

  export type PartnerConflictWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PartnerConflictWhereInput | PartnerConflictWhereInput[]
    OR?: PartnerConflictWhereInput[]
    NOT?: PartnerConflictWhereInput | PartnerConflictWhereInput[]
    partnerId?: StringFilter<"PartnerConflict"> | string
    linkedEntity?: StringFilter<"PartnerConflict"> | string
    type?: StringFilter<"PartnerConflict"> | string
    description?: StringNullableFilter<"PartnerConflict"> | string | null
    createdAt?: DateTimeFilter<"PartnerConflict"> | Date | string
    partner?: XOR<PartnerRelationFilter, PartnerWhereInput>
  }, "id">

  export type PartnerConflictOrderByWithAggregationInput = {
    id?: SortOrder
    partnerId?: SortOrder
    linkedEntity?: SortOrder
    type?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PartnerConflictCountOrderByAggregateInput
    _max?: PartnerConflictMaxOrderByAggregateInput
    _min?: PartnerConflictMinOrderByAggregateInput
  }

  export type PartnerConflictScalarWhereWithAggregatesInput = {
    AND?: PartnerConflictScalarWhereWithAggregatesInput | PartnerConflictScalarWhereWithAggregatesInput[]
    OR?: PartnerConflictScalarWhereWithAggregatesInput[]
    NOT?: PartnerConflictScalarWhereWithAggregatesInput | PartnerConflictScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PartnerConflict"> | string
    partnerId?: StringWithAggregatesFilter<"PartnerConflict"> | string
    linkedEntity?: StringWithAggregatesFilter<"PartnerConflict"> | string
    type?: StringWithAggregatesFilter<"PartnerConflict"> | string
    description?: StringNullableWithAggregatesFilter<"PartnerConflict"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PartnerConflict"> | Date | string
  }

  export type ParameterWhereInput = {
    AND?: ParameterWhereInput | ParameterWhereInput[]
    OR?: ParameterWhereInput[]
    NOT?: ParameterWhereInput | ParameterWhereInput[]
    id?: StringFilter<"Parameter"> | string
    code?: StringFilter<"Parameter"> | string
    branch?: StringNullableFilter<"Parameter"> | string | null
    value?: JsonFilter<"Parameter">
    version?: IntFilter<"Parameter"> | number
    active?: BoolFilter<"Parameter"> | boolean
    createdBy?: StringFilter<"Parameter"> | string
    createdAt?: DateTimeFilter<"Parameter"> | Date | string
  }

  export type ParameterOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    branch?: SortOrderInput | SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ParameterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code_branch_version?: ParameterCodeBranchVersionCompoundUniqueInput
    AND?: ParameterWhereInput | ParameterWhereInput[]
    OR?: ParameterWhereInput[]
    NOT?: ParameterWhereInput | ParameterWhereInput[]
    code?: StringFilter<"Parameter"> | string
    branch?: StringNullableFilter<"Parameter"> | string | null
    value?: JsonFilter<"Parameter">
    version?: IntFilter<"Parameter"> | number
    active?: BoolFilter<"Parameter"> | boolean
    createdBy?: StringFilter<"Parameter"> | string
    createdAt?: DateTimeFilter<"Parameter"> | Date | string
  }, "id" | "code_branch_version">

  export type ParameterOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    branch?: SortOrderInput | SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    _count?: ParameterCountOrderByAggregateInput
    _avg?: ParameterAvgOrderByAggregateInput
    _max?: ParameterMaxOrderByAggregateInput
    _min?: ParameterMinOrderByAggregateInput
    _sum?: ParameterSumOrderByAggregateInput
  }

  export type ParameterScalarWhereWithAggregatesInput = {
    AND?: ParameterScalarWhereWithAggregatesInput | ParameterScalarWhereWithAggregatesInput[]
    OR?: ParameterScalarWhereWithAggregatesInput[]
    NOT?: ParameterScalarWhereWithAggregatesInput | ParameterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Parameter"> | string
    code?: StringWithAggregatesFilter<"Parameter"> | string
    branch?: StringNullableWithAggregatesFilter<"Parameter"> | string | null
    value?: JsonWithAggregatesFilter<"Parameter">
    version?: IntWithAggregatesFilter<"Parameter"> | number
    active?: BoolWithAggregatesFilter<"Parameter"> | boolean
    createdBy?: StringWithAggregatesFilter<"Parameter"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Parameter"> | Date | string
  }

  export type DelayBudgetWhereInput = {
    AND?: DelayBudgetWhereInput | DelayBudgetWhereInput[]
    OR?: DelayBudgetWhereInput[]
    NOT?: DelayBudgetWhereInput | DelayBudgetWhereInput[]
    id?: StringFilter<"DelayBudget"> | string
    branch?: StringFilter<"DelayBudget"> | string
    code?: StringFilter<"DelayBudget"> | string
    value?: IntFilter<"DelayBudget"> | number
    version?: IntFilter<"DelayBudget"> | number
    active?: BoolFilter<"DelayBudget"> | boolean
    createdAt?: DateTimeFilter<"DelayBudget"> | Date | string
  }

  export type DelayBudgetOrderByWithRelationInput = {
    id?: SortOrder
    branch?: SortOrder
    code?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type DelayBudgetWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    branch_code_version?: DelayBudgetBranchCodeVersionCompoundUniqueInput
    AND?: DelayBudgetWhereInput | DelayBudgetWhereInput[]
    OR?: DelayBudgetWhereInput[]
    NOT?: DelayBudgetWhereInput | DelayBudgetWhereInput[]
    branch?: StringFilter<"DelayBudget"> | string
    code?: StringFilter<"DelayBudget"> | string
    value?: IntFilter<"DelayBudget"> | number
    version?: IntFilter<"DelayBudget"> | number
    active?: BoolFilter<"DelayBudget"> | boolean
    createdAt?: DateTimeFilter<"DelayBudget"> | Date | string
  }, "id" | "branch_code_version">

  export type DelayBudgetOrderByWithAggregationInput = {
    id?: SortOrder
    branch?: SortOrder
    code?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    _count?: DelayBudgetCountOrderByAggregateInput
    _avg?: DelayBudgetAvgOrderByAggregateInput
    _max?: DelayBudgetMaxOrderByAggregateInput
    _min?: DelayBudgetMinOrderByAggregateInput
    _sum?: DelayBudgetSumOrderByAggregateInput
  }

  export type DelayBudgetScalarWhereWithAggregatesInput = {
    AND?: DelayBudgetScalarWhereWithAggregatesInput | DelayBudgetScalarWhereWithAggregatesInput[]
    OR?: DelayBudgetScalarWhereWithAggregatesInput[]
    NOT?: DelayBudgetScalarWhereWithAggregatesInput | DelayBudgetScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DelayBudget"> | string
    branch?: StringWithAggregatesFilter<"DelayBudget"> | string
    code?: StringWithAggregatesFilter<"DelayBudget"> | string
    value?: IntWithAggregatesFilter<"DelayBudget"> | number
    version?: IntWithAggregatesFilter<"DelayBudget"> | number
    active?: BoolWithAggregatesFilter<"DelayBudget"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"DelayBudget"> | Date | string
  }

  export type CoherenceRuleWhereInput = {
    AND?: CoherenceRuleWhereInput | CoherenceRuleWhereInput[]
    OR?: CoherenceRuleWhereInput[]
    NOT?: CoherenceRuleWhereInput | CoherenceRuleWhereInput[]
    id?: StringFilter<"CoherenceRule"> | string
    code?: StringFilter<"CoherenceRule"> | string
    expression?: StringFilter<"CoherenceRule"> | string
    description?: StringNullableFilter<"CoherenceRule"> | string | null
    active?: BoolFilter<"CoherenceRule"> | boolean
    createdAt?: DateTimeFilter<"CoherenceRule"> | Date | string
  }

  export type CoherenceRuleOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    expression?: SortOrder
    description?: SortOrderInput | SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CoherenceRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: CoherenceRuleWhereInput | CoherenceRuleWhereInput[]
    OR?: CoherenceRuleWhereInput[]
    NOT?: CoherenceRuleWhereInput | CoherenceRuleWhereInput[]
    expression?: StringFilter<"CoherenceRule"> | string
    description?: StringNullableFilter<"CoherenceRule"> | string | null
    active?: BoolFilter<"CoherenceRule"> | boolean
    createdAt?: DateTimeFilter<"CoherenceRule"> | Date | string
  }, "id" | "code">

  export type CoherenceRuleOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    expression?: SortOrder
    description?: SortOrderInput | SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    _count?: CoherenceRuleCountOrderByAggregateInput
    _max?: CoherenceRuleMaxOrderByAggregateInput
    _min?: CoherenceRuleMinOrderByAggregateInput
  }

  export type CoherenceRuleScalarWhereWithAggregatesInput = {
    AND?: CoherenceRuleScalarWhereWithAggregatesInput | CoherenceRuleScalarWhereWithAggregatesInput[]
    OR?: CoherenceRuleScalarWhereWithAggregatesInput[]
    NOT?: CoherenceRuleScalarWhereWithAggregatesInput | CoherenceRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CoherenceRule"> | string
    code?: StringWithAggregatesFilter<"CoherenceRule"> | string
    expression?: StringWithAggregatesFilter<"CoherenceRule"> | string
    description?: StringNullableWithAggregatesFilter<"CoherenceRule"> | string | null
    active?: BoolWithAggregatesFilter<"CoherenceRule"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"CoherenceRule"> | Date | string
  }

  export type ReviewCampaignWhereInput = {
    AND?: ReviewCampaignWhereInput | ReviewCampaignWhereInput[]
    OR?: ReviewCampaignWhereInput[]
    NOT?: ReviewCampaignWhereInput | ReviewCampaignWhereInput[]
    id?: StringFilter<"ReviewCampaign"> | string
    code?: StringFilter<"ReviewCampaign"> | string
    status?: StringFilter<"ReviewCampaign"> | string
    scheduledAt?: DateTimeFilter<"ReviewCampaign"> | Date | string
    completedAt?: DateTimeNullableFilter<"ReviewCampaign"> | Date | string | null
    createdBy?: StringFilter<"ReviewCampaign"> | string
    createdAt?: DateTimeFilter<"ReviewCampaign"> | Date | string
    items?: ReviewItemListRelationFilter
  }

  export type ReviewCampaignOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    items?: ReviewItemOrderByRelationAggregateInput
  }

  export type ReviewCampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: ReviewCampaignWhereInput | ReviewCampaignWhereInput[]
    OR?: ReviewCampaignWhereInput[]
    NOT?: ReviewCampaignWhereInput | ReviewCampaignWhereInput[]
    status?: StringFilter<"ReviewCampaign"> | string
    scheduledAt?: DateTimeFilter<"ReviewCampaign"> | Date | string
    completedAt?: DateTimeNullableFilter<"ReviewCampaign"> | Date | string | null
    createdBy?: StringFilter<"ReviewCampaign"> | string
    createdAt?: DateTimeFilter<"ReviewCampaign"> | Date | string
    items?: ReviewItemListRelationFilter
  }, "id" | "code">

  export type ReviewCampaignOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    _count?: ReviewCampaignCountOrderByAggregateInput
    _max?: ReviewCampaignMaxOrderByAggregateInput
    _min?: ReviewCampaignMinOrderByAggregateInput
  }

  export type ReviewCampaignScalarWhereWithAggregatesInput = {
    AND?: ReviewCampaignScalarWhereWithAggregatesInput | ReviewCampaignScalarWhereWithAggregatesInput[]
    OR?: ReviewCampaignScalarWhereWithAggregatesInput[]
    NOT?: ReviewCampaignScalarWhereWithAggregatesInput | ReviewCampaignScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ReviewCampaign"> | string
    code?: StringWithAggregatesFilter<"ReviewCampaign"> | string
    status?: StringWithAggregatesFilter<"ReviewCampaign"> | string
    scheduledAt?: DateTimeWithAggregatesFilter<"ReviewCampaign"> | Date | string
    completedAt?: DateTimeNullableWithAggregatesFilter<"ReviewCampaign"> | Date | string | null
    createdBy?: StringWithAggregatesFilter<"ReviewCampaign"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ReviewCampaign"> | Date | string
  }

  export type ReviewItemWhereInput = {
    AND?: ReviewItemWhereInput | ReviewItemWhereInput[]
    OR?: ReviewItemWhereInput[]
    NOT?: ReviewItemWhereInput | ReviewItemWhereInput[]
    id?: StringFilter<"ReviewItem"> | string
    campaignId?: StringFilter<"ReviewItem"> | string
    parameterCode?: StringFilter<"ReviewItem"> | string
    branch?: StringNullableFilter<"ReviewItem"> | string | null
    decision?: StringNullableFilter<"ReviewItem"> | string | null
    decidedBy?: StringNullableFilter<"ReviewItem"> | string | null
    decidedAt?: DateTimeNullableFilter<"ReviewItem"> | Date | string | null
    campaign?: XOR<ReviewCampaignRelationFilter, ReviewCampaignWhereInput>
  }

  export type ReviewItemOrderByWithRelationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    parameterCode?: SortOrder
    branch?: SortOrderInput | SortOrder
    decision?: SortOrderInput | SortOrder
    decidedBy?: SortOrderInput | SortOrder
    decidedAt?: SortOrderInput | SortOrder
    campaign?: ReviewCampaignOrderByWithRelationInput
  }

  export type ReviewItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ReviewItemWhereInput | ReviewItemWhereInput[]
    OR?: ReviewItemWhereInput[]
    NOT?: ReviewItemWhereInput | ReviewItemWhereInput[]
    campaignId?: StringFilter<"ReviewItem"> | string
    parameterCode?: StringFilter<"ReviewItem"> | string
    branch?: StringNullableFilter<"ReviewItem"> | string | null
    decision?: StringNullableFilter<"ReviewItem"> | string | null
    decidedBy?: StringNullableFilter<"ReviewItem"> | string | null
    decidedAt?: DateTimeNullableFilter<"ReviewItem"> | Date | string | null
    campaign?: XOR<ReviewCampaignRelationFilter, ReviewCampaignWhereInput>
  }, "id">

  export type ReviewItemOrderByWithAggregationInput = {
    id?: SortOrder
    campaignId?: SortOrder
    parameterCode?: SortOrder
    branch?: SortOrderInput | SortOrder
    decision?: SortOrderInput | SortOrder
    decidedBy?: SortOrderInput | SortOrder
    decidedAt?: SortOrderInput | SortOrder
    _count?: ReviewItemCountOrderByAggregateInput
    _max?: ReviewItemMaxOrderByAggregateInput
    _min?: ReviewItemMinOrderByAggregateInput
  }

  export type ReviewItemScalarWhereWithAggregatesInput = {
    AND?: ReviewItemScalarWhereWithAggregatesInput | ReviewItemScalarWhereWithAggregatesInput[]
    OR?: ReviewItemScalarWhereWithAggregatesInput[]
    NOT?: ReviewItemScalarWhereWithAggregatesInput | ReviewItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ReviewItem"> | string
    campaignId?: StringWithAggregatesFilter<"ReviewItem"> | string
    parameterCode?: StringWithAggregatesFilter<"ReviewItem"> | string
    branch?: StringNullableWithAggregatesFilter<"ReviewItem"> | string | null
    decision?: StringNullableWithAggregatesFilter<"ReviewItem"> | string | null
    decidedBy?: StringNullableWithAggregatesFilter<"ReviewItem"> | string | null
    decidedAt?: DateTimeNullableWithAggregatesFilter<"ReviewItem"> | Date | string | null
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

  export type PartnerCreateInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteUncheckedCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyUncheckedCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictUncheckedCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryUncheckedCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUncheckedUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUncheckedUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUncheckedUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerCreateManyInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PartnerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteCreateInput = {
    id?: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
    partner: PartnerCreateNestedOneWithoutAppetitesInput
  }

  export type PartnerAppetiteUncheckedCreateInput = {
    id?: string
    partnerId: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
  }

  export type PartnerAppetiteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    partner?: PartnerUpdateOneRequiredWithoutAppetitesNestedInput
  }

  export type PartnerAppetiteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteCreateManyInput = {
    id?: string
    partnerId: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
  }

  export type PartnerAppetiteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyCreateInput = {
    id?: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
    partner: PartnerCreateNestedOneWithoutTreatiesInput
  }

  export type PartnerTreatyUncheckedCreateInput = {
    id?: string
    partnerId: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
  }

  export type PartnerTreatyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    partner?: PartnerUpdateOneRequiredWithoutTreatiesNestedInput
  }

  export type PartnerTreatyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyCreateManyInput = {
    id?: string
    partnerId: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
  }

  export type PartnerTreatyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderRegistryEntryCreateInput = {
    id?: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
    partner: PartnerCreateNestedOneWithoutLeadersInput
  }

  export type LeaderRegistryEntryUncheckedCreateInput = {
    id?: string
    partnerId: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
  }

  export type LeaderRegistryEntryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
    partner?: PartnerUpdateOneRequiredWithoutLeadersNestedInput
  }

  export type LeaderRegistryEntryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderRegistryEntryCreateManyInput = {
    id?: string
    partnerId: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
  }

  export type LeaderRegistryEntryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderRegistryEntryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type PartnerConflictCreateInput = {
    id?: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
    partner: PartnerCreateNestedOneWithoutConflictsInput
  }

  export type PartnerConflictUncheckedCreateInput = {
    id?: string
    partnerId: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
  }

  export type PartnerConflictUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    partner?: PartnerUpdateOneRequiredWithoutConflictsNestedInput
  }

  export type PartnerConflictUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerConflictCreateManyInput = {
    id?: string
    partnerId: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
  }

  export type PartnerConflictUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerConflictUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    partnerId?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParameterCreateInput = {
    id?: string
    code: string
    branch?: string | null
    value: JsonNullValueInput | InputJsonValue
    version?: number
    active?: boolean
    createdBy: string
    createdAt?: Date | string
  }

  export type ParameterUncheckedCreateInput = {
    id?: string
    code: string
    branch?: string | null
    value: JsonNullValueInput | InputJsonValue
    version?: number
    active?: boolean
    createdBy: string
    createdAt?: Date | string
  }

  export type ParameterUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    value?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParameterUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    value?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParameterCreateManyInput = {
    id?: string
    code: string
    branch?: string | null
    value: JsonNullValueInput | InputJsonValue
    version?: number
    active?: boolean
    createdBy: string
    createdAt?: Date | string
  }

  export type ParameterUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    value?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParameterUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    value?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelayBudgetCreateInput = {
    id?: string
    branch: string
    code: string
    value: number
    version?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type DelayBudgetUncheckedCreateInput = {
    id?: string
    branch: string
    code: string
    value: number
    version?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type DelayBudgetUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelayBudgetUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelayBudgetCreateManyInput = {
    id?: string
    branch: string
    code: string
    value: number
    version?: number
    active?: boolean
    createdAt?: Date | string
  }

  export type DelayBudgetUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelayBudgetUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    value?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CoherenceRuleCreateInput = {
    id?: string
    code: string
    expression: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
  }

  export type CoherenceRuleUncheckedCreateInput = {
    id?: string
    code: string
    expression: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
  }

  export type CoherenceRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    expression?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CoherenceRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    expression?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CoherenceRuleCreateManyInput = {
    id?: string
    code: string
    expression: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
  }

  export type CoherenceRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    expression?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CoherenceRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    expression?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReviewCampaignCreateInput = {
    id?: string
    code: string
    status?: string
    scheduledAt: Date | string
    completedAt?: Date | string | null
    createdBy: string
    createdAt?: Date | string
    items?: ReviewItemCreateNestedManyWithoutCampaignInput
  }

  export type ReviewCampaignUncheckedCreateInput = {
    id?: string
    code: string
    status?: string
    scheduledAt: Date | string
    completedAt?: Date | string | null
    createdBy: string
    createdAt?: Date | string
    items?: ReviewItemUncheckedCreateNestedManyWithoutCampaignInput
  }

  export type ReviewCampaignUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: ReviewItemUpdateManyWithoutCampaignNestedInput
  }

  export type ReviewCampaignUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: ReviewItemUncheckedUpdateManyWithoutCampaignNestedInput
  }

  export type ReviewCampaignCreateManyInput = {
    id?: string
    code: string
    status?: string
    scheduledAt: Date | string
    completedAt?: Date | string | null
    createdBy: string
    createdAt?: Date | string
  }

  export type ReviewCampaignUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReviewCampaignUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReviewItemCreateInput = {
    id?: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
    campaign: ReviewCampaignCreateNestedOneWithoutItemsInput
  }

  export type ReviewItemUncheckedCreateInput = {
    id?: string
    campaignId: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
  }

  export type ReviewItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    campaign?: ReviewCampaignUpdateOneRequiredWithoutItemsNestedInput
  }

  export type ReviewItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewItemCreateManyInput = {
    id?: string
    campaignId: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
  }

  export type ReviewItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type PartnerAppetiteListRelationFilter = {
    every?: PartnerAppetiteWhereInput
    some?: PartnerAppetiteWhereInput
    none?: PartnerAppetiteWhereInput
  }

  export type PartnerTreatyListRelationFilter = {
    every?: PartnerTreatyWhereInput
    some?: PartnerTreatyWhereInput
    none?: PartnerTreatyWhereInput
  }

  export type PartnerConflictListRelationFilter = {
    every?: PartnerConflictWhereInput
    some?: PartnerConflictWhereInput
    none?: PartnerConflictWhereInput
  }

  export type LeaderRegistryEntryListRelationFilter = {
    every?: LeaderRegistryEntryWhereInput
    some?: LeaderRegistryEntryWhereInput
    none?: LeaderRegistryEntryWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PartnerAppetiteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PartnerTreatyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PartnerConflictOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LeaderRegistryEntryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PartnerCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    type?: SortOrder
    status?: SortOrder
    groupId?: SortOrder
    isApporteur?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PartnerMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    type?: SortOrder
    status?: SortOrder
    groupId?: SortOrder
    isApporteur?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PartnerMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    type?: SortOrder
    status?: SortOrder
    groupId?: SortOrder
    isApporteur?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type PartnerRelationFilter = {
    is?: PartnerWhereInput
    isNot?: PartnerWhereInput
  }

  export type PartnerAppetitePartnerIdBranchCategoryGuaranteeCompoundUniqueInput = {
    partnerId: string
    branch: string
    category: string
    guarantee: string
  }

  export type PartnerAppetiteCountOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    guarantee?: SortOrder
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerAppetiteAvgOrderByAggregateInput = {
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
  }

  export type PartnerAppetiteMaxOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    guarantee?: SortOrder
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerAppetiteMinOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    guarantee?: SortOrder
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerAppetiteSumOrderByAggregateInput = {
    retention?: SortOrder
    treatyCapacity?: SortOrder
    autoCapacity?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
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

  export type PartnerTreatyCountOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    type?: SortOrder
    limits?: SortOrder
    activeFrom?: SortOrder
    activeTo?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerTreatyMaxOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    type?: SortOrder
    activeFrom?: SortOrder
    activeTo?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerTreatyMinOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    type?: SortOrder
    activeFrom?: SortOrder
    activeTo?: SortOrder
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

  export type LeaderRegistryEntryPartnerIdBranchCategoryCompoundUniqueInput = {
    partnerId: string
    branch: string
    category: string
  }

  export type LeaderRegistryEntryCountOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    active?: SortOrder
    designatedAt?: SortOrder
    designatedBy?: SortOrder
  }

  export type LeaderRegistryEntryMaxOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    active?: SortOrder
    designatedAt?: SortOrder
    designatedBy?: SortOrder
  }

  export type LeaderRegistryEntryMinOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    branch?: SortOrder
    category?: SortOrder
    active?: SortOrder
    designatedAt?: SortOrder
    designatedBy?: SortOrder
  }

  export type PartnerConflictCountOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    linkedEntity?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerConflictMaxOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    linkedEntity?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type PartnerConflictMinOrderByAggregateInput = {
    id?: SortOrder
    partnerId?: SortOrder
    linkedEntity?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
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

  export type ParameterCodeBranchVersionCompoundUniqueInput = {
    code: string
    branch: string
    version: number
  }

  export type ParameterCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    branch?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ParameterAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type ParameterMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    branch?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ParameterMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    branch?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ParameterSumOrderByAggregateInput = {
    version?: SortOrder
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

  export type DelayBudgetBranchCodeVersionCompoundUniqueInput = {
    branch: string
    code: string
    version: number
  }

  export type DelayBudgetCountOrderByAggregateInput = {
    id?: SortOrder
    branch?: SortOrder
    code?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type DelayBudgetAvgOrderByAggregateInput = {
    value?: SortOrder
    version?: SortOrder
  }

  export type DelayBudgetMaxOrderByAggregateInput = {
    id?: SortOrder
    branch?: SortOrder
    code?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type DelayBudgetMinOrderByAggregateInput = {
    id?: SortOrder
    branch?: SortOrder
    code?: SortOrder
    value?: SortOrder
    version?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type DelayBudgetSumOrderByAggregateInput = {
    value?: SortOrder
    version?: SortOrder
  }

  export type CoherenceRuleCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    expression?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CoherenceRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    expression?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type CoherenceRuleMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    expression?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
  }

  export type ReviewItemListRelationFilter = {
    every?: ReviewItemWhereInput
    some?: ReviewItemWhereInput
    none?: ReviewItemWhereInput
  }

  export type ReviewItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReviewCampaignCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ReviewCampaignMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ReviewCampaignMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    status?: SortOrder
    scheduledAt?: SortOrder
    completedAt?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
  }

  export type ReviewCampaignRelationFilter = {
    is?: ReviewCampaignWhereInput
    isNot?: ReviewCampaignWhereInput
  }

  export type ReviewItemCountOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    parameterCode?: SortOrder
    branch?: SortOrder
    decision?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
  }

  export type ReviewItemMaxOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    parameterCode?: SortOrder
    branch?: SortOrder
    decision?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
  }

  export type ReviewItemMinOrderByAggregateInput = {
    id?: SortOrder
    campaignId?: SortOrder
    parameterCode?: SortOrder
    branch?: SortOrder
    decision?: SortOrder
    decidedBy?: SortOrder
    decidedAt?: SortOrder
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

  export type PartnerAppetiteCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput> | PartnerAppetiteCreateWithoutPartnerInput[] | PartnerAppetiteUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerAppetiteCreateOrConnectWithoutPartnerInput | PartnerAppetiteCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerAppetiteCreateManyPartnerInputEnvelope
    connect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
  }

  export type PartnerTreatyCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput> | PartnerTreatyCreateWithoutPartnerInput[] | PartnerTreatyUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerTreatyCreateOrConnectWithoutPartnerInput | PartnerTreatyCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerTreatyCreateManyPartnerInputEnvelope
    connect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
  }

  export type PartnerConflictCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput> | PartnerConflictCreateWithoutPartnerInput[] | PartnerConflictUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerConflictCreateOrConnectWithoutPartnerInput | PartnerConflictCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerConflictCreateManyPartnerInputEnvelope
    connect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
  }

  export type LeaderRegistryEntryCreateNestedManyWithoutPartnerInput = {
    create?: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput> | LeaderRegistryEntryCreateWithoutPartnerInput[] | LeaderRegistryEntryUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: LeaderRegistryEntryCreateOrConnectWithoutPartnerInput | LeaderRegistryEntryCreateOrConnectWithoutPartnerInput[]
    createMany?: LeaderRegistryEntryCreateManyPartnerInputEnvelope
    connect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
  }

  export type PartnerAppetiteUncheckedCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput> | PartnerAppetiteCreateWithoutPartnerInput[] | PartnerAppetiteUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerAppetiteCreateOrConnectWithoutPartnerInput | PartnerAppetiteCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerAppetiteCreateManyPartnerInputEnvelope
    connect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
  }

  export type PartnerTreatyUncheckedCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput> | PartnerTreatyCreateWithoutPartnerInput[] | PartnerTreatyUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerTreatyCreateOrConnectWithoutPartnerInput | PartnerTreatyCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerTreatyCreateManyPartnerInputEnvelope
    connect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
  }

  export type PartnerConflictUncheckedCreateNestedManyWithoutPartnerInput = {
    create?: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput> | PartnerConflictCreateWithoutPartnerInput[] | PartnerConflictUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerConflictCreateOrConnectWithoutPartnerInput | PartnerConflictCreateOrConnectWithoutPartnerInput[]
    createMany?: PartnerConflictCreateManyPartnerInputEnvelope
    connect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
  }

  export type LeaderRegistryEntryUncheckedCreateNestedManyWithoutPartnerInput = {
    create?: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput> | LeaderRegistryEntryCreateWithoutPartnerInput[] | LeaderRegistryEntryUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: LeaderRegistryEntryCreateOrConnectWithoutPartnerInput | LeaderRegistryEntryCreateOrConnectWithoutPartnerInput[]
    createMany?: LeaderRegistryEntryCreateManyPartnerInputEnvelope
    connect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PartnerAppetiteUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput> | PartnerAppetiteCreateWithoutPartnerInput[] | PartnerAppetiteUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerAppetiteCreateOrConnectWithoutPartnerInput | PartnerAppetiteCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerAppetiteUpsertWithWhereUniqueWithoutPartnerInput | PartnerAppetiteUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerAppetiteCreateManyPartnerInputEnvelope
    set?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    disconnect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    delete?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    connect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    update?: PartnerAppetiteUpdateWithWhereUniqueWithoutPartnerInput | PartnerAppetiteUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerAppetiteUpdateManyWithWhereWithoutPartnerInput | PartnerAppetiteUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerAppetiteScalarWhereInput | PartnerAppetiteScalarWhereInput[]
  }

  export type PartnerTreatyUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput> | PartnerTreatyCreateWithoutPartnerInput[] | PartnerTreatyUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerTreatyCreateOrConnectWithoutPartnerInput | PartnerTreatyCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerTreatyUpsertWithWhereUniqueWithoutPartnerInput | PartnerTreatyUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerTreatyCreateManyPartnerInputEnvelope
    set?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    disconnect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    delete?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    connect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    update?: PartnerTreatyUpdateWithWhereUniqueWithoutPartnerInput | PartnerTreatyUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerTreatyUpdateManyWithWhereWithoutPartnerInput | PartnerTreatyUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerTreatyScalarWhereInput | PartnerTreatyScalarWhereInput[]
  }

  export type PartnerConflictUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput> | PartnerConflictCreateWithoutPartnerInput[] | PartnerConflictUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerConflictCreateOrConnectWithoutPartnerInput | PartnerConflictCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerConflictUpsertWithWhereUniqueWithoutPartnerInput | PartnerConflictUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerConflictCreateManyPartnerInputEnvelope
    set?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    disconnect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    delete?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    connect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    update?: PartnerConflictUpdateWithWhereUniqueWithoutPartnerInput | PartnerConflictUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerConflictUpdateManyWithWhereWithoutPartnerInput | PartnerConflictUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerConflictScalarWhereInput | PartnerConflictScalarWhereInput[]
  }

  export type LeaderRegistryEntryUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput> | LeaderRegistryEntryCreateWithoutPartnerInput[] | LeaderRegistryEntryUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: LeaderRegistryEntryCreateOrConnectWithoutPartnerInput | LeaderRegistryEntryCreateOrConnectWithoutPartnerInput[]
    upsert?: LeaderRegistryEntryUpsertWithWhereUniqueWithoutPartnerInput | LeaderRegistryEntryUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: LeaderRegistryEntryCreateManyPartnerInputEnvelope
    set?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    disconnect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    delete?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    connect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    update?: LeaderRegistryEntryUpdateWithWhereUniqueWithoutPartnerInput | LeaderRegistryEntryUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: LeaderRegistryEntryUpdateManyWithWhereWithoutPartnerInput | LeaderRegistryEntryUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: LeaderRegistryEntryScalarWhereInput | LeaderRegistryEntryScalarWhereInput[]
  }

  export type PartnerAppetiteUncheckedUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput> | PartnerAppetiteCreateWithoutPartnerInput[] | PartnerAppetiteUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerAppetiteCreateOrConnectWithoutPartnerInput | PartnerAppetiteCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerAppetiteUpsertWithWhereUniqueWithoutPartnerInput | PartnerAppetiteUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerAppetiteCreateManyPartnerInputEnvelope
    set?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    disconnect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    delete?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    connect?: PartnerAppetiteWhereUniqueInput | PartnerAppetiteWhereUniqueInput[]
    update?: PartnerAppetiteUpdateWithWhereUniqueWithoutPartnerInput | PartnerAppetiteUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerAppetiteUpdateManyWithWhereWithoutPartnerInput | PartnerAppetiteUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerAppetiteScalarWhereInput | PartnerAppetiteScalarWhereInput[]
  }

  export type PartnerTreatyUncheckedUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput> | PartnerTreatyCreateWithoutPartnerInput[] | PartnerTreatyUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerTreatyCreateOrConnectWithoutPartnerInput | PartnerTreatyCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerTreatyUpsertWithWhereUniqueWithoutPartnerInput | PartnerTreatyUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerTreatyCreateManyPartnerInputEnvelope
    set?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    disconnect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    delete?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    connect?: PartnerTreatyWhereUniqueInput | PartnerTreatyWhereUniqueInput[]
    update?: PartnerTreatyUpdateWithWhereUniqueWithoutPartnerInput | PartnerTreatyUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerTreatyUpdateManyWithWhereWithoutPartnerInput | PartnerTreatyUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerTreatyScalarWhereInput | PartnerTreatyScalarWhereInput[]
  }

  export type PartnerConflictUncheckedUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput> | PartnerConflictCreateWithoutPartnerInput[] | PartnerConflictUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: PartnerConflictCreateOrConnectWithoutPartnerInput | PartnerConflictCreateOrConnectWithoutPartnerInput[]
    upsert?: PartnerConflictUpsertWithWhereUniqueWithoutPartnerInput | PartnerConflictUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: PartnerConflictCreateManyPartnerInputEnvelope
    set?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    disconnect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    delete?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    connect?: PartnerConflictWhereUniqueInput | PartnerConflictWhereUniqueInput[]
    update?: PartnerConflictUpdateWithWhereUniqueWithoutPartnerInput | PartnerConflictUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: PartnerConflictUpdateManyWithWhereWithoutPartnerInput | PartnerConflictUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: PartnerConflictScalarWhereInput | PartnerConflictScalarWhereInput[]
  }

  export type LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerNestedInput = {
    create?: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput> | LeaderRegistryEntryCreateWithoutPartnerInput[] | LeaderRegistryEntryUncheckedCreateWithoutPartnerInput[]
    connectOrCreate?: LeaderRegistryEntryCreateOrConnectWithoutPartnerInput | LeaderRegistryEntryCreateOrConnectWithoutPartnerInput[]
    upsert?: LeaderRegistryEntryUpsertWithWhereUniqueWithoutPartnerInput | LeaderRegistryEntryUpsertWithWhereUniqueWithoutPartnerInput[]
    createMany?: LeaderRegistryEntryCreateManyPartnerInputEnvelope
    set?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    disconnect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    delete?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    connect?: LeaderRegistryEntryWhereUniqueInput | LeaderRegistryEntryWhereUniqueInput[]
    update?: LeaderRegistryEntryUpdateWithWhereUniqueWithoutPartnerInput | LeaderRegistryEntryUpdateWithWhereUniqueWithoutPartnerInput[]
    updateMany?: LeaderRegistryEntryUpdateManyWithWhereWithoutPartnerInput | LeaderRegistryEntryUpdateManyWithWhereWithoutPartnerInput[]
    deleteMany?: LeaderRegistryEntryScalarWhereInput | LeaderRegistryEntryScalarWhereInput[]
  }

  export type PartnerCreateNestedOneWithoutAppetitesInput = {
    create?: XOR<PartnerCreateWithoutAppetitesInput, PartnerUncheckedCreateWithoutAppetitesInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutAppetitesInput
    connect?: PartnerWhereUniqueInput
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type PartnerUpdateOneRequiredWithoutAppetitesNestedInput = {
    create?: XOR<PartnerCreateWithoutAppetitesInput, PartnerUncheckedCreateWithoutAppetitesInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutAppetitesInput
    upsert?: PartnerUpsertWithoutAppetitesInput
    connect?: PartnerWhereUniqueInput
    update?: XOR<XOR<PartnerUpdateToOneWithWhereWithoutAppetitesInput, PartnerUpdateWithoutAppetitesInput>, PartnerUncheckedUpdateWithoutAppetitesInput>
  }

  export type PartnerCreateNestedOneWithoutTreatiesInput = {
    create?: XOR<PartnerCreateWithoutTreatiesInput, PartnerUncheckedCreateWithoutTreatiesInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutTreatiesInput
    connect?: PartnerWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type PartnerUpdateOneRequiredWithoutTreatiesNestedInput = {
    create?: XOR<PartnerCreateWithoutTreatiesInput, PartnerUncheckedCreateWithoutTreatiesInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutTreatiesInput
    upsert?: PartnerUpsertWithoutTreatiesInput
    connect?: PartnerWhereUniqueInput
    update?: XOR<XOR<PartnerUpdateToOneWithWhereWithoutTreatiesInput, PartnerUpdateWithoutTreatiesInput>, PartnerUncheckedUpdateWithoutTreatiesInput>
  }

  export type PartnerCreateNestedOneWithoutLeadersInput = {
    create?: XOR<PartnerCreateWithoutLeadersInput, PartnerUncheckedCreateWithoutLeadersInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutLeadersInput
    connect?: PartnerWhereUniqueInput
  }

  export type PartnerUpdateOneRequiredWithoutLeadersNestedInput = {
    create?: XOR<PartnerCreateWithoutLeadersInput, PartnerUncheckedCreateWithoutLeadersInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutLeadersInput
    upsert?: PartnerUpsertWithoutLeadersInput
    connect?: PartnerWhereUniqueInput
    update?: XOR<XOR<PartnerUpdateToOneWithWhereWithoutLeadersInput, PartnerUpdateWithoutLeadersInput>, PartnerUncheckedUpdateWithoutLeadersInput>
  }

  export type PartnerCreateNestedOneWithoutConflictsInput = {
    create?: XOR<PartnerCreateWithoutConflictsInput, PartnerUncheckedCreateWithoutConflictsInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutConflictsInput
    connect?: PartnerWhereUniqueInput
  }

  export type PartnerUpdateOneRequiredWithoutConflictsNestedInput = {
    create?: XOR<PartnerCreateWithoutConflictsInput, PartnerUncheckedCreateWithoutConflictsInput>
    connectOrCreate?: PartnerCreateOrConnectWithoutConflictsInput
    upsert?: PartnerUpsertWithoutConflictsInput
    connect?: PartnerWhereUniqueInput
    update?: XOR<XOR<PartnerUpdateToOneWithWhereWithoutConflictsInput, PartnerUpdateWithoutConflictsInput>, PartnerUncheckedUpdateWithoutConflictsInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ReviewItemCreateNestedManyWithoutCampaignInput = {
    create?: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput> | ReviewItemCreateWithoutCampaignInput[] | ReviewItemUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: ReviewItemCreateOrConnectWithoutCampaignInput | ReviewItemCreateOrConnectWithoutCampaignInput[]
    createMany?: ReviewItemCreateManyCampaignInputEnvelope
    connect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
  }

  export type ReviewItemUncheckedCreateNestedManyWithoutCampaignInput = {
    create?: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput> | ReviewItemCreateWithoutCampaignInput[] | ReviewItemUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: ReviewItemCreateOrConnectWithoutCampaignInput | ReviewItemCreateOrConnectWithoutCampaignInput[]
    createMany?: ReviewItemCreateManyCampaignInputEnvelope
    connect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
  }

  export type ReviewItemUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput> | ReviewItemCreateWithoutCampaignInput[] | ReviewItemUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: ReviewItemCreateOrConnectWithoutCampaignInput | ReviewItemCreateOrConnectWithoutCampaignInput[]
    upsert?: ReviewItemUpsertWithWhereUniqueWithoutCampaignInput | ReviewItemUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: ReviewItemCreateManyCampaignInputEnvelope
    set?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    disconnect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    delete?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    connect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    update?: ReviewItemUpdateWithWhereUniqueWithoutCampaignInput | ReviewItemUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: ReviewItemUpdateManyWithWhereWithoutCampaignInput | ReviewItemUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: ReviewItemScalarWhereInput | ReviewItemScalarWhereInput[]
  }

  export type ReviewItemUncheckedUpdateManyWithoutCampaignNestedInput = {
    create?: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput> | ReviewItemCreateWithoutCampaignInput[] | ReviewItemUncheckedCreateWithoutCampaignInput[]
    connectOrCreate?: ReviewItemCreateOrConnectWithoutCampaignInput | ReviewItemCreateOrConnectWithoutCampaignInput[]
    upsert?: ReviewItemUpsertWithWhereUniqueWithoutCampaignInput | ReviewItemUpsertWithWhereUniqueWithoutCampaignInput[]
    createMany?: ReviewItemCreateManyCampaignInputEnvelope
    set?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    disconnect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    delete?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    connect?: ReviewItemWhereUniqueInput | ReviewItemWhereUniqueInput[]
    update?: ReviewItemUpdateWithWhereUniqueWithoutCampaignInput | ReviewItemUpdateWithWhereUniqueWithoutCampaignInput[]
    updateMany?: ReviewItemUpdateManyWithWhereWithoutCampaignInput | ReviewItemUpdateManyWithWhereWithoutCampaignInput[]
    deleteMany?: ReviewItemScalarWhereInput | ReviewItemScalarWhereInput[]
  }

  export type ReviewCampaignCreateNestedOneWithoutItemsInput = {
    create?: XOR<ReviewCampaignCreateWithoutItemsInput, ReviewCampaignUncheckedCreateWithoutItemsInput>
    connectOrCreate?: ReviewCampaignCreateOrConnectWithoutItemsInput
    connect?: ReviewCampaignWhereUniqueInput
  }

  export type ReviewCampaignUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<ReviewCampaignCreateWithoutItemsInput, ReviewCampaignUncheckedCreateWithoutItemsInput>
    connectOrCreate?: ReviewCampaignCreateOrConnectWithoutItemsInput
    upsert?: ReviewCampaignUpsertWithoutItemsInput
    connect?: ReviewCampaignWhereUniqueInput
    update?: XOR<XOR<ReviewCampaignUpdateToOneWithWhereWithoutItemsInput, ReviewCampaignUpdateWithoutItemsInput>, ReviewCampaignUncheckedUpdateWithoutItemsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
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

  export type PartnerAppetiteCreateWithoutPartnerInput = {
    id?: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
  }

  export type PartnerAppetiteUncheckedCreateWithoutPartnerInput = {
    id?: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
  }

  export type PartnerAppetiteCreateOrConnectWithoutPartnerInput = {
    where: PartnerAppetiteWhereUniqueInput
    create: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerAppetiteCreateManyPartnerInputEnvelope = {
    data: PartnerAppetiteCreateManyPartnerInput | PartnerAppetiteCreateManyPartnerInput[]
    skipDuplicates?: boolean
  }

  export type PartnerTreatyCreateWithoutPartnerInput = {
    id?: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
  }

  export type PartnerTreatyUncheckedCreateWithoutPartnerInput = {
    id?: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
  }

  export type PartnerTreatyCreateOrConnectWithoutPartnerInput = {
    where: PartnerTreatyWhereUniqueInput
    create: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerTreatyCreateManyPartnerInputEnvelope = {
    data: PartnerTreatyCreateManyPartnerInput | PartnerTreatyCreateManyPartnerInput[]
    skipDuplicates?: boolean
  }

  export type PartnerConflictCreateWithoutPartnerInput = {
    id?: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
  }

  export type PartnerConflictUncheckedCreateWithoutPartnerInput = {
    id?: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
  }

  export type PartnerConflictCreateOrConnectWithoutPartnerInput = {
    where: PartnerConflictWhereUniqueInput
    create: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerConflictCreateManyPartnerInputEnvelope = {
    data: PartnerConflictCreateManyPartnerInput | PartnerConflictCreateManyPartnerInput[]
    skipDuplicates?: boolean
  }

  export type LeaderRegistryEntryCreateWithoutPartnerInput = {
    id?: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
  }

  export type LeaderRegistryEntryUncheckedCreateWithoutPartnerInput = {
    id?: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
  }

  export type LeaderRegistryEntryCreateOrConnectWithoutPartnerInput = {
    where: LeaderRegistryEntryWhereUniqueInput
    create: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput>
  }

  export type LeaderRegistryEntryCreateManyPartnerInputEnvelope = {
    data: LeaderRegistryEntryCreateManyPartnerInput | LeaderRegistryEntryCreateManyPartnerInput[]
    skipDuplicates?: boolean
  }

  export type PartnerAppetiteUpsertWithWhereUniqueWithoutPartnerInput = {
    where: PartnerAppetiteWhereUniqueInput
    update: XOR<PartnerAppetiteUpdateWithoutPartnerInput, PartnerAppetiteUncheckedUpdateWithoutPartnerInput>
    create: XOR<PartnerAppetiteCreateWithoutPartnerInput, PartnerAppetiteUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerAppetiteUpdateWithWhereUniqueWithoutPartnerInput = {
    where: PartnerAppetiteWhereUniqueInput
    data: XOR<PartnerAppetiteUpdateWithoutPartnerInput, PartnerAppetiteUncheckedUpdateWithoutPartnerInput>
  }

  export type PartnerAppetiteUpdateManyWithWhereWithoutPartnerInput = {
    where: PartnerAppetiteScalarWhereInput
    data: XOR<PartnerAppetiteUpdateManyMutationInput, PartnerAppetiteUncheckedUpdateManyWithoutPartnerInput>
  }

  export type PartnerAppetiteScalarWhereInput = {
    AND?: PartnerAppetiteScalarWhereInput | PartnerAppetiteScalarWhereInput[]
    OR?: PartnerAppetiteScalarWhereInput[]
    NOT?: PartnerAppetiteScalarWhereInput | PartnerAppetiteScalarWhereInput[]
    id?: StringFilter<"PartnerAppetite"> | string
    partnerId?: StringFilter<"PartnerAppetite"> | string
    branch?: StringFilter<"PartnerAppetite"> | string
    category?: StringFilter<"PartnerAppetite"> | string
    guarantee?: StringFilter<"PartnerAppetite"> | string
    retention?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFilter<"PartnerAppetite"> | Decimal | DecimalJsLike | number | string
    active?: BoolFilter<"PartnerAppetite"> | boolean
    createdAt?: DateTimeFilter<"PartnerAppetite"> | Date | string
  }

  export type PartnerTreatyUpsertWithWhereUniqueWithoutPartnerInput = {
    where: PartnerTreatyWhereUniqueInput
    update: XOR<PartnerTreatyUpdateWithoutPartnerInput, PartnerTreatyUncheckedUpdateWithoutPartnerInput>
    create: XOR<PartnerTreatyCreateWithoutPartnerInput, PartnerTreatyUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerTreatyUpdateWithWhereUniqueWithoutPartnerInput = {
    where: PartnerTreatyWhereUniqueInput
    data: XOR<PartnerTreatyUpdateWithoutPartnerInput, PartnerTreatyUncheckedUpdateWithoutPartnerInput>
  }

  export type PartnerTreatyUpdateManyWithWhereWithoutPartnerInput = {
    where: PartnerTreatyScalarWhereInput
    data: XOR<PartnerTreatyUpdateManyMutationInput, PartnerTreatyUncheckedUpdateManyWithoutPartnerInput>
  }

  export type PartnerTreatyScalarWhereInput = {
    AND?: PartnerTreatyScalarWhereInput | PartnerTreatyScalarWhereInput[]
    OR?: PartnerTreatyScalarWhereInput[]
    NOT?: PartnerTreatyScalarWhereInput | PartnerTreatyScalarWhereInput[]
    id?: StringFilter<"PartnerTreaty"> | string
    partnerId?: StringFilter<"PartnerTreaty"> | string
    branch?: StringFilter<"PartnerTreaty"> | string
    type?: StringFilter<"PartnerTreaty"> | string
    limits?: JsonFilter<"PartnerTreaty">
    activeFrom?: DateTimeFilter<"PartnerTreaty"> | Date | string
    activeTo?: DateTimeNullableFilter<"PartnerTreaty"> | Date | string | null
    createdAt?: DateTimeFilter<"PartnerTreaty"> | Date | string
  }

  export type PartnerConflictUpsertWithWhereUniqueWithoutPartnerInput = {
    where: PartnerConflictWhereUniqueInput
    update: XOR<PartnerConflictUpdateWithoutPartnerInput, PartnerConflictUncheckedUpdateWithoutPartnerInput>
    create: XOR<PartnerConflictCreateWithoutPartnerInput, PartnerConflictUncheckedCreateWithoutPartnerInput>
  }

  export type PartnerConflictUpdateWithWhereUniqueWithoutPartnerInput = {
    where: PartnerConflictWhereUniqueInput
    data: XOR<PartnerConflictUpdateWithoutPartnerInput, PartnerConflictUncheckedUpdateWithoutPartnerInput>
  }

  export type PartnerConflictUpdateManyWithWhereWithoutPartnerInput = {
    where: PartnerConflictScalarWhereInput
    data: XOR<PartnerConflictUpdateManyMutationInput, PartnerConflictUncheckedUpdateManyWithoutPartnerInput>
  }

  export type PartnerConflictScalarWhereInput = {
    AND?: PartnerConflictScalarWhereInput | PartnerConflictScalarWhereInput[]
    OR?: PartnerConflictScalarWhereInput[]
    NOT?: PartnerConflictScalarWhereInput | PartnerConflictScalarWhereInput[]
    id?: StringFilter<"PartnerConflict"> | string
    partnerId?: StringFilter<"PartnerConflict"> | string
    linkedEntity?: StringFilter<"PartnerConflict"> | string
    type?: StringFilter<"PartnerConflict"> | string
    description?: StringNullableFilter<"PartnerConflict"> | string | null
    createdAt?: DateTimeFilter<"PartnerConflict"> | Date | string
  }

  export type LeaderRegistryEntryUpsertWithWhereUniqueWithoutPartnerInput = {
    where: LeaderRegistryEntryWhereUniqueInput
    update: XOR<LeaderRegistryEntryUpdateWithoutPartnerInput, LeaderRegistryEntryUncheckedUpdateWithoutPartnerInput>
    create: XOR<LeaderRegistryEntryCreateWithoutPartnerInput, LeaderRegistryEntryUncheckedCreateWithoutPartnerInput>
  }

  export type LeaderRegistryEntryUpdateWithWhereUniqueWithoutPartnerInput = {
    where: LeaderRegistryEntryWhereUniqueInput
    data: XOR<LeaderRegistryEntryUpdateWithoutPartnerInput, LeaderRegistryEntryUncheckedUpdateWithoutPartnerInput>
  }

  export type LeaderRegistryEntryUpdateManyWithWhereWithoutPartnerInput = {
    where: LeaderRegistryEntryScalarWhereInput
    data: XOR<LeaderRegistryEntryUpdateManyMutationInput, LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerInput>
  }

  export type LeaderRegistryEntryScalarWhereInput = {
    AND?: LeaderRegistryEntryScalarWhereInput | LeaderRegistryEntryScalarWhereInput[]
    OR?: LeaderRegistryEntryScalarWhereInput[]
    NOT?: LeaderRegistryEntryScalarWhereInput | LeaderRegistryEntryScalarWhereInput[]
    id?: StringFilter<"LeaderRegistryEntry"> | string
    partnerId?: StringFilter<"LeaderRegistryEntry"> | string
    branch?: StringFilter<"LeaderRegistryEntry"> | string
    category?: StringFilter<"LeaderRegistryEntry"> | string
    active?: BoolFilter<"LeaderRegistryEntry"> | boolean
    designatedAt?: DateTimeFilter<"LeaderRegistryEntry"> | Date | string
    designatedBy?: StringFilter<"LeaderRegistryEntry"> | string
  }

  export type PartnerCreateWithoutAppetitesInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    treaties?: PartnerTreatyCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUncheckedCreateWithoutAppetitesInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    treaties?: PartnerTreatyUncheckedCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictUncheckedCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryUncheckedCreateNestedManyWithoutPartnerInput
  }

  export type PartnerCreateOrConnectWithoutAppetitesInput = {
    where: PartnerWhereUniqueInput
    create: XOR<PartnerCreateWithoutAppetitesInput, PartnerUncheckedCreateWithoutAppetitesInput>
  }

  export type PartnerUpsertWithoutAppetitesInput = {
    update: XOR<PartnerUpdateWithoutAppetitesInput, PartnerUncheckedUpdateWithoutAppetitesInput>
    create: XOR<PartnerCreateWithoutAppetitesInput, PartnerUncheckedCreateWithoutAppetitesInput>
    where?: PartnerWhereInput
  }

  export type PartnerUpdateToOneWithWhereWithoutAppetitesInput = {
    where?: PartnerWhereInput
    data: XOR<PartnerUpdateWithoutAppetitesInput, PartnerUncheckedUpdateWithoutAppetitesInput>
  }

  export type PartnerUpdateWithoutAppetitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    treaties?: PartnerTreatyUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerUncheckedUpdateWithoutAppetitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    treaties?: PartnerTreatyUncheckedUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUncheckedUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerCreateWithoutTreatiesInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUncheckedCreateWithoutTreatiesInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteUncheckedCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictUncheckedCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryUncheckedCreateNestedManyWithoutPartnerInput
  }

  export type PartnerCreateOrConnectWithoutTreatiesInput = {
    where: PartnerWhereUniqueInput
    create: XOR<PartnerCreateWithoutTreatiesInput, PartnerUncheckedCreateWithoutTreatiesInput>
  }

  export type PartnerUpsertWithoutTreatiesInput = {
    update: XOR<PartnerUpdateWithoutTreatiesInput, PartnerUncheckedUpdateWithoutTreatiesInput>
    create: XOR<PartnerCreateWithoutTreatiesInput, PartnerUncheckedCreateWithoutTreatiesInput>
    where?: PartnerWhereInput
  }

  export type PartnerUpdateToOneWithWhereWithoutTreatiesInput = {
    where?: PartnerWhereInput
    data: XOR<PartnerUpdateWithoutTreatiesInput, PartnerUncheckedUpdateWithoutTreatiesInput>
  }

  export type PartnerUpdateWithoutTreatiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerUncheckedUpdateWithoutTreatiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUncheckedUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUncheckedUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerCreateWithoutLeadersInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUncheckedCreateWithoutLeadersInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteUncheckedCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyUncheckedCreateNestedManyWithoutPartnerInput
    conflicts?: PartnerConflictUncheckedCreateNestedManyWithoutPartnerInput
  }

  export type PartnerCreateOrConnectWithoutLeadersInput = {
    where: PartnerWhereUniqueInput
    create: XOR<PartnerCreateWithoutLeadersInput, PartnerUncheckedCreateWithoutLeadersInput>
  }

  export type PartnerUpsertWithoutLeadersInput = {
    update: XOR<PartnerUpdateWithoutLeadersInput, PartnerUncheckedUpdateWithoutLeadersInput>
    create: XOR<PartnerCreateWithoutLeadersInput, PartnerUncheckedCreateWithoutLeadersInput>
    where?: PartnerWhereInput
  }

  export type PartnerUpdateToOneWithWhereWithoutLeadersInput = {
    where?: PartnerWhereInput
    data: XOR<PartnerUpdateWithoutLeadersInput, PartnerUncheckedUpdateWithoutLeadersInput>
  }

  export type PartnerUpdateWithoutLeadersInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerUncheckedUpdateWithoutLeadersInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUncheckedUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUncheckedUpdateManyWithoutPartnerNestedInput
    conflicts?: PartnerConflictUncheckedUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerCreateWithoutConflictsInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryCreateNestedManyWithoutPartnerInput
  }

  export type PartnerUncheckedCreateWithoutConflictsInput = {
    id?: string
    code: string
    name: string
    type: string
    status?: string
    groupId?: string | null
    isApporteur?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    appetites?: PartnerAppetiteUncheckedCreateNestedManyWithoutPartnerInput
    treaties?: PartnerTreatyUncheckedCreateNestedManyWithoutPartnerInput
    leaders?: LeaderRegistryEntryUncheckedCreateNestedManyWithoutPartnerInput
  }

  export type PartnerCreateOrConnectWithoutConflictsInput = {
    where: PartnerWhereUniqueInput
    create: XOR<PartnerCreateWithoutConflictsInput, PartnerUncheckedCreateWithoutConflictsInput>
  }

  export type PartnerUpsertWithoutConflictsInput = {
    update: XOR<PartnerUpdateWithoutConflictsInput, PartnerUncheckedUpdateWithoutConflictsInput>
    create: XOR<PartnerCreateWithoutConflictsInput, PartnerUncheckedCreateWithoutConflictsInput>
    where?: PartnerWhereInput
  }

  export type PartnerUpdateToOneWithWhereWithoutConflictsInput = {
    where?: PartnerWhereInput
    data: XOR<PartnerUpdateWithoutConflictsInput, PartnerUncheckedUpdateWithoutConflictsInput>
  }

  export type PartnerUpdateWithoutConflictsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUpdateManyWithoutPartnerNestedInput
  }

  export type PartnerUncheckedUpdateWithoutConflictsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    groupId?: NullableStringFieldUpdateOperationsInput | string | null
    isApporteur?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appetites?: PartnerAppetiteUncheckedUpdateManyWithoutPartnerNestedInput
    treaties?: PartnerTreatyUncheckedUpdateManyWithoutPartnerNestedInput
    leaders?: LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerNestedInput
  }

  export type ReviewItemCreateWithoutCampaignInput = {
    id?: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
  }

  export type ReviewItemUncheckedCreateWithoutCampaignInput = {
    id?: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
  }

  export type ReviewItemCreateOrConnectWithoutCampaignInput = {
    where: ReviewItemWhereUniqueInput
    create: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput>
  }

  export type ReviewItemCreateManyCampaignInputEnvelope = {
    data: ReviewItemCreateManyCampaignInput | ReviewItemCreateManyCampaignInput[]
    skipDuplicates?: boolean
  }

  export type ReviewItemUpsertWithWhereUniqueWithoutCampaignInput = {
    where: ReviewItemWhereUniqueInput
    update: XOR<ReviewItemUpdateWithoutCampaignInput, ReviewItemUncheckedUpdateWithoutCampaignInput>
    create: XOR<ReviewItemCreateWithoutCampaignInput, ReviewItemUncheckedCreateWithoutCampaignInput>
  }

  export type ReviewItemUpdateWithWhereUniqueWithoutCampaignInput = {
    where: ReviewItemWhereUniqueInput
    data: XOR<ReviewItemUpdateWithoutCampaignInput, ReviewItemUncheckedUpdateWithoutCampaignInput>
  }

  export type ReviewItemUpdateManyWithWhereWithoutCampaignInput = {
    where: ReviewItemScalarWhereInput
    data: XOR<ReviewItemUpdateManyMutationInput, ReviewItemUncheckedUpdateManyWithoutCampaignInput>
  }

  export type ReviewItemScalarWhereInput = {
    AND?: ReviewItemScalarWhereInput | ReviewItemScalarWhereInput[]
    OR?: ReviewItemScalarWhereInput[]
    NOT?: ReviewItemScalarWhereInput | ReviewItemScalarWhereInput[]
    id?: StringFilter<"ReviewItem"> | string
    campaignId?: StringFilter<"ReviewItem"> | string
    parameterCode?: StringFilter<"ReviewItem"> | string
    branch?: StringNullableFilter<"ReviewItem"> | string | null
    decision?: StringNullableFilter<"ReviewItem"> | string | null
    decidedBy?: StringNullableFilter<"ReviewItem"> | string | null
    decidedAt?: DateTimeNullableFilter<"ReviewItem"> | Date | string | null
  }

  export type ReviewCampaignCreateWithoutItemsInput = {
    id?: string
    code: string
    status?: string
    scheduledAt: Date | string
    completedAt?: Date | string | null
    createdBy: string
    createdAt?: Date | string
  }

  export type ReviewCampaignUncheckedCreateWithoutItemsInput = {
    id?: string
    code: string
    status?: string
    scheduledAt: Date | string
    completedAt?: Date | string | null
    createdBy: string
    createdAt?: Date | string
  }

  export type ReviewCampaignCreateOrConnectWithoutItemsInput = {
    where: ReviewCampaignWhereUniqueInput
    create: XOR<ReviewCampaignCreateWithoutItemsInput, ReviewCampaignUncheckedCreateWithoutItemsInput>
  }

  export type ReviewCampaignUpsertWithoutItemsInput = {
    update: XOR<ReviewCampaignUpdateWithoutItemsInput, ReviewCampaignUncheckedUpdateWithoutItemsInput>
    create: XOR<ReviewCampaignCreateWithoutItemsInput, ReviewCampaignUncheckedCreateWithoutItemsInput>
    where?: ReviewCampaignWhereInput
  }

  export type ReviewCampaignUpdateToOneWithWhereWithoutItemsInput = {
    where?: ReviewCampaignWhereInput
    data: XOR<ReviewCampaignUpdateWithoutItemsInput, ReviewCampaignUncheckedUpdateWithoutItemsInput>
  }

  export type ReviewCampaignUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReviewCampaignUncheckedUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    scheduledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteCreateManyPartnerInput = {
    id?: string
    branch: string
    category: string
    guarantee: string
    retention: Decimal | DecimalJsLike | number | string
    treatyCapacity: Decimal | DecimalJsLike | number | string
    autoCapacity: Decimal | DecimalJsLike | number | string
    active?: boolean
    createdAt?: Date | string
  }

  export type PartnerTreatyCreateManyPartnerInput = {
    id?: string
    branch: string
    type: string
    limits: JsonNullValueInput | InputJsonValue
    activeFrom: Date | string
    activeTo?: Date | string | null
    createdAt?: Date | string
  }

  export type PartnerConflictCreateManyPartnerInput = {
    id?: string
    linkedEntity: string
    type: string
    description?: string | null
    createdAt?: Date | string
  }

  export type LeaderRegistryEntryCreateManyPartnerInput = {
    id?: string
    branch: string
    category: string
    active?: boolean
    designatedAt?: Date | string
    designatedBy: string
  }

  export type PartnerAppetiteUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteUncheckedUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerAppetiteUncheckedUpdateManyWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    guarantee?: StringFieldUpdateOperationsInput | string
    retention?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    treatyCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    autoCapacity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyUncheckedUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerTreatyUncheckedUpdateManyWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    limits?: JsonNullValueInput | InputJsonValue
    activeFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    activeTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerConflictUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerConflictUncheckedUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartnerConflictUncheckedUpdateManyWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    linkedEntity?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeaderRegistryEntryUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderRegistryEntryUncheckedUpdateWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type LeaderRegistryEntryUncheckedUpdateManyWithoutPartnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    branch?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    designatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designatedBy?: StringFieldUpdateOperationsInput | string
  }

  export type ReviewItemCreateManyCampaignInput = {
    id?: string
    parameterCode: string
    branch?: string | null
    decision?: string | null
    decidedBy?: string | null
    decidedAt?: Date | string | null
  }

  export type ReviewItemUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewItemUncheckedUpdateWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReviewItemUncheckedUpdateManyWithoutCampaignInput = {
    id?: StringFieldUpdateOperationsInput | string
    parameterCode?: StringFieldUpdateOperationsInput | string
    branch?: NullableStringFieldUpdateOperationsInput | string | null
    decision?: NullableStringFieldUpdateOperationsInput | string | null
    decidedBy?: NullableStringFieldUpdateOperationsInput | string | null
    decidedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use PartnerCountOutputTypeDefaultArgs instead
     */
    export type PartnerCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ReviewCampaignCountOutputTypeDefaultArgs instead
     */
    export type ReviewCampaignCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ReviewCampaignCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartnerDefaultArgs instead
     */
    export type PartnerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartnerAppetiteDefaultArgs instead
     */
    export type PartnerAppetiteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerAppetiteDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartnerTreatyDefaultArgs instead
     */
    export type PartnerTreatyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerTreatyDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LeaderRegistryEntryDefaultArgs instead
     */
    export type LeaderRegistryEntryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LeaderRegistryEntryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartnerConflictDefaultArgs instead
     */
    export type PartnerConflictArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerConflictDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ParameterDefaultArgs instead
     */
    export type ParameterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ParameterDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DelayBudgetDefaultArgs instead
     */
    export type DelayBudgetArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DelayBudgetDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CoherenceRuleDefaultArgs instead
     */
    export type CoherenceRuleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CoherenceRuleDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ReviewCampaignDefaultArgs instead
     */
    export type ReviewCampaignArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ReviewCampaignDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ReviewItemDefaultArgs instead
     */
    export type ReviewItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ReviewItemDefaultArgs<ExtArgs>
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