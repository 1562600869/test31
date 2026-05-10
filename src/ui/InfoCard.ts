import { Sun, Planet } from '../entities';

export class InfoCard {
  private element: HTMLDivElement;
  private isVisible: boolean = false;

  constructor() {
    this.element = this.createElement();
    document.body.appendChild(this.element);
  }

  private createElement(): HTMLDivElement {
    const div = document.createElement('div');
    div.className = 'info-card';
    div.style.cssText = `
      position: fixed;
      background: rgba(0, 0, 0, 0.85);
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-family: 'Arial', sans-serif;
      pointer-events: none;
      z-index: 1000;
      display: none;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.1);
      max-width: 250px;
    `;
    return div;
  }

  public show(body: Sun | Planet, screenX: number, screenY: number): void {
    let content = `<h3 style="margin: 0 0 8px 0; font-size: 16px; color: #4fc3f7;">${body.nameCn} (${body.name})</h3>`;
    
    if (body instanceof Planet) {
      content += `
        <div style="margin: 4px 0;"><strong>直径:</strong> ${body.getDiameter()}</div>
        <div style="margin: 4px 0;"><strong>公转周期:</strong> ${body.getOrbitPeriodDisplay()}</div>
        <div style="margin: 4px 0;"><strong>距太阳:</strong> ${body.getDistanceFromSun()}</div>
      `;
    } else {
      content += `
        <div style="margin: 4px 0;"><strong>恒星</strong></div>
        <div style="margin: 4px 0;"><strong>质量:</strong> 1.989×10³⁰ kg</div>
        <div style="margin: 4px 0;"><strong>表面温度:</strong> 5,778 K</div>
      `;
    }
    
    this.element.innerHTML = content;
    this.element.style.display = 'block';
    this.isVisible = true;
    this.updatePosition(screenX, screenY);
  }

  public hide(): void {
    this.element.style.display = 'none';
    this.isVisible = false;
  }

  public updatePosition(screenX: number, screenY: number): void {
    if (!this.isVisible) return;
    
    const padding = 15;
    let left = screenX + padding;
    let top = screenY + padding;
    
    if (left + this.element.offsetWidth > window.innerWidth) {
      left = screenX - this.element.offsetWidth - padding;
    }
    if (top + this.element.offsetHeight > window.innerHeight) {
      top = screenY - this.element.offsetHeight - padding;
    }
    
    this.element.style.left = left + 'px';
    this.element.style.top = top + 'px';
  }

  public dispose(): void {
    document.body.removeChild(this.element);
  }
}
