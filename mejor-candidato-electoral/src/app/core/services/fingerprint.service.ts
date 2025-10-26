import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class FingerprintService {
  private cachedFingerprint: string | null = null;
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  /**
   * Genera una huella digital única del navegador combinando múltiples factores
   */
  async generateFingerprint(): Promise<string> {
    // Si no estamos en el navegador, retornar un fingerprint genérico
    if (!this.isBrowser) {
      return 'server-side-render-' + Date.now();
    }

    if (this.cachedFingerprint) {
      return this.cachedFingerprint;
    }

    const components = await this.collectBrowserComponents();
    const fingerprintString = JSON.stringify(components);
    this.cachedFingerprint = await this.hashString(fingerprintString);
    
    return this.cachedFingerprint;
  }

  /**
   * Recolecta componentes del navegador para crear huella digital
   */
  private async collectBrowserComponents(): Promise<any> {
    return {
      canvas: await this.getCanvasFingerprint(),
      webgl: this.getWebGLFingerprint(),
      screen: this.getScreenInfo(),
      timezone: this.getTimezone(),
      language: navigator.language,
      platform: navigator.platform,
      userAgent: navigator.userAgent,
      cookieEnabled: navigator.cookieEnabled,
      doNotTrack: navigator.doNotTrack,
      hardwareConcurrency: navigator.hardwareConcurrency,
      deviceMemory: (navigator as any).deviceMemory,
      plugins: this.getPlugins(),
      fonts: await this.detectFonts()
    };
  }

  /**
   * Genera huella digital basada en Canvas
   */
  private async getCanvasFingerprint(): Promise<string> {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 200;
      canvas.height = 50;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return 'no-canvas';

      ctx.textBaseline = 'top';
      ctx.font = '14px "Arial"';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#f60';
      ctx.fillRect(125, 1, 62, 20);
      ctx.fillStyle = '#069';
      ctx.fillText('Simulador Voto Perú 🇵🇪', 2, 15);
      ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
      ctx.fillText('2026', 4, 17);

      const dataURL = canvas.toDataURL();
      return dataURL.slice(-50); // Últimos 50 caracteres
    } catch (e) {
      return 'canvas-error';
    }
  }

  /**
   * Obtiene información de WebGL
   */
  private getWebGLFingerprint(): string {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext;
      
      if (!gl) return 'no-webgl';

      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        return `${vendor}~${renderer}`;
      }
      
      return gl.getParameter(gl.VERSION) || 'webgl-unknown';
    } catch (e) {
      return 'webgl-error';
    }
  }

  /**
   * Obtiene información de pantalla
   */
  private getScreenInfo(): string {
    return `${screen.width}x${screen.height}x${screen.colorDepth}`;
  }

  /**
   * Obtiene zona horaria
   */
  private getTimezone(): string {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  /**
   * Obtiene lista de plugins (limitado en navegadores modernos)
   */
  private getPlugins(): string {
    try {
      const plugins = Array.from(navigator.plugins || [])
        .map(p => p.name)
        .sort()
        .join(',');
      return plugins || 'no-plugins';
    } catch (e) {
      return 'plugins-error';
    }
  }

  /**
   * Detecta fuentes disponibles
   */
  private async detectFonts(): Promise<string> {
    const testFonts = [
      'Arial', 'Verdana', 'Times New Roman', 'Courier New',
      'Georgia', 'Palatino', 'Garamond', 'Comic Sans MS'
    ];

    const baseFonts = ['monospace', 'sans-serif', 'serif'];
    const testString = 'mmmmmmmmmmlli';
    const testSize = '72px';

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'no-fonts';

    const baseWidths: { [key: string]: number } = {};
    for (const baseFont of baseFonts) {
      ctx.font = `${testSize} ${baseFont}`;
      baseWidths[baseFont] = ctx.measureText(testString).width;
    }

    const availableFonts: string[] = [];
    for (const testFont of testFonts) {
      for (const baseFont of baseFonts) {
        ctx.font = `${testSize} ${testFont}, ${baseFont}`;
        const width = ctx.measureText(testString).width;
        if (width !== baseWidths[baseFont]) {
          availableFonts.push(testFont);
          break;
        }
      }
    }

    return availableFonts.join(',');
  }

  /**
   * Genera hash SHA-256 de un string
   */
  private async hashString(str: string): Promise<string> {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(str);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return hashHex;
    } catch (e) {
      // Fallback: hash simple si crypto.subtle no está disponible
      return this.simpleHash(str);
    }
  }

  /**
   * Hash simple como fallback
   */
  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16);
  }

  /**
   * Genera un user ID único y lo almacena en localStorage
   */
  getUserId(): string {
    // Si no estamos en el navegador, retornar un ID temporal
    if (!this.isBrowser) {
      return 'server-user-' + Date.now();
    }

    const STORAGE_KEY = 'simulador_user_id';
    let userId = localStorage.getItem(STORAGE_KEY);
    
    if (!userId) {
      userId = this.generateRandomId();
      localStorage.setItem(STORAGE_KEY, userId);
    }
    
    return userId;
  }

  /**
   * Genera ID aleatorio
   */
  private generateRandomId(): string {
    return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

