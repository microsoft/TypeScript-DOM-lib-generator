declare const assertType: <T>() => <T1>(
  _x: T1,
) => StrictEqual<T, T1> extends true
  ? () => void
  : T1 extends T
    ? { error: "Left side is not assignable to right side" }
    : { error: "Right side is not assignable to left side" };

type StrictEqual<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
    ? true
    : false;

declare const node: Node;
assertType<Node>()(node.cloneNode())();

const div = document.createElement("div");
assertType<HTMLDivElement>()(div.cloneNode(true))();

declare const documentFragment: DocumentFragment;
assertType<DocumentFragment>()(documentFragment.cloneNode())();

declare const elementOrFragment: Element | DocumentFragment;
assertType<Element | DocumentFragment>()(elementOrFragment.cloneNode())();

declare const template: HTMLTemplateElement;
assertType<DocumentFragment>()(template.content.cloneNode(true))();

declare const attr: Attr;
assertType<Attr>()(attr.cloneNode())();

const input = document.createElement("input");
assertType<boolean>()(input.cloneNode().checked)();

function cloneElement<E extends Element>(element: E) {
  return element.cloneNode(true);
}
assertType<HTMLInputElement>()(cloneElement(input))();

class FancyButton extends HTMLButtonElement {
  cloneSelf() {
    return this.cloneNode(true);
  }
}
declare const fancyButton: FancyButton;
assertType<FancyButton>()(fancyButton.cloneNode())();
assertType<FancyButton>()(fancyButton.cloneSelf())();

// Custom elements can override cloneNode by repeating the signature.
class CopyingElement extends HTMLElement {
  override cloneNode<T extends Node>(this: T, subtree?: boolean): T {
    return super.cloneNode(subtree) as unknown as T;
  }
}
declare const copyingElement: CopyingElement;
assertType<CopyingElement>()(copyingElement.cloneNode())();

// Overrides and detached calls written for the old Node return type still compile.
class LegacyElement extends HTMLElement {
  override cloneNode(deep?: boolean): Node {
    return super.cloneNode(deep);
  }
}
declare const legacyElement: LegacyElement;
assertType<Node>()(legacyElement.cloneNode())();

const detachedCloneNode = div.cloneNode;
assertType<Node>()(detachedCloneNode(true))();

export {};
