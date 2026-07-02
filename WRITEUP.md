TypeScript Advanced Assessment — Write-Up
Author: Malebo

What does a generic constraint (K extends keyof T) buy you over any?
When I use any I lose all type information. If I write function getField(obj: any, key: any) TypeScript has no idea what I am returning — the return type is also any and the caller gets no help at all.
When I write <T, K extends keyof T>(obj: T, key: K): T[K], TypeScript knows three things at once: what object I passed in, that the key must actually exist on that object, and that the return type is the type of that specific field. So getField(product, "price") returns number and getField(product, "name") returns string — automatically, with no extra annotation. Passing a key that does not exist on the object is a compile error, not a runtime surprise.
The constraint K extends keyof T locks the key to only the keys that actually exist on T. That is the entire gap between any (no checking) and a generic constraint (precise checking with full type inference).

When would you use a mapped type vs a utility type like Pick?
I use Pick, Omit, Partial, and Record when I need a standard transformation that TypeScript already provides. They are readable, well-known, and require no explanation. In exercise 2 I used Partial<Product> for update changes, Pick<Product, "id" | "name"> for the preview, and Omit<Product, "id"> for a new product — all standard patterns.
I write my own mapped type when the transformation I need does not exist as a built-in, or when I need key remapping. In exercise 3 I wrote ReadOnly<T>, Nullable<T>, and Getters<T> myself because none of those transformations exist as utility types. Whenever I need to loop over keys and transform them in a custom way — changing the key name, changing the value type, adding modifiers — a mapped type is the right tool.
The short version: utility types for common patterns, mapped types for custom transformations.

What is the difference between unknown and any, and why is a type guard safer than a cast?
any turns TypeScript off. I can call any method on it, pass it anywhere, and TypeScript will not complain — even if the code crashes at runtime.
unknown is the safe version. It says "I have a value but I do not know what type it is." TypeScript forces me to narrow it before I can use it — I cannot call methods on it or access properties until I have checked what it actually is.
A type guard like isUser in exercise 5 does a real runtime check — it actually inspects the value with typeof and property checks before telling TypeScript it is safe to treat the value as a User. If the check fails, the function returns false and nothing unsafe happens.
A cast like value as User is a lie. It tells TypeScript "trust me, this is a User" with no runtime check at all. If the value is not actually a User, the code compiles fine but crashes or silently misbehaves at runtime. The type guard is safer because it does real work — the cast just suppresses the error.

How does the never exhaustiveness check in the reducer protect you?
In exercise 6 my reducer handles all four action types in a switch. In the default branch I write:
tsconst _exhaustive: never = action;
throw new Error(`Unhandled action: ${JSON.stringify(_exhaustive)}`);
After all four cases are handled, TypeScript knows action can never reach the default branch — so its type is never. Assigning it to a never variable is valid.
Now imagine someone adds a fifth action type { type: "CANCEL" } to the Action<T> union but forgets to add a case for it in the reducer. Suddenly action in the default branch could be { type: "CANCEL" }, which is not never. TypeScript immediately shows a compile error on that line — before any code runs, pointing directly to the place that needs updating.
Without this pattern the new action type would silently fall through and throw a confusing runtime error. With never it fails at compile time.