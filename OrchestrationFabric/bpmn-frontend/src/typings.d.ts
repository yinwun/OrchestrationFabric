declare module 'bpmn-js-properties-panel' {
  export const BpmnPropertiesPanelModule: any;
  export const BpmnPropertiesProviderModule: any;
}

declare module 'diagram-js-minimap' {
  const minimapModule: any;
  export default minimapModule;
}

declare module 'bpmn-js/lib/Modeler' {
  interface BpmnModelerOptions {
    container: any;
    propertiesPanel?: any;
    additionalModules?: any[];
    moddleExtensions?: any;
    minimap?: any;
  }

  class Modeler {
    constructor(options: BpmnModelerOptions);
    importXML(xml: string): Promise<any>;
    saveXML(options?: any): Promise<{ xml?: string }>;
    get(element: string): any;
    destroy(): void;
  }

  export default Modeler;
}
