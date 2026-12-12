# Open Source Daily

Saturday, December 12, 2026

## AI & Machine Learning

**[vrn21/bouvet](https://github.com/vrn21/bouvet)** `MIT`  
Bouvet provides temporary execution environments for AI agents through the Model Context Protocol. Built in Rust, it uses Firecracker microVMs to isolate code execution from the host operating system. Agents can create and destroy sandboxes, execute programs, run shell commands, and manage files through a standardized interface. The system supports multiple programming languages, pre-initialized virtual machine pools, and self-hosted deployment.

## Software Development

**[tavernari/DIContainer](https://github.com/tavernari/DIContainer)** `MIT`  
DIContainer simplifies dependency management in Swift applications through a unified registration and resolution interface. Developers can register dependencies by type, identifier, or a combination of both, and access them directly or through property wrappers. The library supports lazy initialization, circular dependencies, optional dependency resolution, and concurrent access. Its architecture accommodates Swift 6 strict concurrency requirements and integrates through Swift Package Manager.

**[mts88/github-control-center](https://github.com/mts88/github-control-center)** `MIT`  
GitHub Control Center consolidates pull request management and code review workflows within Visual Studio Code. Developers can track review requests, inspect changed files, compare revisions, participate in discussion threads, approve changes, and merge pull requests without switching branches. The extension provides configurable notifications, repository filtering, and CI status indicators. Optional Claude Code integration generates review summaries highlighting significant changes and potential risk areas.

## Networking & Communication

**[ali-heidari/Aixker-Agent](https://github.com/ali-heidari/Aixker-Agent)** `Apache-2.0`  
AIxKer implements distributed Layer 4 load balancing using reinforcement learning and eBPF/XDP. Each node runs an agent that evaluates local resource utilization and redirects new TCP connections to available peers when overloaded. Packet redirection occurs before traffic reaches the conventional TCP stack. Nodes discover each other through a UDP multicast gossip protocol, eliminating the need for a centralized load balancing coordinator.

## Science & Education

**[lianeheidemann/rpg-esim-python](https://github.com/lianeheidemann/rpg-esim-python)** `MIT`  
RPG ESIM Python simulates event camera output from timestamped image sequences, providing a research tool for neuromorphic vision and computer vision experiments. It models pixel-level intensity changes, configurable contrast thresholds, sensor noise, refractory periods, and motion blur. The simulator offers a command-line interface, a reusable Python API, event stream visualization, and data export capabilities without requiring ROS or a C++ toolchain.

---

[Recommend a project](https://github.com/artabramov/open-source-daily/issues/new)  
[Browse project index](https://github.com/artabramov/open-source-daily/blob/master/PROJECT_INDEX.md)
