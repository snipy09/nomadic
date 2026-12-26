/** Dev syllabus: containers, delivery, cloud and operations. AI-drafted, status draft. */
import type { DevSyllabus } from '../defs';

export const CLOUD_SYLLABUS: DevSyllabus = {
  // ───────────────────────────── Containers and delivery ─────────────────────────────
  docker: [
    {
      key: 'docker',
      title: 'Docker images and containers',
      min: 30,
      sum: 'A **container image** is a read-only stack of layers holding an app and everything it needs; a **container** is a running instance of an image with its own writable layer, process space and network. Learn the everyday CLI loop: pull an image, run it, look at its logs, open a shell inside it, then stop and remove it. Containers share the host kernel, so they start in seconds and are far lighter than virtual machines.',
      pts: [
        'Image = immutable template; container = running instance with a thin writable layer on top.',
        'Anything written inside a container is lost when it is removed unless it goes to a volume.',
        'Pin images by tag (nginx:1.27) or digest; latest is just a moving default tag.',
        'docker run -p HOST:CONTAINER publishes a port; without it the app is unreachable from your browser.',
      ],
      learn: [
        'Containers vs VMs: containers share the host kernel and isolate with namespaces and cgroups; VMs boot a whole guest OS',
        'Image naming: registry/repository:tag, e.g. nginx:1.27; a digest (sha256:…) pins exact content',
        'docker pull, docker images, docker rmi: download, list and delete images',
        'docker run: -d detached, -p 8080:80 publish a port, --name, -e for env vars, --rm to delete on exit',
        'docker ps and docker ps -a: list running and stopped containers; read the STATUS column',
        'docker logs -f and docker exec -it <name> sh: follow output and open a shell inside a running container',
        'docker stop, docker start, docker rm: container lifecycle; stopped containers keep their writable layer',
        'Layers: each image layer is shared and cached; docker history <image> shows them and their sizes',
      ],
      tasks: [
        {
          key: 'practice-run-containers',
          kind: 'practice',
          title: 'Run nginx on port 8080, edit its index page with docker exec, read the logs, then stop and remove it',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'You run a container, create a file inside it, then run docker rm on the container. What happens to the file?',
          options: [
            'It is saved into the image',
            'It is deleted with the container’s writable layer',
            'It moves to a volume automatically',
            'It stays in a stopped state forever',
          ],
          answer: 1,
          why: 'Changes live in the container’s writable layer, which is removed with the container. Use volumes for data that must survive.',
        },
        {
          q: 'Which command lets your browser reach a web server listening on port 80 inside the container at localhost:8080?',
          options: [
            'docker run -p 80:8080 nginx',
            'docker run --expose 8080 nginx',
            'docker run -p 8080:80 nginx',
            'docker run --network host:8080 nginx',
          ],
          answer: 2,
          why: 'The -p flag is HOST:CONTAINER, so -p 8080:80 maps host port 8080 to container port 80.',
        },
      ],
    },
    {
      key: 'docker-dockerfile',
      title: 'Dockerfiles, layer caching and multi-stage builds',
      min: 35,
      sum: 'A Dockerfile is a recipe that builds an image one instruction at a time, and each instruction becomes a cached layer. Order instructions from least to most frequently changed: copy the dependency manifest and install first, then copy source, so code edits do not reinstall everything. **Multi-stage builds** compile in a full SDK image and copy only the output into a small runtime image that runs as a non-root user.',
      pts: [
        'Copy package.json (or requirements.txt) and install before COPY . . so the install layer stays cached.',
        'A .dockerignore keeps node_modules, .git and .env files out of the build context.',
        'Use exec form CMD ["node", "server.js"] so signals reach your process and it shuts down cleanly.',
        'Final stage: slim or distroless base, only runtime files, USER set to a non-root user.',
      ],
      learn: [
        'Core instructions: FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, USER, CMD; EXPOSE only documents a port',
        'docker build -t myapp:1.0 . : build context, tagging, and reading the step-by-step build output',
        'Layer cache: a changed instruction invalidates its layer and every layer after it',
        'Cache-friendly order: COPY manifest → RUN install (npm ci, pip install) → COPY source → build',
        '.dockerignore: exclude node_modules, .git, build output and secrets from the build context',
        'CMD vs ENTRYPOINT: ENTRYPOINT is the fixed executable, CMD supplies default arguments; prefer exec form',
        'Multi-stage: FROM node:22 AS build … then FROM node:22-slim and COPY --from=build only the dist output',
        'Image hygiene: pin base image versions, combine apt-get update and install in one RUN, add USER',
      ],
      tasks: [
        {
          key: 'build-node-image',
          kind: 'build',
          title:
            'Write a Dockerfile for a small Node or Python API, then reorder it so a code change rebuilds in seconds',
          minutes: 40,
        },
        {
          key: 'build-multi-stage',
          kind: 'build',
          title: 'Convert it to a multi-stage, non-root build and compare image sizes with docker images',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Your Dockerfile does COPY . . then RUN npm ci. Every one-line code change reinstalls all packages. What is the fix?',
          options: [
            'Copy package.json and package-lock.json, run npm ci, then COPY . .',
            'Add --no-cache to docker build',
            'Replace npm ci with npm install',
            'Move RUN npm ci into CMD',
          ],
          answer: 0,
          why: 'Copying only the manifests first means the install layer is reused until dependencies change.',
        },
        {
          q: 'What is the main benefit of a multi-stage build?',
          options: [
            'It runs several containers from one image',
            'It builds images for several CPU architectures at once',
            'It encrypts the layers of the final image',
            'Build tools stay in an earlier stage, so the final image is smaller and has less to attack',
          ],
          answer: 3,
          why: 'Only the files copied with COPY --from reach the final stage; compilers and dev dependencies are left behind.',
        },
      ],
    },
    {
      key: 'docker-compose',
      title: 'Volumes, networks and Docker Compose',
      depth: 'standard',
      min: 30,
      sum: 'Real apps need more than one container and data that outlives them. **Volumes** persist data outside the container’s writable layer, and a user-defined **network** lets containers find each other by name. **Docker Compose** describes the whole stack (app, database, cache) in one `compose.yaml`, so `docker compose up` starts everything the same way on every laptop.',
      pts: [
        'Named volumes are managed by Docker; bind mounts map a host folder and suit live code editing.',
        'On a Compose network, services reach each other by service name, e.g. postgres:5432, not localhost.',
        'depends_on with condition: service_healthy waits for a healthcheck, not just for the container to start.',
      ],
      learn: [
        'Named volume vs bind mount: docker volume create for data; -v ./src:/app/src for live code in development',
        'User-defined bridge network: containers on it resolve each other by name through Docker’s built-in DNS',
        'compose.yaml services: image or build, ports, environment, env_file, volumes, depends_on',
        'docker compose up -d, ps, logs -f <service>, exec <service> sh, down and down -v (also removes volumes)',
        'Healthchecks: a healthcheck command plus depends_on condition: service_healthy for start-up order',
        'Config: keep secrets in a git-ignored .env file and reference variables with ${VAR} in compose.yaml',
        'The top-level version key is obsolete; current Compose reads compose.yaml without it',
      ],
      tasks: [
        {
          key: 'build-compose-stack',
          kind: 'build',
          title:
            'Write a compose.yaml for an API plus PostgreSQL with a named volume and a healthcheck; prove data survives down and up',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'In Compose, your api service cannot connect to the database at localhost:5432. The database service is named db. What should the host be?',
          options: ['127.0.0.1', 'db', 'host.docker.internal', 'compose-db.local'],
          answer: 1,
          why: 'Inside a container localhost is the container itself; Compose services reach each other by service name.',
        },
        {
          q: 'Which command stops the stack AND deletes its named volumes?',
          options: ['docker compose stop', 'docker compose down', 'docker compose rm', 'docker compose down -v'],
          answer: 3,
          why: 'down removes containers and networks; adding -v also removes the named volumes declared in the file.',
        },
      ],
    },
  ],
  kubernetes: [
    {
      key: 'kubernetes',
      title: 'Kubernetes architecture, kubectl and pods',
      min: 40,
      sum: 'Kubernetes runs containers across a cluster of machines and keeps reconciling the cluster towards the **desired state** you declare in YAML. The **control plane** stores that state and makes decisions; **nodes** run your workloads. The smallest unit you deploy is a **pod**: one or more containers that share a network address and volumes. Start a local cluster with kind or minikube and learn to read what kubectl tells you.',
      pts: [
        'You declare what you want; controllers keep comparing it with reality and fix the difference.',
        'A pod’s containers share one IP and talk over localhost; pods are disposable and get new IPs.',
        'kubectl describe and kubectl get events explain most problems: read them before guessing.',
      ],
      learn: [
        'Control plane: kube-apiserver (front door), etcd (state store), scheduler (places pods), controller-manager',
        'Node components: kubelet runs pods, container runtime (containerd) runs containers, kube-proxy routes service traffic',
        'Local cluster: kind create cluster or minikube start; kubectl config current-context shows where you point',
        'Manifest anatomy: apiVersion, kind, metadata (name, labels), spec; kubectl apply -f creates or updates it',
        'Pod: one or more containers sharing network and volumes; use a sidecar only for a tightly coupled helper',
        'kubectl get, describe, logs, exec -it, delete; -o wide and -o yaml show more detail',
        'Labels and selectors: key-value tags on objects; kubectl get pods -l app=web filters by them',
        'Declarative vs imperative: keep YAML in git and apply it rather than editing live objects by hand',
      ],
      tasks: [
        {
          key: 'practice-kind-pod',
          kind: 'practice',
          title:
            'Create a kind or minikube cluster, apply a pod manifest for nginx, then inspect it with describe, logs and exec',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Which control plane component decides which node a new pod should run on?',
          options: ['kubelet', 'etcd', 'kube-scheduler', 'kube-proxy'],
          answer: 2,
          why: 'The scheduler assigns pending pods to nodes; the kubelet on that node then starts the containers.',
        },
        {
          q: 'Two containers in the same pod need to talk. How can one reach the other?',
          options: [
            'Through localhost, because they share a network namespace',
            'Only through a Service',
            'Only through a shared volume',
            'They cannot talk to each other',
          ],
          answer: 0,
          why: 'Containers in a pod share one IP address and network namespace, so localhost works between them.',
        },
      ],
    },
    {
      key: 'kubernetes-deployments',
      title: 'Deployments, ReplicaSets and rolling updates',
      min: 35,
      sum: 'You rarely create pods directly. A **Deployment** declares how many replicas of a pod template you want; it manages a **ReplicaSet** that replaces any pod that dies. Changing the image triggers a **rolling update** that brings up new pods gradually and removes old ones, and a bad release can be undone with one command.',
      pts: [
        'Deployment → ReplicaSet → pods: each new pod template version gets its own ReplicaSet.',
        'Delete a pod managed by a Deployment and a replacement appears: that is reconciliation at work.',
        'kubectl rollout undo returns to the previous ReplicaSet when a release goes wrong.',
      ],
      learn: [
        'Deployment spec: replicas, selector.matchLabels, and a pod template whose labels must match the selector',
        'ReplicaSet: keeps the pod count equal to replicas; owned and managed by the Deployment',
        'Self-healing: kubectl delete pod on a managed pod and watch a new one start with kubectl get pods -w',
        'Rolling update: maxSurge and maxUnavailable (both default 25%) control how fast pods are swapped',
        'Trigger a rollout: change the image in YAML and apply, or kubectl set image deployment/web web=nginx:1.27',
        'kubectl rollout status, history and undo: watch, list and roll back revisions',
        'kubectl scale deployment/web --replicas=5: manual scaling (later automated with an autoscaler)',
        'Pod status: Pending, Running, CrashLoopBackOff, ImagePullBackOff; describe shows the reason',
      ],
      tasks: [
        {
          key: 'practice-rolling-update',
          kind: 'practice',
          title:
            'Deploy 3 replicas, roll to a new image, then roll to a non-existent tag and recover with kubectl rollout undo',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'A rollout to a new image is stuck with pods in ImagePullBackOff. What is the quickest safe recovery?',
          options: [
            'Delete the namespace',
            'kubectl rollout undo deployment/web',
            'Restart the kubelet',
            'Scale the Deployment to zero and leave it',
          ],
          answer: 1,
          why: 'Undo moves the Deployment back to the previous working ReplicaSet; then fix the image tag and roll forward.',
        },
        {
          q: 'What object does a Deployment use directly to keep the right number of pods running?',
          options: ['A StatefulSet', 'A DaemonSet', 'A Service', 'A ReplicaSet'],
          answer: 3,
          why: 'Each Deployment revision is a ReplicaSet, which creates and deletes pods to match the replica count.',
        },
      ],
    },
    {
      key: 'kubernetes-services',
      title: 'Services, cluster DNS and Ingress',
      min: 35,
      sum: 'Pods come and go with new IP addresses, so clients need a stable address. A **Service** selects pods by label and load-balances traffic across the ready ones, and cluster DNS gives it a name. Choose the Service type by who needs access, and use **Ingress** or the newer **Gateway API** to route HTTP traffic from outside to many services through one entry point.',
      pts: [
        'A Service finds pods by label selector; if the labels do not match, it has no endpoints and traffic fails.',
        'ClusterIP is internal only; NodePort and LoadBalancer expose a Service outside the cluster.',
        'Ingress resources do nothing until an ingress controller is installed in the cluster.',
      ],
      learn: [
        'Service: stable virtual IP plus DNS name in front of pods chosen by a label selector',
        'ClusterIP (default, in-cluster only), NodePort (a port 30000–32767 on every node), LoadBalancer (cloud LB)',
        'port vs targetPort: the port clients call vs the port the container actually listens on',
        'Cluster DNS: web.shop.svc.cluster.local, or just web from pods in the same namespace',
        'EndpointSlices: kubectl get endpointslices shows which pod IPs a Service sends to; empty means a selector mismatch',
        'kubectl port-forward svc/web 8080:80: reach a ClusterIP Service from your laptop while debugging',
        'Ingress: host and path rules to backend Services, served by an ingress controller you install',
        'Gateway API: newer, role-oriented successor to Ingress with Gateway and HTTPRoute objects',
      ],
      tasks: [
        {
          key: 'practice-service-dns',
          kind: 'practice',
          title:
            'Expose a Deployment with a ClusterIP Service, curl it by DNS name from a temporary pod, then break the selector and debug it',
          minutes: 35,
        },
        {
          key: 'build-ingress-routes',
          kind: 'build',
          title: 'Install an ingress or Gateway API controller in kind and route /api and / to two different Services',
          minutes: 45,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A Service exists but requests to it time out, and its EndpointSlice lists no addresses. What is the most likely cause?',
          options: [
            'The Service selector does not match the pods’ labels',
            'Cluster DNS is down',
            'The Service type should be NodePort',
            'The pods have too much memory',
          ],
          answer: 0,
          why: 'No endpoints means no ready pods match the selector; compare the labels with kubectl get pods --show-labels.',
        },
        {
          q: 'Which Service type gives an address reachable only from inside the cluster?',
          options: ['LoadBalancer', 'NodePort', 'ClusterIP', 'ExternalName'],
          answer: 2,
          why: 'ClusterIP, the default, allocates a virtual IP routable only inside the cluster.',
        },
      ],
    },
    {
      key: 'kubernetes-config',
      title: 'ConfigMaps, Secrets and persistent storage',
      min: 35,
      sum: 'Keep configuration out of images so the same image runs in every environment. **ConfigMaps** hold plain settings and **Secrets** hold sensitive values; both reach containers as environment variables or mounted files. For data that must survive pod restarts, a pod claims storage through a **PersistentVolumeClaim**, and **StatefulSets** give databases stable names and their own volumes.',
      pts: [
        'Secrets are only base64-encoded by default: restrict access with RBAC and enable encryption at rest.',
        'Env vars from a ConfigMap are read at start-up; mounted files update, but the app must re-read them.',
        'A PVC asks for storage; a StorageClass provisions the actual volume automatically.',
      ],
      learn: [
        'ConfigMap: key-value settings created from literals or files (kubectl create configmap --from-literal)',
        'Secret: same shape for sensitive data; values are base64 in YAML, which is encoding, not encryption',
        'Consuming config: env with valueFrom, envFrom for all keys, or a volume that mounts keys as files',
        'Restart to pick up env changes: kubectl rollout restart deployment/web',
        'emptyDir: scratch space that lives as long as the pod; lost when the pod is deleted',
        'PersistentVolume, PersistentVolumeClaim and StorageClass: request size and access mode, provisioned dynamically',
        'StatefulSet: stable pod names (db-0, db-1) and one PVC per replica via volumeClaimTemplates',
      ],
      tasks: [
        {
          key: 'practice-configmap-secret',
          kind: 'practice',
          title:
            'Move an app’s settings into a ConfigMap and its password into a Secret, then change a value and roll the Deployment',
          minutes: 30,
        },
        {
          key: 'build-postgres-pvc',
          kind: 'build',
          title: 'Run PostgreSQL with a PVC, insert a row, delete the pod and confirm the row is still there',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'A teammate says Kubernetes Secrets are safe to commit to git because they are encoded. Why is that wrong?',
          options: [
            'Secrets are stored in plain text files on every node',
            'Base64 is reversible encoding; anyone with the YAML can decode the value',
            'git refuses to store base64 data',
            'Secrets are encrypted with a key held in the image',
          ],
          answer: 1,
          why: 'base64 is not encryption. Use Sealed Secrets, SOPS or an external secrets manager to keep secrets out of git in plain form.',
        },
        {
          q: 'Which object should a database pod use to keep its data after the pod is deleted and recreated?',
          options: ['emptyDir', 'ConfigMap', 'A hostPort', 'PersistentVolumeClaim'],
          answer: 3,
          why: 'A PVC binds to a persistent volume that outlives any single pod; emptyDir is deleted with the pod.',
        },
      ],
    },
    {
      key: 'kubernetes-scaling',
      title: 'Health probes, resource limits and autoscaling',
      depth: 'standard',
      min: 35,
      sum: 'Production pods tell Kubernetes when they are healthy and how much they need. **Readiness probes** keep traffic away from pods that are not ready, **liveness probes** restart stuck ones, and **startup probes** protect slow starters. **Requests** drive scheduling and **limits** cap usage, and the **Horizontal Pod Autoscaler** adds or removes replicas based on load.',
      pts: [
        'Readiness failing removes the pod from Service endpoints; liveness failing restarts the container.',
        'Over the CPU limit a container is throttled; over the memory limit it is OOMKilled.',
        'The HPA measures CPU utilisation as a percentage of the request, so pods need requests set.',
        'A liveness probe that checks the database can restart every pod when only the database is down.',
      ],
      learn: [
        'Probe kinds: httpGet, tcpSocket, exec, grpc; settings initialDelaySeconds, periodSeconds, failureThreshold',
        'Readiness vs liveness vs startup: gate traffic, restart a hung process, delay checks for slow start-up',
        'Requests vs limits: requests reserve capacity for scheduling; limits are the hard ceiling at runtime',
        'Units: CPU in millicores (250m = a quarter core), memory in Mi and Gi',
        'QoS classes: Guaranteed, Burstable, BestEffort; BestEffort pods are evicted first under memory pressure',
        'Debugging: CrashLoopBackOff (check logs --previous), OOMKilled (raise memory), Pending (no node fits)',
        'HPA: needs metrics-server; autoscaling/v2 with min, max replicas and a target such as 70% CPU',
      ],
      tasks: [
        {
          key: 'practice-probes-limits',
          kind: 'practice',
          title:
            'Add readiness and liveness probes plus requests and limits to a Deployment, then trigger an OOMKilled pod on purpose',
          minutes: 40,
        },
        {
          key: 'build-hpa-load',
          kind: 'build',
          title:
            'Install metrics-server in kind, create an HPA at 50% CPU and watch it scale under a busybox load loop',
          minutes: 40,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A container keeps getting killed with reason OOMKilled. What is happening?',
          options: [
            'Its CPU limit is too low',
            'Its readiness probe is failing',
            'It exceeded its memory limit',
            'The node has no free ports',
          ],
          answer: 2,
          why: 'Exceeding the memory limit makes the kernel kill the process. CPU over the limit is only throttled.',
        },
        {
          q: 'A pod is still warming its cache and should not receive traffic yet, but it is not broken. Which probe handles this?',
          options: ['Readiness probe', 'Liveness probe', 'A preStop hook', 'A PodDisruptionBudget'],
          answer: 0,
          why: 'A failing readiness probe removes the pod from Service endpoints without restarting it.',
        },
      ],
    },
    {
      key: 'kubernetes-helm-rbac',
      title: 'Namespaces, RBAC, Helm and Kustomize',
      depth: 'optional',
      min: 40,
      sum: 'Shared clusters need boundaries and repeatable packaging. **Namespaces** group resources per team or environment, and **RBAC** controls who (users and service accounts) can do what. **Helm** packages an app as a versioned chart with configurable values, while **Kustomize** patches plain YAML per environment without templates.',
      pts: [
        'RBAC = Role (what) + RoleBinding (who); ClusterRole and ClusterRoleBinding apply cluster-wide.',
        'kubectl auth can-i lets you test permissions before a pipeline fails on them.',
        'Helm keeps release history, so helm rollback returns to an earlier revision.',
      ],
      learn: [
        'Namespaces: kubectl create namespace, -n flag, and setting a default namespace in your context',
        'ResourceQuota and LimitRange: cap total and default per-pod CPU and memory in a namespace',
        'RBAC: Role and ClusterRole list verbs on resources; RoleBinding attaches them to users or service accounts',
        'ServiceAccount: the identity pods use to call the API; grant it only the verbs it needs',
        'kubectl auth can-i list pods --as system:serviceaccount:dev:app: check a permission',
        'Helm: chart (templates + values.yaml), release; helm install, upgrade --install, rollback, uninstall',
        'Kustomize: a base plus overlays per environment; kubectl apply -k overlays/prod',
      ],
      tasks: [
        {
          key: 'practice-rbac-readonly',
          kind: 'practice',
          title:
            'Create a service account that can only read pods in one namespace and prove it with kubectl auth can-i',
          minutes: 30,
        },
        {
          key: 'build-helm-chart',
          kind: 'build',
          title:
            'Package your app as a Helm chart with replicas and image tag in values.yaml; upgrade it, then roll back',
          minutes: 45,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Which pair grants a service account read access to pods in only one namespace?',
          options: [
            'ClusterRole + ClusterRoleBinding',
            'NetworkPolicy + Service',
            'ResourceQuota + LimitRange',
            'Role + RoleBinding in that namespace',
          ],
          answer: 3,
          why: 'A Role and RoleBinding are namespaced, so the permission applies only in that namespace.',
        },
        {
          q: 'What is the main difference between Helm and Kustomize?',
          options: [
            'Helm only works on cloud clusters',
            'Helm renders templates from values; Kustomize patches plain YAML with overlays',
            'Kustomize keeps release history and supports rollback',
            'Kustomize needs a server component in the cluster',
          ],
          answer: 1,
          why: 'Helm is a templating package manager with releases; Kustomize is template-free and built into kubectl.',
        },
      ],
    },
  ],
  'ci-cd': [
    {
      key: 'ci-cd',
      title: 'Continuous integration with GitHub Actions',
      min: 35,
      sum: '**Continuous integration** builds and tests every push and pull request so broken code never reaches main unnoticed. In GitHub Actions a **workflow** file defines triggers, **jobs** that run on fresh runners, and **steps** that run commands or reuse actions. Keep pipelines fast with dependency caching and parallel jobs, and make the checks required before merging.',
      pts: [
        'Workflows live in .github/workflows/*.yml and run on events such as push and pull_request.',
        'Jobs run in parallel on separate runners unless needs: makes one wait for another.',
        'Secrets come from the repository secret store as ${{ secrets.NAME }}, never from the code.',
        'Required status checks on a protected main branch turn CI from advice into a gate.',
      ],
      learn: [
        'CI vs continuous delivery vs continuous deployment: test every change; always releasable; release automatically',
        'Workflow anatomy: name, on (push, pull_request, workflow_dispatch), jobs, runs-on, steps',
        'Steps: uses runs an action (actions/checkout, actions/setup-node); run executes shell commands',
        'Typical CI job: checkout, set up the language, install with a lockfile, lint, test, build',
        'Caching: setup-node cache: npm or actions/cache keyed on the lockfile hash',
        'Matrix builds: strategy.matrix runs one job across several versions or operating systems',
        'Secrets and variables: repository secrets, ${{ secrets.X }}, and masked output in logs',
        'Branch protection: require pull requests and passing status checks before merging into main',
      ],
      tasks: [
        {
          key: 'build-ci-workflow',
          kind: 'build',
          title:
            'Add a GitHub Actions workflow that lints, tests and builds your project on every pull request, with dependency caching',
          minutes: 40,
        },
        {
          key: 'practice-required-check',
          kind: 'practice',
          title:
            'Make the CI job a required check on main, open a PR with a failing test and confirm merging is blocked',
          minutes: 20,
        },
      ],
      quiz: [
        {
          q: 'Two jobs in a workflow, test and deploy, must run in order. What makes deploy wait for test?',
          options: [
            'Put them in the same file',
            'Add needs: test to the deploy job',
            'Use runs-on: sequential',
            'Name them alphabetically',
          ],
          answer: 1,
          why: 'Jobs run in parallel by default; needs declares a dependency so deploy starts only after test succeeds.',
        },
        {
          q: 'What is the difference between continuous delivery and continuous deployment?',
          options: [
            'Delivery skips tests; deployment runs them',
            'They are two names for the same practice',
            'Delivery keeps every change releasable with a manual go; deployment releases automatically',
            'Deployment only applies to mobile apps',
          ],
          answer: 2,
          why: 'Both keep main deployable; continuous deployment removes the manual approval step before production.',
        },
      ],
    },
    {
      key: 'ci-cd-delivery',
      title: 'Build once, deploy many: artifacts and releases',
      depth: 'standard',
      min: 35,
      sum: 'Delivery pipelines build an artefact (usually a container image) once, tag it with the commit SHA, and promote that exact artefact through staging and production. **Environments** add approvals and their own secrets, and **OIDC** lets a workflow get short-lived cloud credentials without storing keys. Release strategies such as rolling, blue-green and canary limit how many users a bad release can hurt.',
      pts: [
        'Never rebuild per environment: what you tested in staging must be the bytes you ship.',
        'Tag images with the commit SHA; tags like latest cannot tell you what is running.',
        'OIDC federation replaces long-lived cloud keys in CI with tokens that expire in minutes.',
      ],
      learn: [
        'Artefacts: build output stored by the pipeline (actions/upload-artifact) or pushed to a container registry',
        'Image tags: tag with the git SHA (and a semver release tag); push to a registry from the workflow',
        'Promotion: deploy the same image digest to staging, run checks, then to production',
        'GitHub environments: protection rules, required reviewers and environment-specific secrets',
        'OIDC: permissions id-token: write plus a cloud role that trusts your repository; no stored access keys',
        'Strategies: rolling (gradual), blue-green (switch traffic between two stacks), canary (small share first)',
        'Rollback: redeploy the previous known-good artefact; keep database migrations backwards compatible',
      ],
      tasks: [
        {
          key: 'build-image-pipeline',
          kind: 'build',
          title:
            'Extend your workflow to build a Docker image tagged with the commit SHA and push it to GitHub Container Registry on merge to main',
          minutes: 45,
        },
        {
          key: 'practice-environment-gate',
          kind: 'practice',
          title: 'Add a production environment with a required reviewer and a deploy job that waits for approval',
          minutes: 25,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Why should a pipeline promote the same image to production instead of rebuilding it from the same commit?',
          options: [
            'A rebuild can pull different dependency or base image versions, so you would ship untested bytes',
            'Registries charge for every build',
            'Production clusters cannot pull new images',
            'Rebuilding deletes the staging image',
          ],
          answer: 0,
          why: 'Builds are not perfectly reproducible; promoting the tested digest guarantees production runs what staging verified.',
        },
        {
          q: 'A canary release means…',
          options: [
            'Running two full stacks and switching all traffic at once',
            'Deploying only at night',
            'Releasing behind a password',
            'Sending a small share of traffic to the new version first and widening it if metrics stay healthy',
          ],
          answer: 3,
          why: 'Canaries limit exposure: if errors rise for the small group, you roll back before most users are affected.',
        },
      ],
    },
  ],
  gitops: [
    {
      key: 'gitops',
      title: 'GitOps principles and Argo CD basics',
      min: 35,
      sum: 'In GitOps the desired state of a cluster lives in a git repository, and an agent inside the cluster continuously pulls it and reconciles the cluster to match. Deployments become pull requests, rollbacks become reverts, and manual changes are detected as **drift**. **Argo CD** models each deployed app as an `Application` that points at a repo path and a destination cluster and namespace.',
      pts: [
        'Four principles: declarative, versioned and immutable, pulled automatically, continuously reconciled.',
        'Pull model: CI never needs cluster credentials; the in-cluster agent fetches from git.',
        'Synced means the cluster matches git; Healthy means the resources are actually working.',
      ],
      learn: [
        'Push vs pull deployment: CI running kubectl apply vs an in-cluster agent pulling from git',
        'OpenGitOps principles: declarative, versioned and immutable, pulled automatically, continuously reconciled',
        'Argo CD install: its own namespace, the official manifests or Helm chart, then the UI via port-forward',
        'Application resource: source (repoURL, path, targetRevision) and destination (server, namespace)',
        'Sync status (Synced, OutOfSync) vs health status (Healthy, Progressing, Degraded)',
        'Sync policy: manual sync, or automated with prune (delete removed objects) and selfHeal (undo drift)',
        'Rollback: git revert the commit and let the agent sync, rather than editing the cluster',
        'Flux CD: the other main GitOps tool, built from GitRepository and Kustomization controllers',
      ],
      tasks: [
        {
          key: 'build-argocd-app',
          kind: 'build',
          title:
            'Install Argo CD in kind, point an Application at a folder of manifests in your GitHub repo and enable automated sync',
          minutes: 45,
        },
        {
          key: 'practice-drift-selfheal',
          kind: 'practice',
          title:
            'Scale the app by hand with kubectl, watch Argo CD report OutOfSync, then turn on selfHeal and watch it revert',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'Someone runs kubectl edit on a Deployment managed by Argo CD with selfHeal on. What happens?',
          options: [
            'Argo CD commits the change back to git',
            'Argo CD deletes the Deployment',
            'Argo CD detects drift and restores the state defined in git',
            'Nothing; Argo CD only acts on new commits',
          ],
          answer: 2,
          why: 'With selfHeal, live changes that differ from git are treated as drift and reverted to the git version.',
        },
        {
          q: 'What is a security advantage of the GitOps pull model?',
          options: [
            'The CI system no longer needs credentials for the production cluster',
            'Git encrypts all manifests automatically',
            'Containers no longer need image scanning',
            'Developers never need code review',
          ],
          answer: 0,
          why: 'The agent inside the cluster pulls changes, so cluster admin credentials are not stored in CI.',
        },
      ],
    },
    {
      key: 'gitops-promotion',
      title: 'Repo layout, promotion and secrets in GitOps',
      depth: 'standard',
      min: 30,
      sum: 'A working GitOps setup separates application code from deployment config and promotes releases between environments with commits. CI builds the image, then updates the image tag in the config repo; Argo CD deploys it. Environments are usually folders (Kustomize overlays or Helm values files), not long-lived branches, and secrets never sit in git in plain form.',
      pts: [
        'App repo builds images; config repo describes what runs where.',
        'Promote by changing the image tag in the next environment’s folder through a pull request.',
        'Encrypt or reference secrets (Sealed Secrets, SOPS, External Secrets) instead of committing them.',
      ],
      learn: [
        'Two repos (or two folders): application code with CI, and deployment config watched by Argo CD',
        'Environment folders: base plus overlays/dev, overlays/staging, overlays/prod using Kustomize',
        'Image update flow: CI pushes an image, then commits the new tag to the config repo (by PR for prod)',
        'Why not branch per environment: merges drift and differences between environments become hard to see',
        'App of apps and ApplicationSet: one Argo CD Application or generator that creates many Applications',
        'Secrets options: Sealed Secrets (encrypted in git), SOPS, or External Secrets Operator reading a vault',
      ],
      tasks: [
        {
          key: 'build-env-overlays',
          kind: 'build',
          title:
            'Restructure your manifests into a Kustomize base with dev and prod overlays and create one Argo CD Application per overlay',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'How is a new release usually promoted from staging to production in GitOps?',
          options: [
            'Run kubectl apply against production from a laptop',
            'Merge a pull request that changes the image tag in the production folder of the config repo',
            'Rebuild the image with a prod tag',
            'Restart the Argo CD server',
          ],
          answer: 1,
          why: 'Promotion is a reviewed commit to the desired state; the agent then syncs production to it.',
        },
        {
          q: 'Which tool keeps an encrypted form of a Kubernetes Secret safe to commit to git?',
          options: ['kubectl create secret', 'A ConfigMap', 'Helm rollback', 'Sealed Secrets'],
          answer: 3,
          why: 'Sealed Secrets encrypts with a key held only by the in-cluster controller, which decrypts it into a normal Secret.',
        },
      ],
    },
  ],

  // ───────────────────────────── Cloud and operations ─────────────────────────────
  'cloud-platforms': [
    {
      key: 'cloud-platforms',
      title: 'Cloud basics: regions, service models and billing',
      min: 35,
      sum: 'AWS, Google Cloud and Azure rent you the same building blocks: compute, storage, networking, databases and identity, billed by use. Resources live in **regions**, each split into isolated **availability zones**, and under the **shared responsibility model** the provider secures the hardware while you secure your configuration and data. Before creating anything, lock down the root account and set a budget alert.',
      pts: [
        'Spread production across at least two availability zones; one zone can fail on its own.',
        'Pick a region near your users and with the services you need; India has regions such as Mumbai.',
        'Turn on MFA for the root account, never use it day to day, and set a budget alert on day one.',
      ],
      learn: [
        'Service models: IaaS (VMs), PaaS (managed runtimes and databases), SaaS (finished software)',
        'Region and availability zone: a region holds several isolated zones linked by low-latency networks',
        'Shared responsibility: provider secures facilities and hypervisors; you own IAM, data, patching guests, config',
        'Equivalents: EC2 / Compute Engine / Azure VMs; S3 / Cloud Storage / Blob Storage; IAM / IAM / Entra ID',
        'Pricing: on-demand, committed use (reserved instances, savings plans), and cheap interruptible spot capacity',
        'Hidden costs: data transfer out, NAT gateways, idle public IPv4 addresses, forgotten snapshots',
        'Account safety: root MFA, an admin user or SSO for daily work, a budget with email alerts',
        'Interfaces: the web console for exploring, the CLI (aws, gcloud, az) and SDKs for anything repeatable',
      ],
      tasks: [
        {
          key: 'practice-account-setup',
          kind: 'practice',
          title:
            'On a free-tier or credit account, enable root MFA, create an admin identity for daily use and set a small monthly budget alert',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'Under the shared responsibility model, who is responsible for an S3 bucket accidentally made public?',
          options: [
            'The cloud provider',
            'You, the customer',
            'The internet service provider',
            'Nobody; buckets cannot be public',
          ],
          answer: 1,
          why: 'The provider secures the infrastructure; configuration such as access policies is the customer’s responsibility.',
        },
        {
          q: 'Why deploy an app across two availability zones in one region?',
          options: [
            'To halve the bill',
            'To serve users in two countries',
            'So the app keeps running if one zone has an outage',
            'Because a single zone cannot run more than one VM',
          ],
          answer: 2,
          why: 'Zones are isolated failure domains; running in more than one tolerates a zone-level failure.',
        },
      ],
    },
    {
      key: 'cloud-platforms-iam',
      title: 'Identity and access management',
      min: 35,
      sum: 'IAM decides **who** (a principal) can do **what** (actions) on **which resources**, under which conditions. Humans should sign in through single sign-on with short-lived sessions, and workloads should use **roles** that hand out temporary credentials instead of stored access keys. Everything is denied by default, an explicit deny always wins, and the goal is least privilege.',
      pts: [
        'Default deny; an explicit Deny in any applicable policy overrides every Allow.',
        'Give VMs, functions and CI pipelines roles, not long-lived access keys.',
        'Start from narrow permissions and widen on evidence, not from admin access narrowed later.',
      ],
      learn: [
        'Principals: users, groups, roles (AWS); users, groups, service accounts (GCP); users and managed identities (Azure)',
        'Policy JSON: Effect, Action (s3:GetObject), Resource (an ARN) and optional Condition',
        'Evaluation: implicit deny, explicit allow, explicit deny always wins',
        'Roles and STS: assume a role to get temporary credentials; instance profiles give them to EC2',
        'Human access: SSO or IAM Identity Center with MFA instead of IAM users with access keys',
        'Least privilege: scope actions and resources tightly; use access analysis tools to remove unused permissions',
        'Resource policies: bucket policies and similar grant access from the resource side, including cross-account',
      ],
      tasks: [
        {
          key: 'practice-least-privilege',
          kind: 'practice',
          title:
            'Write a policy allowing read-only access to one bucket prefix, attach it to a role, and test allowed and denied calls with the CLI',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'One policy allows s3:* on a bucket and another explicitly denies s3:DeleteObject. Can the user delete objects?',
          options: [
            'No, the explicit deny wins',
            'Yes, s3:* includes delete',
            'Only from the console',
            'It depends on which policy was attached first',
          ],
          answer: 0,
          why: 'In IAM evaluation an explicit Deny overrides any Allow, whatever the order.',
        },
        {
          q: 'What is the recommended way for an application on a VM to call cloud APIs?',
          options: [
            'Store an access key in an environment file on the VM',
            'Hard-code the root credentials',
            'Share the developer’s personal keys',
            'Attach a role so the VM receives short-lived, rotating credentials',
          ],
          answer: 3,
          why: 'Roles deliver temporary credentials automatically, so there is no long-lived secret to leak.',
        },
      ],
    },
    {
      key: 'cloud-platforms-compute',
      title: 'Compute: VMs, managed containers and serverless',
      min: 40,
      sum: 'The cloud offers three main ways to run code. **Virtual machines** give full control and full responsibility for patching; **managed containers** (ECS on Fargate, Cloud Run, Azure Container Apps, managed Kubernetes) run your images without managing servers; and **functions** (Lambda, Cloud Run functions, Azure Functions) run code per event and bill per invocation. Choose by how much control you need versus how much you want to operate.',
      pts: [
        'VMs: most control, most work (patching, scaling, OS hardening).',
        'Serverless functions scale to zero but have time limits and cold starts.',
        'Auto Scaling groups replace unhealthy VMs and add capacity based on metrics.',
        'Managed container services are often the simplest home for a Dockerised web API.',
      ],
      learn: [
        'VM basics: image (AMI), instance type (vCPU, memory, burstable families), key pair, security group',
        'User data: a start-up script that installs and starts your app on first boot',
        'Connecting: SSH with a key pair, or a browser session manager that needs no open port 22',
        'Auto Scaling group: launch template, min/desired/max size, health checks and scaling policies',
        'Managed containers: ECS with Fargate, Cloud Run, Azure Container Apps run an image behind an HTTPS endpoint',
        'Managed Kubernetes: EKS, GKE, AKS run the control plane for you; you still manage workloads',
        'Functions: event triggers (HTTP, queue, file upload), maximum run time, cold starts, pay per request',
      ],
      tasks: [
        {
          key: 'build-vm-web',
          kind: 'build',
          title:
            'Launch a small Linux VM with a user-data script that starts a web server, reach it in a browser, then terminate it',
          minutes: 40,
        },
        {
          key: 'build-serverless-api',
          kind: 'build',
          title:
            'Deploy your Docker image to a managed container service or a function behind an HTTP endpoint on the free tier',
          minutes: 45,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'A job runs for two hours on each trigger. Which compute option is the worst fit?',
          options: [
            'A VM',
            'A container task',
            'A serverless function with a short maximum run time',
            'A Kubernetes Job',
          ],
          answer: 2,
          why: 'Functions have maximum execution times measured in minutes; long batch work suits containers or VMs.',
        },
        {
          q: 'What does an Auto Scaling group do when a health check marks an instance as unhealthy?',
          options: [
            'Emails the owner and waits',
            'Terminates it and launches a replacement',
            'Reboots the whole region',
            'Moves it to another account',
          ],
          answer: 1,
          why: 'Auto Scaling groups keep the desired count of healthy instances by replacing failed ones.',
        },
      ],
    },
    {
      key: 'cloud-platforms-storage',
      title: 'Object, block storage and managed databases',
      min: 35,
      sum: 'Pick storage by access pattern. **Object storage** (S3, Cloud Storage, Blob Storage) holds files of any size behind an API and is the default for uploads, backups and static sites. **Block storage** (EBS, persistent disks) is a virtual disk attached to one VM in one zone. **Managed databases** (RDS, Cloud SQL, Azure Database) handle backups, patching and failover so you can focus on schema and queries.',
      pts: [
        'Keep buckets private (Block Public Access on); share single files with time-limited presigned URLs.',
        'Lifecycle rules move old objects to cheaper storage classes or delete them automatically.',
        'Multi-AZ gives a database a standby for failover; read replicas add read capacity.',
      ],
      learn: [
        'Object storage: buckets, keys (paths), objects, metadata; strong read-after-write consistency in S3',
        'Storage classes: standard, infrequent access, archive; cheaper storage costs more to retrieve',
        'Bucket safety: Block Public Access, bucket policies, versioning, default encryption',
        'Presigned URLs: grant temporary upload or download of one object without making the bucket public',
        'Block storage: volume types, attach to one VM in the same zone, snapshots for backup',
        'Managed relational DB: engine choice, automated backups, point-in-time restore, Multi-AZ standby',
        'Managed NoSQL: DynamoDB, Firestore, Cosmos DB for key-value or document access at scale',
      ],
      tasks: [
        {
          key: 'practice-bucket-presign',
          kind: 'practice',
          title:
            'Create a private bucket with versioning, upload a file with the CLI and share it through a presigned URL that expires in 10 minutes',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'Users must upload profile photos directly from the browser without the bucket being public. What should you use?',
          options: [
            'Make the bucket public for writes',
            'Attach an EBS volume to every user',
            'Store photos in a ConfigMap',
            'Presigned upload URLs generated by your backend',
          ],
          answer: 3,
          why: 'A presigned URL grants one time-limited operation on one object, signed with your backend’s credentials.',
        },
        {
          q: 'What does a Multi-AZ deployment of a managed database mainly give you?',
          options: [
            'Automatic failover to a standby in another zone',
            'Faster writes',
            'Free storage',
            'Cross-region global tables',
          ],
          answer: 0,
          why: 'Multi-AZ keeps a synchronous standby in another zone and fails over to it if the primary fails.',
        },
      ],
    },
    {
      key: 'cloud-platforms-networking',
      title: 'VPCs, subnets, security groups and load balancers',
      depth: 'standard',
      min: 40,
      sum: 'A **VPC** is your private network in the cloud, divided into **subnets** in each availability zone. Public subnets route to an internet gateway; private subnets reach the internet only through a NAT gateway, so databases and app servers stay unreachable from outside. **Security groups** act as stateful firewalls on each resource, and a **load balancer** in the public subnets spreads traffic across healthy targets.',
      pts: [
        'Put the load balancer in public subnets and app servers and databases in private ones.',
        'Security groups are stateful and allow-only; reference other security groups instead of IP ranges.',
        'NAT gateways are billed per hour and per GB: a common surprise on student bills.',
      ],
      learn: [
        'VPC CIDR: an address range such as 10.0.0.0/16, split into /24 subnets, one or more per zone',
        'Route tables: a public subnet has a 0.0.0.0/0 route to the internet gateway; private routes to a NAT gateway',
        'Security groups: stateful, allow rules only, attached to instances, load balancers and databases',
        'Network ACLs: stateless subnet-level rules with allow and deny; return traffic needs its own rule',
        'Load balancers: application (layer 7, HTTP paths and hosts) vs network (layer 4, TCP/UDP)',
        'Target groups and health checks: the load balancer only sends traffic to targets that pass',
        'DNS and TLS: a managed DNS record pointing at the load balancer, plus a free managed certificate',
        'Private endpoints: reach S3 or other services from private subnets without going through NAT',
      ],
      tasks: [
        {
          key: 'build-two-tier-vpc',
          kind: 'build',
          title:
            'Draw and then build a VPC with public and private subnets in two zones, a load balancer in front and the app in private subnets',
          minutes: 60,
        },
      ],
      quiz: [
        {
          q: 'An app server in a private subnet must download OS updates but must not accept connections from the internet. What does it need?',
          options: [
            'A public IP address',
            'A route to a NAT gateway',
            'A network load balancer',
            'A security group allowing 0.0.0.0/0 inbound',
          ],
          answer: 1,
          why: 'A NAT gateway allows outbound connections from private subnets while blocking inbound ones from the internet.',
        },
        {
          q: 'Which statement about security groups is true?',
          options: [
            'They are stateless, so return traffic needs an explicit rule',
            'They support explicit deny rules',
            'They are stateful: allowed inbound traffic’s replies are allowed out automatically',
            'They apply to a whole region',
          ],
          answer: 2,
          why: 'Security groups track connections, so responses are allowed; stateless rules with deny are network ACLs.',
        },
      ],
    },
    {
      key: 'cloud-platforms-architecture',
      title: 'Designing for availability, scale and cost',
      depth: 'optional',
      min: 35,
      sum: 'Good cloud designs assume parts will fail and costs will creep. Keep app servers **stateless** behind a load balancer so any instance can be replaced, put state in managed services, and spread across zones. Define recovery targets (RTO, RPO) and back them with tested backups. Track spend with tags and cost reports, right-size idle resources and delete what nobody uses.',
      pts: [
        'Stateless servers + managed state + multiple zones is the default highly available web pattern.',
        'RTO is how long recovery may take; RPO is how much recent data you can afford to lose.',
        'A backup you have never restored is a hope, not a backup.',
      ],
      learn: [
        'Stateless app tier: sessions in a cache or database, files in object storage, so instances are disposable',
        'Scaling: vertical (bigger machine) vs horizontal (more machines); horizontal needs statelessness',
        'Caching layers: a CDN for static files and a managed cache in front of the database for hot reads',
        'RTO and RPO: recovery time and data-loss targets that decide backup frequency and failover design',
        'Well-Architected pillars: operational excellence, security, reliability, performance, cost, sustainability',
        'Cost control: tags per project, cost explorer reports, right-sizing, schedules to stop dev resources',
        'Clean-up habit: delete idle load balancers, NAT gateways, unattached volumes and old snapshots',
      ],
      tasks: [
        {
          key: 'build-architecture-diagram',
          kind: 'build',
          title:
            'Draw a highly available design for a student marketplace app and annotate each part with its failure mode and monthly cost driver',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Your business can lose at most 15 minutes of data in a disaster. Which target is this?',
          options: ['RTO', 'SLA', 'RPO', 'TTL'],
          answer: 2,
          why: 'The recovery point objective is the maximum acceptable data loss, measured as time.',
        },
        {
          q: 'Why must app servers be stateless before you can scale them horizontally behind a load balancer?',
          options: [
            'Any request may reach any instance, and instances can be removed at any time',
            'Load balancers refuse stateful servers',
            'Stateless servers need no memory',
            'It makes the database unnecessary',
          ],
          answer: 0,
          why: 'If state lived on one server, requests routed elsewhere would miss it, and scaling in would lose it.',
        },
      ],
    },
  ],
  terraform: [
    {
      key: 'terraform',
      title: 'Terraform basics: providers, resources, plan, apply',
      min: 35,
      sum: 'Infrastructure as code describes infrastructure in versioned files so it can be reviewed, repeated and rebuilt. Terraform (and its open-source fork OpenTofu, with the same language) reads HCL files, builds a dependency graph, and shows a **plan** of what it will create, change or destroy before you **apply** it. You can practise for free on a laptop with the Docker or local providers before touching a cloud account.',
      pts: [
        'Read every plan: the + ~ - markers show create, update in place and destroy.',
        'References between resources (aws_subnet.main.id) create dependencies automatically.',
        'terraform destroy removes everything the configuration manages, so use it on practice stacks.',
      ],
      learn: [
        'IaC benefits: repeatable environments, code review for infrastructure, history in git, no click-ops drift',
        'HCL blocks: terraform { required_providers }, provider, resource "type" "name", data sources',
        'Workflow: terraform init (download providers), fmt, validate, plan, apply, destroy',
        'Plan symbols: + create, ~ update in place, -/+ replace, - destroy; replacement can mean downtime',
        'Dependency graph: attribute references order creation; depends_on only for hidden dependencies',
        'Provider version pinning: version constraints plus the committed .terraform.lock.hcl file',
        'OpenTofu: community fork of Terraform with the same HCL; tofu replaces terraform in commands',
      ],
      tasks: [
        {
          key: 'build-docker-provider',
          kind: 'build',
          title:
            'Use the Docker provider to create an nginx image and container with Terraform, change the port, read the plan, then destroy',
          minutes: 40,
        },
      ],
      quiz: [
        {
          q: 'Which command shows what Terraform would change without changing anything?',
          options: ['terraform init', 'terraform plan', 'terraform apply -auto-approve', 'terraform fmt'],
          answer: 1,
          why: 'plan compares configuration with state and real resources and prints the proposed changes only.',
        },
        {
          q: 'A plan shows -/+ next to a database resource. What does that mean?',
          options: [
            'It will be updated in place',
            'It will be imported',
            'It will be read but not managed',
            'It will be destroyed and recreated',
          ],
          answer: 3,
          why: '-/+ marks replacement; for a database that can mean data loss, so find which attribute forces it.',
        },
      ],
    },
    {
      key: 'terraform-state',
      title: 'State, variables, outputs and remote backends',
      min: 35,
      sum: 'Terraform remembers what it manages in a **state** file that maps resources in your code to real IDs. Teams keep state in a **remote backend** with locking so two applies cannot collide, and never commit it to git because it can hold secrets. **Variables** make a configuration reusable across environments, and **outputs** expose values such as an IP address to people or other configurations.',
      pts: [
        'State maps code to real resources; lose it and Terraform no longer knows what it created.',
        'Remote state with locking (for example S3 with a lock file) is a must for teams and CI.',
        'Changes made by hand in the console show up as drift in the next plan.',
      ],
      learn: [
        'State file: resource addresses mapped to real IDs and attributes; may contain secrets in plain text',
        'Remote backend: S3, Cloud Storage or Azure Blob with state locking; configure in the backend block',
        'Never edit state by hand: use terraform state list, show, mv and rm, or moved and import blocks',
        'Variables: variable blocks with type, default, description, validation and sensitive = true',
        'Setting values: terraform.tfvars, -var-file=prod.tfvars, or TF_VAR_name environment variables',
        'Outputs and locals: output blocks expose values; locals name repeated expressions',
        'Drift: terraform plan -refresh-only shows changes made outside Terraform',
        'Importing: an import block brings an existing resource under management without recreating it',
      ],
      tasks: [
        {
          key: 'practice-vars-outputs',
          kind: 'practice',
          title:
            'Parameterise your Docker stack with variables for port and image tag, add outputs, and apply it with two different tfvars files',
          minutes: 35,
        },
        {
          key: 'practice-drift-import',
          kind: 'practice',
          title:
            'Change a managed container by hand to cause drift, find it with a refresh-only plan, then import an unmanaged one',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Why should Terraform state not be committed to git?',
          options: [
            'It can contain secrets in plain text and git offers no locking between concurrent applies',
            'Git cannot store JSON files',
            'Terraform deletes the repository after apply',
            'State is regenerated on every plan anyway',
          ],
          answer: 0,
          why: 'State often holds passwords and keys, and a git file cannot stop two people applying at the same time.',
        },
        {
          q: 'What is the purpose of state locking in a remote backend?',
          options: [
            'Encrypting the state file',
            'Speeding up plans',
            'Stopping two applies from writing state at the same time',
            'Hiding outputs from other users',
          ],
          answer: 2,
          why: 'Locking ensures only one operation modifies state at once, preventing corruption and conflicting changes.',
        },
      ],
    },
    {
      key: 'terraform-modules',
      title: 'Modules, environments and Terraform in CI',
      depth: 'standard',
      min: 35,
      sum: 'As configurations grow, **modules** package a group of resources behind input variables and outputs so you can reuse them, for example one network module used by dev and prod. **count** and **for_each** create many similar resources from one block. In a team, Terraform runs in a pipeline: format and validate on every pull request, post the plan for review, and apply only after merge.',
      pts: [
        'Prefer for_each over count when items have names; removing one item then does not shift the rest.',
        'Pin module versions so an upstream change cannot alter your infrastructure unexpectedly.',
        'Plan on the pull request, apply on merge: reviewers approve the exact change.',
      ],
      learn: [
        'Module structure: main.tf, variables.tf, outputs.tf in a folder; call it with a module block and source',
        'Module sources: local paths, git references, or a registry with a pinned version',
        'count vs for_each: index-based copies vs keyed copies from a map or set of strings',
        'Environments: separate folders or state per environment (dev, prod) sharing the same modules',
        'Workspaces: several states for one configuration; handy for experiments, weaker isolation than folders',
        'CI pipeline: fmt -check, validate, a linter such as tflint, plan on PR, apply on main with OIDC credentials',
        'Policy and security checks: scan configurations for open security groups or public buckets before apply',
      ],
      tasks: [
        {
          key: 'build-tf-module',
          kind: 'build',
          title:
            'Extract your container setup into a module, call it twice with for_each for two apps, and run fmt, validate and plan in GitHub Actions',
          minutes: 50,
        },
      ],
      quiz: [
        {
          q: 'You create three buckets with count from a list, then remove the first name. What risk does count bring here?',
          options: [
            'None; count handles removals perfectly',
            'Terraform refuses to plan',
            'All buckets become public',
            'Indexes shift, so the remaining buckets may be destroyed and recreated',
          ],
          answer: 3,
          why: 'count addresses items by index; for_each uses stable keys so only the removed item changes.',
        },
        {
          q: 'In a team pipeline, when should terraform apply usually run?',
          options: [
            'On every commit to any branch',
            'After the pull request with the reviewed plan is merged',
            'Before terraform plan',
            'Only from a developer laptop',
          ],
          answer: 1,
          why: 'The plan is reviewed on the PR; applying after merge keeps main as the record of what is deployed.',
        },
      ],
    },
  ],
  observability: [
    {
      key: 'observability',
      title: 'Metrics, logs and traces: the three signals',
      min: 30,
      sum: 'Monitoring tells you that something is wrong; observability lets you ask why, using three signals. **Metrics** are cheap numeric time series for dashboards and alerts, **logs** are detailed records of individual events, and **traces** follow one request across services. Start from the **golden signals** (latency, traffic, errors, saturation) for each service.',
      pts: [
        'Golden signals: latency, traffic, errors, saturation. RED for services, USE for resources.',
        'Look at latency percentiles (p95, p99), not averages, which hide slow requests.',
        'Use structured JSON logs with a request ID so you can search and join them across services.',
      ],
      learn: [
        'Monitoring vs observability: known failure checks vs exploring unknown problems from rich signals',
        'Metrics: numbers over time with labels; cheap to store, ideal for dashboards and alerts',
        'Logs: timestamped events; structured JSON with level, message, request ID beats free text',
        'Traces: a trace is a tree of spans (timed operations) sharing a trace ID across services',
        'Golden signals: latency, traffic, errors, saturation for every user-facing service',
        'RED (rate, errors, duration) for request-driven services; USE (utilisation, saturation, errors) for resources',
        'Percentiles: p50, p95, p99 latency; averages hide the slow tail that users notice',
      ],
      tasks: [
        {
          key: 'practice-structured-logs',
          kind: 'practice',
          title:
            'Switch an API to structured JSON logs with a request ID per request, and log status code and duration for every call',
          minutes: 35,
        },
      ],
      quiz: [
        {
          q: 'Which signal best shows where time is spent as a single request passes through five services?',
          options: ['A CPU metric', 'A distributed trace', 'A disk usage alert', 'An uptime check'],
          answer: 1,
          why: 'A trace records each service’s span with timings under one trace ID, showing where the time went.',
        },
        {
          q: 'Average latency is 120 ms but users complain the app is slow. What should you check next?',
          options: ['Total request count only', 'Uptime percentage', 'Number of log lines', 'p95 and p99 latency'],
          answer: 3,
          why: 'Averages hide the slow tail; high percentiles show how slow the worst-served requests are.',
        },
      ],
    },
    {
      key: 'observability-prometheus',
      title: 'Prometheus, PromQL, Grafana and alerting',
      min: 40,
      sum: '**Prometheus** scrapes `/metrics` endpoints on a schedule and stores time series identified by a metric name and labels. You query them with **PromQL**, chart them in **Grafana**, and define alert rules that **Alertmanager** groups and routes to people. Good alerts fire on user-facing symptoms that need a human, last long enough to be real, and link to a runbook.',
      pts: [
        'Counters only go up: always wrap them in rate() before charting or alerting.',
        'Every unique label combination is a new series; never put user IDs or URLs with IDs in labels.',
        'An alert should be actionable: if nobody needs to act, make it a dashboard panel instead.',
      ],
      learn: [
        'Pull model: Prometheus scrapes targets listed in scrape configs or found by service discovery',
        'Metric types: counter (only increases), gauge (up and down), histogram (buckets for latency)',
        'Instrumenting: a client library exposes /metrics, e.g. http_requests_total with method and status labels',
        'PromQL basics: rate(http_requests_total[5m]) and sum by (status) (…) for per-status request rates',
        'Latency: histogram_quantile(0.95, sum by (le) (rate(…_bucket[5m]))) gives p95',
        'Cardinality: unbounded label values explode the number of series and memory use',
        'Grafana: add Prometheus as a data source, build panels per golden signal, use variables per service',
        'Alerting: rules with expr and for:, labels for severity; Alertmanager groups, routes and silences',
      ],
      tasks: [
        {
          key: 'build-prom-grafana',
          kind: 'build',
          title:
            'Run Prometheus and Grafana with Docker Compose, instrument your API, and build a request rate, error rate and p95 latency dashboard',
          minutes: 55,
        },
        {
          key: 'practice-alert-rule',
          kind: 'practice',
          title: 'Write an alert rule for error rate above 5% for 5 minutes and trigger it with a failing endpoint',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Why should you chart rate(http_requests_total[5m]) rather than http_requests_total directly?',
          options: [
            'The raw counter only keeps growing; rate gives requests per second over the window',
            'Raw counters are not stored by Prometheus',
            'rate() converts the metric into a log line',
            'Grafana cannot display counters',
          ],
          answer: 0,
          why: 'A counter is cumulative since process start; rate() turns it into a per-second rate and handles counter resets.',
        },
        {
          q: 'Which label is most likely to cause a cardinality problem?',
          options: ['method (GET, POST)', 'status (200, 404, 500)', 'user_id', 'service name'],
          answer: 2,
          why: 'Unbounded values such as user IDs create a new time series per user, exhausting memory and storage.',
        },
      ],
    },
    {
      key: 'observability-otel',
      title: 'Distributed tracing and logs with OpenTelemetry',
      depth: 'standard',
      min: 35,
      sum: '**OpenTelemetry** is the vendor-neutral standard for producing traces, metrics and logs: SDKs instrument your code, and the **Collector** receives, processes and exports the data to back ends such as Jaeger, Grafana Tempo or Loki. Trace context travels between services in the W3C `traceparent` header, so spans from different services join into one trace. Sampling keeps tracing affordable.',
      pts: [
        'Instrument once with OpenTelemetry and switch back ends without changing application code.',
        'Context propagation through headers is what links spans from different services.',
        'Put the trace ID in every log line so you can jump from a slow trace to its logs.',
      ],
      learn: [
        'Spans: name, start and end time, attributes, status, and a parent span ID',
        'Context propagation: the W3C traceparent header carries trace ID and parent span to the next service',
        'Instrumentation: auto-instrumentation for common frameworks plus manual spans around key operations',
        'OTLP and the Collector: receivers, processors (batching, filtering), exporters to tracing and log back ends',
        'Back ends: Jaeger or Grafana Tempo for traces, Loki or an ELK/OpenSearch stack for logs',
        'Sampling: head sampling decides at the start; tail sampling keeps errors and slow traces after the fact',
        'Correlation: add trace_id to structured logs and use exemplars to link metrics to traces',
      ],
      tasks: [
        {
          key: 'build-otel-tracing',
          kind: 'build',
          title:
            'Add OpenTelemetry to two small services that call each other, send traces through a Collector to Jaeger, and find a slow span',
          minutes: 55,
        },
      ],
      quiz: [
        {
          q: 'Service A calls service B, but their spans appear as two separate traces. What is most likely missing?',
          options: [
            'A Grafana dashboard',
            'Trace context propagation in the request headers',
            'A higher log level',
            'A Prometheus scrape config',
          ],
          answer: 1,
          why: 'Without the traceparent header B starts a new trace instead of continuing A’s.',
        },
        {
          q: 'What does the OpenTelemetry Collector do?',
          options: [
            'Replaces the application’s database',
            'Stores traces permanently with a query UI',
            'Scans container images for vulnerabilities',
            'Receives telemetry, processes it and exports it to one or more back ends',
          ],
          answer: 3,
          why: 'The Collector is a pipeline of receivers, processors and exporters; storage and UI belong to back ends.',
        },
      ],
    },
  ],
  'sre-practices': [
    {
      key: 'sre-practices',
      title: 'SLIs, SLOs and error budgets',
      min: 35,
      sum: 'Site reliability engineering turns "is it reliable enough?" into numbers. An **SLI** measures what users feel, usually good events divided by valid events; an **SLO** sets a target for it over a window, such as 99.9% over 30 days; and the **error budget** is the remaining 0.1% you are allowed to fail. When the budget is spent, the team slows releases and fixes reliability.',
      pts: [
        'SLI = measurement, SLO = internal target, SLA = contract with consequences, set looser than the SLO.',
        '99.9% over 30 days allows about 43 minutes of full downtime; 99.99% allows about 4.3 minutes.',
        '100% is the wrong target: it blocks all change and users cannot tell 99.99% from 100%.',
      ],
      learn: [
        'SLI: good events ÷ valid events, e.g. requests under 300 ms and not 5xx ÷ all requests',
        'Choosing SLIs: availability, latency, correctness or freshness, measured as close to the user as possible',
        'SLO: SLI target over a rolling window, e.g. 99.9% over 30 days; SLA: a contract with penalties',
        'Error budget: 1 − SLO; 99.9% over 30 days = 43.2 minutes of total failure or the same share of requests',
        'Error budget policy: what happens when it runs out (freeze features, focus on reliability work)',
        'Burn rate: how fast the budget is spent; alert on fast burn (page) and slow burn (ticket)',
      ],
      tasks: [
        {
          key: 'practice-define-slos',
          kind: 'practice',
          title:
            'Write two SLIs and SLOs for a food-delivery checkout API and calculate the monthly error budget in minutes and in requests',
          minutes: 30,
        },
      ],
      quiz: [
        {
          q: 'A service has a 99.9% availability SLO over 30 days. Roughly how much full downtime does the error budget allow?',
          options: ['About 4 minutes', 'About 43 minutes', 'About 7 hours', 'About 3 days'],
          answer: 1,
          why: '0.1% of 30 days (43,200 minutes) is 43.2 minutes.',
        },
        {
          q: 'How should an external SLA usually compare with the internal SLO?',
          options: [
            'The SLA should be looser, so you notice and react before breaking the contract',
            'The SLA should be stricter than the SLO',
            'They must always be identical',
            'SLAs replace SLOs entirely',
          ],
          answer: 0,
          why: 'A tighter internal SLO gives a safety margin: you burn your own budget before breaching customer promises.',
        },
      ],
    },
    {
      key: 'sre-practices-incidents',
      title: 'On-call and incident response',
      min: 35,
      sum: 'An incident is any event that hurts users or puts an SLO at risk, and a good response is calm, structured and fast. Declare it early, assign an **incident commander** who coordinates rather than debugs, and **mitigate first** (roll back, fail over, shed load) before looking for the root cause. Sustainable on-call needs actionable pages, clear runbooks and a fair rotation.',
      pts: [
        'Stop the bleeding before finding the cause: a rollback is often the fastest mitigation.',
        'The incident commander coordinates, delegates and communicates; others investigate.',
        'Every page should be urgent, actionable and tied to user impact, or it should not page.',
      ],
      learn: [
        'Severity levels: define SEV1 to SEV3 by user impact, with matching response times and who is paged',
        'Roles: incident commander, operations lead, communications lead, scribe keeping the timeline',
        'Response loop: detect, declare, triage, mitigate, resolve, then review',
        'Mitigation options: roll back the last deploy, toggle a feature flag, fail over, scale up, rate-limit',
        'Communication: one incident channel, regular status updates, a public status page for users',
        'Runbooks: step-by-step checks and fixes linked from each alert',
        'Healthy on-call: rotations with handover notes, escalation paths, follow-up time after heavy shifts',
      ],
      tasks: [
        {
          key: 'practice-incident-drill',
          kind: 'practice',
          title:
            'Run a tabletop drill with friends: break your demo app, take the commander role, mitigate and keep a timestamped timeline',
          minutes: 45,
        },
        {
          key: 'build-runbook',
          kind: 'build',
          title:
            'Write a runbook for your high error rate alert: dashboards to open, checks to run and safe mitigations',
          minutes: 25,
        },
      ],
      quiz: [
        {
          q: 'Errors spike right after a deploy. What is usually the best first step?',
          options: [
            'Read the whole diff to find the root cause',
            'Wait to see whether it recovers on its own',
            'Roll back the deploy to restore service, then investigate',
            'Delete the logs to free disk space',
          ],
          answer: 2,
          why: 'Mitigate first: rolling back quickly limits user impact, and the investigation can continue safely afterwards.',
        },
        {
          q: 'What is the incident commander’s main job?',
          options: [
            'Writing the fix personally',
            'Choosing who to blame',
            'Updating the dashboards',
            'Coordinating responders, decisions and communication',
          ],
          answer: 3,
          why: 'The commander keeps the response organised; hands-on debugging is delegated so coordination is not lost.',
        },
      ],
    },
    {
      key: 'sre-practices-postmortems',
      title: 'Blameless postmortems, toil and chaos testing',
      depth: 'standard',
      min: 30,
      sum: 'After an incident, a **blameless postmortem** records what happened, why the system allowed it and what will change, assuming people acted sensibly with what they knew. Reliability also improves by cutting **toil**, the manual, repetitive operational work that grows with the service, and by testing failure on purpose with **chaos experiments** and game days.',
      pts: [
        'Blameless does not mean no accountability: it means fixing the system that let a mistake through.',
        'Action items need an owner and a due date, or the same incident will happen again.',
        'Start chaos experiments small, with a hypothesis, a limited blast radius and a stop button.',
      ],
      learn: [
        'Postmortem sections: summary, impact, timeline, root cause and contributing factors, what went well, actions',
        'Blameless language: describe decisions and system gaps, not individual fault',
        'Causes: look for several contributing factors; a single root cause and five whys can oversimplify',
        'Action items: prevent, detect faster, mitigate faster; each with an owner, priority and due date',
        'Toil: manual, repetitive, automatable work with no lasting value that grows with traffic; automate it',
        'Chaos engineering: define steady state, hypothesise, inject a failure (kill a pod, add latency), observe',
        'Game days: planned team exercises that rehearse failures and test runbooks and alerts',
      ],
      tasks: [
        {
          key: 'build-postmortem',
          kind: 'build',
          title:
            'Write a blameless postmortem for your drill or a past outage of your own project, with a timeline and three owned action items',
          minutes: 35,
        },
        {
          key: 'practice-chaos-pod-kill',
          kind: 'practice',
          title:
            'With a load loop running, delete random pods of your kind Deployment and check whether error rate and latency stay within SLO',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'An engineer ran a command on the wrong database during an incident. What is the blameless postmortem’s focus?',
          options: [
            'Why the tooling made the wrong target easy to hit and how to prevent it',
            'Removing the engineer from on-call',
            'Leaving the event out of the report',
            'Requiring two managers to approve every command',
          ],
          answer: 0,
          why: 'Blameless reviews ask which system gaps allowed the mistake, such as missing safeguards or confusing naming.',
        },
        {
          q: 'Which of these is toil?',
          options: [
            'Designing a new service architecture',
            'Writing a postmortem',
            'Manually restarting the same worker every morning when its queue gets stuck',
            'Improving an SLO dashboard once',
          ],
          answer: 2,
          why: 'Toil is manual, repetitive, automatable work that adds no lasting value; the daily restart should be automated or fixed.',
        },
      ],
    },
  ],
  devsecops: [
    {
      key: 'devsecops',
      title: 'Shift-left security scanning in CI',
      min: 35,
      sum: 'DevSecOps builds security checks into the same pipeline that tests code, so problems are found minutes after they are written rather than after release. Scan source code (**SAST**), dependencies (**SCA**), container images, infrastructure code and commits for leaked secrets, and test the running app (**DAST**). Fail the build on serious, fixable findings and triage the rest so the pipeline is trusted, not ignored.',
      pts: [
        'Most vulnerabilities you ship come from dependencies and base images, not your own code.',
        'Block on critical and high findings that have a fix; track the rest with an owner and expiry.',
        'Secret scanning must run before push: a key pushed to a public repo should be treated as leaked.',
      ],
      learn: [
        'SAST: scans source for risky patterns (SQL injection, unsafe deserialisation), e.g. Semgrep or CodeQL',
        'SCA: checks dependencies against known CVEs; npm audit, pip-audit, Dependabot or Renovate updates',
        'Image scanning: Trivy or Grype list OS and library CVEs in an image; smaller base images mean fewer',
        'IaC scanning: Trivy config or Checkov flag public buckets, open security groups and privileged pods',
        'Secret scanning: gitleaks or push protection; if a secret leaks, revoke and rotate it, then clean history',
        'DAST: probes a running app from outside, e.g. a ZAP baseline scan against a staging URL',
        'CVSS severity and triage: fix, upgrade, or suppress with a reason and an expiry date',
      ],
      tasks: [
        {
          key: 'build-security-pipeline',
          kind: 'build',
          title:
            'Add Trivy image and config scans plus a secret scan to your GitHub Actions workflow, failing on critical and high findings',
          minutes: 45,
        },
      ],
      quiz: [
        {
          q: 'You accidentally pushed a cloud access key to a public GitHub repo and deleted it in the next commit. What must you do?',
          options: [
            'Nothing; the commit is gone',
            'Make the repository private',
            'Revoke and rotate the key immediately, then check for misuse',
            'Rename the environment variable',
          ],
          answer: 2,
          why: 'The key stays in git history and may already be harvested by bots; only revoking it removes the risk.',
        },
        {
          q: 'Which type of scan tests a running web application from the outside?',
          options: ['DAST', 'SAST', 'SCA', 'Linting'],
          answer: 0,
          why: 'Dynamic application security testing sends requests to the running app; SAST and SCA read code and manifests.',
        },
      ],
    },
    {
      key: 'devsecops-supply-chain',
      title: 'Secrets, least privilege and supply chain security',
      depth: 'standard',
      min: 35,
      sum: 'Attackers increasingly target the build itself: compromised dependencies, CI actions and stolen pipeline credentials. Protect the chain by pinning third-party actions, using short-lived **OIDC** credentials and a **secrets manager**, publishing an **SBOM** and **signing** images so clusters run only what your pipeline built. At runtime, run containers with least privilege and enforce it with policy.',
      pts: [
        'Pin third-party CI actions to a full commit SHA; tags can be moved by an attacker.',
        'Sign images in CI and verify signatures at deploy time so only your builds run.',
        'Containers: non-root, read-only root filesystem, dropped capabilities, no privileged mode.',
      ],
      learn: [
        'Secrets managers: AWS Secrets Manager, GCP Secret Manager, Azure Key Vault or Vault; fetch at runtime, rotate',
        'Pipeline credentials: OIDC to the cloud, minimal workflow permissions, no long-lived keys in CI secrets',
        'Pinning: lockfiles, base image digests, and third-party actions pinned to a commit SHA',
        'SBOM: a list of every component in an artefact in SPDX or CycloneDX format, generated with Syft or Trivy',
        'Signing: cosign signs images, keyless through the CI identity; verify before deploy',
        'Provenance: SLSA levels describe how trustworthy the record of how an artefact was built is',
        'Runtime hardening: runAsNonRoot, readOnlyRootFilesystem, drop ALL capabilities, Pod Security restricted',
        'Network and detection: NetworkPolicies limit pod traffic; Falco alerts on suspicious runtime behaviour',
      ],
      tasks: [
        {
          key: 'build-sign-sbom',
          kind: 'build',
          title:
            'In CI, generate an SBOM for your image and sign the image with cosign keyless signing, then verify it locally',
          minutes: 45,
        },
        {
          key: 'practice-harden-pod',
          kind: 'practice',
          title:
            'Harden a Deployment with a restrictive securityContext and label its namespace with Pod Security restricted enforcement',
          minutes: 30,
          optional: true,
        },
      ],
      quiz: [
        {
          q: 'Why pin a third-party GitHub Action to a full commit SHA instead of a version tag?',
          options: [
            'SHAs make workflows run faster',
            'Tags are not supported in workflows',
            'Pinning removes the need for code review',
            'A tag can be moved to malicious code, but a commit SHA always refers to the same code',
          ],
          answer: 3,
          why: 'If an action’s repository is compromised, its tags can be repointed; a full SHA is immutable.',
        },
        {
          q: 'What does an SBOM provide?',
          options: [
            'A signature proving who built the image',
            'An inventory of the components and versions inside an artefact',
            'A list of open network ports',
            'An encrypted copy of the source code',
          ],
          answer: 1,
          why: 'A software bill of materials lists dependencies so you can quickly tell whether a newly disclosed CVE affects you.',
        },
      ],
    },
  ],
};
