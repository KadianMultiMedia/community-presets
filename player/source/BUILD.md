# Rebuilding the preview player

`projectm.js` and `projectm.wasm` are libprojectM 4.1.6 with
`projectm-4.1.6-tolerant.patch` applied (presets with broken code blocks still
load, as they do in MilkDrop), linked with `glue.cpp`. Built with Emscripten 4.0.10.

```sh
git clone -b v4.1.6 --recurse-submodules https://github.com/projectM-visualizer/projectm pm
patch -d pm -p1 < projectm-4.1.6-tolerant.patch
emcmake cmake -S pm -B b -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=$PWD/inst \
  -DENABLE_PLAYLIST=OFF -DBUILD_TESTING=OFF -DCMAKE_CXX_FLAGS=-fexceptions -DCMAKE_C_FLAGS=-fexceptions
cmake --build b -j4 && cmake --install b
em++ -O2 -fexceptions glue.cpp -Iinst/include inst/lib/libprojectM-4.a \
  b/vendor/projectm-eval/projectm-eval/libprojectM_eval.a -o projectm.js \
  -sMODULARIZE -sEXPORT_NAME=createProjectM -sENVIRONMENT=web -sFULL_ES3 \
  -sMIN_WEBGL_VERSION=2 -sMAX_WEBGL_VERSION=2 -sALLOW_MEMORY_GROWTH \
  -sINITIAL_MEMORY=64MB -sSTACK_SIZE=2MB -sFORCE_FILESYSTEM \
  -sEXPORTED_RUNTIME_METHODS=ccall,FS,HEAPF32 -sEXPORTED_FUNCTIONS=_malloc,_free
```
