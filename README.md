# Open Source Daily

Monday, December 28, 2026

## Software Development

**[j03-dev/oxapy](https://github.com/j03-dev/oxapy)** `MIT`  
OxAPY combines a Rust-based HTTP server with a Python programming interface for building web applications and REST APIs. It supports synchronous and asynchronous request handlers, parameterized routing, configurable middleware chains, static file serving, query parameter parsing, and shared application state. Developers can organize endpoints into independent routers with separate middleware stacks and URL prefixes, simplifying application structure and API versioning.

**[mhmtszr/pipeline](https://github.com/mhmtszr/pipeline)** `MIT`  
Pipeline simplifies the implementation of the Chain of Responsibility pattern in Go using generics. It provides a fluent builder API for combining sequential, concurrent, and conditional execution steps into reusable pipelines. Each step operates on a shared, type-safe context, with built-in error propagation. The library helps developers structure complex processing workflows, business logic, and middleware chains while reducing boilerplate.

**[joeblackwaslike/quart-sqlalchemy](https://github.com/joeblackwaslike/quart-sqlalchemy)** `MIT`  
Quart-SQLAlchemy simplifies database integration in Python applications using SQLAlchemy 2.x and the Quart web framework. It provides configurable database connections, explicit transaction handling, context-managed sessions, and automatic transaction retry mechanisms. Although it includes a dedicated Quart adapter, its core components remain framework-independent, making them suitable for other Python applications. The library emphasizes modern SQLAlchemy practices while reducing boilerplate and the complexity of session management.

## Networking & Communication

**[racerxdl/segdsp](https://github.com/racerxdl/segdsp)** `Apache-2.0`  
SegDSP is a software-defined radio application written in Go that processes IQ data received from a radioserver instance. It supports wideband and narrowband FM demodulation, AM demodulation with automatic gain control, real-time spectrum visualization, and automatic audio recording. Its web interface displays an FFT waterfall and provides demodulated audio output. The project includes reusable DSP components, native SIMD optimizations, and multi-architecture Docker images.

## AI & Machine Learning

**[heitorrapela/HalluciDet](https://github.com/heitorrapela/HalluciDet)** `MIT`  
HalluciDet improves person detection in thermal imagery by leveraging knowledge from pretrained RGB object detectors. Rather than reconstructing realistic visible-light images, it transforms infrared inputs to emphasize features relevant to object detection, eliminating the need for RGB images during inference. Built with PyTorch, the project includes training and evaluation scripts, pretrained model weights, and documented experimental results on the LLVIP dataset.

---

[Recommend a project](https://github.com/artabramov/open-source-daily/issues/new)  
[Browse project index](https://github.com/artabramov/open-source-daily/blob/master/PROJECT_INDEX.md)
