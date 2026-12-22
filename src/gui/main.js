import * as components from "./components";
import "typeface-barlow-condensed";

const CdhGui = {
  install(Vue) {
    for (const name in components) {
      const component = components[name];
      Vue.component(component.name, component);
    }
  },
};

export default CdhGui;
