"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff, X, Volume2, VolumeX } from "lucide-react";

const NOISE_GLSL = `
//
// Description : Array and textureless GLSL 2D/3D/4D simplex 
//               noise functions.
//      Author : Ian McEwan, Ashima Arts.
//  Maintainer : stegu
//     Lastmod : 20110822 (ijm)
//     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
//               Distributed under the MIT License. See LICENSE file.
//               https://github.com/ashima/webgl-noise
//               https://github.com/stegu/webgl-noise
// 

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
     return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v)
  { 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

// First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

// Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //   x0 = v - i + 0 * C.xxx;
  //   x1 = v - i1 + 1 * C.xxx;
  //   x2 = v - i2 + 2 * C.xxx;
  //   x3 = v - i + 3 * C.xxx;
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
  vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0*C.x = -0.5 = -D.y

// Permutations
  i = mod289(i); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

// Gradients: 7x7 points over a square, mapped onto an octahedron.
// The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)
  float n_ = 0.142857142857; // 1.0/7.0
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  //vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

//Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

// Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
  }
`;

export default function ChatBot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasFABRef = useRef<HTMLCanvasElement>(null);
  const canvasPopupRef = useRef<HTMLCanvasElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; content: string }[]>([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const fabRendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const popupRendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const requestRef = useRef<number>(null);

  const radius = 1.5;
  const particleSizeMin = 0.05;
  const particleSizeMax = 0.2;

  // Multi-layered Dot texture with volumetric glow
  const createDotTexture = (size = 64, color = "#a855f7") => {
    const sizeH = size * 0.5;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(sizeH, sizeH, 0, sizeH, sizeH, sizeH);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    gradient.addColorStop(0.15, color);
    gradient.addColorStop(0.4, "rgba(168, 85, 247, 0.3)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
  };

  const initThree = (canvas: HTMLCanvasElement, size: number) => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 3.5;
    
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(size, size);
    const geometry = new THREE.IcosahedronGeometry(radius, 18); // Increased for smoother liquid effect
    const material = new THREE.PointsMaterial({
      size: 0.05,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.NormalBlending,
      map: createDotTexture(),
      color: new THREE.Color("#d8b4fe"), // Lighter purple
    });

    material.onBeforeCompile = (shader) => {
      shader.uniforms.time = { value: 0 };
      shader.uniforms.radius = { value: radius };
      shader.uniforms.particleSizeMin = { value: 0.03 };
      shader.uniforms.particleSizeMax = { value: 0.15 };
      shader.uniforms.intensity = { value: 1.0 };

      shader.vertexShader = `
        uniform float particleSizeMax;
        uniform float particleSizeMin;
        uniform float radius;
        uniform float time;
        uniform float intensity;
        varying float vNoise;
        ${NOISE_GLSL}
        ${shader.vertexShader}
      `;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
          vec3 p = position;
          
          // Multi-layer liquid noise for ChatGPT-like fluidity
          float n1 = snoise( vec3( p.x * 0.5 + time * 0.4, p.y * 0.4 + time * 0.5, p.z * 0.3 + time * 0.4) );
          float n2 = snoise( vec3( p.x * 1.2 - time * 0.3, p.y * 0.8 + time * 0.2, p.z * 1.5 - time * 0.3) );
          float n = (n1 * 0.7 + n2 * 0.3) * intensity;
          
          vNoise = n;
          
          // Breathing morphing effect
          float distortion = n * (0.5 + sin(time * 0.8) * 0.2);
          p += p * distortion;

          // Liquid constraint
          float l = mix(radius, radius * (1.0 + distortion), 0.4);
          p = normalize(p) * l;
          
          float s = mix(particleSizeMin, particleSizeMax, (n1 + 1.0) * 0.5);
          s *= (1.1 + sin(time * 1.5 + p.y * 5.0) * 0.3); // Twinkle/Glimmer
          
          vec3 transformed = vec3( p.x, p.y, p.z );
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        "gl_PointSize = size;",
        "gl_PointSize = s;"
      );

      // Add color varying to the fragment shader
      shader.fragmentShader = `
        varying float vNoise;
        ${shader.fragmentShader}
      `.replace(
        "vec4 diffuseColor = vec4( diffuse, opacity );",
        `
          // Shift color between light purple and bright violet based on noise
          vec3 color1 = vec3(0.85, 0.7, 1.0); // Very Light Purple
          vec3 color2 = vec3(0.7, 0.4, 0.95); // Bright Violet
          vec4 diffuseColor = vec4( mix(color1, color2, clamp(vNoise * 1.5, 0.0, 1.0)), opacity );
        `
      );

      material.userData.shader = shader;
    };

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    return { scene, camera, renderer, points, material };
  };

  useEffect(() => {
    if (!canvasFABRef.current) return;

    const fabSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 48 : 128;
    const fab = initThree(canvasFABRef.current, fabSize);
    fabRendererRef.current = fab.renderer;

    let popup: any = null;
    if (isOpen && canvasPopupRef.current) {
        const popupSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 300 : 400;
        popup = initThree(canvasPopupRef.current, popupSize);
        popupRendererRef.current = popup.renderer;
    }

    const animate = (time: number) => {
      const t = time * 0.001;
      
      const updateInstance = (inst: any) => {
        if (!inst) return;
        inst.points.rotation.y = t * 0.12;
        inst.points.rotation.z = t * 0.05;

        if (inst.material.userData.shader) {
          inst.material.userData.shader.uniforms.time.value = t;
          if (isSpeaking) {
            // Aggressive liquid morphing when speaking
            inst.material.userData.shader.uniforms.intensity.value = THREE.MathUtils.lerp(
                inst.material.userData.shader.uniforms.intensity.value,
                2.2 + Math.sin(t * 20) * 0.6,
                0.1
            );
          } else {
            // Calm breathing when idle
            inst.material.userData.shader.uniforms.intensity.value = THREE.MathUtils.lerp(
                inst.material.userData.shader.uniforms.intensity.value,
                1.0 + Math.sin(t * 2) * 0.1,
                0.05
            );
          }
        }
        inst.renderer.render(inst.scene, inst.camera);
      };

      updateInstance(fab);
      updateInstance(popup);
      
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      fab.renderer.dispose();
      if (popup) popup.renderer.dispose();
    };
  }, [isOpen, isSpeaking]);

  const togglePopup = () => setIsOpen(!isOpen);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg = { role: "user" as const, content: text };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping("");

    // Mock response logic
    setTimeout(() => {
      const botMsg = { role: "bot" as const, content: getBotResponse(text) };
      setMessages(prev => [...prev, botMsg]);
      if (isVoiceActive || isOpen) {
        speak(botMsg.content);
      }
    }, 1000);
  };

  const clearChat = () => {
    setMessages([]);
    window.speechSynthesis.cancel();
  };

  const getBotResponse = (input: string) => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("hello") || lowerInput.includes("hi")) return "Hello! I am your portfolio assistant. How can I help you today?";
    if (lowerInput.includes("skills")) return "I specialize in React, Next.js, Three.js, and modern web development technologies.";
    if (lowerInput.includes("experience")) return "I have worked on various projects ranging from interactive 3D web apps to complex full-stack systems.";
    if (lowerInput.includes("contact")) return "You can reach me via the contact section below or through my social media links.";
    if (lowerInput.includes("name")) return "Commonly known as GOWTHAMA SHANMUGAM V, but you can call me your AI guide.";
    return "That's interesting! I'm still learning about my creator. Is there anything specific you'd like to know about their work?";
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onstart = () => setIsVoiceActive(true);
    recognition.onend = () => setIsVoiceActive(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSendMessage(transcript);
    };
    recognition.start();
  };

  const toggleVoiceMode = () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
    } else {
      startVoiceInput();
    }
  };

  return (
    <>
      {/* Floating Action Button / Sphere */}
      <AnimatePresence>
      {!isOpen && (
        <motion.div 
            initial={{ opacity: 0, scale: 0.5, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: 50 }}
            className="fixed right-4 top-4 md:left-8 md:bottom-8 z-[100] cursor-pointer group"
            onClick={togglePopup}
        >
            <div className="relative w-12 h-12 md:w-32 md:h-32 flex items-center justify-center transition-transform hover:scale-110">
            <canvas 
                ref={canvasFABRef} 
                className="w-full h-full pointer-events-none drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]"
            />
            <div className="absolute inset-0 bg-purple-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute right-[90%] md:left-full md:ml-4 top-1/2 -translate-y-1/2 bg-purple-100/10 backdrop-blur-md px-2 py-1 md:px-4 md:py-2 rounded-full border border-white/20 whitespace-nowrap text-white text-[8px] md:text-sm font-medium shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            >
                AI Assistant 🤖
            </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-4"
          >
            {/* Backdrop */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/95 backdrop-blur-2xl" 
                onClick={togglePopup}
            />

            {/* Chat Container */}
            <motion.div 
              initial={{ scale: 0.9, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 100 }}
              className="relative w-[92%] h-[70vh] md:h-[85vh] md:max-w-2xl bg-zinc-950/90 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col backdrop-blur-3xl shadow-[0_0_100px_rgba(168,85,247,0.1)] mb-20 md:mb-0"
            >
              {/* Header */}
              <div className="p-4 md:p-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/20">
                <div className="flex items-center gap-3 md:gap-4 truncate">
                  <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 md:w-4 md:h-4 bg-purple-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
                    <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-50" />
                  </div>
                  <div className="truncate">
                    <h3 className="text-purple-50 font-bold text-base md:text-xl tracking-tight truncate">Neural Intelligence</h3>
                    <p className="text-purple-400/60 text-[8px] md:text-xs font-mono uppercase tracking-widest truncate">Secure Link Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={clearChat}
                    className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-zinc-500 hover:text-white"
                    title="Clear Session"
                  >
                    <VolumeX size={16} />
                  </button>
                  <button 
                    onClick={togglePopup}
                    className="p-2.5 bg-white/5 hover:bg-purple-500/20 rounded-xl transition-all border border-white/10 text-purple-300 hover:text-purple-50"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-400 text-center space-y-8">
                    <div className="w-20 h-20 bg-purple-500/10 rounded-[2rem] flex items-center justify-center border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
                        <Volume2 className="text-purple-400 w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                        <p className="text-xl font-bold text-purple-50 tracking-tight">System Online</p>
                        <p className="text-sm text-zinc-500 max-w-xs mx-auto">I'm synced with Gowthama's portfolio logic. How can I assist your exploration?</p>
                    </div>
                    <div className="flex gap-2 flex-wrap justify-center max-w-sm">
                        {["Tell me about yourself", "What can you do?", "Project list"].map(q => (
                            <button 
                                key={q}
                                onClick={() => handleSendMessage(q)}
                                className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-medium uppercase tracking-wider hover:bg-purple-500/10 hover:border-purple-500/30 transition-all text-zinc-300 hover:text-purple-50"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                  </div>
                )}
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[85%] p-5 rounded-[2rem] relative shadow-xl ${
                      msg.role === "user" 
                        ? "bg-purple-700 text-purple-50 rounded-tr-none shadow-purple-900/20" 
                        : "bg-zinc-900/50 text-zinc-200 border border-white/5 rounded-tl-none backdrop-blur-md"
                    }`}>
                      <p className="text-sm md:text-base leading-relaxed">{msg.content}</p>
                      <div className={`absolute top-0 ${msg.role === "user" ? "-right-2 border-l-purple-700" : "-left-2 border-r-zinc-900/50"} border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent`} />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Center Down Sphere Area */}
              <div className="relative h-48 md:h-56 flex items-end justify-center pb-4">
                 <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center pointer-events-none">
                    <canvas 
                        ref={canvasPopupRef} 
                        className="w-full h-full opacity-80 drop-shadow-[0_0_30px_rgba(168,85,247,0.2)]"
                    />
                    {/* Visual energy rings */}
                    <AnimatePresence>
                        {isSpeaking && (
                            <>
                                <motion.div 
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1.5, opacity: [0, 0.3, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="absolute w-40 h-40 border-2 border-purple-500/40 rounded-full"
                                />
                                <motion.div 
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 2.2, opacity: [0, 0.1, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                                    className="absolute w-40 h-40 border border-purple-400/30 rounded-full"
                                />
                            </>
                        )}
                    </AnimatePresence>
                 </div>
              </div>

              {/* Input Area */}
              <div className="p-6 md:p-8 bg-zinc-950 border-t border-white/5">
                <div className="relative flex items-center gap-3 md:gap-4 bg-white/5 p-2 rounded-[2rem] border border-white/10 shadow-inner">
                  <button 
                    onClick={toggleVoiceMode}
                    className={`p-4 rounded-full transition-all flex items-center justify-center shadow-lg ${
                        isVoiceActive 
                        ? "bg-red-500 text-purple-50 shadow-red-900/40 animate-pulse" 
                        : "bg-purple-500/20 text-purple-400 hover:text-purple-50 hover:bg-purple-500/40"
                    }`}
                  >
                    {isVoiceActive ? <MicOff size={22} /> : <Mic size={22} />}
                  </button>
                  
                  <input 
                    type="text"
                    value={isTyping}
                    onChange={(e) => setIsTyping(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage(isTyping)}
                    placeholder="Ask system..."
                    className="flex-1 bg-transparent border-none px-4 py-2 text-purple-50 text-sm md:text-base focus:outline-none placeholder:text-zinc-600 font-medium"
                  />

                  <button 
                    onClick={() => handleSendMessage(isTyping)}
                    className="p-4 bg-purple-500 text-zinc-950 rounded-full hover:bg-purple-400 transition-all flex items-center justify-center font-bold"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(168, 85, 247, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.4);
        }
      `}</style>
    </>
  );
}
