import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from "./chunk-4I7Z42KS.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-XPLQ4PMQ.js";

// src/app/shared/confirm-dialog/confirm-dialog.component.ts
var ConfirmDialogComponent = class _ConfirmDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
  }
  confirm() {
    this.dialogRef.close(true);
  }
  cancel() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function ConfirmDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ConfirmDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfirmDialogComponent, selectors: [["app-confirm-dialog"]], decls: 17, vars: 10, consts: [[1, "confirm-dialog"], [1, "dialog-icon-wrap"], [1, "dialog-title"], [1, "dialog-message"], [1, "dialog-actions"], ["mat-stroked-button", "", 1, "btn-cancel", 3, "click"], ["mat-raised-button", "", 1, "btn-confirm", 3, "click"]], template: function ConfirmDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-icon");
        \u0275\u0275text(3, "warning_amber");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "h2", 2);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "p", 3);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 4)(9, "button", 5);
        \u0275\u0275listener("click", function ConfirmDialogComponent_Template_button_click_9_listener() {
          return ctx.cancel();
        });
        \u0275\u0275elementStart(10, "mat-icon");
        \u0275\u0275text(11, "close");
        \u0275\u0275elementEnd();
        \u0275\u0275text(12, " Annuler ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "button", 6);
        \u0275\u0275listener("click", function ConfirmDialogComponent_Template_button_click_13_listener() {
          return ctx.confirm();
        });
        \u0275\u0275elementStart(14, "mat-icon");
        \u0275\u0275text(15);
        \u0275\u0275elementEnd();
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275styleProp("background", (ctx.data.color ?? "#c62828") + "18");
        \u0275\u0275advance();
        \u0275\u0275styleProp("color", ctx.data.color ?? "#c62828");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.data.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.message);
        \u0275\u0275advance(6);
        \u0275\u0275styleProp("background", ctx.data.color ?? "#c62828");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.icon ?? "delete");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.confirmLabel ?? "Confirmer", " ");
      }
    }, dependencies: [MatDialogModule, MatButtonModule, MatButton, MatIconModule, MatIcon], styles: ['\n.confirm-dialog[_ngcontent-%COMP%] {\n  padding: 28px 28px 20px;\n  text-align: center;\n  max-width: 360px;\n}\n.dialog-icon-wrap[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n}\n.dialog-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n}\n.dialog-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display, "Poppins", sans-serif);\n  font-weight: 800;\n  font-size: 20px;\n  color: var(--%NS%text-primary, #1a1a2e);\n  margin: 0 0 10px;\n}\n.dialog-message[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary, #555);\n  margin: 0 0 24px;\n  line-height: 1.5;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n.dialog-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 42px;\n  font-family: var(--%NS%font-display, "Poppins", sans-serif);\n  font-weight: 700;\n}\n.dialog-actions[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 42px;\n  font-family: var(--%NS%font-display, "Poppins", sans-serif);\n  font-weight: 700;\n  color: white !important;\n  border: none !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.dialog-actions[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfirmDialogComponent, [{
    type: Component,
    args: [{ selector: "app-confirm-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="confirm-dialog">
  <div class="dialog-icon-wrap" [style.background]="(data.color ?? '#c62828') + '18'">
    <mat-icon [style.color]="data.color ?? '#c62828'">warning_amber</mat-icon>
  </div>

  <h2 class="dialog-title">{{ data.title }}</h2>
  <p class="dialog-message">{{ data.message }}</p>

  <div class="dialog-actions">
    <button mat-stroked-button class="btn-cancel" (click)="cancel()">
      <mat-icon>close</mat-icon> Annuler
    </button>
    <button mat-raised-button class="btn-confirm"
            [style.background]="data.color ?? '#c62828'"
            (click)="confirm()">
      <mat-icon>{{ data.icon ?? 'delete' }}</mat-icon>
      {{ data.confirmLabel ?? 'Confirmer' }}
    </button>
  </div>
</div>
`, styles: ['/* src/app/shared/confirm-dialog/confirm-dialog.component.scss */\n.confirm-dialog {\n  padding: 28px 28px 20px;\n  text-align: center;\n  max-width: 360px;\n}\n.dialog-icon-wrap {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 16px;\n}\n.dialog-icon-wrap mat-icon {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n}\n.dialog-title {\n  font-family: var(--font-display, "Poppins", sans-serif);\n  font-weight: 800;\n  font-size: 20px;\n  color: var(--text-primary, #1a1a2e);\n  margin: 0 0 10px;\n}\n.dialog-message {\n  font-size: 14px;\n  color: var(--text-secondary, #555);\n  margin: 0 0 24px;\n  line-height: 1.5;\n}\n.dialog-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n}\n.dialog-actions .btn-cancel {\n  flex: 1;\n  height: 42px;\n  font-family: var(--font-display, "Poppins", sans-serif);\n  font-weight: 700;\n}\n.dialog-actions .btn-confirm {\n  flex: 1;\n  height: 42px;\n  font-family: var(--font-display, "Poppins", sans-serif);\n  font-weight: 700;\n  color: white !important;\n  border: none !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.dialog-actions .btn-confirm mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n/*# sourceMappingURL=confirm-dialog.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfirmDialogComponent, { className: "ConfirmDialogComponent", filePath: "src/app/shared/confirm-dialog/confirm-dialog.component.ts", lineNumber: 22 });
})();

export {
  ConfirmDialogComponent
};
//# debugId=d0452187-9cad-54e9-bdaf-b0f5f004150a
//# sourceMappingURL=chunk-S7X547SJ.js.map
