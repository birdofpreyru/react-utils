# React Global State
```ts
import {
  type AsyncCollectionLoaderT,
  type AsyncDataEnvelopeT,
  type AsyncDataLoaderT,
  type ForceT,
  type UseAsyncDataOptionsT,
  type UseAsyncDataResT,
  type UseGlobalStateResT,
  type ValueOrInitializerT,
  GlobalStateProvider,
  newAsyncDataEnvelope,
  useAsyncCollection,
  useAsyncData,
  useGlobalState,
  useGlobalStateObject,
  useSsrContext,
  withGlobalStateType,
} from '@dr.pogodin/react-utils';
```

For convenience, **react-utils** re-exports components, hooks, and types provided by
[@dr.pogodin/react-global-state](https://dr.pogodin.studio/docs/react-global-state/index.html)
library, which  is a state of the art library for the global state and
asynchronous data managment in React applications, powered by hooks and Context
API. It is simple, efficient, and with a full server-side rendering (SSR)
support.

The standard [client] and [server] setups provided by **react-utils**
automatically wrap the app into `<GlobalStateProvider>`, also the [server] wires
**react-global-state** to **react-utils** SSR setup, and also exposes the actual
incoming HTTP request object via SSR context, attaching it as `req` field to
the context.

:::info
In the case of `useSsrContext()` hook, the exported version has a modified
typing, compared to that of the original [useSsrContext()], to reflect that it
returns an extended version of [SsrContext] object, with additional fields added
by the library's SSR setup:

- `chunkGroups`;
- `chunks` (read-only);
- `req`;
- `status` (read-only);

and also this additional method:

- `.setStatus(status: number, redirectTo?: string): void` &mdash; it allows
  to set `status` field, and, optionally, to request a redirect of the incoming
  request.
:::

[SsrContext]: https://dr.pogodin.studio/docs/react-global-state/docs/api/classes/ssrcontext
[client]: /docs/api/functions/client
[server]: /docs/api/functions/server
[useSsrContext()]: https://dr.pogodin.studio/docs/react-global-state/docs/api/hooks/useSsrContext
