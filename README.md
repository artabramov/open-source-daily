# Open Source Daily

Sunday, December 27, 2026

## AI & Machine Learning

**[cahya-wirawan/rwkv-tokenizer](https://github.com/cahya-wirawan/rwkv-tokenizer)** `Apache-2.0`  
rwkv-tokenizer is a Rust implementation of the World Tokenizer used by RWKV v5 and newer language models. It provides text encoding and decoding, multithreaded batch tokenization, and bindings for Python, Node.js, and browser applications through WebAssembly. The project includes compatibility tests against the original tokenizer, performance benchmarks, and a utility for converting JSONL datasets into the binary format used for RWKV model training.

## Security & Privacy

**[fatihky/pundit-ts](https://github.com/fatihky/pundit-ts)** `MIT`  
pundit-ts simplifies application authorization by encapsulating access control logic in reusable, strongly typed policies. Inspired by Ruby's Pundit library, it supports implementations of role-based, attribute-based, and discretionary access control models. Developers can define permissions for individual entities and actions, implement authorization-aware database filtering, and centralize permission checks without coupling their application to a specific ORM or database technology.

## Software Development

**[mark-adams/pytest-test-groups](https://github.com/mark-adams/pytest-test-groups)** `MIT`  
pytest-test-groups simplifies the distribution of Python test suites across independent execution jobs. Developers can specify the number of groups and select which group to run, optionally randomizing test assignment with a reproducible seed or grouping tests by filename. The plugin is particularly useful in CI pipelines, where distributing large test suites across multiple workers can reduce overall testing time.

**[saravanasai/goqueue](https://github.com/saravanasai/goqueue)** `MIT`  
GoQueue provides a unified interface for asynchronous task execution in Go applications, supporting in-memory queues, Redis, PostgreSQL, MySQL, and Amazon SQS. The library includes configurable worker pools, delayed execution, automatic retries with exponential backoff, and dead-letter queues for failed jobs. An extensible middleware architecture and built-in metrics collection allow developers to customize processing behavior and integrate background workloads with existing monitoring systems.

## Infrastructure & DevOps

**[nicolastakashi/prom-analytics-proxy](https://github.com/nicolastakashi/prom-analytics-proxy)** `Apache-2.0`  
Prom Analytics Proxy sits between monitoring clients and Prometheus-compatible backends, collecting detailed information about query execution without modifying the underlying monitoring infrastructure. It tracks execution times, resource consumption, time series counts, and query patterns, storing historical analytics in PostgreSQL or SQLite. An integrated web dashboard helps infrastructure teams identify inefficient queries, analyze metrics usage, and optimize monitoring workloads. The proxy supports Prometheus, Thanos, and Cortex.

---

[Recommend a project](https://github.com/artabramov/open-source-daily/issues/new)  
[Browse project index](https://github.com/artabramov/open-source-daily/blob/master/PROJECT_INDEX.md)
