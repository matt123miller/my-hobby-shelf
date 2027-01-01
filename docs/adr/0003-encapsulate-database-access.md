# Keep database queries inside @repo/db

Callers use named operations such as `listPaints` and `seedPaints`. The database package owns the queries and transactions behind those operations. Adding a new operation takes a change to the package, but if we switch database providers, we can rewrite the operations there and aim to preserve their interfaces for callers.
