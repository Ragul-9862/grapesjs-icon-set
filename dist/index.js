(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.grapesjsIconSet = factory());
})(this, (function () { 'use strict';

  function grapesjsIconSet(editor, opts = {}) {
    const options = {
      root: opts.root || "",
      icons: opts.icons || [],
    };

    editor.Commands.add("open-icon-popup", {
      run(editor) {
        const modal = editor.Modal;
        modal.setTitle("Select Icon");

        let content = `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px;">`;

        options.icons.forEach((icon) => {
          content += `
          <img 
            src="${options.root}/${icon}.svg"
            data-icon="${icon}"
            style="width:40px;cursor:pointer;"
          />
        `;
        });

        content += `</div>`;

        modal.setContent(content);
        modal.open();

        modal.getContentEl().onclick = (e) => {
          const icon = e.target.getAttribute("data-icon");
          if (!icon) return;

          editor.addComponents(`
          <img src="${options.root}/${icon}.svg" 
               style="width:40px;height:40px;" />
        `);

          modal.close();
        };
      },
    });

    editor.Panels.addButton("options", {
      id: "icon-set",
      className: "fa fa-star",
      command: "open-icon-popup",
      attributes: { title: "Insert Icon" },
    });
  }

  return grapesjsIconSet;

}));
