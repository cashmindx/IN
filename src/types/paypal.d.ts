
export {}

declare global {
  interface Window {
    paypal?: any;
    cartPaypal?: any;
    elevenlabs?: {
      convai: {
        render: (
          element: HTMLElement,
          options: { agentId: string }
        ) => void;
      };
    };
  }
  namespace JSX {
    interface IntrinsicElements {
      'paypal-add-to-cart-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'data-id'?: string;
      };
    }
  }
}
