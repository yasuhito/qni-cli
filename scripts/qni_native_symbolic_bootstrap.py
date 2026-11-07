"""Fixed native renderer entry; never a model-callable Python interface."""
import os
import sys

PYTHON = "/qni/.python-symbolic/bin/python"
BOOTSTRAP = "/qni/libexec/qni_symbolic_run.py"
ORIGINAL = "/qni/libexec/qni_symbolic_run_original.py"

# The unchanged native renderer invokes Python without isolation switches.
if not sys.flags.isolated or not sys.dont_write_bytecode:
    os.execv(PYTHON, [PYTHON, "-I", "-B", BOOTSTRAP, *sys.argv[1:]])

import resource

CPU_SECONDS = 25
resource.setrlimit(resource.RLIMIT_CPU, (CPU_SECONDS, CPU_SECONDS))
resource.setrlimit(resource.RLIMIT_AS, (1073741824, 1073741824))
resource.setrlimit(resource.RLIMIT_NOFILE, (64, 64))
resource.setrlimit(resource.RLIMIT_FSIZE, (65536, 65536))

# The unchanged renderer loses a helper's terminating signal. A fixed supervisor
# preserves a trustworthy CPU-limit diagnostic rather than guessing from CLI code 1.
child = os.fork()
if child:
    _, status, usage = os.wait4(child, 0)
    if os.WIFSIGNALED(status):
        import signal

        if os.WTERMSIG(status) == signal.SIGKILL and usage.ru_utime + usage.ru_stime >= CPU_SECONDS - 0.1:
            os.write(2, b"QNI_NATIVE_RESOURCE_CPU: fixed Python CPU limit reached\n")
            os._exit(75)
        os.write(2, b"QNI_NATIVE_INTERNAL: helper terminated unexpectedly\n")
        os._exit(77)
    os._exit(os.waitstatus_to_exitcode(status))

try:
    import runpy

    runpy.run_path(ORIGINAL, run_name="__main__")
except MemoryError:
    os.write(2, b"QNI_NATIVE_RESOURCE_MEMORY: fixed Python address-space limit reached\n")
    os._exit(75)
except ModuleNotFoundError:
    os.write(2, b"QNI_NATIVE_UNAVAILABLE: fixed Python dependency missing\n")
    os._exit(76)
