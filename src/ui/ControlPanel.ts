export interface ControlPanelCallbacks {
  onTimeScaleChange: (scale: number) => void;
  onFocusPlanet: (name: string) => void;
  onToggleOrbits: (visible: boolean) => void;
}

export class ControlPanel {
  private element: HTMLDivElement;
  private timeScaleSlider: HTMLInputElement;
  private timeScaleDisplay: HTMLSpanElement;
  private planetSelect: HTMLSelectElement;
  private orbitsToggle: HTMLInputElement;
  private callbacks: ControlPanelCallbacks;

  private planetList: { name: string; nameCn: string }[] = [
    { name: 'Sun', nameCn: '太阳' },
    { name: 'Mercury', nameCn: '水星' },
    { name: 'Venus', nameCn: '金星' },
    { name: 'Earth', nameCn: '地球' },
    { name: 'Mars', nameCn: '火星' },
    { name: 'Jupiter', nameCn: '木星' },
    { name: 'Saturn', nameCn: '土星' },
    { name: 'Uranus', nameCn: '天王星' },
    { name: 'Neptune', nameCn: '海王星' }
  ];

  constructor(callbacks: ControlPanelCallbacks) {
    this.callbacks = callbacks;
    this.element = this.createPanel();
    this.timeScaleSlider = this.createTimeScaleSlider();
    this.timeScaleDisplay = this.createTimeScaleDisplay();
    this.planetSelect = this.createPlanetSelect();
    this.orbitsToggle = this.createOrbitsToggle();
    
    this.assemblePanel();
    document.body.appendChild(this.element);
  }

  private createPanel(): HTMLDivElement {
    const panel = document.createElement('div');
    panel.className = 'control-panel';
    panel.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 20px;
      border-radius: 12px;
      font-family: 'Arial', sans-serif;
      z-index: 999;
      min-width: 280px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
    `;
    return panel;
  }

  private createTitle(text: string): HTMLDivElement {
    const title = document.createElement('div');
    title.style.cssText = `
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 10px;
      color: #4fc3f7;
      text-transform: uppercase;
      letter-spacing: 1px;
    `;
    title.textContent = text;
    return title;
  }

  private createTimeScaleSlider(): HTMLInputElement {
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '4';
    slider.step = '0.1';
    slider.value = '0';
    slider.style.cssText = `
      width: 100%;
      height: 6px;
      border-radius: 3px;
      background: #333;
      outline: none;
      -webkit-appearance: none;
      cursor: pointer;
    `;
    
    slider.addEventListener('input', () => {
      const logValue = parseFloat(slider.value);
      const scale = Math.pow(10, logValue);
      this.callbacks.onTimeScaleChange(scale);
      this.updateTimeScaleDisplay(scale);
    });
    
    return slider;
  }

  private createTimeScaleDisplay(): HTMLSpanElement {
    const span = document.createElement('span');
    span.style.cssText = `
      float: right;
      font-size: 14px;
      color: #fff;
      font-weight: bold;
    `;
    span.textContent = '1x';
    return span;
  }

  private updateTimeScaleDisplay(scale: number): void {
    if (scale >= 1000) {
      this.timeScaleDisplay.textContent = (scale / 1000).toFixed(0) + '000x';
    } else if (scale >= 100) {
      this.timeScaleDisplay.textContent = scale.toFixed(0) + 'x';
    } else if (scale >= 10) {
      this.timeScaleDisplay.textContent = scale.toFixed(0) + 'x';
    } else {
      this.timeScaleDisplay.textContent = scale.toFixed(1) + 'x';
    }
  }

  private createPlanetSelect(): HTMLSelectElement {
    const select = document.createElement('select');
    select.style.cssText = `
      width: 100%;
      padding: 10px;
      margin-top: 5px;
      border-radius: 6px;
      border: 1px solid #444;
      background: #222;
      color: white;
      font-size: 14px;
      cursor: pointer;
    `;
    
    for (const planet of this.planetList) {
      const option = document.createElement('option');
      option.value = planet.name;
      option.textContent = `${planet.nameCn} (${planet.name})`;
      select.appendChild(option);
    }
    
    select.addEventListener('change', () => {
      this.callbacks.onFocusPlanet(select.value);
    });
    
    return select;
  }

  private createOrbitsToggle(): HTMLInputElement {
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'orbits-toggle';
    checkbox.checked = true;
    checkbox.style.cssText = `
      margin-right: 8px;
      cursor: pointer;
      width: 16px;
      height: 16px;
    `;
    
    checkbox.addEventListener('change', () => {
      this.callbacks.onToggleOrbits(checkbox.checked);
    });
    
    return checkbox;
  }

  private assemblePanel(): void {
    const title = document.createElement('h2');
    title.textContent = '🌌 太阳系模拟器';
    title.style.cssText = `
      margin: 0 0 20px 0;
      font-size: 18px;
      color: #fff;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding-bottom: 10px;
    `;
    this.element.appendChild(title);
    
    const timeSection = document.createElement('div');
    timeSection.style.marginBottom = '20px';
    timeSection.appendChild(this.createTitle('⏱️ 时间流速'));
    
    const sliderContainer = document.createElement('div');
    sliderContainer.style.marginTop = '10px';
    
    const label = document.createElement('label');
    label.textContent = '流速: ';
    label.style.cssText = 'font-size: 13px; color: #aaa;';
    sliderContainer.appendChild(label);
    sliderContainer.appendChild(this.timeScaleDisplay);
    
    const sliderWrapper = document.createElement('div');
    sliderWrapper.style.marginTop = '8px';
    sliderWrapper.appendChild(this.timeScaleSlider);
    
    const scaleLabels = document.createElement('div');
    scaleLabels.style.cssText = `
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #666;
      margin-top: 5px;
    `;
    scaleLabels.innerHTML = '<span>1x</span><span>10x</span><span>100x</span><span>1000x</span><span>10000x</span>';
    
    timeSection.appendChild(sliderContainer);
    timeSection.appendChild(sliderWrapper);
    timeSection.appendChild(scaleLabels);
    this.element.appendChild(timeSection);
    
    const focusSection = document.createElement('div');
    focusSection.style.marginBottom = '20px';
    focusSection.appendChild(this.createTitle('🎯 聚焦行星'));
    focusSection.appendChild(this.planetSelect);
    this.element.appendChild(focusSection);
    
    const optionsSection = document.createElement('div');
    optionsSection.style.marginBottom = '10px';
    optionsSection.appendChild(this.createTitle('⚙️ 选项'));
    
    const toggleContainer = document.createElement('label');
    toggleContainer.style.cssText = `
      display: flex;
      align-items: center;
      cursor: pointer;
      font-size: 14px;
      margin-top: 10px;
    `;
    
    toggleContainer.appendChild(this.orbitsToggle);
    const toggleText = document.createElement('span');
    toggleText.textContent = '显示轨道';
    toggleContainer.appendChild(toggleText);
    optionsSection.appendChild(toggleContainer);
    
    this.element.appendChild(optionsSection);
    
    const tips = document.createElement('div');
    tips.style.cssText = `
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 11px;
      color: #666;
      line-height: 1.6;
    `;
    tips.innerHTML = `
      <strong>操作提示:</strong><br>
      • 鼠标左键拖动: 旋转视角<br>
      • 鼠标右键拖动: 平移视角<br>
      • 滚轮: 缩放<br>
      • 悬停天体: 查看信息
    `;
    this.element.appendChild(tips);
  }

  public dispose(): void {
    document.body.removeChild(this.element);
  }
}
