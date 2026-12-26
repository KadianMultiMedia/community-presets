// Thin browser wrapper around libprojectM 4.1.6 (LGPL-2.1).
#include <emscripten.h>
#include <emscripten/html5_webgl.h>
#include <projectM-4/projectM.h>
#include <string>
static projectm_handle pm=nullptr; static EMSCRIPTEN_WEBGL_CONTEXT_HANDLE ctx=0; static std::string err;
extern "C"{
EMSCRIPTEN_KEEPALIVE int pm_init(const char*sel,int w,int h){
 EmscriptenWebGLContextAttributes a; emscripten_webgl_init_context_attributes(&a);
 a.majorVersion=2;a.alpha=0;a.depth=0;a.stencil=0;a.antialias=0;a.preserveDrawingBuffer=0;a.enableExtensionsByDefault=1;
 ctx=emscripten_webgl_create_context(sel,&a); if(ctx<=0)return 1;
 emscripten_webgl_make_context_current(ctx);
 emscripten_webgl_enable_extension(ctx,"OES_texture_float_linear");
 emscripten_webgl_enable_extension(ctx,"EXT_color_buffer_float");
 pm=projectm_create(); if(!pm)return 2;
 projectm_set_window_size(pm,w,h);projectm_set_fps(pm,60);projectm_set_mesh_size(pm,48,36);
 projectm_set_preset_locked(pm,true);projectm_set_hard_cut_enabled(pm,false);projectm_set_preset_duration(pm,1e6);
 projectm_set_soft_cut_duration(pm,1.0);projectm_set_aspect_correction(pm,true);
 projectm_set_preset_switch_failed_event_callback(pm,[](const char*,const char*m,void*){err=m&&*m?m:"This preset could not be loaded.";},nullptr);
 return 0;}
// Call again after new files are written to /textures.
EMSCRIPTEN_KEEPALIVE void pm_textures(){const char*p[]={"/textures"};projectm_set_texture_search_paths(pm,p,1);}
EMSCRIPTEN_KEEPALIVE const char*pm_load(const char*data,int smooth){err.clear();projectm_load_preset_data(pm,data,smooth);return err.c_str();}
EMSCRIPTEN_KEEPALIVE void pm_size(int w,int h){projectm_set_window_size(pm,w,h);}
EMSCRIPTEN_KEEPALIVE void pm_pcm(const float*d,int frames){projectm_pcm_add_float(pm,d,frames,PROJECTM_STEREO);}
EMSCRIPTEN_KEEPALIVE void pm_frame(){projectm_opengl_render_frame(pm);}
}
