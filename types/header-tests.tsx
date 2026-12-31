import * as React from 'react';
import { ModalHeader, OffcanvasHeader } from './index';

// With --noPropertyAccessFromIndexSignature, these props must be declared
// explicitly to be available in editor completions.
declare const modal: ModalHeader;
declare const offcanvas: OffcanvasHeader;
const modalClose: React.ReactNode = modal.props.close;
const modalLabel: string | undefined = modal.props.closeAriaLabel;
const offcanvasClose: React.ReactNode = offcanvas.props.close;
const offcanvasLabel: string | undefined = offcanvas.props.closeAriaLabel;

<ModalHeader close={<button />} closeAriaLabel="Close dialog" />;
<OffcanvasHeader close={<button />} closeAriaLabel="Close panel" />;

// @ts-expect-error The accessible label must be a string.
<ModalHeader closeAriaLabel={123} />;
// @ts-expect-error The accessible label must be a string.
<OffcanvasHeader closeAriaLabel={123} />;
